package com.emotionalweather;

import com.emotionalweather.models.EmotionalWeather;
import com.emotionalweather.models.ForecastDay;
import com.emotionalweather.services.EmotionalWeatherService;
import com.emotionalweather.utils.EmotionalWeatherGenerator;

import org.junit.Before;
import org.junit.Test;

import java.util.List;

import static org.junit.Assert.*;

/**
 * Unit tests for Emotional Weather Service
 */
public class EmotionalWeatherServiceTest {

    private EmotionalWeatherService service;

    @Before
    public void setUp() {
        service = new EmotionalWeatherService();
    }

    @Test
    public void testGenerateCurrentWeather() {
        EmotionalWeather weather = service.generateCurrentWeather();

        assertNotNull("Weather should not be null", weather);
        assertNotNull("Emotion should not be null", weather.getEmotion());
        assertNotNull("Weather type should not be null", weather.getWeatherType());
        assertNotNull("Color should not be null", weather.getColor());
        assertTrue("Temperature should be between 1 and 100", 
                weather.getTemperature() >= 1 && weather.getTemperature() <= 100);
    }

    @Test
    public void testGenerateForecast() {
        List<ForecastDay> forecast = service.generateForecast();

        assertNotNull("Forecast should not be null", forecast);
        assertEquals("Forecast should have 7 days", 7, forecast.size());

        for (ForecastDay day : forecast) {
            assertNotNull("Day should not be null", day.getDay());
            assertNotNull("Emotion should not be null", day.getEmotion());
            assertNotNull("Weather type should not be null", day.getWeatherType());
            assertNotNull("Advice should not be null", day.getAdvice());
            assertTrue("Intensity should be between 1 and 100", 
                    day.getIntensity() >= 1 && day.getIntensity() <= 100);
        }
    }

    @Test
    public void testGetWeatherForMood() {
        String mood = "Happy";
        EmotionalWeather weather = service.getWeatherForMood(mood);

        assertNotNull("Weather should not be null", weather);
        assertEquals("Emotion should match input mood", mood, weather.getEmotion());
        assertNotNull("Weather type should not be null", weather.getWeatherType());
    }

    @Test
    public void testCalculateTrend() {
        List<EmotionalWeather> history = java.util.Arrays.asList(
                new EmotionalWeather("Happy", "Sunny", "Good day", 80, "#FFD700"),
                new EmotionalWeather("Calm", "Cloudy", "Relaxed", 60, "#87CEEB"),
                new EmotionalWeather("Excited", "Sunny", "Amazing", 90, "#FF4500")
        );

        String trend = service.calculateTrend(history);

        assertNotNull("Trend should not be null", trend);
        assertTrue("Trend should contain text", trend.length() > 0);
    }

    @Test
    public void testCalculateTrendEmptyHistory() {
        String trend = service.calculateTrend(new java.util.ArrayList<>());
        assertEquals("Trend should be Insufficient data for empty history", 
                "Insufficient data", trend);
    }
}
