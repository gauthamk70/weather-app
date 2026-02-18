import React, { useState } from "react";

const apiKey = "ec5333b925a7b557d7cf3239ccda82b9"
const apiUrl =  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

function Hero() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function getWeather() {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(apiUrl + city + `&appid=${apiKey}`);
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found");
        setLoading(false);
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("Failed to fetch weather");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-start justify-center bg-gradient-to-br from-blue-400 to-blue-700 px-4">
      
      <div className="bg-white/90 backdrop-blur-md shadow-xl mt-[100px] rounded-2xl p-6 w-full max-w-sm">

        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Weather App
        </h1>

        {/* Input */}
        <div className="flex gap-2">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            type="text"
            placeholder="Enter city"
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={getWeather}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center mt-4 text-gray-600">Loading...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center mt-4 text-red-500">{error}</p>
        )}

        {/* Weather Card */}
        {weather && (
          <div className="mt-6 text-center">

            <h2 className="text-xl font-semibold text-gray-800">
              {weather.name}
            </h2>

            <img
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <p className="text-3xl font-bold text-gray-800">
              {weather.main.temp}°C
            </p>

            <p className="text-gray-600 capitalize">
              {weather.weather[0].description}
            </p>

            <div className="flex justify-between mt-4 text-sm text-gray-700">
              <span>Humidity: {weather.main.humidity}%</span>
              <span>Pressure: {weather.main.pressure} hPa</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Hero;
