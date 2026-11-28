import CartItemRow from './CartItemRow';

export default function CartItemList({ items, onChangeQty, onRemove }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <CartItemRow
          key={`${item.productId}-${item.size}-${item.color}`}
          item={item}
          onChangeQty={onChangeQty}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}