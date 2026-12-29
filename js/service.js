/**
 * EmotionalWeatherService - Core business logic mirroring the Java service,
 * with localStorage persistence, analytics, streak tracking, and CSV export.
 */

import { EmotionalWeather, ForecastDay } from './models.js';
import { EmotionalWeatherGenerator } from './generator.js';

const STORAGE_KEYS = {
  HISTORY: 'eweather_history_v1',
  CURRENT: 'eweather_current_v1',
  FORECAST: 'eweather_forecast_v1',
  THEME: 'eweather_theme_v1',
};

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function safeStorage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    return null;
  }
  return null;
}

export class EmotionalWeatherService {
  constructor(options = {}) {
    this.storage = options.storage ?? safeStorage();
    this.history = this.loadHistory();
  }

  /**
   * Generate current emotional weather (mirrors Java service)
   */
  generateCurrentWeather() {
    const emotion = EmotionalWeatherGenerator.getRandomEmotion();
    const weatherType = EmotionalWeatherGenerator.mapEmotionToWeather(emotion);
    const color = EmotionalWeatherGenerator.mapEmotionToColor(emotion);
    const description = EmotionalWeatherGenerator.getDescriptionForEmotion(emotion);
    const advice = EmotionalWeatherGenerator.generateAdvice(emotion);
    const temperature = EmotionalWeatherGenerator.getRandomIntensity();

    return new EmotionalWeather(emotion, weatherType, description, temperature, color, {
      advice,
      source: 'generated',
    });
  }

  /**
   * Generate forecast for next 7 days (exact day rotation logic from Java)
   */
  generateForecast(baseDate = new Date()) {
    const forecast = [];
    const startIdx = (baseDate.getDay() + 6) % 7; // Mon=0 ... Sun=6

    for (let i = 0; i < 7; i++) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() + i);
      const day = DAYS_OF_WEEK[(startIdx + i) % 7];
      const dateLabel =
        i === 0
          ? 'Today'
          : i === 1
            ? 'Tomorrow'
            : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      const emotion = EmotionalWeatherGenerator.getRandomEmotion();
      const weatherType = EmotionalWeatherGenerator.mapEmotionToWeather(emotion);
      const intensity = EmotionalWeatherGenerator.getRandomIntensity();
      const advice = EmotionalWeatherGenerator.generateAdvice(emotion);
      const color = EmotionalWeatherGenerator.mapEmotionToColor(emotion);
      const description = EmotionalWeatherGenerator.getDescriptionForEmotion(emotion);

      forecast.push(
        new ForecastDay(day, emotion, weatherType, intensity, advice, {
          color,
          dateLabel,
          description,
        })
      );
    }

    return forecast;
  }

  /**
   * Get emotional weather based on user mood input
   */
  getWeatherForMood(userMood, options = {}) {
    const weatherType = EmotionalWeatherGenerator.mapEmotionToWeather(userMood);
    const color = EmotionalWeatherGenerator.mapEmotionToColor(userMood);
    const advice = EmotionalWeatherGenerator.generateAdvice(userMood);
    const description = EmotionalWeatherGenerator.getDescriptionForEmotion(userMood);
    const intensity =
      typeof options.intensity === 'number'
        ? options.intensity
        : EmotionalWeatherGenerator.getRandomIntensity();

    return new EmotionalWeather(userMood, weatherType, description, intensity, color, {
      advice,
      note: options.note || '',
      activities: options.activities || [],
      timestamp: options.timestamp ?? Date.now(),
      source: options.source || 'checkin',
    });
  }

  /**
   * Calculate emotional weather trend (exact thresholds from Java service)
   */
  calculateTrend(history = this.history) {
    if (!history || history.length === 0) {
      return 'Insufficient data';
    }

    const total = history.reduce((sum, item) => sum + (Number(item.temperature) || 0), 0);
    const averageIntensity = total / history.length;

    if (averageIntensity > 70) {
      return 'Trending positive - High emotional energy!';
    }
    if (averageIntensity > 50) {
      return 'Stable - Balanced emotional state';
    }
    return 'Trending low - Consider self-care activities';
  }

  getAverageIntensity(history = this.history) {
    if (!history || history.length === 0) return 0;
    const total = history.reduce((sum, item) => sum + (Number(item.temperature) || 0), 0);
    return Math.round(total / history.length);
  }

  getEmotionDistribution(history = this.history) {
    const counts = new Map();
    for (const item of history) {
      counts.set(item.emotion, (counts.get(item.emotion) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([emotion, count]) => ({
        emotion,
        count,
        percent: history.length ? Math.round((count / history.length) * 100) : 0,
        color: EmotionalWeatherGenerator.mapEmotionToColor(emotion),
        weatherType: EmotionalWeatherGenerator.mapEmotionToWeather(emotion),
      }))
      .sort((a, b) => b.count - a.count);
  }

  getDominantEmotion(history = this.history) {
    const dist = this.getEmotionDistribution(history);
    return dist.length > 0 ? dist[0] : null;
  }

  getStreakDays(history = this.history) {
    if (!history || history.length === 0) return 0;
    const uniqueDays = new Set(
      history.map((item) => {
        const d = new Date(item.timestamp);
        return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      })
    );
    let streak = 0;
    const cursor = new Date();
    while (true) {
      const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
      if (uniqueDays.has(key)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  recordWeather(weather) {
    const entry = weather instanceof EmotionalWeather ? weather : EmotionalWeather.fromJSON(weather);
    this.history.unshift(entry);
    // Keep up to 120 recent entries
    if (this.history.length > 120) {
      this.history = this.history.slice(0, 120);
    }
    this.saveHistory();
    this.saveCurrent(entry);
    return entry;
  }

  deleteHistoryEntry(id) {
    this.history = this.history.filter((entry) => entry.id !== id);
    this.saveHistory();
  }

  clearHistory() {
    this.history = [];
    this.saveHistory();
  }

  exportHistoryToCSV(history = this.history) {
    const headers = ['Date', 'Time', 'Emotion', 'Weather', 'Intensity (%)', 'Color', 'Activities', 'Note', 'Advice', 'Source'];
    const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = history.map((item) => {
      const d = new Date(item.timestamp);
      return [
        d.toLocaleDateString(),
        d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        item.emotion,
        item.weatherType,
        item.temperature,
        item.color,
        (item.activities || []).join('; '),
        item.note || '',
        item.advice || EmotionalWeatherGenerator.generateAdvice(item.emotion),
        item.source || 'generated',
      ]
        .map(escape)
        .join(',');
    });
    return [headers.map(escape).join(','), ...rows].join('\n');
  }

  loadHistory() {
    if (!this.storage) return [];
    try {
      const raw = this.storage.getItem(STORAGE_KEYS.HISTORY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map((o) => EmotionalWeather.fromJSON(o)) : [];
    } catch {
      return [];
    }
  }

  saveHistory() {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(this.history.map((e) => e.toJSON())));
    } catch {
      // Ignore quota errors
    }
  }

  loadCurrent() {
    if (!this.storage) return null;
    try {
      const raw = this.storage.getItem(STORAGE_KEYS.CURRENT);
      return raw ? EmotionalWeather.fromJSON(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  }

  saveCurrent(weather) {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEYS.CURRENT, JSON.stringify(weather.toJSON()));
    } catch {
      // Ignore quota errors
    }
  }

  loadForecast() {
    if (!this.storage) return null;
    try {
      const raw = this.storage.getItem(STORAGE_KEYS.FORECAST);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length === 7 ? parsed : null;
    } catch {
      return null;
    }
  }

  saveForecast(forecast) {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEYS.FORECAST, JSON.stringify(forecast));
    } catch {
      // Ignore quota errors
    }
  }

  loadTheme() {
    if (!this.storage) return 'auto';
    return this.storage.getItem(STORAGE_KEYS.THEME) || 'auto';
  }

  saveTheme(theme) {
    if (!this.storage) return;
    this.storage.setItem(STORAGE_KEYS.THEME, theme);
  }
}
