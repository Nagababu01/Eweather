# Emotional Weather Forecast — Web & Android Application

An atmospheric, responsive web application and companion Android mobile app that transforms emotional states into living weather metaphors with intensity gauges, 7-day forecasts, mood check-ins, trend analytics, and personalized wellness advice.

## Responsive Web App Features

- **Living Weather Atmosphere**: Dynamic color-coded sky gradients and animated ambient canvas particles (golden motes, rain streaks, drifting clouds, clear-sky stars) synced to your active emotion
- **Current Emotional Weather Hero**: Animated custom SVG weather icon, circular intensity gauge (0–100%), hex color badge, poetic description, wellness checklist, breathing cue, and soundscape vibe
- **Quick Mood Switcher & Full Check-In**: Select any of the 10 emotions, dial intensity (1–100%), tag influencing activities, add a journal reflection, and see a live weather preview
- **7-Day Emotional Forecast**: Responsive 7-day grid with day-detail modal, intensity bars, and personalized advice for every day
- **Trend Analytics & Visualizations**: Trend calculation matching the Java service (`>70` positive, `>50` stable, `≤50` low), smooth SVG intensity area chart, and emotion frequency spectrum
- **Persistent History & Export**: LocalStorage journal with search, emotion/source filters, entry deletion, streak tracking, and one-click CSV export
- **Emotion → Weather Atlas**: Interactive explorer for all 10 emotional weather mappings
- **Light & Dark Mode + Mobile Navigation**: Responsive across desktop, tablet, and mobile with accessible bottom navigation and `prefers-reduced-motion` support

### Running the Web App

Open `index.html` with any static server (required for ES modules), for example:

```bash
npx serve .
# or with Python
python -m http.server 8080
```

### Running Web Unit Tests

```bash
node --test tests/service.test.mjs
```

## Android Application Features

- **Current Emotional Weather**: Displays the current emotional state as a weather condition with visual representation
- **Intensity Meter**: Shows emotional intensity on a 0-100% scale
- **7-Day Forecast**: Predicts emotional weather patterns for the week ahead
- **Personalized Advice**: Provides tips and recommendations based on the emotional forecast
- **Color-Coded Emotions**: Each emotion is mapped to a specific color for quick visual identification
- **Refresh Button**: Generate new emotional forecasts at any time

## Project Structure

```
EmotionalWeatherApp/
├── app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/emotionalweather/
│   │   │   │   ├── MainActivity.java              # Main activity
│   │   │   │   ├── models/
│   │   │   │   │   ├── EmotionalWeather.java      # Emotional weather data model
│   │   │   │   │   └── ForecastDay.java           # Forecast day model
│   │   │   │   ├── services/
│   │   │   │   │   └── EmotionalWeatherService.java # Business logic
│   │   │   │   ├── ui/
│   │   │   │   │   └── ForecastAdapter.java       # RecyclerView adapter
│   │   │   │   └── utils/
│   │   │   │       └── EmotionalWeatherGenerator.java # Utility functions
│   │   │   ├── res/
│   │   │   │   ├── layout/
│   │   │   │   │   ├── activity_main.xml          # Main activity layout
│   │   │   │   │   └── item_forecast.xml          # Forecast item layout
│   │   │   │   └── values/
│   │   │   │       ├── strings.xml
│   │   │   │       └── colors.xml
│   │   │   └── AndroidManifest.xml
│   │   └── test/java/                             # Unit tests
│   ├── build.gradle                               # App-level build configuration
│   └── proguard-rules.pro
├── build.gradle                                   # Project-level build configuration
└── settings.gradle                                # Gradle settings
```

## Emotions & Weather Mapping

| Emotion | Weather | Color | Advice |
|---------|---------|-------|--------|
| Happy | Sunny | Gold (#FFD700) | Share your joy with others |
| Sad | Rainy | Blue (#4169E1) | Reach out to a friend |
| Anxious | Stormy | Tomato (#FF6347) | Practice deep breathing |
| Calm | Partly Cloudy | Sky Blue (#87CEEB) | Perfect for important tasks |
| Excited | Orange Red | Orange Red (#FF4500) | Channel energy into passions |
| Peaceful | Clear | Light Green (#90EE90) | Maintain this moment |
| Frustrated | Stormy | Dark Red (#8B0000) | Take a break |
| Hopeful | Cloudy | Lime Green (#32CD32) | Pursue your dreams |
| Melancholic | Misty | Slate Gray (#708090) | Allow yourself to feel |
| Content | Clear | Plum (#DDA0DD) | Appreciate this moment |

## Key Classes

### EmotionalWeather
- Represents current emotional state with weather metaphor
- Properties: emotion, weatherType, description, temperature (intensity), color, timestamp

### ForecastDay
- Represents forecasted emotional weather for a specific day
- Properties: day, emotion, weatherType, intensity, advice

### EmotionalWeatherService
- Generates current weather data
- Creates 7-day forecasts
- Calculates emotional trends
- Provides advice based on emotions

### EmotionalWeatherGenerator
- Generates random emotional data
- Maps emotions to weather types and colors
- Generates personalized advice

## Requirements

- Android SDK 24 or higher (API Level 24+)
- Java 11 or higher
- Android Gradle Plugin 8.1.0

## Dependencies

- AndroidX AppCompat Library
- AndroidX RecyclerView
- Material Design Components
- Retrofit 2 (for future API integration)
- Gson (for JSON parsing)

## Getting Started

1. **Clone/Setup the Project**
   ```bash
   cd EmotionalWeatherApp
   ```

2. **Build the Project**
   ```bash
   ./gradlew build
   ```

3. **Run on Emulator/Device**
   ```bash
   ./gradlew installDebug
   ```

## Usage

1. Launch the app to see current emotional weather
2. View the 7-day emotional forecast below
3. Click the "Refresh" button to generate new forecasts
4. Check personalized advice for each day's emotional weather

## Future Enhancements

- User authentication and profile management
- Historical emotional data tracking
- Integration with real weather API for correlation
- Emotion tracking via journal entries
- Social sharing of emotional weather
- Push notifications for emotional forecasts
- Meditation and wellness recommendations
- Daily emotional check-ins
- Analytics dashboard

## Architecture

The app follows the MVC (Model-View-Controller) pattern:
- **Models**: `EmotionalWeather`, `ForecastDay` - data structures
- **Services**: `EmotionalWeatherService` - business logic
- **Views**: Activity layouts (XML) and adapters - UI
- **Utils**: `EmotionalWeatherGenerator` - helper functions

## License

This project is open source and available under the MIT License.

## Author

Created for emotional wellness and self-awareness tracking.
