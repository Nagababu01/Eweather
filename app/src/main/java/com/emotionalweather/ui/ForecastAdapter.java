package com.emotionalweather.ui;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.emotionalweather.R;
import com.emotionalweather.models.ForecastDay;

import java.util.List;

/**
 * Adapter for displaying forecast days in RecyclerView
 */
public class ForecastAdapter extends RecyclerView.Adapter<ForecastAdapter.ForecastViewHolder> {

    private List<ForecastDay> forecastList;

    public ForecastAdapter(List<ForecastDay> forecastList) {
        this.forecastList = forecastList;
    }

    @NonNull
    @Override
    public ForecastViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
                .inflate(R.layout.item_forecast, parent, false);
        return new ForecastViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ForecastViewHolder holder, int position) {
        ForecastDay day = forecastList.get(position);
        holder.bind(day);
    }

    @Override
    public int getItemCount() {
        return forecastList.size();
    }

    /**
     * ViewHolder for forecast item
     */
    static class ForecastViewHolder extends RecyclerView.ViewHolder {
        private TextView dayText, emotionText, weatherText, adviceText;

        ForecastViewHolder(@NonNull View itemView) {
            super(itemView);
            dayText = itemView.findViewById(R.id.day_text);
            emotionText = itemView.findViewById(R.id.emotion_text);
            weatherText = itemView.findViewById(R.id.weather_text);
            adviceText = itemView.findViewById(R.id.advice_text);
        }

        void bind(ForecastDay day) {
            dayText.setText(day.getDay());
            emotionText.setText("Emotion: " + day.getEmotion());
            weatherText.setText("Weather: " + day.getWeatherType() + " (" + day.getIntensity() + "%)");
            adviceText.setText("Tip: " + day.getAdvice());
        }
    }
}
