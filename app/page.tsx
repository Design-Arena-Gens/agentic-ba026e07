"use client";

import { useMemo, type ReactElement } from "react";

function generateSolarCells(rows: number, cols: number) {
  const cells: ReactElement[] = [];
  const wingWidth = 800; // viewBox width
  const wingHeight = 320; // viewBox height

  // Define a trapezoidal band across the wing for cell placement
  // We'll map logical grid coordinates into this band, curving toward the leading edge
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const tRow = (r + 0.5) / rows; // 0..1
      const tCol = (c + 0.5) / cols; // 0..1

      // Span of band from near nose to trailing edge center
      const yTop = 80 + 40 * Math.sin(tCol * Math.PI); // subtle wave for organic placement
      const yBottom = 200 + 30 * Math.sin((tCol + 0.2) * Math.PI);

      // Lerp y position within band
      const y = yTop + (yBottom - yTop) * tRow;

      // X spans more near the center, less near the tips
      const xLeft = 60 + 140 * (1 - Math.abs(0.5 - tRow) * 1.4);
      const xRight = wingWidth - xLeft;
      const x = xLeft + (xRight - xLeft) * tCol;

      // Cell size tapers toward tips and leading edge
      const baseW = 20;
      const baseH = 12;
      const taper = 0.55 + 0.45 * (1 - Math.abs(0.5 - tRow) * 2);
      const width = baseW * taper * (0.9 + 0.1 * Math.cos(tCol * Math.PI));
      const height = baseH * taper * (0.9 + 0.1 * Math.sin(tCol * Math.PI));

      // Slight rotation to follow sweep
      const angle = -12 + 10 * (tRow - 0.5);

      cells.push(
        <g key={`cell-${r}-${c}`} transform={`translate(${x}, ${y}) rotate(${angle})`}>
          <rect
            x={-width / 2}
            y={-height / 2}
            width={width}
            height={height}
            rx={2}
            ry={2}
            fill="url(#cellBlue)"
            stroke="rgba(20,40,80,0.35)"
            strokeWidth={0.8}
          />
          <rect
            x={-width / 2}
            y={-height / 2}
            width={width}
            height={height}
            rx={2}
            ry={2}
            fill="url(#cellSpecular)"
          />
        </g>
      );
    }
  }
  return cells;
}

export default function Page() {
  const cells = useMemo(() => generateSolarCells(7, 18), []);

  return (
    <main className="container">
      <section className="hero">
        <h1 className="title">Solar Flying Wing</h1>
        <p className="subtitle">An elegant flying wing empowered by sunlight</p>
      </section>

      <div className="stage">
        <svg
          className="scene"
          viewBox="0 0 800 400"
          role="img"
          aria-label="Illustration of a solar-powered flying wing gliding through the sky"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9fd3ff" />
              <stop offset="100%" stopColor="#e8f6ff" />
            </linearGradient>

            <linearGradient id="wingBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#454a55" />
              <stop offset="50%" stopColor="#2b2f39" />
              <stop offset="100%" stopColor="#3d4250" />
            </linearGradient>

            <linearGradient id="cellBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a6cff" />
              <stop offset="100%" stopColor="#103a96" />
            </linearGradient>
            <linearGradient id="cellSpecular" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
              <feOffset dx="0" dy="4" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.35" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="sunGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff7ad" />
              <stop offset="100%" stopColor="#ffd08a" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="800" height="400" fill="url(#skyGrad)" />

          {/* Sun */}
          <g opacity="0.9">
            <circle cx="680" cy="80" r="38" fill="url(#sunGlow)" />
            <circle cx="680" cy="80" r="70" fill="none" stroke="#ffd88a" strokeOpacity="0.5" />
            <circle cx="680" cy="80" r="110" fill="none" stroke="#ffe9a8" strokeOpacity="0.35" />
          </g>

          {/* Soft clouds */}
          <g fill="#ffffff" fillOpacity="0.8">
            <ellipse cx="140" cy="90" rx="42" ry="18" />
            <ellipse cx="180" cy="95" rx="30" ry="14" />
            <ellipse cx="165" cy="82" rx="22" ry="12" />

            <ellipse cx="320" cy="60" rx="52" ry="20" fillOpacity="0.7" />
            <ellipse cx="360" cy="64" rx="30" ry="14" fillOpacity="0.7" />

            <ellipse cx="520" cy="120" rx="70" ry="24" fillOpacity="0.6" />
            <ellipse cx="565" cy="125" rx="36" ry="15" fillOpacity="0.6" />
          </g>

          {/* Ground horizon */}
          <rect x="0" y="360" width="800" height="40" fill="#d9f2ff" />

          {/* Flying wing shadow */}
          <ellipse cx="400" cy="340" rx="160" ry="18" fill="#233" opacity="0.12" filter="url(#softShadow)" />

          {/* Flying wing body */}
          <g filter="url(#softShadow)">
            {/* Swept wing planform */}
            <path
              d="M 60 240 C 210 110, 590 110, 740 240 L 400 260 Z"
              fill="url(#wingBody)"
              stroke="#1e2430"
              strokeWidth="2"
            />

            {/* Leading edge highlight */}
            <path
              d="M 70 235 C 215 110, 585 110, 730 235"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="2"
            />

            {/* Centerline and cockpit bump */}
            <path d="M 400 210 C 405 205, 410 205, 420 208" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />

            {/* Solar cells spread across upper surface */}
            {cells}

            {/* Wing tips accents */}
            <circle cx="95" cy="232" r="3" fill="#91ffea" opacity="0.9" />
            <circle cx="705" cy="232" r="3" fill="#91ffea" opacity="0.9" />
          </g>
        </svg>
      </div>

      <footer className="footer">
        Harvesting the sky ? clean, silent, efficient
      </footer>
    </main>
  );
}
