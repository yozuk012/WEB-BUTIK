'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BiLeftArrowAlt } from 'react-icons/bi';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';

export default function ProductDetailSection({ product }) {
  const [galleryView, setGalleryView] = useState('front');
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || null
  );
  const [showSizeError, setShowSizeError] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeError(true);
      return;
    }
    // Logic keranjang akan ditambahkan nanti di hooks/
    // Untuk saat ini hanya placeholder UI
    alert(
      `Ditambahkan: ${product.name} | ${selectedSize} | ${selectedColor}`
    );
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link
        href="/"
        className="inline-flex min-h-12 items-center gap-2 text-sm font-medium text-muted transition hover:text-ink"
      >
        <BiLeftArrowAlt aria-hidden="true" /> Kembali ke katalog
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Kolom Kiri: Galeri */}
        <ProductGallery
          product={product}
          activeView={galleryView}
          onViewChange={setGalleryView}
        />

        {/* Kolom Kanan: Info + Opsi */}
        <div className="lg:pt-2">
          <ProductInfo product={product} />

          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelect={(size) => {
              setSelectedSize(size);
              setShowSizeError(false);
            }}
            showError={showSizeError}
          />

          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />

          <button
            type="button"
            onClick={handleAddToCart}
            aria-describedby={showSizeError ? 'size-error' : undefined}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition hover:opacity-90"
          >
            <i className="bi bi-bag-plus" aria-hidden="true" />
            Tambah ke keranjang
          </button>
          <p className="mt-2 text-center text-xs text-muted">
            Pesanan diteruskan ke WhatsApp untuk konfirmasi stok dan ongkir.
          </p>
        </div>
      </div>
    </section>
  );
}