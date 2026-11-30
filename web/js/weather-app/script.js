function showWeather(event){
    // pasamos event y quitamos la recarga por defecto del form
    event.preventDefault()
    console.log(event)
}

async function getWeather(city){
    let url = "https://weather-proxy.freecodecamp.rocks/api/city/"
    if(city){
        url += city.toLowerCase()
    }
    const res = await fetch(url)
    const data = await res.json()
    
    const h2 = document.getElementById("city-name")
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