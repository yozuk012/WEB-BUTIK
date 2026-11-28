export default function ColorSelector({ colors, selectedColor, onSelect }) {
  return (
    <div className="mt-6">
      <h2 className="text-sm font-semibold text-ink">Pilih warna</h2>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pilih warna">
        {colors.map((color) => {
          const isActive = selectedColor === color.name;
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onSelect(color.name)}
              aria-pressed={isActive}
              className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${
                isActive
                  ? 'border-accent bg-accent text-accent-contrast'
                  : 'border-line bg-paper text-ink hover:bg-surface'
              }`}
            >
              <span
                className="h-4 w-4 rounded-full border border-line"
                style={{ background: color.hex }}
                aria-hidden="true"
              />
              {color.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}