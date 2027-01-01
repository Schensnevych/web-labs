import { loadJSON } from "./api.js";

// Погода у місті закладу
const weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=49.59&longitude=34.55&current=temperature_2m";

// Порада залежить від температури
function getWeatherTip(degrees) {
    if (degrees < 10) {
        return "Зігрійтеся гарячим лате.";
    } else {
        return "Чекаємо на літній терасі.";
    }
}

// Запитуємо погоду й показуємо рядок
export async function showWeather() {
    try {
        const data = await loadJSON(weatherURL);
        const degrees = Math.round(data.current.temperature_2m);
        document.querySelector("#weather").textContent = `Зараз у Полтаві ${degrees} °C. ${getWeatherTip(degrees)}`;
        document.querySelector("#weather-box").hidden = false;
    } catch (error) {
        console.error(error);
    }
}
