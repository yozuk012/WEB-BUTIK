'use client';

import { useState } from 'react';
import { products, categories } from '@/lib/data';
import ProductCard from './ProductCard';

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredProducts = activeCategory === 'Semua'
    ? products
    : products.filter((product) => product.category === activeCategory);

  return (
    <section id="katalog" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Koleksi</h2>
          <p className="mt-2 text-sm text-muted">
            {filteredProducts.length} produk dalam kategori{' '}
            {activeCategory === 'Semua' ? 'semua' : activeCategory.toLowerCase()}.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`min-h-12 rounded-full border px-4 text-sm font-medium transition ${
                  isActive
                    ? 'border-accent bg-accent text-accent-contrast'
                    : 'border-line bg-paper text-ink hover:bg-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}