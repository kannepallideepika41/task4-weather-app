async function getWeather(){
    let data = await response.json();
    let icon =
data.weather[0].icon;

document.getElementById("weatherIcon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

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

            alert("City not found");

            return;
        }
        document.getElementById("btnText").innerHTML =
"Search";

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
document.getElementById("city")
.addEventListener("keypress",function(event){

    if(event.key === "Enter"){

        getWeather();
    }
});