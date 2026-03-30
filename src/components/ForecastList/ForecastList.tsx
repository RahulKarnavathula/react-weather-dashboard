import React from 'react';
import { DailyForecast, TemperatureUnit } from '../../types/weather';
import { WeatherIcon } from '../WeatherIcon/WeatherIcon';
import styles from './ForecastList.module.css';

interface Props { forecast: DailyForecast[]; unit: TemperatureUnit; }

const sym = (u: TemperatureUnit) => u === 'metric' ? '°C' : '°F';

const DAY = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export const ForecastList: React.FC<Props> = ({ forecast, unit }) => (
  <div className={styles.wrapper}>
    <h2 className={styles.title}>7-Day Forecast</h2>
    <div className={styles.list}>
      {forecast.map((day) => {
        const d = new Date(day.date * 1000);
        const label = d.toDateString() === new Date().toDateString() ? 'Today' : DAY[d.getDay()];
        return (
          <div key={day.date} className={styles.item}>
            <span className={styles.day}>{label}</span>
            <WeatherIcon condition={day.condition} size={36} />
            <span className={styles.desc}>{day.description}</span>
            <span className={styles.range}>
              <span className={styles.high}>{day.tempMax}{sym(unit)}</span>
              <span className={styles.low}>{day.tempMin}{sym(unit)}</span>
            </span>
          </div>
        );
      })}
    </div>
  </div>
);
