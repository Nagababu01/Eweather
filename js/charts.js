/**
 * Zero-dependency responsive SVG chart builders.
 */

export function renderIntensityGaugeSVG(value = 50, color = '#FFD700') {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const r = 46;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);

  return `
    <svg class="gauge-svg" viewBox="0 0 120 120" role="img" aria-label="Emotional intensity ${clamped} percent">
      <circle class="gauge-track" cx="60" cy="60" r="${r}" fill="none" stroke-width="10"/>
      <circle
        class="gauge-progress"
        cx="60" cy="60" r="${r}"
        fill="none"
        stroke="${color}"
        stroke-width="10"
        stroke-linecap="round"
        stroke-dasharray="${c.toFixed(2)}"
        stroke-dashoffset="${offset.toFixed(2)}"
        transform="rotate(-90 60 60)"
      />
      <text class="gauge-value" x="60" y="59" text-anchor="middle" dominant-baseline="middle">${clamped}%</text>
      <text class="gauge-sub" x="60" y="77" text-anchor="middle">Intensity</text>
    </svg>
  `;
}

export function renderAreaChartSVG(points = [], accentColor = '#FFD700', chartId = 'area') {
  if (!points || points.length === 0) {
    return `<div class="chart-empty">No emotional weather points logged yet.</div>`;
  }

  const width = 620;
  const height = 220;
  const pad = { top: 26, right: 24, bottom: 32, left: 36 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const stepX = points.length > 1 ? plotW / (points.length - 1) : 0;
  const coords = points.map((pt, i) => {
    const x = points.length > 1 ? pad.left + i * stepX : pad.left + plotW / 2;
    const y = pad.top + plotH - (Math.max(0, Math.min(100, pt.value)) / 100) * plotH;
    return { x, y, ...pt };
  });

  // Smooth cubic bezier path
  let linePath = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    linePath += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;

  const gridTicks = [0, 50, 100];
  const gridSVG = gridTicks
    .map((val) => {
      const y = pad.top + plotH - (val / 100) * plotH;
      return `
        <line class="chart-grid-line" x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}"/>
        <text class="chart-axis-text" x="${pad.left - 8}" y="${y + 4}" text-anchor="end">${val}%</text>
      `;
    })
    .join('');

  const showEvery = coords.length > 10 ? Math.ceil(coords.length / 8) : 1;

  const dotsSVG = coords
    .map((pt, i) => {
      const showLabel = i % showEvery === 0 || i === coords.length - 1;
      const dotColor = pt.color || accentColor;
      return `
        <g>
          <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="5.5" fill="${dotColor}" stroke="#FFFFFF" stroke-width="2">
            <title>${pt.label}: ${pt.emotion || ''} (${pt.value}%)</title>
          </circle>
          ${showLabel ? `<text class="chart-value-label" x="${pt.x.toFixed(1)}" y="${(pt.y - 12).toFixed(1)}" text-anchor="middle">${pt.value}%</text>` : ''}
          ${showLabel ? `<text class="chart-axis-text" x="${pt.x.toFixed(1)}" y="${height - 10}" text-anchor="middle">${pt.label}</text>` : ''}
        </g>
      `;
    })
    .join('');

  return `
    <svg class="area-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Intensity line chart">
      <defs>
        <linearGradient id="grad-${chartId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      ${gridSVG}
      <path d="${areaPath}" fill="url(#grad-${chartId})"/>
      <path d="${linePath}" fill="none" stroke="${accentColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${dotsSVG}
    </svg>
  `;
}

export function renderDistributionHTML(distribution = []) {
  if (!distribution || distribution.length === 0) {
    return `<div class="chart-empty">Log a few moods or click Refresh to see your emotion spectrum.</div>`;
  }

  return distribution
    .slice(0, 6)
    .map(
      (item) => `
      <div class="dist-row">
        <span class="dist-label">
          <span class="dist-dot" style="background:${item.color}"></span>
          <span>${item.emotion}</span>
        </span>
        <div class="dist-track" title="${item.emotion}: ${item.count} (${item.percent}%)">
          <div class="dist-fill" style="width:${Math.max(4, item.percent)}%; background:${item.color}"></div>
        </div>
        <span class="dist-count">${item.percent}%</span>
      </div>
    `
    )
    .join('');
}
