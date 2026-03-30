const apiKey = '636e308afb13a093eb06da27ff35fdcd';

const inputBox = document.getElementById("inputBox");

async function searchWeather() {
    const city = inputBox.value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();
        console.log(data);

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        // Convert time
        const sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
        const sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString();

        // Update UI
        document.getElementById("cityName").innerText = "Weather in " + city;
        document.getElementById("temp").innerText = data.main.temp + " °C";
        document.getElementById("feels_like").innerText = data.main.feels_like + " °C";
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("cloud_pct").innerText = data.clouds.all + "%";
        document.getElementById("wind_speed").innerText = data.wind.speed + " km/h";
        document.getElementById("wind_degrees").innerText = data.wind.deg;

        // New Features
        document.getElementById("sunrise").innerText = sunriseTime;
        document.getElementById("sunset").innerText = sunsetTime;
        document.getElementById("feels_like_full").innerText = data.main.feels_like + " °C";
        document.getElementById("wind_gust").innerText = data.wind.gust || "N/A";

    } catch (error) {
        console.error(error);
        alert("Error fetching weather data!");
    }
}

// Default Load
window.onload = () => {
    inputBox.value = "Delhi";
    searchWeather();
};