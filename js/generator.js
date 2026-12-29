/**
 * EmotionalWeatherGenerator - JS port of the Java utility class,
 * enriched with atmosphere palettes and wellness recommendations.
 */

export const EMOTIONS = [
  'Happy',
  'Sad',
  'Calm',
  'Anxious',
  'Excited',
  'Peaceful',
  'Frustrated',
  'Hopeful',
  'Melancholic',
  'Content',
];

export const WEATHER_TYPES = [
  'Sunny',
  'Rainy',
  'Stormy',
  'Cloudy',
  'Partly Cloudy',
  'Misty',
  'Foggy',
  'Windy',
  'Snowy',
];

export const COLORS = [
  '#FFD700',
  '#4169E1',
  '#708090',
  '#FF6347',
  '#32CD32',
  '#87CEEB',
  '#FF4500',
  '#90EE90',
  '#DDA0DD',
  '#FFA500',
];

export const DESCRIPTIONS = [
  'Your emotional climate is uplifting',
  'Prepare for an emotional drizzle',
  'Expect emotional storms ahead',
  'Overcast feelings, but clarity incoming',
  'A burst of joy is forecast',
  'Calm emotional seas',
  'Turbulent times are near',
  'Peaceful skies are ahead',
  'Mixed emotions are on the horizon',
  'Clear emotional weather',
];

export const EMOTION_CATALOG = {
  Happy: {
    emotion: 'Happy',
    weatherType: 'Sunny',
    color: '#FFD700',
    accentDark: '#E6A800',
    skyLight: ['#FFF4C2', '#FFE082', '#F8FAFC'],
    skyDark: ['#2C2208', '#1D1A12', '#0E1117'],
    atmosphere: 'sunny',
    description: 'Your emotional climate is uplifting',
    advice: 'Share your joy with others and spread positivity!',
    wellness: ['Write down 3 things going well', 'Send a kind note to a friend', 'Take a sunny walk outside'],
    playlistVibe: 'Warm Acoustic & Indie Pop',
    breathingCue: '4-4 Energizing Box Breath',
    tagline: 'Bright skies & warm radiance',
  },
  Sad: {
    emotion: 'Sad',
    weatherType: 'Rainy',
    color: '#4169E1',
    accentDark: '#2E4FB3',
    skyLight: ['#DCE6FA', '#C7D7F5', '#F1F5FB'],
    skyDark: ['#101C3B', '#0E1529', '#0B0F1A'],
    atmosphere: 'rainy',
    description: 'Prepare for an emotional drizzle',
    advice: 'Reach out to a friend or engage in self-care activities.',
    wellness: ['Have a warm cup of tea', 'Call someone you trust', 'Give yourself permission to rest'],
    playlistVibe: 'Gentle Piano & Ambient Rain',
    breathingCue: '4-7-8 Soothing Exhale',
    tagline: 'Soft rain that clears the air',
  },
  Calm: {
    emotion: 'Calm',
    weatherType: 'Partly Cloudy',
    color: '#87CEEB',
    accentDark: '#2D8FB8',
    skyLight: ['#DCF2FC', '#CBEAF8', '#F4F9FC'],
    skyDark: ['#0F2533', '#0D1B26', '#0A1018'],
    atmosphere: 'partly-cloudy',
    description: 'Calm emotional seas',
    advice: 'Perfect time to tackle important tasks.',
    wellness: ['Tackle one deep-focus priority', 'Stretch shoulders & neck', 'Enjoy steady hydration'],
    playlistVibe: 'Lo-Fi Beats & Soft Rhodes',
    breathingCue: '5-5 Coherent Breathing',
    tagline: 'Balanced horizons & clear focus',
  },
  Anxious: {
    emotion: 'Anxious',
    weatherType: 'Stormy',
    color: '#FF6347',
    accentDark: '#D9432B',
    skyLight: ['#FFE1DA', '#FFD0C5', '#F9F3F2'],
    skyDark: ['#331410', '#1E1112', '#0E0F14'],
    atmosphere: 'stormy',
    description: 'Expect emotional storms ahead',
    advice: 'Practice deep breathing exercises and mindfulness.',
    wellness: ['Try the 5-4-3-2-1 grounding method', 'Step away from news & feeds', 'Slow your exhale past your inhale'],
    playlistVibe: 'Binaural Calm & Slow Strings',
    breathingCue: '4-4-6-2 Grounding Cycle',
    tagline: 'Passing gusts — stay anchored',
  },
  Excited: {
    emotion: 'Excited',
    weatherType: 'Sunny',
    color: '#FF4500',
    accentDark: '#CC3700',
    skyLight: ['#FFE4D4', '#FFCBB0', '#FDF7F4'],
    skyDark: ['#361708', '#1F120E', '#0F1016'],
    atmosphere: 'sunny',
    description: 'A burst of joy is forecast',
    advice: 'Channel this energy into your passions and goals.',
    wellness: ['Capture ideas before they fly', 'Start a creative sprint', 'Celebrate your momentum'],
    playlistVibe: 'Upbeat Synth & Feel-Good Funk',
    breathingCue: 'Quick Reset: 3 Deep Sighs',
    tagline: 'High energy & solar flares',
  },
  Peaceful: {
    emotion: 'Peaceful',
    weatherType: 'Partly Cloudy',
    color: '#90EE90',
    accentDark: '#3A9E3A',
    skyLight: ['#E1F8E1', '#CCF2CC', '#F4FBF4'],
    skyDark: ['#0F2916', '#0D1C14', '#0A1210'],
    atmosphere: 'partly-cloudy',
    description: 'Peaceful skies are ahead',
    advice: 'Maintain this moment with meditation or journaling.',
    wellness: ['Spend 5 minutes journaling', 'Sit quietly near a window', 'Move slowly through the next hour'],
    playlistVibe: 'Acoustic Nature & Soft Chimes',
    breathingCue: '4-6 Gentle Belly Breath',
    tagline: 'Serene breeze & open light',
  },
  Frustrated: {
    emotion: 'Frustrated',
    weatherType: 'Stormy',
    color: '#8B0000',
    accentDark: '#8B0000',
    skyLight: ['#F5DEDE', '#E9C8C8', '#F8F4F4'],
    skyDark: ['#2D0E0E', '#1B1012', '#0D0E13'],
    atmosphere: 'stormy',
    description: 'Turbulent times are near',
    advice: 'Take a break and return with a fresh perspective.',
    wellness: ['Take a 10-minute brisk walk', 'Write the blocker on paper', 'Release jaw and shoulder tension'],
    playlistVibe: 'Instrumental Post-Rock Reset',
    breathingCue: 'Physiological Sigh (Double Inhale)',
    tagline: 'Thunderheads — pause & cool down',
  },
  Hopeful: {
    emotion: 'Hopeful',
    weatherType: 'Cloudy',
    color: '#32CD32',
    accentDark: '#1E8E1E',
    skyLight: ['#DEF7DE', '#C6EFC6', '#F3FAF3'],
    skyDark: ['#0E2813', '#0D1C14', '#0A1112'],
    atmosphere: 'cloudy',
    description: 'Overcast feelings, but clarity incoming',
    advice: 'This is a great time to pursue your dreams.',
    wellness: ['Outline one concrete next step', 'Revisit a long-term goal', 'Share an aspiration with a mentor'],
    playlistVibe: 'Cinematic Dawn & Indie Folk',
    breathingCue: '4-2-4 Forward-Looking Breath',
    tagline: 'Silver linings breaking through',
  },
  Melancholic: {
    emotion: 'Melancholic',
    weatherType: 'Rainy',
    color: '#708090',
    accentDark: '#4D5C6B',
    skyLight: ['#E3E8EE', '#D2DAE3', '#F5F7FA'],
    skyDark: ['#182028', '#121820', '#0B0E14'],
    atmosphere: 'rainy',
    description: 'Mixed emotions are on the horizon',
    advice: 'Allow yourself to feel, then gently move forward.',
    wellness: ['Sketch or free-write your thoughts', 'Listen to a comforting album', 'Take a gentle twilight stroll'],
    playlistVibe: 'Reflective Acoustic & Rain',
    breathingCue: '4-6 Unhurried Exhale',
    tagline: 'Quiet mist & reflective skies',
  },
  Content: {
    emotion: 'Content',
    weatherType: 'Clear',
    color: '#DDA0DD',
    accentDark: '#9B569B',
    skyLight: ['#F5E6F5', '#EBD4EB', '#FAF6FA'],
    skyDark: ['#29162B', '#1A121F', '#0F0D15'],
    atmosphere: 'clear',
    description: 'Clear emotional weather',
    advice: 'Appreciate this moment of satisfaction.',
    wellness: ['Savor a quiet meal or drink', 'Notice what brought this ease', 'Protect tonight’s sleep window'],
    playlistVibe: 'Warm Jazz & Dream Pop',
    breathingCue: 'Natural Even Rhythm',
    tagline: 'Twilight stillness & quiet ease',
  },
};

export const ACTIVITY_TAGS = [
  'Exercise',
  'Work',
  'Friends',
  'Rest',
  'Music',
  'Nature',
  'Meditation',
  'Reading',
  'Family',
  'Creative',
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export class EmotionalWeatherGenerator {
  static getRandomEmotion() {
    return randomItem(EMOTIONS);
  }

  static getRandomWeatherType() {
    return randomItem(WEATHER_TYPES);
  }

  static getRandomColor() {
    return randomItem(COLORS);
  }

  static getRandomDescription() {
    return randomItem(DESCRIPTIONS);
  }

  static getRandomIntensity() {
    return Math.floor(Math.random() * 100) + 1; // 1-100
  }

  static getEmotionMeta(emotion) {
    if (!emotion) return EMOTION_CATALOG.Calm;
    const match = EMOTIONS.find((e) => e.toLowerCase() === emotion.toLowerCase());
    return match ? EMOTION_CATALOG[match] : null;
  }

  /**
   * Map emotion to weather type (exact match to EmotionalWeatherGenerator.java)
   */
  static mapEmotionToWeather(emotion = '') {
    switch (emotion.toLowerCase()) {
      case 'happy':
      case 'excited':
        return 'Sunny';
      case 'sad':
      case 'melancholic':
        return 'Rainy';
      case 'anxious':
      case 'frustrated':
        return 'Stormy';
      case 'calm':
      case 'peaceful':
        return 'Partly Cloudy';
      case 'hopeful':
        return 'Cloudy';
      case 'content':
        return 'Clear';
      default:
        return this.getRandomWeatherType();
    }
  }

  /**
   * Map emotion to hex color (exact match to EmotionalWeatherGenerator.java)
   */
  static mapEmotionToColor(emotion = '') {
    const meta = this.getEmotionMeta(emotion);
    return meta ? meta.color : this.getRandomColor();
  }

  /**
   * Generate helpful advice based on emotion (exact match to EmotionalWeatherGenerator.java)
   */
  static generateAdvice(emotion = '') {
    const meta = this.getEmotionMeta(emotion);
    return meta ? meta.advice : 'Listen to yourself and trust your emotions.';
  }

  static getDescriptionForEmotion(emotion = '') {
    const meta = this.getEmotionMeta(emotion);
    return meta ? meta.description : this.getRandomDescription();
  }

  static getIntensityBand(intensity) {
    if (intensity >= 80) return { label: 'Peak Intensity', short: 'High' };
    if (intensity >= 60) return { label: 'Strong Presence', short: 'Elevated' };
    if (intensity >= 40) return { label: 'Moderate Flow', short: 'Balanced' };
    if (intensity >= 20) return { label: 'Gentle Signal', short: 'Mild' };
    return { label: 'Quiet Whisper', short: 'Low' };
  }

  static getAllEmotions() {
    return EMOTIONS.map((e) => EMOTION_CATALOG[e]);
  }
}
