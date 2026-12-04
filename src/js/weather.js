import {WEATHER_CODES} from "./icons.js"
import axios from "axios"

const weatherLoader = document.querySelector("#weather-loader")
const weatherError = document.querySelector("#weather-error")

const weatherResult = document.querySelector("#weather-result")
const weatherCity = document.querySelector("#weather-city")
const weatherIcon = document.querySelector("#weather-icon")
const weatherTemperature = document.querySelector("#weather-temperature")
const weatherDescription = document.querySelector("#weather-description")
const weatherPrecipitation = document.querySelector("#weather-precipitation")
const weatherWind = document.querySelector("#weather-wind")
const weatherAdvice = document.querySelector("#weather-advice")

export const weatherMeto = async (ville) => {

    const ulr1 = "https://geocoding-api.open-meteo.com/v1/search"
    const ulr2 = "https://api.open-meteo.com/v1/forecast"

    weatherLoader.classList.remove("hidden")
    weatherError.classList.add("hidden")

    try {
        const response1 = await axios.get(`${ulr1}?name=${encodeURIComponent(ville)}&count=1&language=fr&countryCode=MA`)
        const data1 = response1.data
        if(!data1.results || data1.results.length === 0) throw new Error(`la ${ville} n'existe pas`)

        const { name, latitude, longitude } = data1.results[0]
        const response2 = await axios.get(`${ulr2}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m,weather_code`)
        const data2 = response2.data.current
        console.log(data2)

        weatherCity.textContent = name
        weatherTemperature.textContent = `${data2.temperature_2m} °C`
        weatherPrecipitation.textContent = `${data2.precipitation} mm`
        weatherWind.textContent = `${data2.wind_speed_10m} Km/h`
        weatherIcon.textContent = WEATHER_CODES[data2.weather_code].icon
        weatherDescription.textContent = WEATHER_CODES[data2.weather_code].label
        
        weatherAdvice.textContent = ""

        if(data2.precipitation === 0){
            weatherAdvice.textContent = "Aucune pluie : vérifiez les besoins en eau des plantes."
        }else if(data2.precipitation > 0 && data2.precipitation < 5){
            weatherAdvice.textContent = "Pluie légère : vérifiez l'humidité du sol avant l'arrosage."
        }else{
            weatherAdvice.textContent = "Pluie importante : évitez d'arroser si le sol est humide."
        }


        weatherLoader.classList.add("hidden")
        weatherResult.classList.remove("hidden") 

    } catch (error) {
        weatherResult.classList.add("hidden") 
        weatherError.classList.remove("hidden")

        weatherError.textContent = error.message.includes("n'existe pas") ? error.message
            : (error.request && !error.response) ? "Erreur de connexion. Vérifiez votre connexion."
                : "Une erreur est survenue" 
    }finally{
        weatherLoader.classList.add("hidden")
    }
}

