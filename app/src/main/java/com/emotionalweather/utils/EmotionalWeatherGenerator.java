package com.emotionalweather.utils;

import java.util.Random;

/**
 * Utility class for generating emotional weather data and predictions
 */
public class EmotionalWeatherGenerator {
    private static final String[] EMOTIONS = {
        "Happy", "Sad", "Calm", "Anxious", "Excited", 
        "Peaceful", "Frustrated", "Hopeful", "Melancholic", "Content"
    };

    private static final String[] WEATHER_TYPES = {
        "Sunny", "Rainy", "Stormy", "Cloudy", "Partly Cloudy", 
        "Misty", "Foggy", "Windy", "Snowy"
    };

    private static final String[] COLORS = {
        "#FFD700", "#4169E1", "#708090", "#FF6347", "#32CD32",
        "#87CEEB", "#FF4500", "#90EE90", "#DDA0DD", "#FFA500"
    };

    private static final String[] DESCRIPTIONS = {
        "Your emotional climate is uplifting",
        "Prepare for an emotional drizzle",
        "Expect emotional storms ahead",
        "Overcast feelings, but clarity incoming",
        "A burst of joy is forecast",
        "Calm emotional seas",
        "Turbulent times are near",
        "Peaceful skies are ahead",
        "Mixed emotions are on the horizon",
        "Clear emotional weather"
    };

    private static final Random random = new Random();

    /**
     * Generate random emotional weather
     */
    public static String getRandomEmotion() {
        return EMOTIONS[random.nextInt(EMOTIONS.length)];
    }

    public static String getRandomWeatherType() {
        return WEATHER_TYPES[random.nextInt(WEATHER_TYPES.length)];
    }

    public static String getRandomColor() {
        return COLORS[random.nextInt(COLORS.length)];
    }

    public static String getRandomDescription() {
        return DESCRIPTIONS[random.nextInt(DESCRIPTIONS.length)];
    }

    public static int getRandomIntensity() {
        return random.nextInt(100) + 1;  // 1-100
    }

    /**
     * Map emotion to appropriate weather type
     */
    public static String mapEmotionToWeather(String emotion) {
        switch (emotion.toLowerCase()) {
            case "happy":
            case "excited":
                return "Sunny";
            case "sad":
            case "melancholic":
                return "Rainy";
            case "anxious":
            case "frustrated":
                return "Stormy";
            case "calm":
            case "peaceful":
                return "Partly Cloudy";
            case "hopeful":
                return "Cloudy";
            case "content":
                return "Clear";
            default:
                return getRandomWeatherType();
        }
    }

    /**
     * Map emotion to color
     */
    public static String mapEmotionToColor(String emotion) {
        switch (emotion.toLowerCase()) {
            case "happy":
                return "#FFD700";  // Gold
            case "sad":
                return "#4169E1";  // Blue
            case "calm":
                return "#87CEEB";  // Sky Blue
            case "anxious":
                return "#FF6347";  // Tomato
            case "excited":
                return "#FF4500";  // Orange Red
            case "peaceful":
                return "#90EE90";  // Light Green
            case "frustrated":
                return "#8B0000";  // Dark Red
            case "hopeful":
                return "#32CD32";  // Lime Green
            case "melancholic":
                return "#708090";  // Slate Gray
            case "content":
                return "#DDA0DD";  // Plum
            default:
                return getRandomColor();
        }
    }

    /**
     * Generate helpful advice based on emotion
     */
    public static String generateAdvice(String emotion) {
        switch (emotion.toLowerCase()) {
            case "happy":
                return "Share your joy with others and spread positivity!";
            case "sad":
                return "Reach out to a friend or engage in self-care activities.";
            case "anxious":
                return "Practice deep breathing exercises and mindfulness.";
            case "calm":
                return "Perfect time to tackle important tasks.";
            case "excited":
                return "Channel this energy into your passions and goals.";
            case "frustrated":
                return "Take a break and return with a fresh perspective.";
            case "hopeful":
                return "This is a great time to pursue your dreams.";
            case "peaceful":
                return "Maintain this moment with meditation or journaling.";
            case "melancholic":
                return "Allow yourself to feel, then gently move forward.";
            case "content":
                return "Appreciate this moment of satisfaction.";
            default:
                return "Listen to yourself and trust your emotions.";
        }
    }
}
