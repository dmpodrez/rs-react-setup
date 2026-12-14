import { getWeatherCondition } from '../utils/weatherConditions';
import type { Weather, Units } from '../types/weather';

interface WeatherCardProps {
  city: string;
  weather: Weather;
  units: Units;
}

export default function WeatherCard({ city, weather, units }: WeatherCardProps) {
  const temperature = units === 'metric' ? weather.tempC : weather.tempC * 1.8 + 32;

  const condition = getWeatherCondition(weather.code);

  return (
    <section className="weather-card">
      <div className="weather-card-header">
        <h2>{city}</h2>
        <span className="weather-icon" aria-hidden="true">
          {condition.icon}
        </span>
      </div>
      <p className="temperature">
        {Math.round(temperature)}
        {units === 'metric' ? '°C' : '°F'}
      </p>
      <p className="weather-description">{condition.label}</p>
      <p className="weather-updated">
        Updated at{' '}
        {new Date(weather.fetchedAt).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>
    </section>
  );
}
