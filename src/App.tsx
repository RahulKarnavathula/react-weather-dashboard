import React from 'react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { WeatherCard } from './components/WeatherCard/WeatherCard';
import { ForecastList } from './components/ForecastList/ForecastList';
import { HourlyChart } from './components/HourlyChart/HourlyChart';
import { useWeather } from './hooks/useWeather';
import styles from './App.module.css';

const App: React.FC = () => {
  const { data, loading, error, unit, searchCity, toggleUnit } = useWeather();

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.logo}>⛅ WeatherNow</h1>
        <SearchBar onSearch={searchCity} />
      </header>

      <main className={styles.main}>
        {loading && (
          <div className={styles.center}>
            <div className={styles.spinner} role="status" aria-label="Loading weather" />
            <p>Fetching weather data...</p>
          </div>
        )}

        {error && !loading && (
          <div className={styles.error} role="alert">
            ⚠️ {error}
          </div>
        )}

        {data && !loading && (
          <div className={styles.grid}>
            <div className={styles.primary}>
              <WeatherCard weather={data.current} unit={unit} onToggleUnit={toggleUnit} />
            </div>
            <div className={styles.secondary}>
              <HourlyChart hourly={data.hourly} unit={unit} />
              <ForecastList forecast={data.daily} unit={unit} />
            </div>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        Powered by OpenWeatherMap · Built by{' '}
        <a href="https://github.com/rahulkannavathula" target="_blank" rel="noopener noreferrer">
          Rahul Karnavathula
        </a>
      </footer>
    </div>
  );
};

export default App;
