package com.emotionalweather.models;

/**
 * Represents forecast data for multiple days
 */
public class ForecastDay {
    private String day;
    private String emotion;
    private String weatherType;
    private int intensity;  // 0-100
    private String advice;

    public ForecastDay(String day, String emotion, String weatherType, int intensity, String advice) {
        this.day = day;
        this.emotion = emotion;
        this.weatherType = weatherType;
        this.intensity = intensity;
        this.advice = advice;
    }

    public String getDay() {
        return day;
    }

    public void setDay(String day) {
        this.day = day;
    }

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

    public int getIntensity() {
        return intensity;
    }

    public void setIntensity(int intensity) {
        this.intensity = intensity;
    }

    public String getAdvice() {
        return advice;
    }

    public void setAdvice(String advice) {
        this.advice = advice;
    }
}
