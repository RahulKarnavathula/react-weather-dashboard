import React from 'react';
import { WeatherCondition } from '../../types/weather';
import styles from './WeatherIcon.module.css';

interface Props { condition: WeatherCondition; size?: number; }

export const WeatherIcon: React.FC<Props> = ({ condition, size = 64 }) => {
  const cls = `${styles.icon} ${styles[condition]}`;
  const s = { width: size, height: size, fontSize: size * 0.6 };

  const ICONS: Record<WeatherCondition, string> = {
    clear: '☀️',
    clouds: '☁️',
    rain: '🌧️',
    drizzle: '🌦️',
    thunderstorm: '⛈️',
    snow: '❄️',
    mist: '🌫️',
    unknown: '🌡️',
  };

  return (
    <div className={cls} style={s} role="img" aria-label={condition}>
      {ICONS[condition]}
    </div>
  );
};
