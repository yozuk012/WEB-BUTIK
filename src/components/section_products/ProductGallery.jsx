import { ProductVisual } from '@/lib/visuals';

const views = [
  { key: 'front', label: 'Tampak depan' },
  { key: 'detail', label: 'Detail jahitan' },
  { key: 'fabric', label: 'Tekstur bahan' },
];

export default function ProductGallery({ product, activeView, onViewChange }) {
  const primaryColor = product.colors[0]?.hex || '#B9ADA0';

  return (
    <div>
      <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-surface">
        <ProductVisual
          name={product.name}
          type={product.type}
          colorHex={primaryColor}
          view={activeView}
        />
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2" aria-label="Galeri produk">
        {views.map((view) => {
          const isActive = activeView === view.key;
          return (
            <button
              key={view.key}
              type="button"
              onClick={() => onViewChange(view.key)}
              aria-label={view.label}
              aria-pressed={isActive}
              className={`aspect-[3/4] overflow-hidden rounded-2xl border bg-surface transition ${
                isActive ? 'border-accent' : 'border-line hover:border-ink/30'
              }`}
            >
              <ProductVisual
                name={product.name}
                type={product.type}
                colorHex={primaryColor}
                view={view.key}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}