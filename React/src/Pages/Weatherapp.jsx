import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "21f89ad68c4843d7879170955250612";

  const fetchWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no
      `);
      const data = await response.json();

      if (data.error) {
        setError("City not found!");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch {
      setError("Error fetching weather!");
    }
  };

  return (
    <div className="weather-container">
      <h1>Weather App </h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search city..."
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-box">
          <h2>{weather.location.name}, {weather.location.country}</h2>
          <img src={weather.current.condition.icon} alt="weather icon" />
          <h3>{weather.current.condition.text}</h3>
          <h1>{weather.current.temp_c}°C</h1>
          <div style={{display: "flex" , gap: "20px", justifyContent: "center" }}>
          <p>Humidity: {weather.current.humidity}%</p>
          <p>Wind: {weather.current.wind_kph} km/h</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;