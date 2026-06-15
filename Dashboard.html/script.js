// Convert weather code → emoji icon
function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code <= 3) return "☁️";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 95) return "⛈️";
    return "🌍";
}

function getWeather() {
    const city = document.getElementById("cityInput").value.toLowerCase();

    let lat, lon;

    // City list
    if (city === "new york") {
        lat = 40.7128; lon = -74.0060;
    } else if (city === "los angeles") {
        lat = 34.0522; lon = -118.2437;
    } else if (city === "london") {
        lat = 51.5074; lon = -0.1278;
    } else if (city === "san francisco") {
        lat = 37.7749; lon = -122.4194;
    } else if (city === "havre de grace") {
        lat = 39.5493; lon = -76.0916;
    } else if (city === "bel air") {
        lat = 39.5359; lon = -76.3483;
    } else if (city === "fallston") {
        lat = 39.5145; lon = -76.3483;
    } else if (city === "italy") {
        lat = 42.8333; lon = 12.8333;
    } else {
        document.getElementById("weatherResult").innerHTML = "❌ City not found";
        return;
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const temp = data.current_weather.temperature;
            const wind = data.current_weather.windspeed;
            const code = data.current_weather.weathercode;

            const icon = getWeatherIcon(code);

            // Change background
            if (code === 0) {
                document.body.style.background =
                    "linear-gradient(to right, #fceabb, #f8b500)";
            } else if (code <= 3) {
                document.body.style.background =
                    "linear-gradient(to right, #bdc3c7, #2c3e50)";
            } else {
                document.body.style.background =
                    "linear-gradient(to right, #4facfe, #00f2fe)";
            }

            document.getElementById("weatherResult").innerHTML =
                `<div class="card">
                    <h2>${icon}</h2>
                    <p><strong>${city.toUpperCase()}</strong></p>
                    <p>Temperature: ${temp}°C</p>
                    <p>Wind: ${wind} km/h</p>
                </div>`;
        })
        .catch(() => {
            document.getElementById("weatherResult").innerHTML =
                "⚠️ Error getting weather.";
        });
}