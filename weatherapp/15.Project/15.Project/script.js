const API_KEY = "abcd1234efgh5678ijkl9012";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather?q=";

window.addEventListener("load", () => fetchWeather("Delhi"));

function reload() {
    window.location.reload();
}

async function fetchWeather(city) {
    try {
        const res = await fetch(
            `${WEATHER_URL}${city}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) {
            throw new Error("City not found");
        }

        const data = await res.json();
        bindWeatherData(data);
    } catch (error) {
        alert(error.message);
    }
}

function bindWeatherData(data) {
    const cityName = document.getElementById("city-name");
    const temperature = document.getElementById("temperature");
    const weatherType = document.getElementById("weather-type");
    const humidity = document.getElementById("humidity");
    const wind = document.getElementById("wind");
    const weatherIcon = document.getElementById("weather-icon");

    cityName.innerText = data.name;
    temperature.innerText = `${Math.round(data.main.temp)}°C`;
    weatherType.innerText = data.weather[0].main;
    humidity.innerText = `${data.main.humidity}%`;
    wind.innerText = `${data.wind.speed} km/h`;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

const searchButton = document.getElementById("search-button");
const searchText = document.getElementById("search-text");

searchButton.addEventListener("click", () => {
    const city = searchText.value.trim();
    if (!city) return;
    fetchWeather(city);
});
