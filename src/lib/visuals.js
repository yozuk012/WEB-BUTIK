export function ProductVisual({ name, type, colorHex, view = 'front' }) {
  const bg = '#E9E5DE';
  const color = colorHex || '#B9ADA0';
  const stroke = 'rgba(22,22,22,.38)';
  const detail = 'rgba(22,22,22,.2)';
  const label = view === 'detail' ? `Detail jahitan ${name}` : view === 'fabric' ? `Tekstur bahan ${name}` : `Ilustrasi ${name}`;

  if (view === 'detail') {
    return (
      <svg viewBox="0 0 300 400" role="img" aria-label={label} className="h-full w-full">
        <rect width="300" height="400" fill={bg} />
        <rect x="36" y="36" width="228" height="328" rx="4" fill={color} opacity=".82" />
        <path d="M36 120 H264 M36 200 H264 M36 280 H264" stroke={detail} strokeWidth="1" />
        <path d="M80 36 V364 M150 36 V364 M220 36 V364" stroke={detail} strokeWidth="1" opacity=".55" />
        <circle cx="150" cy="200" r="16" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M142 200 H158 M150 192 V208" stroke={stroke} strokeWidth="1.5" />
      </svg>
    );
  }

  if (view === 'fabric') {
    return (
      <svg viewBox="0 0 300 400" role="img" aria-label={label} className="h-full w-full">
        <rect width="300" height="400" fill={bg} />
        <path d="M0 290 L300 250 L300 400 L0 400 Z" fill={color} opacity=".25" />
        <path d="M0 250 L300 210 L300 250 L0 290 Z" fill={color} opacity=".55" />
        <path d="M0 210 L300 170 L300 210 L0 250 Z" fill={color} opacity=".85" />
        <path d="M0 210 L300 170 M0 250 L300 210 M0 290 L300 250" stroke={detail} strokeWidth="1" />
      </svg>
    );
  }

  const silhouettes = {
    shirt: (
      <>
        <path d="M108 94 L132 78 Q150 94 168 78 L192 94 L222 138 L198 156 L198 306 L102 306 L102 156 L78 138 Z" fill={color} stroke={stroke} strokeWidth="1.5" />
        <path d="M132 78 L150 112 L168 78" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M150 112 V306" stroke={detail} strokeWidth="1" />
        <circle cx="150" cy="150" r="2" fill={stroke} />
        <circle cx="150" cy="190" r="2" fill={stroke} />
        <circle cx="150" cy="230" r="2" fill={stroke} />
      </>
    ),
    pants: (
      <>
        <path d="M112 84 H188 L206 306 L166 306 L150 188 L134 306 L94 306 Z" fill={color} stroke={stroke} strokeWidth="1.5" />
        <path d="M112 104 H188" stroke={stroke} strokeWidth="1.5" />
        <path d="M150 104 V188" stroke={detail} strokeWidth="1" />
      </>
    ),
    outer: (
      <>
        <path d="M108 94 L132 78 Q150 92 168 78 L192 94 L224 142 L204 158 L204 306 L170 306 L166 170 L134 170 L130 306 L96 306 L96 158 L76 142 Z" fill={color} stroke={stroke} strokeWidth="1.5" />
        <path d="M150 92 V306" stroke={detail} strokeWidth="1" />
      </>
    ),
    dress: (
      <>
        <path d="M110 86 L132 76 Q150 88 168 76 L190 86 L206 150 L190 166 L208 306 Q150 326 92 306 L110 166 L94 150 Z" fill={color} stroke={stroke} strokeWidth="1.5" />
        <path d="M132 76 L150 104 L168 76" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M110 166 H190" stroke={detail} strokeWidth="1" />
      </>
    ),
    skirt: (
      <>
        <path d="M112 92 H188 L214 306 Q150 326 86 306 Z" fill={color} stroke={stroke} strokeWidth="1.5" />
        <path d="M112 108 H188" stroke={stroke} strokeWidth="1.5" />
      </>
    ),
  };

  const silhouette = silhouettes[type] || silhouettes.shirt;

  return (
    <svg viewBox="0 0 300 400" role="img" aria-label={label} className="h-full w-full">
      <rect width="300" height="400" fill={bg} />
      <ellipse cx="150" cy="330" rx="82" ry="12" fill="rgba(22,22,22,.08)" />
      {silhouette}
      <path d="M24 24 H276" stroke={detail} strokeWidth="1" opacity=".5" />
    </svg>
  );
}