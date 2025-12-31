const apiKey = "92f426a896b265d5dae00864beac2143";

const searchBtn = document.getElementById("searchBtn");
const currentLocationBtn = document.getElementById("currentLocationBtn");
const weatherDisplay = document.getElementById("weatherDisplay");
const cityInput = document.getElementById("cityInput");


function displayWeather(data) {
  if (data.cod === 200) {
    weatherDisplay.innerHTML = `
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
      <p class="weather-info">${data.weather[0].description}</p>
      <p class="weather-info">🌡️ Temp: ${data.main.temp} °C</p>
      <p class="weather-info">🤒 Feels Like: ${data.main.feels_like} °C</p>
      <p class="weather-info">💧 Humidity: ${data.main.humidity}%</p>
      <p class="weather-info">💨 Wind: ${data.wind.speed} m/s</p>
    `;

    changeBackground(data.weather[0].description, data.weather[0].icon);
  } else {
    weatherDisplay.innerHTML = "<p style='color:red;'>City not found 😕</p>";
  }
}

function changeBackground(weather, icon) {
  if (icon.endsWith("n")) {
    document.body.style.background =
      "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)";
    document.body.style.color = "#fff";
  } else if (weather.includes("cloud")) {
    document.body.style.background =
      "linear-gradient(to bottom, #b0c4de, #d3d3d3)";
    document.body.style.color = "#000";
  } else if (weather.includes("rain")) {
    document.body.style.background =
      "linear-gradient(to bottom, #87cefa, #4682b4)";
    document.body.style.color = "#000";
  } else if (weather.includes("clear")) {
    document.body.style.background =
      "linear-gradient(to bottom, #fdd835, #fbc02d)";
    document.body.style.color = "#000";
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return;

  weatherDisplay.innerHTML = "Loading...";
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => displayWeather(data))
    .catch(() => weatherDisplay.innerHTML = "Error fetching data");
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});


currentLocationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    weatherDisplay.innerHTML = "Geolocation not supported";
    return;
  }

  weatherDisplay.innerHTML = "Fetching location...";
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`)
      .then(res => res.json())
      .then(data => displayWeather(data));
  });
});






