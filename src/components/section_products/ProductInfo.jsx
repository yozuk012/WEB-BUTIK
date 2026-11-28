import { formatRupiah } from '@/lib/formatRupiah';

export default function ProductInfo({ product }) {
  return (
    <>
      <p className="text-sm font-medium text-muted">
        {product.category}, {product.material}
      </p>

      <h1 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">
        {product.name}
      </h1>

      <p className="mt-4 text-2xl font-semibold text-ink">
        {formatRupiah(product.price)}
      </p>

      <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
        {product.description}
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4 text-sm">
        <div>
          <dt className="text-muted">Bahan</dt>
          <dd className="mt-2 font-medium text-ink">{product.material}</dd>
        </div>
        <div>
          <dt className="text-muted">Status</dt>
          <dd className="mt-2 font-medium text-ink">{product.stock}</dd>
        </div>
      </dl>
    </>
  );
}