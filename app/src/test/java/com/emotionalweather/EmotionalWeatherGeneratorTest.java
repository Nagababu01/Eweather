package com.emotionalweather;

import com.emotionalweather.utils.EmotionalWeatherGenerator;

import org.junit.Test;

import static org.junit.Assert.*;

/**
 * Unit tests for Emotional Weather Generator utility class
 */
public class EmotionalWeatherGeneratorTest {

    @Test
    public void testGetRandomEmotion() {
        String emotion = EmotionalWeatherGenerator.getRandomEmotion();
        assertNotNull("Emotion should not be null", emotion);
        assertFalse("Emotion should not be empty", emotion.isEmpty());
    }

    @Test
    public void testGetRandomWeatherType() {
        String weatherType = EmotionalWeatherGenerator.getRandomWeatherType();
        assertNotNull("Weather type should not be null", weatherType);
        assertFalse("Weather type should not be empty", weatherType.isEmpty());
    }

    @Test
    public void testGetRandomColor() {
        String color = EmotionalWeatherGenerator.getRandomColor();
        assertNotNull("Color should not be null", color);
        assertTrue("Color should start with #", color.startsWith("#"));
    }

    @Test
    public void testGetRandomIntensity() {
        int intensity = EmotionalWeatherGenerator.getRandomIntensity();
        assertTrue("Intensity should be >= 1", intensity >= 1);
        assertTrue("Intensity should be <= 100", intensity <= 100);
    }

    @Test
    public void testMapEmotionToWeather_Happy() {
        String weather = EmotionalWeatherGenerator.mapEmotionToWeather("Happy");
        assertEquals("Happy should map to Sunny", "Sunny", weather);
    }

    @Test
    public void testMapEmotionToWeather_Sad() {
        String weather = EmotionalWeatherGenerator.mapEmotionToWeather("Sad");
        assertEquals("Sad should map to Rainy", "Rainy", weather);
    }

    @Test
    public void testMapEmotionToWeather_Anxious() {
        String weather = EmotionalWeatherGenerator.mapEmotionToWeather("Anxious");
        assertEquals("Anxious should map to Stormy", "Stormy", weather);
    }

    @Test
    public void testMapEmotionToWeather_Calm() {
        String weather = EmotionalWeatherGenerator.mapEmotionToWeather("Calm");
        assertEquals("Calm should map to Partly Cloudy", "Partly Cloudy", weather);
    }

    @Test
    public void testMapEmotionToColor_Happy() {
        String color = EmotionalWeatherGenerator.mapEmotionToColor("Happy");
        assertEquals("Happy should map to Gold", "#FFD700", color);
    }

    @Test
    public void testMapEmotionToColor_Sad() {
        String color = EmotionalWeatherGenerator.mapEmotionToColor("Sad");
        assertEquals("Sad should map to Blue", "#4169E1", color);
    }

    @Test
    public void testGenerateAdvice_Happy() {
        String advice = EmotionalWeatherGenerator.generateAdvice("Happy");
        assertNotNull("Advice should not be null", advice);
        assertTrue("Advice for Happy should mention sharing joy", 
                advice.toLowerCase().contains("joy") || advice.toLowerCase().contains("positive"));
    }

    @Test
    public void testGenerateAdvice_Anxious() {
        String advice = EmotionalWeatherGenerator.generateAdvice("Anxious");
        assertNotNull("Advice should not be null", advice);
        assertTrue("Advice for Anxious should mention breathing", 
                advice.toLowerCase().contains("breath") || advice.toLowerCase().contains("mindfulness"));
    }

    @Test
    public void testGenerateAdvice_UnknownEmotion() {
        String advice = EmotionalWeatherGenerator.generateAdvice("UnknownEmotion");
        assertNotNull("Advice should not be null", advice);
        assertFalse("Advice should not be empty", advice.isEmpty());
    }
}
