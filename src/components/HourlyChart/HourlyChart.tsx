import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { HourlyForecast, TemperatureUnit } from '../../types/weather';
import styles from './HourlyChart.module.css';

interface Props { hourly: HourlyForecast[]; unit: TemperatureUnit; }

export const HourlyChart: React.FC<Props> = ({ hourly, unit }) => {
  const data = hourly.map((h) => ({
    time: new Date(h.time * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temp: h.temp,
  }));

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Hourly Temperature</h2>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
          <XAxis dataKey="time" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} unit={unit === 'metric' ? '°C' : '°F'} />
          <Tooltip formatter={(v: number) => [`${v}${unit === 'metric' ? '°C' : '°F'}`, 'Temp']} />
          <Area type="monotone" dataKey="temp" stroke="#4f46e5" strokeWidth={2} fill="url(#tempGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
