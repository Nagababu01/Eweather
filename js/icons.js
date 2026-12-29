/**
 * Crisp animated SVG weather icons & UI icons.
 */

let iconUid = 0;

export function getWeatherIconSVG(weatherType = 'Sunny', color = '#FFD700', size = 64) {
  const uid = ++iconUid;
  const type = weatherType.toLowerCase();
  const s = `width="${size}" height="${size}" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"`;

  if (type === 'sunny') {
    return `<svg ${s} class="wx-svg wx-sunny" aria-hidden="true">
      <defs>
        <radialGradient id="sunGlow-${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="url(#sunGlow-${uid})"/>
      <g class="wx-spin" stroke="${color}" stroke-width="3.5" stroke-linecap="round">
        <line x1="40" y1="8" x2="40" y2="15"/>
        <line x1="40" y1="65" x2="40" y2="72"/>
        <line x1="8" y1="40" x2="15" y2="40"/>
        <line x1="65" y1="40" x2="72" y2="40"/>
        <line x1="17.4" y1="17.4" x2="22.3" y2="22.3"/>
        <line x1="57.7" y1="57.7" x2="62.6" y2="62.6"/>
        <line x1="62.6" y1="17.4" x2="57.7" y2="22.3"/>
        <line x1="22.3" y1="57.7" x2="17.4" y2="62.6"/>
      </g>
      <circle cx="40" cy="40" r="17" fill="${color}"/>
      <circle cx="34" cy="34" r="5" fill="#FFFFFF" fill-opacity="0.35"/>
    </svg>`;
  }

  if (type === 'rainy' || type === 'misty') {
    return `<svg ${s} class="wx-svg wx-rainy" aria-hidden="true">
      <path class="wx-float" d="M23 44h35a12 12 0 0 0 1-23.9A16 16 0 0 0 28 18a13 13 0 0 0-5 26Z" fill="${color}" fill-opacity="0.9"/>
      <path class="wx-float" d="M25 41h31a9.5 9.5 0 0 0 .8-19 13 13 0 0 0-24.5-1.5A10.5 10.5 0 0 0 25 41Z" fill="#FFFFFF" fill-opacity="0.22"/>
      <g stroke="${color}" stroke-width="3.2" stroke-linecap="round">
        <line class="wx-drop wx-drop-1" x1="28" y1="51" x2="24" y2="61"/>
        <line class="wx-drop wx-drop-2" x1="40" y1="53" x2="36" y2="64"/>
        <line class="wx-drop wx-drop-3" x1="52" y1="51" x2="48" y2="61"/>
      </g>
    </svg>`;
  }

  if (type === 'stormy') {
    return `<svg ${s} class="wx-svg wx-stormy" aria-hidden="true">
      <path class="wx-float" d="M22 43h37a12 12 0 0 0 1-23.9A16 16 0 0 0 29 17a13 13 0 0 0-7 26Z" fill="${color}" fill-opacity="0.92"/>
      <path class="wx-bolt" d="M42 41L33 56h8l-3 14 13-18h-8l4-11h-5Z" fill="#FFD166" stroke="#FFFFFF" stroke-width="1" stroke-linejoin="round"/>
      <g stroke="${color}" stroke-opacity="0.7" stroke-width="2.6" stroke-linecap="round">
        <line class="wx-drop wx-drop-1" x1="24" y1="50" x2="20" y2="59"/>
        <line class="wx-drop wx-drop-3" x1="56" y1="50" x2="52" y2="59"/>
      </g>
    </svg>`;
  }

  if (type === 'partly cloudy') {
    return `<svg ${s} class="wx-svg wx-partly" aria-hidden="true">
      <g class="wx-pulse">
        <circle cx="51" cy="27" r="12" fill="#FFD700"/>
        <circle cx="51" cy="27" r="18" fill="#FFD700" fill-opacity="0.18"/>
      </g>
      <path class="wx-float" d="M19 56h35a11 11 0 0 0 1.2-21.9A15 15 0 0 0 26.5 31a12.5 12.5 0 0 0-7.5 25Z" fill="${color}"/>
      <path class="wx-float" d="M22 52h29a8.5 8.5 0 0 0 .9-17A12 12 0 0 0 29 33a10 10 0 0 0-7 19Z" fill="#FFFFFF" fill-opacity="0.28"/>
    </svg>`;
  }

  if (type === 'cloudy' || type === 'foggy') {
    return `<svg ${s} class="wx-svg wx-cloudy" aria-hidden="true">
      <path class="wx-float-slow" d="M28 42h31a10 10 0 0 0 .8-19.9A13 13 0 0 0 35 20a11 11 0 0 0-7 22Z" fill="${color}" fill-opacity="0.5"/>
      <path class="wx-float" d="M18 55h37a11.5 11.5 0 0 0 1-22.9A15 15 0 0 0 27 30a12.5 12.5 0 0 0-9 25Z" fill="${color}"/>
      <path class="wx-float" d="M22 51h29a8.5 8.5 0 0 0 .7-17A11.5 11.5 0 0 0 29 33a9.5 9.5 0 0 0-7 18Z" fill="#FFFFFF" fill-opacity="0.25"/>
    </svg>`;
  }

  // Clear (default for Content and anything else)
  return `<svg ${s} class="wx-svg wx-clear" aria-hidden="true">
    <defs>
      <radialGradient id="clearGlow-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="url(#clearGlow-${uid})"/>
    <path class="wx-float-slow" d="M46 18a19 19 0 1 0 15 30A15 15 0 1 1 46 18Z" fill="${color}"/>
    <circle class="wx-twinkle" cx="22" cy="24" r="2.6" fill="${color}"/>
    <circle class="wx-twinkle wx-twinkle-2" cx="60" cy="24" r="2" fill="${color}"/>
    <path class="wx-twinkle wx-twinkle-3" d="M56 38l1.2 3.2L60.4 42.4l-3.2 1.2L56 46.8l-1.2-3.2-3.2-1.2 3.2-1.2L56 38Z" fill="#FFFFFF"/>
  </svg>`;
}

export const UI_ICONS = {
  refresh: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  share: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  download: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  plus: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  sparkles: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
};
