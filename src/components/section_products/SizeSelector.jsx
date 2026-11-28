'use client';

import { useState } from 'react';

export default function SizeSelector({
  sizes,
  selectedSize,
  onSelect,
  showError,
}) {
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const guideSizes = ['S', 'M', 'L', 'XL'];
  const guideMeasurements = {
    S: 'LD 88–92',
    M: 'LD 94–98',
    L: 'LD 100–104',
    XL: 'LD 106–110',
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-ink">Pilih ukuran</h2>
        <button
          type="button"
          onClick={() => setIsGuideOpen((prev) => !prev)}
          aria-expanded={isGuideOpen}
          aria-controls="size-guide-panel"
          className="min-h-12 text-sm font-medium text-muted underline underline-offset-4 transition hover:text-ink"
        >
          Panduan ukuran
        </button>
      </div>

      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pilih ukuran">
        {sizes.map((size) => {
          const isActive = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelect(size)}
              aria-pressed={isActive}
              className={`min-h-12 min-w-12 rounded-full border px-4 text-sm font-semibold transition ${
                isActive
                  ? 'border-accent bg-accent text-accent-contrast'
                  : 'border-line bg-paper text-ink hover:bg-surface'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>

      {showError && (
        <p
          id="size-error"
          role="alert"
          className="mt-2 text-sm font-medium text-red-700 dark:text-red-400"
        >
          Pilih ukuran terlebih dahulu sebelum menambah ke keranjang.
        </p>
      )}

      {isGuideOpen && (
        <div
          id="size-guide-panel"
          className="mt-4 rounded-2xl border border-line bg-surface p-4 text-sm"
        >
          <p className="font-semibold text-ink">Panduan ukuran (cm)</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {guideSizes.map((size) => (
              <div
                key={size}
                className="rounded-xl border border-line bg-paper p-2"
              >
                <p className="font-semibold">{size}</p>
                <p className="text-muted">{guideMeasurements[size]}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-muted">
            Ukuran dapat berbeda 1–2 cm karena proses jahit manual.
          </p>
        </div>
      )}
    </div>
  );
}