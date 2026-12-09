import { useState, useRef } from 'react'
import './App.css'
import getWeather from './script'

function App() {
  const [weather, setWeather] = useState(null)
  const selectRef = useRef(null)

  async function showWeather(city) {
    if (!city.trim()) return
    const data = await getWeather(city.trim())
    if(!data) return
    setWeather(data)
  }

  function onSubmit(event) {
    event.preventDefault()
    console.log("city: ", selectRef.current.value)
    showWeather(selectRef.current.value)
  }

  return (
    <>
      <main>
        <div id="container">
          <h1>Weather App</h1>
          <div id="data-container">
            <h2 id="location" className={weather ? "" : "hidden"}>
              {weather?.name ?? "N/A"}
            </h2>
            <img 
              id="weather-icon" 
              className={weather ? "" : "hidden"} 
              src={weather ? weather?.weather?.[0]?.icon : "#"}
              alt={weather ? weather?.weather?.[0]?.description : "N/A"}
            />
            <div 
              id="main-temperature" 
              className={weather ? "" : "hidden"}>
                Temperature: {weather?.main?.temp ?? "N/A"} °C
            </div>
            <div 
              id="feels-like" 
              className={weather ? "" : "hidden"}>
                Feels like: {weather?.main?.feels_like ?? "N/A"} °C
            </div>
            <div 
              id="humidity" 
              className={weather ? "" : "hidden"}>
              Humidity: {weather?.main?.humidity ?? "N/A"} %
            </div>
            <div 
              id="wind" 
              className={weather ? "" : "hidden"}>
              Wind: {weather?.wind?.speed ?? "N/A"} m/s
            </div>
            <div 
              id="wind-gust" 
              className={weather ? "" : "hidden"}>
                Wind Gust: {weather?.wind?.gust ?? "N/A"} m/s
            </div>
            <div 
              id="weather-main" 
              className={weather ? "" : "hidden"}>
              Weather: {weather?.weather?.[0]?.main ?? "N/A"}
            </div>
          </div>
          <div id="btn-container">
            <form id="form" onSubmit={onSubmit}>
              <label for="">Selecciona ciudad:</label>
              <select name="" id="select" ref={selectRef}>
                <option value=""></option>
                <option value="new york">New York</option>
                <option value="los angeles">Los Angeles</option>
                <option value="chicago">Chicago</option>
                <option value="paris">Paris</option>
                <option value="tokyo">Tokyo</option>
                <option value="london">London</option>
              </select>
              <button id="get-weather-btn">Pedir datos</button>
            </form>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
