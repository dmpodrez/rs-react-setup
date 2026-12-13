import type { Weather, Units } from '../types/weather';

interface WeatherCardProps {
  city: string;
  weather: Weather;
  units: Units;
}

export default function WeatherCard({ city, weather, units }: WeatherCardProps) {
  const temperature = units === 'metric' ? weather.tempC : weather.tempC * 1.8 + 32;

  return (
    <section className="weather-card">
      <h2>{city}</h2>
      <p className="temperature">
        {Math.round(temperature)}
        {units === 'metric' ? '°C' : '°F'}
      </p>
    </section>
  );
}
