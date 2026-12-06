
import { useEffect, useState } from "react";

const CITIES = [
  { name: "Kathmandu", country: "Nepal", latitude: 27.7172, longitude: 85.3240 },
  { name: "London", country: "UK", latitude: 51.5072, longitude: -0.1276 },
  { name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "New York", country: "USA", latitude: 40.7128, longitude: -74.0060 },
  { name: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093 },
  { name: "Dubai", country: "UAE", latitude: 25.2048, longitude: 55.2708 }
];

const WEATHER_CODES = {
  0: ["Clear Sky", "☀️"],
  1: ["Mainly Clear", "🌤️"],
  2: ["Partly Cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Fog", "🌫️"],
  51: ["Light Drizzle", "🌦️"],
  53: ["Drizzle", "🌦️"],
  55: ["Heavy Drizzle", "🌧️"],
  61: ["Slight Rain", "🌦️"],
  63: ["Moderate Rain", "🌧️"],
  65: ["Heavy Rain", "🌧️"],
  71: ["Light Snow", "🌨️"],
  73: ["Snow", "❄️"],
  75: ["Heavy Snow", "❄️"],
  80: ["Rain Showers", "🌦️"],
  81: ["Rain Showers", "🌧️"],
  82: ["Heavy Rain Showers", "⛈️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm", "⛈️"],
  99: ["Severe Thunderstorm", "⛈️"]
};

function Home() {
  const [cityName, setCityName] = useState("Kathmandu");

  const [unit, setUnit] = useState(
    () => localStorage.getItem("weather-unit") || "celsius"
  );

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const selectedCity =
    CITIES.find((city) => city.name === cityName) || CITIES[0];

  // Save temperature preference in Local Storage
  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  // Fetch live weather data
  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");

      const url = new URL(
        "https://api.open-meteo.com/v1/forecast"
      );

      url.search = new URLSearchParams({
        latitude: selectedCity.latitude,
        longitude: selectedCity.longitude,
        current:
          "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        temperature_unit:
          unit === "celsius" ? "celsius" : "fahrenheit",
        wind_speed_unit: "kmh",
        timezone: "auto"
      }).toString();

      try {
        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();

        if (!data.current) {
          throw new Error("Weather data is unavailable.");
        }

        setWeather(data.current);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [
    selectedCity.latitude,
    selectedCity.longitude,
    unit,
    retry
  ]);

  const description = weather
    ? WEATHER_CODES[weather.weather_code] || [
        "Weather Unavailable",
        "🌡️"
      ]
    : null;

  const symbol = unit === "celsius" ? "°C" : "°F";

  return (
    <section className="page container">

      <div className="hero">
        <div>
          <p className="eyebrow">LIVE WEATHER DASHBOARD</p>
          <h1>Weather, Wherever You Are.</h1>
          <p className="hero-copy">
            Check current weather conditions for cities around the world.
          </p>
        </div>

        <div className="sun-art">🌤️</div>
      </div>

      <div className="controls-card">

        <div className="field-group">
          <label htmlFor="city-select">Choose a City</label>

          <select
            id="city-select"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
          >
            {CITIES.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}, {city.country}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="unit-select">
            Temperature Unit
          </label>

          <select
            id="unit-select"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
          </select>
        </div>

      </div>

      <div className="weather-heading">
        <div>
          <p className="eyebrow">CURRENT CONDITIONS</p>
          <h2>
            {selectedCity.name}, {selectedCity.country}
          </h2>
        </div>

        <span className="live-label">
          <span className="live-dot"></span>
          Live Data
        </span>
      </div>

      {loading && (
        <div className="status-card">
          Loading current weather...
        </div>
      )}

      {error && (
        <div className="error-card" role="alert">
          {error}
          <button
            className="text-button"
            onClick={() => setRetry((count) => count + 1)}
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && weather && (
        <>
          <div className="weather-card">

            <div className="main-weather">
              <span className="weather-emoji">
                {description[1]}
              </span>

              <div>
                <p className="temperature">
                  {Math.round(weather.temperature_2m)}
                  {symbol}
                </p>

                <p className="condition">
                  {description[0]}
                </p>
              </div>
            </div>

            <p className="feels-like">
              Feels Like: {Math.round(weather.apparent_temperature)}
              {symbol}
            </p>

          </div>

          <div className="metrics-grid">

            <article className="metric-card">
              <span className="metric-icon">💧</span>
              <p className="metric-label">Humidity</p>
              <p className="metric-value">
                {weather.relative_humidity_2m}%
              </p>
            </article>

            <article className="metric-card">
              <span className="metric-icon">💨</span>
              <p className="metric-label">Wind Speed</p>
              <p className="metric-value">
                {weather.wind_speed_10m} km/h
              </p>
            </article>

            <article className="metric-card">
              <span className="metric-icon">🌡️</span>
              <p className="metric-label">Feels Like</p>
              <p className="metric-value">
                {Math.round(weather.apparent_temperature)}
                {symbol}
              </p>
            </article>

          </div>

          <p className="updated-note">
            Local Observation Time: {weather.time?.replace("T", " ")}
          </p>
        </>
      )}

      <p className="data-credit">
        Weather information provided by Open-Meteo.
      </p>

    </section>
  );
}

export default Home;
