// script.js

async function getWeather(){

    let city = document.getElementById("city").value;

    document.getElementById("btnText").innerHTML =
    "Loading...";

    let apiKey = "f1721de9d54dc6fbd8f040c589a1187f";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        let response = await fetch(url);

        let data = await response.json();

        if(data.cod === "404"){

            document.getElementById("cityName").innerHTML =
            "City not found";

            document.getElementById("btnText").innerHTML =
            "Search";

            return;
        }

        let icon =
        data.weather[0].icon;

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

        let weatherType =
        data.weather[0].main;

        if(weatherType === "Clouds"){

            document.body.style.background =
            "linear-gradient(to right,#757f9a,#d7dde8)";
        }

        else if(weatherType === "Rain"){

            document.body.style.background =
            "linear-gradient(to right,#4b79a1,#283e51)";
        }

        else if(weatherType === "Clear"){

            document.body.style.background =
            "linear-gradient(to right,#56ccf2,#2f80ed)";
        }

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("temperature").innerHTML =
        `${data.main.temp}°C`;

        document.getElementById("description").innerHTML =
        data.weather[0].description;

        document.getElementById("humidity").innerHTML =
        `Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerHTML =
        `Wind Speed: ${data.wind.speed} km/h`;

        let currentDate = new Date();

        document.getElementById("dateTime").innerHTML =
        currentDate.toLocaleString();

        document.getElementById("btnText").innerHTML =
        "Search";
    }

    catch(error){

        document.getElementById("cityName").innerHTML =
        "Error fetching data";

        document.getElementById("btnText").innerHTML =
        "Search";
    }
}

document.getElementById("city")
.addEventListener("keypress",function(event){

    if(event.key === "Enter"){

        getWeather();
    }
});