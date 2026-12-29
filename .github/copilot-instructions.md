# Emotional Weather App - Development Setup

This document provides comprehensive setup and development information for the Emotional Weather Forecast mobile application.

## Project Overview

The Emotional Weather Forecast App is an Android application that translates emotional states into weather metaphors, providing users with emotional forecasts and personalized wellness advice.

## Prerequisites

- **Android Studio** (latest version recommended)
- **Java Development Kit (JDK) 11+**
- **Android SDK 24+** (API Level 24 for minimum, 34 for target)
- **Gradle 8.0+**

## Project Setup Steps

### 1. Build Configuration

The project uses Gradle for build automation:
- **Gradle Version**: 8.1.0
- **Min SDK**: 24 (Android 7.0)
- **Target SDK**: 34 (Android 14)
- **Java Version**: 11

### 2. Dependencies

Core dependencies included:
- `androidx.appcompat:appcompat:1.6.1`
- `com.google.android.material:material:1.10.0`
- `androidx.constraintlayout:constraintlayout:2.1.4`
- `androidx.lifecycle:lifecycle-runtime:2.6.2`
- `androidx.recyclerview` (for list displays)
- `com.squareup.retrofit2` (for future API calls)
- `com.google.code.gson` (for JSON handling)

### 3. Building the Project

```bash
# Navigate to project directory
cd EmotionalWeatherApp

# Build debug APK
./gradlew assembleDebug

# Build release APK
./gradlew assembleRelease

# Clean build
./gradlew clean build
```

### 4. Running the Application

```bash
# Install on emulator/device (debug)
./gradlew installDebug

# Run tests
./gradlew test

# Run instrumented tests
./gradlew connectedAndroidTest
```

## Project Structure Details

### Java Packages

- **com.emotionalweather**: Main application package
  - **MainActivity.java**: Entry point activity
  - **models/**: Data models
  - **services/**: Business logic and services
  - **ui/**: UI components and adapters
  - **utils/**: Utility classes and helpers

### Resource Files

- **res/layout/**: XML layout files
  - `activity_main.xml`: Main activity layout
  - `item_forecast.xml`: Forecast item template
- **res/values/**: Configuration files
  - `strings.xml`: String resources
  - `colors.xml`: Color definitions

## Development Workflow

### Adding New Emotions

1. Add emotion to `EMOTIONS` array in `EmotionalWeatherGenerator.java`
2. Add corresponding mapping in `mapEmotionToWeather()` method
3. Add color mapping in `mapEmotionToColor()` method
4. Add advice in `generateAdvice()` method

### Extending Functionality

1. **Add new services**: Create in `services/` package
2. **Add new models**: Create in `models/` package
3. **Add new UI components**: Create in `ui/` package or create new activity
4. **Add new layouts**: Create in `res/layout/` directory

### Testing

Create test files in `app/src/test/java/` for unit tests and `app/src/androidTest/java/` for instrumented tests.

## Build Variants

The app includes standard Gradle build types:
- **Debug**: For development and testing
- **Release**: For production distribution

## Manifest Configuration

- **Application ID**: `com.emotionalweather`
- **Launcher Activity**: `MainActivity`
- **Package Name**: `com.emotionalweather`

## Common Issues & Solutions

### Issue: Gradle Sync Failed
**Solution**: 
- Check Java version: `java -version` (should be 11+)
- Update Android Gradle Plugin in build.gradle
- Clear Gradle cache: `./gradlew cleanBuildCache`

### Issue: Build Errors Related to AndroidX
**Solution**: Ensure AndroidX dependencies are correctly specified in build.gradle

### Issue: Emulator Won't Run
**Solution**: 
- Ensure Android SDK is properly installed
- Create a new virtual device with API 24+
- Check hardware acceleration is enabled

## Performance Optimization

- The app uses RecyclerView for efficient list rendering
- Emotional data generation is optimized with static arrays
- Colors are parsed once and cached when possible

## Code Style

- Follow Java naming conventions
- Use meaningful variable and method names
- Add JavaDoc comments for public methods
- Keep methods focused on single responsibility

## Continuous Integration

To set up CI/CD:
1. Create `.github/workflows/android.yml`
2. Configure automated builds and tests
3. Set up testing on multiple API levels

## Troubleshooting

### Run Gradle commands with verbose output:
```bash
./gradlew build --info
```

### Check Gradle wrapper version:
```bash
./gradlew --version
```

### View detailed test results:
```bash
./gradlew test --info
```

## Next Steps for Enhancement

1. Implement local storage using Room Database
2. Add user authentication
3. Integrate real weather API
4. Create custom emoji/icon assets
5. Add analytics tracking
6. Implement push notifications
7. Create backend API for syncing data

## Support & Documentation

- [Android Official Documentation](https://developer.android.com)
- [Androidx Documentation](https://developer.android.com/jetpack)
- [Gradle Documentation](https://gradle.org/documentation)

