import './App.css'

function App() {

  // Colocar las funciones que tenemos en script.js
  
  // Adaptar las funciones a React
  
  // Cambiar el fetch => actualice estado
  
  // Controlar el submit

  return (
    <>
      <main>
        <div id="container">
          <h1>Weather App</h1>
          <div id="data-container">
            <h2 id="location" class="hidden"></h2>
            <img id="weather-icon" class="hidden" src="#" alt="img"/>
              <div id="main-temperature" class="hidden">main temp</div>
              <div id="feels-like" class="hidden">feels-like</div>
              <div id="humidity" class="hidden">humidity</div>
              <div id="wind" class="hidden">wind</div>
              <div id="wind-gust" class="hidden">wind-gust</div>
              <div id="weather-main" class="hidden">weather-main </div>
              <div id="location" class="hidden">location</div>
          </div>
          <div id="btn-container">
            <form id="form">
              <label for="">Selecciona ciudad:</label>
              <select name="" id="select">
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
