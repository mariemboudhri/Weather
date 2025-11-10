import React from 'react'
import '../style/Weather.css'
import SearchBar from '../components/Search'
import WeatherCard from '../components/WeatherCard'

const weatherData = [
  { city: 'Tunis', temperature: 18, icon: '/assets/some_clouds.png' },
  { city: 'Bizerte', temperature: 22, icon: '/assets/some_sun.png' },
  { city: 'Sousse', temperature: 25, icon: '/assets/some_rain.png' },
  { city: 'Gafsa', temperature: 16, icon: '/assets/some_sun.png' },
]

export default function Weather() {
  return (
    <div className="weather-page">
      <h1>🌤️ Météo</h1>
      <SearchBar />

      <div className="weather-container">
        {weatherData.map((item, index) => (
          <WeatherCard
            key={index}
            city={item.city}
            temperature={item.temperature}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  )
}
