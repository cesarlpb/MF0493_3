async function getWeather(city) {
    if (typeof city !== "string" || !city.trim()) {
        return null
    }
    const url = "https://weather-proxy.freecodecamp.rocks/api/city/" + encodeURIComponent(city.trim())
    
    try {
      const res = await fetch(url)
      if (!res.ok) {
        alert("Something went wrong, please try again later")
        return null
      }
      return await res.json()
    } catch (error) {
      console.error(error)
      alert("Something went wrong, please try again later")
      return null
    }
}

export default getWeather