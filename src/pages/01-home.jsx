
import { useEffect, useState } from "react";

const cities = [
  { name: "Kathmandu", country: "Nepal", latitude: 27.7172, longitude: 85.3240 },
  { name: "London", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276 },
  { name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "New York", country: "United States", latitude: 40.7128, longitude: -74.0060 },
  { name: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093 },
  { name: "Dubai", country: "UAE", latitude: 25.2048, longitude: 55.2708 }
];

function getWeatherInfo(code) {
  if (code === 0) return { label: "Clear Sky", icon: "☀️" };
  if (code === 1) return { label: "Mainly Clear", icon: "🌤️" };
  if (code === 2) return { label: "Partly Cloudy", icon: "⛅" };
  if (code === 3) return { label: "Overcast", icon: "☁️" };
  if ([45, 48].includes(code)) return { label: "Foggy", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Drizzle", icon: "🌦️" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: "Rainy", icon: "🌧️" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: "Snowy", icon: "❄️" };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", icon: "⛈️" };
  return { label: "Unknown", icon: "🌡️" };
}

function Home() {
  const [city, setCity] = useState(cities[0]);
  const [unit, setUnit] = useState(
    () => localStorage.getItem("weather-unit") || "celsius"
  );
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const url = new URL("https://api.open-meteo.com/v1/forecast");

        url.search = new URLSearchParams({
          latitude: city.latitude,
          longitude: city.longitude,
          current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
          timezone: "auto"
        }).toString();

        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to fetch weather information.");
        }

        const data = await response.json();
        setWeather(data.current);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load weather. Please check your internet connection and try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [city]);

  const temperature = (value) => {
    if (unit === "fahrenheit") {
      return (value * 9 / 5 + 32).toFixed(1);
    }
    return value.toFixed(1);
  };

  const unitSymbol = unit === "celsius" ? "°C" : "°F";
  const weatherInfo = weather
    ? getWeatherInfo(weather.weather_code)
    : null;

  return (
    <section className="page container">
      <div className="hero">
        <div>
          <p className="eyebrow">WEATHER DASHBOARD</p>
          <h1>Weather around the world.</h1>
          <p className="lead">
            Check current weather conditions in your favourite cities.
          </p>
        </div>

        <div className="hero-icon">🌤️</div>
      </div>

      <div className="weather-controls">
        <div className="control-group">
          <label htmlFor="city">Select City</label>
          <select
            id="city"
            value={city.name}
            onChange={(e) => {
              const selected = cities.find(
                (item) => item.name === e.target.value
              );
              setCity(selected);
            }}
          >
            {cities.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}, {item.country}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="unit">Temperature Unit</label>
          <select
            id="unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="status-card">
          <div className="loader"></div>
          <p>Loading weather information...</p>
        </div>
      )}

      {error && (
        <div className="status-card error-card">
          <p>{error}</p>
          <button
            className="primary-button"
            onClick={() => setCity({ ...city })}
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && weather && (
        <>
          <div className="weather-main-card">
            <div>
              <p className="eyebrow">CURRENT WEATHER</p>
              <h2>{city.name}, {city.country}</h2>
              <div className="temperature">
                {temperature(weather.temperature_2m)}
                <span>{unitSymbol}</span>
              </div>
              <p className="weather-condition">{weatherInfo.label}</p>
              <p className="muted">
                Feels like {temperature(weather.apparent_temperature)}{unitSymbol}
              </p>
            </div>

            <div className="weather-big-icon">
              {weatherInfo.icon}
            </div>
          </div>

          <div className="section-heading">
            <div>
              <p className="eyebrow">WEATHER DETAILS</p>
              <h2>Today's Conditions</h2>
            </div>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <span className="metric-icon">💧</span>
              <p className="muted">Humidity</p>
              <h3>{weather.relative_humidity_2m}%</h3>
            </div>

            <div className="metric-card">
              <span className="metric-icon">🌬️</span>
              <p className="muted">Wind Speed</p>
              <h3>{weather.wind_speed_10m} km/h</h3>
            </div>

            <div className="metric-card">
              <span className="metric-icon">🌡️</span>
              <p className="muted">Feels Like</p>
              <h3>{temperature(weather.apparent_temperature)}{unitSymbol}</h3>
            </div>
          </div>

          <p className="data-note">
            Last updated: {weather.time.replace("T", " ")}
            {" "}· Data provided by Open-Meteo
          </p>
        </>
      )}
    </section>
  );
}

export default Home;
