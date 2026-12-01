async function showWeather(city) {
    if (typeof city === "string" && city.trim() !== "") {
        await getWeather(city.trim());
    }
}

// Equivale a:
// const $ = id => document.getElementById(id)
function $(id){
    return document.getElementById(id)
}

async function getWeather(city){
    if (typeof city !== "string" || !city.trim()) {
        return;
    }
    let url = "https://weather-proxy.freecodecamp.rocks/api/city/" + encodeURIComponent(city.trim())
    
    const res = await fetch(url)
    if (!res.ok) {
        alert("Something went wrong, please try again later")
        return;
    }
    const data = await res.json()
    
    const h2 = $("city-name")
    h2.textContent = data.name ?? "N/A"
    h2.className = ''

    // img -> weather-icon
    const img = $("weather-icon")
    const src = data.weather[0].icon ?? "N/A"
    const alt = data.weather[0].description ?? "N/A"
    img.src = src
    img.alt = alt
    img.className = ''
    // main-temperature
    const temp = $("main-temperature")
    const mainTemp = data.main.temp ?? "N/A"
    temp.textContent = "Temperature: " + mainTemp + " °C"
    temp.className = ''
    // feels-like
    const feels = $("feels-like")
    const feelsLike = data.main.feels_like ?? "N/A"
    feels.textContent = "Feels like: " + feelsLike + " °C"
    feels.className = ''
    // humidity
    const h = $("humidity")
    const humidity = data.main.humidity ?? "N/A"
    h.textContent = "Humidity: " + humidity + " %"
    h.className = ''
    // wind

    // wind-gust

    // weather-main

    // location

}

$("form").addEventListener("submit", (event) => {
    event.preventDefault()
    const city = $("select").value
    showWeather(city);
});