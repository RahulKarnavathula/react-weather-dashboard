# React Weather Dashboard

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-007ACC?style=flat-square&logo=typescript)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-1572B6?style=flat-square&logo=css3)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> Weather dashboard with geolocation, 7-day forecast, animated weather icons, and hourly charts — powered by OpenWeatherMap API.

## Features

- **Auto-detect Location** — Geolocation API on load
- **City Search** — search any city worldwide
- **Current Weather** — temp, humidity, wind, UV index, visibility
- **7-Day Forecast** — daily high/low with condition icons
- **Hourly Chart** — temperature trend graph (Recharts)
- **Animated Icons** — CSS-animated sun, clouds, rain, snow
- **Unit Toggle** — switch between Celsius and Fahrenheit
- **Dark / Light Mode** — CSS custom properties theming
- **Responsive** — CSS Grid layout, works on all devices
- **Error Handling** — graceful fallback for API/location errors

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI | React 18, TypeScript |
| Styling | CSS Modules, CSS Variables |
| Charts | Recharts |
| API | OpenWeatherMap REST API |
| Location | Geolocation API |
| Build | Vite |
| Testing | Jest, React Testing Library |

## Project Structure

```
src/
├── components/
│   ├── WeatherCard/
│   ├── ForecastList/
│   ├── HourlyChart/
│   ├── SearchBar/
│   └── WeatherIcon/
├── hooks/
│   ├── useWeather.ts
│   └── useGeolocation.ts
├── services/
│   └── weatherService.ts
├── types/
│   └── weather.ts
└── App.tsx
```

## Getting Started

```bash
npm install
# Add VITE_WEATHER_API_KEY=your_key to .env
npm run dev
npm test
```

## License

MIT © [Rahul Karnavathula](https://github.com/rahulkannavathula)
