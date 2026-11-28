import Link from 'next/link';
import { BiMinus, BiPlus, BiTrash } from 'react-icons/bi';
import { ProductVisual } from '@/lib/visuals';
import { formatRupiah } from '@/lib/formatRupiah';
import { MAX_QTY } from '@/lib/cartUtils';

export default function CartItemRow({ item, onChangeQty, onRemove }) {
  const { product, size, color, qty } = item;
  const primaryColor = product.colors[0]?.hex || '#B9ADA0';

  const minusDisabled = qty <= 1;
  const plusDisabled = qty >= MAX_QTY;

  return (
    <article className="flex gap-4 py-4">
      <Link
        href={`/products/${product.id}`}
        className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface"
        aria-label={`Lihat ${product.name}`}
      >
        <ProductVisual
          name={product.name}
          type={product.type}
          colorHex={primaryColor}
          view="front"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-ink">
              <Link href={`/products/${product.id}`} className="hover:underline">
                {product.name}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-muted">
              Ukuran {size}, warna {color}
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold text-ink">
            {formatRupiah(product.price * qty)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          {/* Kontrol Qty */}
          <div
            className="flex items-center rounded-full border border-line"
            role="group"
            aria-label={`Ubah jumlah ${product.name}`}
          >
            <button
              type="button"
              disabled={minusDisabled}
              onClick={() => onChangeQty(product.id, size, color, -1)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full text-lg text-ink transition hover:bg-surface disabled:pointer-events-none disabled:opacity-40"
              aria-label={`Kurangi jumlah ${product.name}`}
            >
              <BiMinus aria-hidden="true" />
            </button>
            <span
              className="min-w-[2rem] text-center text-sm font-semibold text-ink"
              aria-live="polite"
            >
              {qty}
            </span>
            <button
              type="button"
              disabled={plusDisabled}
              onClick={() => onChangeQty(product.id, size, color, 1)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full text-lg text-ink transition hover:bg-surface disabled:pointer-events-none disabled:opacity-40"
              aria-label={`Tambah jumlah ${product.name}`}
            >
              <BiPlus aria-hidden="true" />
            </button>
          </div>

          {/* Tombol Hapus */}
          <button
            type="button"
            onClick={() => onRemove(product.id, size, color)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted transition hover:text-red-700"
            aria-label={`Hapus ${product.name} dari keranjang`}
          >
            <BiTrash aria-hidden="true" /> Hapus
          </button>
        </div>
      </div>
    </article>
  );
}