/**
 * Data models mirroring the Android EmotionalWeatherApp architecture.
 */

export class EmotionalWeather {
  /**
   * @param {string} emotion
   * @param {string} weatherType
   * @param {string} description
   * @param {number} temperature - Emotional intensity (0-100)
   * @param {string} color - Hex UI color code
   * @param {object} [meta]
   * @param {number} [meta.timestamp]
   * @param {string} [meta.note]
   * @param {string[]} [meta.activities]
   * @param {string} [meta.advice]
   * @param {string} [meta.source] - 'generated' | 'checkin'
   */
  constructor(emotion, weatherType, description, temperature, color, meta = {}) {
    this.id = meta.id || `ew_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    this.emotion = emotion;
    this.weatherType = weatherType;
    this.description = description;
    this.temperature = Math.max(1, Math.min(100, Math.round(temperature)));
    this.color = color;
    this.timestamp = meta.timestamp ?? Date.now();
    this.note = meta.note || '';
    this.activities = Array.isArray(meta.activities) ? meta.activities : [];
    this.advice = meta.advice || '';
    this.source = meta.source || 'generated';
  }

  toJSON() {
    return {
      id: this.id,
      emotion: this.emotion,
      weatherType: this.weatherType,
      description: this.description,
      temperature: this.temperature,
      color: this.color,
      timestamp: this.timestamp,
      note: this.note,
      activities: this.activities,
      advice: this.advice,
      source: this.source,
    };
  }

  static fromJSON(obj) {
    return new EmotionalWeather(
      obj.emotion,
      obj.weatherType,
      obj.description,
      obj.temperature,
      obj.color,
      {
        id: obj.id,
        timestamp: obj.timestamp,
        note: obj.note,
        activities: obj.activities,
        advice: obj.advice,
        source: obj.source,
      }
    );
  }
}

export class ForecastDay {
  /**
   * @param {string} day - Short weekday label (Mon..Sun)
   * @param {string} emotion
   * @param {string} weatherType
   * @param {number} intensity - 1-100
   * @param {string} advice
   * @param {object} [meta]
   * @param {string} [meta.color]
   * @param {string} [meta.dateLabel]
   * @param {string} [meta.description]
   */
  constructor(day, emotion, weatherType, intensity, advice, meta = {}) {
    this.day = day;
    this.emotion = emotion;
    this.weatherType = weatherType;
    this.intensity = Math.max(1, Math.min(100, Math.round(intensity)));
    this.advice = advice;
    this.color = meta.color || '#FFD700';
    this.dateLabel = meta.dateLabel || '';
    this.description = meta.description || '';
  }
}
