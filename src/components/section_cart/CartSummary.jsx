import { BiLogoWhatsapp } from 'react-icons/bi';
import { formatRupiah } from '@/lib/formatRupiah';

export default function CartSummary({ total, notes, onNotesChange, onCheckout }) {
  return (
    <aside className="rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
      <h2 className="font-display text-2xl text-ink">Ringkasan</h2>

      <dl className="mt-4 space-y-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-medium text-ink">{formatRupiah(total)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Pengiriman</dt>
          <dd className="text-right font-medium text-ink">Dihitung via WhatsApp</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-line pt-4 text-base">
          <dt className="font-semibold text-ink">Total</dt>
          <dd className="font-semibold text-ink">{formatRupiah(total)}</dd>
        </div>
      </dl>

      <label htmlFor="cart-notes" className="mt-6 block text-sm font-semibold text-ink">
        Catatan pesanan <span className="font-normal text-muted">(opsional)</span>
      </label>
      <textarea
        id="cart-notes"
        name="notes"
        rows={3}
        maxLength={280}
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-4 text-base text-ink placeholder:text-muted focus:border-accent"
        placeholder="Contoh: minta ukuran lingkar dada 96 cm, kirim via JNE."
      />
      <p className="mt-2 text-xs leading-relaxed text-muted">
        Catatan dibersihkan dari karakter berbahaya sebelum disusun ke pesan WhatsApp.
      </p>

      <button
        type="button"
        onClick={onCheckout}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition hover:opacity-90"
      >
        <BiLogoWhatsapp aria-hidden="true" /> Pesan via WhatsApp
      </button>
      <p className="mt-2 text-center text-xs text-muted">
        Nomor WhatsApp dan stok adalah data contoh proyek portofolio.
      </p>
    </aside>
  );
}