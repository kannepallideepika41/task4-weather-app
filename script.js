async function getWeather(){

    let city = document.getElementById("city").value;

    let apiKey = "f1721de9d54dc6fbd8f040c589a1187f";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        let response = await fetch(url);

        let data = await response.json();

        if(data.cod === "404"){

            alert("City not found");

            return;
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
    }

    catch(error){

        alert("Something went wrong");
    }
}