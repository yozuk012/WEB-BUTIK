import Link from 'next/link';
import { BiShoppingBag } from 'react-icons/bi';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-xl tracking-tight text-ink" aria-label="Ruang Linen, kembali ke beranda">
          Ruang Linen
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          <Link href="/" className="inline-flex min-h-12 items-center text-sm font-medium text-muted transition hover:text-ink">
            Katalog
          </Link>
          <Link href="/cart" className="inline-flex min-h-12 items-center text-sm font-medium text-muted transition hover:text-ink">
            Keranjang
          </Link>
        </nav>

        <Link
          href="/cart"
          className="relative inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink transition hover:bg-surface"
          aria-label="Buka keranjang belanja"
        >
          <BiShoppingBag className="text-base" aria-hidden="true" />
          <span className="hidden sm:inline">Keranjang</span>
          <span
            className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-contrast"
            aria-live="polite"
            aria-label="0 item di keranjang"
          >
            0
          </span>
        </Link>
      </div>
    </header>
  );
}