import Link from 'next/link';
import { BiShoppingBag } from 'react-icons/bi';

export default function CartEmpty() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface text-2xl text-ink">
        <BiShoppingBag aria-hidden="true" />
      </div>
      <h1 className="mt-4 font-display text-4xl text-ink">Keranjang masih kosong</h1>
      <p className="mt-2 text-muted">
        Mulai dari koleksi yang paling sering dipesan, lalu pilih ukuran yang sesuai.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition hover:opacity-90"
      >
        Jelajahi koleksi
      </Link>
    </section>
  );
}