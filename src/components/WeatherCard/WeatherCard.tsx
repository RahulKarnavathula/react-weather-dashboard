import React from 'react';
import { CurrentWeather, TemperatureUnit } from '../../types/weather';
import { WeatherIcon } from '../WeatherIcon/WeatherIcon';
import styles from './WeatherCard.module.css';

interface Props { weather: CurrentWeather; unit: TemperatureUnit; onToggleUnit: () => void; }

const unitSymbol = (u: TemperatureUnit) => u === 'metric' ? '°C' : '°F';
const windUnit = (u: TemperatureUnit) => u === 'metric' ? 'm/s' : 'mph';

function formatTime(ts: number) {
  return new Date(ts * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const WeatherCard: React.FC<Props> = ({ weather, unit, onToggleUnit }) => (
  <div className={styles.card}>
    <div className={styles.header}>
      <div>
        <h1 className={styles.city}>{weather.city}, {weather.country}</h1>
        <p className={styles.desc}>{weather.description}</p>
      </div>
      <button className={styles.unitToggle} onClick={onToggleUnit} aria-label="Toggle temperature unit">
        {unit === 'metric' ? '°C / °F' : '°F / °C'}
      </button>
    </div>

    <div className={styles.main}>
      <WeatherIcon condition={weather.condition} size={96} />
      <div className={styles.temp}>
        <span className={styles.tempValue}>{weather.temp}{unitSymbol(unit)}</span>
        <span className={styles.feelsLike}>Feels like {weather.feelsLike}{unitSymbol(unit)}</span>
      </div>
    </div>

    <div className={styles.details}>
      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>Humidity</span>
        <span className={styles.detailValue}>{weather.humidity}%</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>Wind</span>
        <span className={styles.detailValue}>{weather.windSpeed} {windUnit(unit)}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>Visibility</span>
        <span className={styles.detailValue}>{weather.visibility} km</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>Sunrise</span>
        <span className={styles.detailValue}>{formatTime(weather.sunrise)}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>Sunset</span>
        <span className={styles.detailValue}>{formatTime(weather.sunset)}</span>
      </div>
    </div>
  </div>
);
