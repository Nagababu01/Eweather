/**
 * Emotional Weather Web Application Controller
 * Connects models, generator, service, SVG icons, charts, and atmosphere canvas.
 */

import { EMOTIONS, ACTIVITY_TAGS, EmotionalWeatherGenerator } from './generator.js';
import { EmotionalWeatherService } from './service.js';
import { getWeatherIconSVG, UI_ICONS } from './icons.js';
import { renderIntensityGaugeSVG, renderAreaChartSVG, renderDistributionHTML } from './charts.js';
import { AtmosphereCanvas } from './atmosphere.js';

const service = new EmotionalWeatherService();
const atmosphere = new AtmosphereCanvas(document.getElementById('atmosphere-canvas'));

const state = {
  activeTab: 'forecast',
  currentWeather: null,
  forecast: [],
  checkinEmotion: 'Calm',
  checkinIntensity: 65,
  checkinActivities: new Set(),
  historySearch: '',
  historyEmotion: 'all',
  historySource: 'all',
};

/* Helpers */
function hexToRgbTuple(hex = '#FFD700') {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) || 255;
  const g = parseInt(clean.slice(2, 4), 16) || 215;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  return `${r}, ${g}, ${b}`;
}

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRelativeTime(timestamp) {
  const diffSec = Math.round((Date.now() - timestamp) / 1000);
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  const d = new Date(timestamp);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 220ms ease';
    setTimeout(() => toast.remove(), 240);
  }, 2600);
}

/* Theme Management */
function initTheme() {
  const saved = service.loadTheme();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const mode = saved === 'light' || saved === 'dark' ? saved : prefersDark ? 'dark' : 'light';
  applyTheme(mode, false);
}

function applyTheme(mode, persist = true) {
  document.documentElement.setAttribute('data-theme', mode);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = mode === 'dark' ? UI_ICONS.sun : UI_ICONS.moon;
    btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (persist) service.saveTheme(mode);
  if (state.currentWeather) {
    applyAtmosphere(state.currentWeather.emotion);
  }
}

/* Dynamic Atmosphere Theme */
function applyAtmosphere(emotionName) {
  const meta = EmotionalWeatherGenerator.getEmotionMeta(emotionName) || EmotionalWeatherGenerator.getEmotionMeta('Calm');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const [s1, s2, s3] = isDark ? meta.skyDark : meta.skyLight;

  const root = document.documentElement.style;
  root.setProperty('--emotion-color', meta.color);
  root.setProperty('--emotion-accent', meta.accentDark);
  root.setProperty('--emotion-rgb', hexToRgbTuple(meta.color));
  root.setProperty('--sky-1', s1);
  root.setProperty('--sky-2', s2);
  root.setProperty('--sky-3', s3);

  const metaTag = document.getElementById('theme-color-meta');
  if (metaTag) metaTag.setAttribute('content', isDark ? s1 : meta.color);

  const brandMark = document.getElementById('brand-mark');
  if (brandMark) {
    brandMark.innerHTML = getWeatherIconSVG(meta.weatherType, meta.color, 26);
  }

  atmosphere.setAtmosphere(meta.atmosphere, meta.color);
}

/* Navigation / Tabs */
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.view').forEach((el) => {
    el.classList.toggle('is-active', el.id === `view-${tabName}`);
  });
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabName);
  });

  if (tabName === 'history') {
    renderHistoryView();
  } else if (tabName === 'checkin') {
    renderCheckinPreview();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Render Forecast / Hero View */
function renderCurrentWeather() {
  const w = state.currentWeather;
  if (!w) return;
  const meta = EmotionalWeatherGenerator.getEmotionMeta(w.emotion) || EmotionalWeatherGenerator.getEmotionMeta('Calm');
  const band = EmotionalWeatherGenerator.getIntensityBand(w.temperature);

  applyAtmosphere(w.emotion);

  document.getElementById('weather-source-label').textContent =
    w.source === 'checkin' ? 'Logged Check-In' : 'Current Forecast';
  document.getElementById('weather-timestamp').textContent = formatRelativeTime(w.timestamp);
  document.getElementById('weather-hex-badge').textContent = w.color.toUpperCase();
  document.getElementById('hero-icon-stage').innerHTML = getWeatherIconSVG(w.weatherType, w.color, 84);
  document.getElementById('hero-weather-type').textContent = w.weatherType;
  document.getElementById('hero-emotion-title').textContent = w.emotion;
  document.getElementById('hero-description').textContent = w.description;
  document.getElementById('hero-tagline').textContent = meta.tagline;
  document.getElementById('hero-gauge').innerHTML = renderIntensityGaugeSVG(w.temperature, w.color);

  document.getElementById('hero-intensity-band').textContent = band.label;
  document.getElementById('hero-intensity-value').textContent = `${w.temperature}%`;
  const fill = document.getElementById('hero-intensity-fill');
  fill.style.width = `${w.temperature}%`;
  document.getElementById('hero-intensity-track').setAttribute('aria-valuenow', String(w.temperature));

  document.getElementById('hero-advice').textContent = w.advice || meta.advice;
  document.getElementById('hero-breathing').textContent = meta.breathingCue;
  document.getElementById('hero-playlist').textContent = meta.playlistVibe;

  document.getElementById('hero-wellness-list').innerHTML = meta.wellness
    .map(
      (tip) => `
      <div class="wellness-item">
        <span class="wellness-bullet" aria-hidden="true"></span>
        <span>${escapeHTML(tip)}</span>
      </div>
    `
    )
    .join('');

  // Highlight active chip
  document.querySelectorAll('.mood-chip').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.emotion === w.emotion);
  });
}

function renderStatsAndAnalytics() {
  const history = service.history;
  const trendText = service.calculateTrend(history);
  const avg = service.getAverageIntensity(history);
  const dominant = service.getDominantEmotion(history);
  const streak = service.getStreakDays(history);

  document.getElementById('stat-trend').textContent = trendText;
  document.getElementById('stat-trend-hint').textContent =
    history.length === 0
      ? 'Log check-ins to track shifts'
      : `Based on ${history.length} saved reading${history.length === 1 ? '' : 's'}`;
  document.getElementById('stat-avg-intensity').textContent = history.length ? `${avg}%` : '—';
  document.getElementById('stat-dominant').textContent = dominant ? `${dominant.emotion}` : '—';
  document.getElementById('stat-dominant-hint').textContent = dominant
    ? `${dominant.weatherType} · ${dominant.percent}% of log`
    : 'Most frequent emotion';
  document.getElementById('stat-streak').textContent = `${streak} day${streak === 1 ? '' : 's'}`;
  document.getElementById('stat-total-entries').textContent = `${history.length} entr${history.length === 1 ? 'y' : 'ies'} logged`;

  // Forecast area chart
  const fcAvg = state.forecast.length
    ? Math.round(state.forecast.reduce((s, d) => s + d.intensity, 0) / state.forecast.length)
    : 0;
  document.getElementById('forecast-avg-badge').textContent = `Avg ${fcAvg}%`;
  const chartPoints = state.forecast.map((d) => ({
    label: d.day,
    value: d.intensity,
    emotion: d.emotion,
    color: d.color || EmotionalWeatherGenerator.mapEmotionToColor(d.emotion),
  }));
  document.getElementById('forecast-chart').innerHTML = renderAreaChartSVG(
    chartPoints,
    state.currentWeather ? state.currentWeather.color : '#FFD700',
    'forecast'
  );

  // Distribution bars
  document.getElementById('distribution-chart').innerHTML = renderDistributionHTML(
    service.getEmotionDistribution(history)
  );
}

function renderForecastGrid() {
  const grid = document.getElementById('forecast-grid');
  grid.innerHTML = state.forecast
    .map((day, idx) => {
      const color = day.color || EmotionalWeatherGenerator.mapEmotionToColor(day.emotion);
      return `
        <button
          type="button"
          class="forecast-day-card ${idx === 0 ? 'is-today' : ''}"
          style="--day-color:${color}"
          data-forecast-index="${idx}"
          role="listitem"
          aria-label="${day.day} ${day.emotion}, ${day.weatherType}, ${day.intensity}% intensity"
        >
          <span class="fc-day">${escapeHTML(day.day)}</span>
          <span class="fc-date">${escapeHTML(day.dateLabel || '')}</span>
          <div class="fc-icon">${getWeatherIconSVG(day.weatherType, color, 48)}</div>
          <span class="fc-emotion">${escapeHTML(day.emotion)}</span>
          <span class="fc-weather">${escapeHTML(day.weatherType)}</span>
          <div class="fc-bar-wrap">
            <div class="fc-bar-track">
              <div class="fc-bar-fill" style="width:${day.intensity}%"></div>
            </div>
            <span class="fc-intensity">${day.intensity}%</span>
          </div>
          <p class="fc-advice">${escapeHTML(day.advice)}</p>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('.forecast-day-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.forecastIndex);
      openForecastModal(state.forecast[idx]);
    });
  });
}

function renderQuickMoodChips() {
  const wrap = document.getElementById('quick-mood-chips');
  wrap.innerHTML = EMOTIONS.map((emotion) => {
    const color = EmotionalWeatherGenerator.mapEmotionToColor(emotion);
    return `
      <button type="button" class="mood-chip" data-emotion="${emotion}" style="--chip-color:${color}">
        <span class="chip-dot" aria-hidden="true"></span>
        <span>${emotion}</span>
      </button>
    `;
  }).join('');

  wrap.querySelectorAll('.mood-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const emotion = chip.dataset.emotion;
      const weather = service.getWeatherForMood(emotion, { source: 'checkin' });
      state.currentWeather = service.recordWeather(weather);
      renderCurrentWeather();
      renderStatsAndAnalytics();
      showToast(`Sky shifted to ${emotion} (${weather.weatherType})`);
    });
  });
}

/* Modal for Forecast Day Details */
function openForecastModal(day) {
  if (!day) return;
  const meta = EmotionalWeatherGenerator.getEmotionMeta(day.emotion);
  const color = day.color || meta.color;
  const band = EmotionalWeatherGenerator.getIntensityBand(day.intensity);
  const content = document.getElementById('modal-content');

  content.innerHTML = `
    <div class="modal-hero">
      <div class="modal-icon-box" style="background:${color}29; border:1px solid ${color}66">
        ${getWeatherIconSVG(day.weatherType, color, 58)}
      </div>
      <div>
        <p class="hero-weather-type" style="color:${meta.accentDark}">${escapeHTML(day.day)} · ${escapeHTML(day.dateLabel || 'Forecast')}</p>
        <h2 class="modal-title" id="modal-title">${escapeHTML(day.emotion)}</h2>
        <p class="modal-sub">${escapeHTML(day.weatherType)} · ${day.intensity}% (${band.short}) · <span class="mono">${color.toUpperCase()}</span></p>
      </div>
    </div>
    <div class="modal-body">
      <p class="modal-advice">“${escapeHTML(day.advice)}”</p>
      <div class="wellness-grid">
        ${meta.wellness
          .map(
            (tip) => `
          <div class="wellness-item">
            <span class="wellness-bullet" style="background:${color}" aria-hidden="true"></span>
            <span>${escapeHTML(tip)}</span>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="advice-footer">
        <div class="micro-stat">
          <span class="micro-label">Breathing</span>
          <span class="micro-value">${escapeHTML(meta.breathingCue)}</span>
        </div>
        <div class="micro-stat">
          <span class="micro-label">Soundscape</span>
          <span class="micro-value">${escapeHTML(meta.playlistVibe)}</span>
        </div>
      </div>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" id="modal-apply-btn">Set as Current Weather</button>
      <button type="button" class="btn btn-ghost" id="modal-checkin-btn">Log With Note</button>
    </div>
  `;

  document.getElementById('day-modal').hidden = false;

  document.getElementById('modal-apply-btn').addEventListener('click', () => {
    const applied = service.getWeatherForMood(day.emotion, {
      intensity: day.intensity,
      source: 'checkin',
      note: `Adopted from ${day.day} forecast`,
    });
    state.currentWeather = service.recordWeather(applied);
    renderCurrentWeather();
    renderStatsAndAnalytics();
    closeModal();
    showToast(`Applied ${day.day}'s ${day.emotion} weather`);
  });

  document.getElementById('modal-checkin-btn').addEventListener('click', () => {
    state.checkinEmotion = day.emotion;
    state.checkinIntensity = day.intensity;
    syncCheckinControls();
    closeModal();
    switchTab('checkin');
  });
}

function closeModal() {
  document.getElementById('day-modal').hidden = true;
}

/* Check-In View */
function initCheckinView() {
  const emotionGrid = document.getElementById('checkin-emotion-grid');
  emotionGrid.innerHTML = EMOTIONS.map((emotion) => {
    const meta = EmotionalWeatherGenerator.getEmotionMeta(emotion);
    return `
      <button
        type="button"
        class="emotion-tile"
        data-checkin-emotion="${emotion}"
        style="--tile-color:${meta.color}"
        role="radio"
        aria-checked="false"
      >
        ${getWeatherIconSVG(meta.weatherType, meta.color, 38)}
        <span>${emotion}</span>
        <span class="tile-wx">${meta.weatherType}</span>
      </button>
    `;
  }).join('');

  emotionGrid.querySelectorAll('.emotion-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      state.checkinEmotion = tile.dataset.checkinEmotion;
      syncCheckinControls();
    });
  });

  const tagsWrap = document.getElementById('checkin-activity-tags');
  tagsWrap.innerHTML = ACTIVITY_TAGS.map(
    (tag) => `<button type="button" class="tag-pill" data-activity="${tag}">${tag}</button>`
  ).join('');

  tagsWrap.querySelectorAll('.tag-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const act = pill.dataset.activity;
      if (state.checkinActivities.has(act)) {
        state.checkinActivities.delete(act);
        pill.classList.remove('is-selected');
      } else {
        state.checkinActivities.add(act);
        pill.classList.add('is-selected');
      }
    });
  });

  const slider = document.getElementById('checkin-intensity');
  slider.addEventListener('input', () => {
    state.checkinIntensity = Number(slider.value);
    renderCheckinPreview();
  });

  const noteInput = document.getElementById('checkin-note');
  noteInput.addEventListener('input', () => {
    document.getElementById('note-char-count').textContent = String(noteInput.value.length);
  });

  document.getElementById('checkin-random-btn').addEventListener('click', () => {
    state.checkinEmotion = EmotionalWeatherGenerator.getRandomEmotion();
    state.checkinIntensity = EmotionalWeatherGenerator.getRandomIntensity();
    syncCheckinControls();
  });

  document.getElementById('checkin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const note = noteInput.value.trim();
    const weather = service.getWeatherForMood(state.checkinEmotion, {
      intensity: state.checkinIntensity,
      note,
      activities: Array.from(state.checkinActivities),
      source: 'checkin',
    });
    state.currentWeather = service.recordWeather(weather);

    // Reset optional inputs
    noteInput.value = '';
    document.getElementById('note-char-count').textContent = '0';
    state.checkinActivities.clear();
    tagsWrap.querySelectorAll('.tag-pill').forEach((p) => p.classList.remove('is-selected'));

    renderCurrentWeather();
    renderStatsAndAnalytics();
    renderHistoryView();
    switchTab('forecast');
    showToast(`Saved ${weather.emotion} check-in (${weather.temperature}%)`);
  });

  syncCheckinControls();
}

function syncCheckinControls() {
  document.querySelectorAll('.emotion-tile').forEach((tile) => {
    const selected = tile.dataset.checkinEmotion === state.checkinEmotion;
    tile.classList.toggle('is-selected', selected);
    tile.setAttribute('aria-checked', String(selected));
  });
  const slider = document.getElementById('checkin-intensity');
  if (slider) slider.value = String(state.checkinIntensity);
  renderCheckinPreview();
}

function renderCheckinPreview() {
  const meta = EmotionalWeatherGenerator.getEmotionMeta(state.checkinEmotion);
  const band = EmotionalWeatherGenerator.getIntensityBand(state.checkinIntensity);

  document.getElementById('checkin-intensity-val').textContent = `${state.checkinIntensity}%`;
  document.getElementById('checkin-intensity-band').textContent = band.short;

  document.getElementById('preview-icon').innerHTML = getWeatherIconSVG(meta.weatherType, meta.color, 68);
  document.getElementById('preview-weather').textContent = meta.weatherType;
  document.getElementById('preview-emotion').textContent = meta.emotion;
  document.getElementById('preview-desc').textContent = meta.description;
  document.getElementById('preview-advice').textContent = meta.advice;
  document.getElementById('preview-swatch').style.background = meta.color;
  document.getElementById('preview-hex').textContent = meta.color.toUpperCase();
}

/* History View */
function initHistoryView() {
  const select = document.getElementById('history-emotion-filter');
  select.innerHTML =
    `<option value="all">All Emotions</option>` +
    EMOTIONS.map((e) => `<option value="${e}">${e}</option>`).join('');

  select.addEventListener('change', () => {
    state.historyEmotion = select.value;
    renderHistoryView();
  });

  const sourceSelect = document.getElementById('history-source-filter');
  sourceSelect.addEventListener('change', () => {
    state.historySource = sourceSelect.value;
    renderHistoryView();
  });

  const search = document.getElementById('history-search');
  search.addEventListener('input', () => {
    state.historySearch = search.value.trim().toLowerCase();
    renderHistoryView();
  });

  document.getElementById('export-csv-btn').addEventListener('click', () => {
    if (service.history.length === 0) {
      showToast('No entries to export yet');
      return;
    }
    const csv = service.exportHistoryToCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `emotional-weather-history-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Exported emotional history CSV');
  });

  document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (service.history.length === 0) return;
    if (window.confirm('Clear all saved emotional weather history entries?')) {
      service.clearHistory();
      renderStatsAndAnalytics();
      renderHistoryView();
      showToast('History cleared');
    }
  });
}

function renderHistoryView() {
  const all = service.history;
  const filtered = all.filter((item) => {
    if (state.historyEmotion !== 'all' && item.emotion !== state.historyEmotion) return false;
    if (state.historySource !== 'all' && item.source !== state.historySource) return false;
    if (state.historySearch) {
      const hay = `${item.emotion} ${item.weatherType} ${item.note || ''} ${(item.activities || []).join(' ')}`.toLowerCase();
      if (!hay.includes(state.historySearch)) return false;
    }
    return true;
  });

  document.getElementById('history-count-pill').textContent = `${filtered.length} entr${filtered.length === 1 ? 'y' : 'ies'}`;
  document.getElementById('history-trend-summary').textContent = service.calculateTrend(filtered);

  // Recent 12 chronological points for chart
  const recent = filtered.slice(0, 12).reverse();
  const points = recent.map((item) => ({
    label: new Date(item.timestamp).toLocaleDateString([], { month: 'numeric', day: 'numeric' }),
    value: item.temperature,
    emotion: item.emotion,
    color: item.color,
  }));
  document.getElementById('history-chart').innerHTML = renderAreaChartSVG(
    points,
    state.currentWeather ? state.currentWeather.color : '#FFD700',
    'history'
  );

  const listEl = document.getElementById('history-list');
  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="glass-card empty-state">
        <h3>${all.length === 0 ? 'Your emotional sky log is empty' : 'No matching entries found'}</h3>
        <p>${
          all.length === 0
            ? 'Complete a mood check-in or refresh your forecast to start building your timeline.'
            : 'Try clearing your search or adjusting the filters above.'
        }</p>
        ${all.length === 0 ? `<button type="button" class="btn btn-primary" id="empty-checkin-btn">Log First Check-In</button>` : ''}
      </div>
    `;
    const cta = document.getElementById('empty-checkin-btn');
    if (cta) cta.addEventListener('click', () => switchTab('checkin'));
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const dateStr = new Date(item.timestamp).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      const tags = (item.activities || [])
        .map((t) => `<span class="history-tag">${escapeHTML(t)}</span>`)
        .join('');
      return `
        <article class="glass-card history-item" style="--item-color:${item.color}">
          <div>${getWeatherIconSVG(item.weatherType, item.color, 46)}</div>
          <div class="history-item-main">
            <div class="history-item-head">
              <span class="history-item-emotion">${escapeHTML(item.emotion)}</span>
              <span class="history-item-wx">${escapeHTML(item.weatherType)}</span>
              <span class="source-badge ${item.source === 'checkin' ? 'is-checkin' : ''}">${
                item.source === 'checkin' ? 'Check-In' : 'Forecast'
              }</span>
            </div>
            <p class="history-note">${escapeHTML(item.note || item.advice || item.description)}</p>
            ${tags ? `<div class="history-tags">${tags}</div>` : ''}
          </div>
          <div class="history-item-meta">
            <span class="history-intensity mono">${item.temperature}%</span>
            <span class="history-time">${escapeHTML(dateStr)}</span>
            <div class="history-actions">
              <button type="button" class="icon-btn delete-entry-btn" data-delete-id="${escapeHTML(item.id)}" aria-label="Delete entry" title="Delete entry">
                ${UI_ICONS.trash}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  listEl.querySelectorAll('.delete-entry-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      service.deleteHistoryEntry(btn.dataset.deleteId);
      renderStatsAndAnalytics();
      renderHistoryView();
      showToast('Entry removed');
    });
  });
}

/* Emotions Atlas View */
function renderAtlasView() {
  const grid = document.getElementById('atlas-grid');
  grid.innerHTML = EmotionalWeatherGenerator.getAllEmotions()
    .map(
      (item) => `
      <button type="button" class="atlas-card" style="--atlas-color:${item.color}" data-atlas-emotion="${item.emotion}">
        <div class="atlas-top">
          <div>
            <h2 class="atlas-name">${escapeHTML(item.emotion)}</h2>
            <span class="atlas-wx">${escapeHTML(item.weatherType)}</span>
          </div>
          ${getWeatherIconSVG(item.weatherType, item.color, 48)}
        </div>
        <p class="atlas-advice">${escapeHTML(item.advice)}</p>
        <div class="atlas-footer">
          <span class="hex-badge" style="--emotion-color:${item.color}">${item.color.toUpperCase()}</span>
          <span class="atlas-cta">Preview sky →</span>
        </div>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.atlas-card').forEach((card) => {
    card.addEventListener('click', () => {
      const emotion = card.dataset.atlasEmotion;
      const weather = service.getWeatherForMood(emotion, { source: 'checkin' });
      state.currentWeather = service.recordWeather(weather);
      renderCurrentWeather();
      renderStatsAndAnalytics();
      switchTab('forecast');
      showToast(`Previewing ${emotion} (${weather.weatherType})`);
    });
  });
}

/* Actions */
function refreshAll() {
  const btn = document.getElementById('refresh-btn');
  btn.classList.add('is-spinning');
  setTimeout(() => btn.classList.remove('is-spinning'), 560);

  const weather = service.generateCurrentWeather();
  state.currentWeather = service.recordWeather(weather);
  state.forecast = service.generateForecast();
  service.saveForecast(state.forecast);

  renderCurrentWeather();
  renderForecastGrid();
  renderStatsAndAnalytics();
  if (state.activeTab === 'history') renderHistoryView();
  showToast(`Forecast updated — ${weather.emotion} (${weather.weatherType})`);
}

function regenerateWeekOnly() {
  state.forecast = service.generateForecast();
  service.saveForecast(state.forecast);
  renderForecastGrid();
  renderStatsAndAnalytics();
  showToast('7-day emotional forecast regenerated');
}

async function shareCurrentSummary() {
  if (!state.currentWeather) return;
  const w = state.currentWeather;
  const summary = `My Emotional Weather: ${w.emotion} (${w.weatherType}) at ${w.temperature}% intensity — "${w.advice || w.description}"`;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(summary);
      showToast('Emotional weather summary copied!');
    } else {
      window.prompt('Copy your emotional weather summary:', summary);
    }
  } catch {
    showToast('Unable to copy automatically');
  }
}

/* Bootstrap */
function initIcons() {
  document.getElementById('refresh-icon').innerHTML = UI_ICONS.refresh;
  document.getElementById('share-btn').innerHTML = UI_ICONS.share;
  document.getElementById('advice-sparkle').innerHTML = UI_ICONS.sparkles;
  document.getElementById('export-icon').innerHTML = UI_ICONS.download;
  document.getElementById('clear-icon').innerHTML = UI_ICONS.trash;
  document.getElementById('search-icon').innerHTML = UI_ICONS.search;
  document.getElementById('modal-close-btn').innerHTML = UI_ICONS.close;
}

function bindEvents() {
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-go-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
  });

  document.querySelector('[data-nav="forecast"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('forecast');
  });

  document.getElementById('refresh-btn').addEventListener('click', refreshAll);
  document.getElementById('regen-forecast-btn').addEventListener('click', regenerateWeekOnly);
  document.getElementById('share-btn').addEventListener('click', shareCurrentSummary);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    applyTheme(curr === 'dark' ? 'light' : 'dark', true);
  });

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('day-modal').addEventListener('click', (e) => {
    if (e.target.id === 'day-modal') closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('day-modal').hidden) {
      closeModal();
    }
  });
}

function boot() {
  initIcons();
  initTheme();
  renderQuickMoodChips();
  initCheckinView();
  initHistoryView();
  renderAtlasView();
  bindEvents();

  // Restore saved state or seed fresh initial reading + week forecast
  const savedCurrent = service.loadCurrent();
  const savedForecast = service.loadForecast();

  if (savedCurrent) {
    state.currentWeather = savedCurrent;
  } else {
    state.currentWeather = service.recordWeather(service.generateCurrentWeather());
  }

  if (savedForecast) {
    state.forecast = savedForecast;
  } else {
    state.forecast = service.generateForecast();
    service.saveForecast(state.forecast);
  }

  renderCurrentWeather();
  renderForecastGrid();
  renderStatsAndAnalytics();
}

boot();
