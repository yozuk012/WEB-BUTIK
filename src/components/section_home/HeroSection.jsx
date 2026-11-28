import Link from 'next/link';
import { BiDownArrowAlt, BiRightArrowAlt } from 'react-icons/bi';
import { ProductVisual } from '@/lib/visuals';
import { formatRupiah } from '@/lib/formatRupiah';
import { products } from '@/lib/data';

const featuredProduct = products.find((p) => p.id === 'PRD-5M62K9F4') || products[0];

export default function HeroSection() {
  const primaryColor = featuredProduct.colors[0]?.hex || '#B9ADA0';

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
        <div>
          <p className="text-sm font-medium tracking-wide text-muted">Butik kecil di Yogyakarta</p>
          <h1 className="mt-4 max-w-xl font-display text-5xl leading-[.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Bahan alami, potongan tenang, dibuat dalam jumlah kecil.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Katalog Ruang Linen memudahkan Anda memeriksa bahan, ukuran, dan stok sebelum memesan. Pilih ukuran, masukkan keranjang, lalu lanjutkan ke WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#katalog"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition hover:opacity-90"
            >
              Lihat koleksi <BiDownArrowAlt className="text-lg" aria-hidden="true" />
            </a>
            <Link
              href={`/products/${featuredProduct.id}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-6 text-sm font-semibold text-ink transition hover:bg-surface"
            >
              Koleksi unggulan <BiRightArrowAlt className="text-lg" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-surface shadow-soft">
            <ProductVisual
              name={featuredProduct.name}
              type={featuredProduct.type}
              colorHex={primaryColor}
              view="front"
            />
          </div>
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-paper p-4 shadow-soft sm:left-6 sm:right-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-muted">Unggulan</p>
                <p className="mt-2 text-sm font-semibold text-ink">{featuredProduct.name}</p>
              </div>
              <p className="text-sm font-semibold text-ink">{formatRupiah(featuredProduct.price)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}