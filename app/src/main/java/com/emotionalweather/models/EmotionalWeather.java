package com.emotionalweather.models;

/**
 * Represents an emotional weather condition with mood and corresponding weather metaphor.
 */
public class EmotionalWeather {
    private String emotion;
    private String weatherType;  // e.g., "Sunny", "Rainy", "Stormy", "Cloudy"
    private String description;
    private int temperature;     // Emotional intensity (0-100)
    private String color;        // UI color code
    private long timestamp;

    public EmotionalWeather(String emotion, String weatherType, String description, 
                           int temperature, String color) {
        this.emotion = emotion;
        this.weatherType = weatherType;
        this.description = description;
        this.temperature = temperature;
        this.color = color;
        this.timestamp = System.currentTimeMillis();
    }

    // Getters and Setters
    public String getEmotion() {
        return emotion;
    }

    public void setEmotion(String emotion) {
        this.emotion = emotion;
    }

    public String getWeatherType() {
        return weatherType;
    }

    public void setWeatherType(String weatherType) {
        this.weatherType = weatherType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getTemperature() {
        return temperature;
    }

    public void setTemperature(int temperature) {
        this.temperature = temperature;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public long getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(long timestamp) {
        this.timestamp = timestamp;
    }

    @Override
    public String toString() {
        return "EmotionalWeather{" +
                "emotion='" + emotion + '\'' +
                ", weatherType='" + weatherType + '\'' +
                ", temperature=" + temperature +
                '}';
    }
}
