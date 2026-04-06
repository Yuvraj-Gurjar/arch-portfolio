// This generates beautiful SVG placeholder images for architecture projects
// In a real portfolio, replace these with actual project photos

export const generateProjectSVG = (id, color, title) => {
  const patterns = [
    // Grid pattern
    `<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(200,169,110,0.15)" stroke-width="0.5"/>
    </pattern>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <rect x="80" y="60" width="160" height="220" fill="none" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
    <rect x="100" y="80" width="120" height="40" fill="rgba(200,169,110,0.1)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <line x1="80" y1="180" x2="240" y2="180" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <line x1="160" y1="60" x2="160" y2="280" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
    <rect x="100" y="200" width="40" height="80" fill="rgba(200,169,110,0.15)" stroke="rgba(200,169,110,0.35)" stroke-width="0.5"/>
    <rect x="180" y="200" width="40" height="80" fill="rgba(200,169,110,0.15)" stroke="rgba(200,169,110,0.35)" stroke-width="0.5"/>`,

    // Arch/vault pattern  
    `<line x1="0" y1="300" x2="320" y2="300" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
    <path d="M 60 300 Q 60 120 160 100 Q 260 120 260 300" fill="none" stroke="rgba(200,169,110,0.5)" stroke-width="1"/>
    <path d="M 80 300 Q 80 150 160 130 Q 240 150 240 300" fill="rgba(200,169,110,0.05)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <line x1="60" y1="100" x2="60" y2="300" stroke="rgba(200,169,110,0.3)" stroke-width="1"/>
    <line x1="260" y1="100" x2="260" y2="300" stroke="rgba(200,169,110,0.3)" stroke-width="1"/>
    <circle cx="160" cy="100" r="4" fill="rgba(200,169,110,0.6)"/>
    <line x1="0" y1="220" x2="320" y2="220" stroke="rgba(200,169,110,0.1)" stroke-width="0.5"/>`,

    // Section cut pattern
    `<rect x="40" y="80" width="240" height="200" fill="rgba(200,169,110,0.05)" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
    <rect x="40" y="240" width="240" height="40" fill="rgba(200,169,110,0.15)" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
    <line x1="40" y1="160" x2="280" y2="160" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
    <line x1="140" y1="80" x2="140" y2="240" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
    <line x1="200" y1="80" x2="200" y2="240" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
    <rect x="60" y="170" width="60" height="70" fill="rgba(200,169,110,0.1)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <path d="M 200 160 L 200 90 L 270 90" fill="none" stroke="rgba(200,169,110,0.3)" stroke-width="0.5" stroke-dasharray="4,3"/>`,

    // Site plan pattern
    `<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse">
      <line x1="0" y1="8" x2="8" y2="0" stroke="rgba(200,169,110,0.1)" stroke-width="0.5"/>
    </pattern>
    <rect width="100%" height="100%" fill="url(#hatch)" />
    <polygon points="100,80 220,80 240,200 80,220" fill="rgba(200,169,110,0.08)" stroke="rgba(200,169,110,0.5)" stroke-width="1"/>
    <polygon points="120,110 200,110 210,180 110,190" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <circle cx="160" cy="150" r="30" fill="none" stroke="rgba(200,169,110,0.2)" stroke-width="0.5" stroke-dasharray="3,3"/>
    <circle cx="160" cy="150" r="5" fill="rgba(200,169,110,0.5)"/>`,

    // Elevation pattern
    `<line x1="0" y1="280" x2="320" y2="280" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
    <rect x="50" y="120" width="220" height="160" fill="rgba(200,169,110,0.04)" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
    <rect x="70" y="140" width="40" height="60" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <rect x="140" y="140" width="40" height="60" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <rect x="210" y="140" width="40" height="60" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
    <rect x="130" y="200" width="60" height="80" fill="rgba(200,169,110,0.08)" stroke="rgba(200,169,110,0.35)" stroke-width="0.5"/>
    <path d="M 50 120 L 160 60 L 270 120" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>`,

    // Axon / 3D sketch pattern
    `<g transform="translate(160,170)">
      <polygon points="-80,-60 0,-110 80,-60 80,60 0,110 -80,60" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
      <line x1="-80" y1="-60" x2="0" y2="-10" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
      <line x1="80" y1="-60" x2="0" y2="-10" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
      <line x1="0" y1="-110" x2="0" y2="-10" stroke="rgba(200,169,110,0.4)" stroke-width="1"/>
      <line x1="0" y1="-10" x2="0" y2="110" stroke="rgba(200,169,110,0.25)" stroke-width="0.5"/>
      <circle cx="0" cy="-10" r="3" fill="rgba(200,169,110,0.6)"/>
    </g>`,
  ];

  const idx = (id - 1) % patterns.length;
  const bgColor = color || "#1a1814";

  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360">
  <rect width="320" height="360" fill="${bgColor}"/>
  ${patterns[idx]}
  <text x="50%" y="330" text-anchor="middle" font-family="'DM Mono', monospace" font-size="9" fill="rgba(200,169,110,0.4)" letter-spacing="3">${title.toUpperCase()}</text>
</svg>`)}`;
};

export const heroSVG = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700">
  <rect width="900" height="700" fill="#0c0b09"/>
  <pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse">
    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(200,169,110,0.06)" stroke-width="0.5"/>
  </pattern>
  <rect width="900" height="700" fill="url(#g)"/>
  
  <!-- Main structure -->
  <rect x="180" y="120" width="540" height="400" fill="none" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
  <rect x="180" y="420" width="540" height="100" fill="rgba(200,169,110,0.04)" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
  
  <!-- Columns -->
  <line x1="270" y1="120" x2="270" y2="520" stroke="rgba(200,169,110,0.15)" stroke-width="0.5"/>
  <line x1="360" y1="120" x2="360" y2="520" stroke="rgba(200,169,110,0.15)" stroke-width="0.5"/>
  <line x1="450" y1="120" x2="450" y2="520" stroke="rgba(200,169,110,0.15)" stroke-width="0.5"/>
  <line x1="540" y1="120" x2="540" y2="520" stroke="rgba(200,169,110,0.15)" stroke-width="0.5"/>
  <line x1="630" y1="120" x2="630" y2="520" stroke="rgba(200,169,110,0.15)" stroke-width="0.5"/>
  
  <!-- Floor lines -->
  <line x1="180" y1="220" x2="720" y2="220" stroke="rgba(200,169,110,0.1)" stroke-width="0.5"/>
  <line x1="180" y1="320" x2="720" y2="320" stroke="rgba(200,169,110,0.1)" stroke-width="0.5"/>
  <line x1="180" y1="420" x2="720" y2="420" stroke="rgba(200,169,110,0.1)" stroke-width="0.5"/>
  
  <!-- Windows/openings -->
  <rect x="285" y="140" width="60" height="60" fill="rgba(200,169,110,0.08)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
  <rect x="375" y="140" width="60" height="60" fill="rgba(200,169,110,0.08)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
  <rect x="465" y="140" width="60" height="60" fill="rgba(200,169,110,0.08)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
  <rect x="555" y="140" width="60" height="60" fill="rgba(200,169,110,0.08)" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
  
  <rect x="285" y="240" width="60" height="60" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.25)" stroke-width="0.5"/>
  <rect x="375" y="240" width="60" height="60" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.25)" stroke-width="0.5"/>
  <rect x="465" y="240" width="60" height="60" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.25)" stroke-width="0.5"/>
  <rect x="555" y="240" width="60" height="60" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.25)" stroke-width="0.5"/>
  
  <!-- Door -->
  <rect x="415" y="370" width="70" height="50" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.4)" stroke-width="0.5"/>
  
  <!-- Ground line -->
  <line x1="100" y1="540" x2="800" y2="540" stroke="rgba(200,169,110,0.3)" stroke-width="1"/>
  
  <!-- Dimension lines -->
  <line x1="180" y1="570" x2="720" y2="570" stroke="rgba(200,169,110,0.2)" stroke-width="0.5"/>
  <line x1="180" y1="562" x2="180" y2="578" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
  <line x1="720" y1="562" x2="720" y2="578" stroke="rgba(200,169,110,0.3)" stroke-width="0.5"/>
  
  <!-- Corner accent -->
  <rect x="160" y="100" width="20" height="20" fill="none" stroke="rgba(200,169,110,0.5)" stroke-width="0.5"/>
  <rect x="720" y="100" width="20" height="20" fill="none" stroke="rgba(200,169,110,0.5)" stroke-width="0.5"/>
  
  <text x="450" y="596" text-anchor="middle" font-family="monospace" font-size="10" fill="rgba(200,169,110,0.35)" letter-spacing="4">SOUTH ELEVATION — THRESHOLD PAVILION</text>
</svg>`)}`;
