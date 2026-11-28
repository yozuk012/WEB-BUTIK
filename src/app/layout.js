import './globals.css';
import Header from '@/components/layout/Header';

export const metadata = {
  title: 'Ruang Linen — Katalog Butik Fashion UMKM',
  description: 'Katalog butik fashion UMKM Ruang Linen. Periksa bahan, ukuran, stok, lalu pesan via WhatsApp.',
};

export const viewport = {
  themeColor: '#F5F3EF',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body>
        <a href="#main" className="fixed left-2 top-2 z-50 -translate-y-[200%] rounded-full bg-accent px-4 py-3 text-sm font-bold text-accent-contrast transition-transform focus:translate-y-0">
          Lewati ke konten
        </a>

        <Header />

        <main id="main" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-line bg-surface pb-[calc(24px+env(safe-area-inset-bottom))]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="font-display text-2xl text-ink">Ruang Linen</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Butik kecil yang memilih bahan alami, potongan tenang, dan produksi jumlah terbatas.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Catatan proyek</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Proyek demo portofolio frontend yang akan dikembangkan lebih lanjut di masa mendatang. Data produk dan nomor WhatsApp saat ini masih berupa contoh.
                </p>
              </div>
            </div>
            <p className="mt-8 text-xs text-muted">© 2026 Ruang Linen. Studi kasus UI/UX dan frontend.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}