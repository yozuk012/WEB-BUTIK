import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import ProductDetailSection from '@/components/section_products/ProductDetailSection';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return { title: 'Produk Tidak Ditemukan — Ruang Linen' };
  }

  return {
    title: `${product.name} — Ruang Linen`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return <ProductDetailSection product={product} />;
}