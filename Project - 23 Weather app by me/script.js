const apiKey = "9994725f8dba142e941a8a5c134233a0";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const srcBox = document.querySelector(".search input");
const srcbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = fetch(apiURL + city + `&appid=${apiKey}`);
    var data = await (await response).json();

    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = 'assets/clouds.png'
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = 'assets/clear.png'
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = 'assets/drizzle.png'
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = 'assets/rain.png'
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = 'assets/mist.png'
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = 'assets/snow.png'
    }
}

srcbtn.addEventListener("click", () => {
    checkWeather(srcBox.value);
})

