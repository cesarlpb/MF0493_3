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
        return;
    }
    const data = await res.json()
    
    const h2 = $("city-name")
    h2.textContent = data.name
    h2.className = ''

    // img -> weather-icon

    // main-temperature

    // feels-like

    // humidity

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