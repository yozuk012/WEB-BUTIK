import Link from 'next/link';
import { ProductVisual } from '@/lib/visuals';
import { formatRupiah } from '@/lib/formatRupiah';

export default function ProductCard({ product }) {
  const primaryColor = product.colors[0]?.hex || '#B9ADA0';

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block focus:outline-none"
      aria-label={`Lihat detail ${product.name}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface">
        <div className="h-full w-full transition duration-300 group-hover:scale-[1.02]">
          <ProductVisual
            name={product.name}
            type={product.type}
            colorHex={primaryColor}
            view="front"
          />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-paper px-4 py-1 text-xs font-medium text-ink shadow-soft">
          {product.stock}
        </span>
      </div>

      <div className="mt-2 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold leading-snug text-ink">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {product.category}, {product.material}
          </p>
        </div>
        <p className="shrink-0 text-sm font-semibold text-ink">
          {formatRupiah(product.price)}
        </p>
      </div>
    </Link>
  );
}