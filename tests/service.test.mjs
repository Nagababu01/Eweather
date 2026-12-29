import test from 'node:test';
import assert from 'node:assert/strict';

import { EmotionalWeatherGenerator, EMOTIONS } from '../js/generator.js';
import { EmotionalWeatherService } from '../js/service.js';
import { EmotionalWeather } from '../js/models.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
}

test('EmotionalWeatherGenerator maps all 10 emotions accurately', () => {
  assert.equal(EMOTIONS.length, 10);
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Happy'), 'Sunny');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Excited'), 'Sunny');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Sad'), 'Rainy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Melancholic'), 'Rainy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Anxious'), 'Stormy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Frustrated'), 'Stormy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Calm'), 'Partly Cloudy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Peaceful'), 'Partly Cloudy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Hopeful'), 'Cloudy');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToWeather('Content'), 'Clear');
});

test('EmotionalWeatherGenerator maps exact hex colors', () => {
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Happy'), '#FFD700');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Sad'), '#4169E1');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Calm'), '#87CEEB');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Anxious'), '#FF6347');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Excited'), '#FF4500');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Peaceful'), '#90EE90');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Frustrated'), '#8B0000');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Hopeful'), '#32CD32');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Melancholic'), '#708090');
  assert.equal(EmotionalWeatherGenerator.mapEmotionToColor('Content'), '#DDA0DD');
});

test('EmotionalWeatherGenerator generates intensity within 1..100 and non-empty advice', () => {
  for (let i = 0; i < 50; i++) {
    const val = EmotionalWeatherGenerator.getRandomIntensity();
    assert.ok(val >= 1 && val <= 100, `Expected 1..100, got ${val}`);
  }
  for (const emotion of EMOTIONS) {
    const advice = EmotionalWeatherGenerator.generateAdvice(emotion);
    assert.ok(advice && advice.length > 10);
  }
});

test('EmotionalWeatherService generates current weather and 7-day forecast', () => {
  const svc = new EmotionalWeatherService({ storage: createMemoryStorage() });
  const current = svc.generateCurrentWeather();
  assert.ok(EMOTIONS.includes(current.emotion));
  assert.ok(current.temperature >= 1 && current.temperature <= 100);
  assert.match(current.color, /^#[0-9A-Fa-f]{6}$/);

  const forecast = svc.generateForecast(new Date('2026-12-29T10:00:00Z'));
  assert.equal(forecast.length, 7);
  assert.equal(forecast[0].day, 'Tue');
  assert.equal(forecast[0].dateLabel, 'Today');
  assert.equal(forecast[1].dateLabel, 'Tomorrow');
  for (const day of forecast) {
    assert.ok(day.intensity >= 1 && day.intensity <= 100);
    assert.ok(day.advice.length > 5);
  }
});

test('EmotionalWeatherService calculates trends matching Java thresholds', () => {
  const svc = new EmotionalWeatherService({ storage: createMemoryStorage() });
  assert.equal(svc.calculateTrend([]), 'Insufficient data');

  const high = [new EmotionalWeather('Happy', 'Sunny', 'Up', 85, '#FFD700')];
  assert.equal(svc.calculateTrend(high), 'Trending positive - High emotional energy!');

  const mid = [new EmotionalWeather('Calm', 'Partly Cloudy', 'Balanced', 60, '#87CEEB')];
  assert.equal(svc.calculateTrend(mid), 'Stable - Balanced emotional state');

  const low = [new EmotionalWeather('Sad', 'Rainy', 'Low', 35, '#4169E1')];
  assert.equal(svc.calculateTrend(low), 'Trending low - Consider self-care activities');
});

test('EmotionalWeatherService persists history and exports CSV', () => {
  const storage = createMemoryStorage();
  const svc = new EmotionalWeatherService({ storage });
  const entry = svc.getWeatherForMood('Peaceful', {
    intensity: 78,
    note: 'Morning walk, felt great',
    activities: ['Nature', 'Meditation'],
  });
  svc.recordWeather(entry);

  const reloaded = new EmotionalWeatherService({ storage });
  assert.equal(reloaded.history.length, 1);
  assert.equal(reloaded.history[0].emotion, 'Peaceful');
  assert.equal(reloaded.getStreakDays(), 1);

  const csv = reloaded.exportHistoryToCSV();
  assert.ok(csv.includes('Peaceful'));
  assert.ok(csv.includes('Morning walk, felt great'));
  assert.ok(csv.includes('Nature; Meditation'));
});
