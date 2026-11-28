const WA_NUMBER = '6281234567890';
const MAX_QTY = 10;

export { MAX_QTY };

/**
 * Membersihkan teks catatan dari karakter berbahaya
 * sebelum disusun ke pesan WhatsApp.
 */
export function sanitizeText(value) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 280);
}

/**
 * Menyusun pesan WhatsApp dari daftar item keranjang.
 * @param {Array} items - Array item { product, size, color, qty }
 * @param {number} total - Total harga
 * @param {string} notes - Catatan pesanan (sudah disanitasi)
 * @returns {string} URL WhatsApp yang siap dibuka
 */
export function buildWhatsAppUrl(items, total, notes) {
  const { formatRupiah } = require('./formatRupiah');

  const lines = items.map((item) => {
    const subtotal = item.product.price * item.qty;
    return (
      `- ${item.product.name}` +
      ` | ukuran ${item.size}` +
      ` | warna ${item.color}` +
      ` | ${item.qty} x ${formatRupiah(item.product.price)}` +
      ` = ${formatRupiah(subtotal)}`
    );
  });

  const message =
    'Halo Ruang Linen, saya ingin memesan:\n' +
    lines.join('\n') +
    '\n\nTotal: ' + formatRupiah(total) +
    '\nCatatan: ' + (notes || '-') +
    '\n\nMohon konfirmasi stok dan ongkir. Terima kasih.';

  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}