import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  const getWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city')
      return
    }

    setError('')

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      )
      const geoData = await geoResponse.json()

      if (!geoData.results) {
        setError('City not found')
        return
      }

      const { latitude, longitude, name } = geoData.results[0]

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
      )
      const data = await response.json()

      setWeather({ ...data.current, name })
    } catch {
      setError('Unable to get weather. Try again.')
    }
  }

  return (
    <div className="app">
      <h1>Weather App</h1>
      <p>Check the weather in your city</p>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />

      <button onClick={getWeather}>Search</button>

      {error && <p>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <h1>{weather.temperature_2m} °C</h1>
          <p>Humidity: {weather.relative_humidity_2m}%</p>
          <p>Wind speed: {weather.wind_speed_10m} km/h</p>
        </div>
      )}
    </div>
  )
}

export default App