function getWeather() {
    var cityName = document.getElementById("city").value;

    var apiKey = "4608d522866c00d5c116a289d63cef32"; // 👈 yaha apni API key dalna
    var url = "https://api.openweathermap.org/data/2.5/weather?q=" 
              + cityName + "&appid=" + apiKey + "&units=metric";

    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            var temperature = data.main.temp;
            var weather = data.weather[0].description;

            document.getElementById("result").innerHTML =
                "🌍 City: " + cityName + "<br>" +
                "🌡 Temperature: " + temperature + "°C<br>" +
                "☁ Condition: " + weather;
        })
        .catch(function(error) {
            document.getElementById("result").innerHTML = "Error fetching data";
        });
}