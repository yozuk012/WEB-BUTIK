'use client';

import { useState } from 'react';
import { products } from '@/lib/data';
import { MAX_QTY, buildWhatsAppUrl, sanitizeText } from '@/lib/cartUtils';
import CartEmpty from './CartEmpty';
import CartItemList from './CartItemList';
import CartSummary from './CartSummary';

// Data dummy untuk demonstrasi UI.
// Nanti bisa diganti dengan state dari localStorage atau hook.
const initialCart = [
  { productId: 'PRD-5M62K9F4', size: 'M', color: 'Pasir', qty: 1 },
  { productId: 'PRD-8K92M4A1', size: 'L', color: 'Sage', qty: 2 },
];

export default function CartSection() {
  const [cart, setCart] = useState(initialCart);
  const [notes, setNotes] = useState('');

  // Gabungkan data produk ke setiap item
  const enrichedItems = cart
    .map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.productId),
    }))
    .filter((item) => item.product);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  const handleChangeQty = (productId, size, color, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (
          item.productId === productId &&
          item.size === size &&
          item.color === color
        ) {
          return {
            ...item,
            qty: Math.max(1, Math.min(MAX_QTY, item.qty + Number(delta))),
          };
        }
        return item;
      })
    );
  };

  const handleRemove = (productId, size, color) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.size === size &&
            item.color === color
          )
      )
    );
  };

  const handleCheckout = () => {
    if (!enrichedItems.length) return;

    const cleanNotes = sanitizeText(notes);
    const url = buildWhatsAppUrl(enrichedItems, totalPrice, cleanNotes);

    try {
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = url;
    } catch {
      window.location.href = url;
    }
  };

  if (!enrichedItems.length) {
    return <CartEmpty />;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <h1 className="font-display text-4xl text-ink sm:text-5xl">Keranjang</h1>
      <p className="mt-2 text-sm text-muted">
        {totalItems} item dari {enrichedItems.length} produk.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_.7fr] lg:items-start">
        <CartItemList
          items={enrichedItems}
          onChangeQty={handleChangeQty}
          onRemove={handleRemove}
        />

        <CartSummary
          total={totalPrice}
          notes={notes}
          onNotesChange={setNotes}
          onCheckout={handleCheckout}
        />
      </div>
    </section>
  );
}