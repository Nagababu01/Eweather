package com.emotionalweather;

import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.emotionalweather.models.EmotionalWeather;
import com.emotionalweather.models.ForecastDay;
import com.emotionalweather.services.EmotionalWeatherService;
import com.emotionalweather.ui.ForecastAdapter;

import java.util.List;

/**
 * Main activity displaying emotional weather forecast
 */
public class MainActivity extends AppCompatActivity {

    private EmotionalWeatherService weatherService;
    private TextView emotionText;
    private TextView weatherTypeText;
    private TextView temperatureText;
    private TextView descriptionText;
    private ImageView weatherIcon;
    private Button refreshButton;
    private RecyclerView forecastRecycler;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        weatherService = new EmotionalWeatherService();
        initializeViews();
        displayCurrentWeather();
        displayForecast();

        refreshButton.setOnClickListener(v -> {
            displayCurrentWeather();
            displayForecast();
        });
    }

    private void initializeViews() {
        emotionText = findViewById(R.id.emotion_text);
        weatherTypeText = findViewById(R.id.weather_type_text);
        temperatureText = findViewById(R.id.temperature_text);
        descriptionText = findViewById(R.id.description_text);
        weatherIcon = findViewById(R.id.weather_icon);
        refreshButton = findViewById(R.id.refresh_button);
        forecastRecycler = findViewById(R.id.forecast_recycler);
    }

    private void displayCurrentWeather() {
        EmotionalWeather weather = weatherService.generateCurrentWeather();

        emotionText.setText("Emotion: " + weather.getEmotion());
        weatherTypeText.setText("Weather: " + weather.getWeatherType());
        temperatureText.setText("Intensity: " + weather.getTemperature() + "%");
        descriptionText.setText(weather.getDescription());

        try {
            int colorInt = android.graphics.Color.parseColor(weather.getColor());
            weatherIcon.setBackgroundColor(colorInt);
        } catch (IllegalArgumentException e) {
            weatherIcon.setBackgroundColor(android.graphics.Color.parseColor("#FFD700"));
        }
    }

    private void displayForecast() {
        List<ForecastDay> forecast = weatherService.generateForecast();

        ForecastAdapter adapter = new ForecastAdapter(forecast);
        forecastRecycler.setAdapter(adapter);
        forecastRecycler.setLayoutManager(new LinearLayoutManager(this));
    }
}

