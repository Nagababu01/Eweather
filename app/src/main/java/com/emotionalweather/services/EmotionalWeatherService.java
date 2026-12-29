package com.emotionalweather.services;

import com.emotionalweather.models.EmotionalWeather;
import com.emotionalweather.models.ForecastDay;
import com.emotionalweather.utils.EmotionalWeatherGenerator;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;

/**
 * Service class for managing emotional weather data
 */
public class EmotionalWeatherService {

    /**
     * Generate current emotional weather
     */
    public EmotionalWeather generateCurrentWeather() {
        String emotion = EmotionalWeatherGenerator.getRandomEmotion();
        String weatherType = EmotionalWeatherGenerator.mapEmotionToWeather(emotion);
        String color = EmotionalWeatherGenerator.mapEmotionToColor(emotion);
        String description = EmotionalWeatherGenerator.getRandomDescription();
        int temperature = EmotionalWeatherGenerator.getRandomIntensity();

        return new EmotionalWeather(emotion, weatherType, description, temperature, color);
    }

    /**
     * Generate forecast for next 7 days
     */
    public List<ForecastDay> generateForecast() {
        List<ForecastDay> forecast = new ArrayList<>();
        String[] daysOfWeek = {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"};

        Calendar calendar = Calendar.getInstance();
        for (int i = 0; i < 7; i++) {
            String day = daysOfWeek[(calendar.get(Calendar.DAY_OF_WEEK) - 2 + i) % 7];
            String emotion = EmotionalWeatherGenerator.getRandomEmotion();
            String weatherType = EmotionalWeatherGenerator.mapEmotionToWeather(emotion);
            int intensity = EmotionalWeatherGenerator.getRandomIntensity();
            String advice = EmotionalWeatherGenerator.generateAdvice(emotion);

            forecast.add(new ForecastDay(day, emotion, weatherType, intensity, advice));
        }

        return forecast;
    }

    /**
     * Get emotional weather based on user mood input
     */
    public EmotionalWeather getWeatherForMood(String userMood) {
        String weatherType = EmotionalWeatherGenerator.mapEmotionToWeather(userMood);
        String color = EmotionalWeatherGenerator.mapEmotionToColor(userMood);
        String advice = EmotionalWeatherGenerator.generateAdvice(userMood);
        int intensity = EmotionalWeatherGenerator.getRandomIntensity();

        return new EmotionalWeather(userMood, weatherType, advice, intensity, color);
    }

    /**
     * Calculate emotional weather trend
     */
    public String calculateTrend(List<EmotionalWeather> history) {
        if (history == null || history.isEmpty()) {
            return "Insufficient data";
        }

        double averageIntensity = history.stream()
                .mapToInt(EmotionalWeather::getTemperature)
                .average()
                .orElse(50);

        if (averageIntensity > 70) {
            return "Trending positive - High emotional energy!";
        } else if (averageIntensity > 50) {
            return "Stable - Balanced emotional state";
        } else {
            return "Trending low - Consider self-care activities";
        }
    }
}
