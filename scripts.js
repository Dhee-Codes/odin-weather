let weather;

const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");

const locationHead = document.querySelector("#location");
const temperature = document.querySelector("#temp");
const conditions = document.querySelector("#conditions");
const icon = document.querySelector("#icon");
const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind");
const precip = document.querySelector("#precip");
const forecast = document.querySelector("#forecast");

async function getWeather() {
  const userInput = searchInput.value.trim();
  const searchTerm = userInput || "London";

  const url = new URL(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(searchTerm)}?unitGroup=metric`,
  );

  try {
    const response = await fetch(url);
    const data = await response.json();
    weather = data;
    showWeather();
    console.log(weather);
  } catch (error) {
    console.log(error);
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  getWeather();
});
getWeather();

function showWeather() {
  if (!weather) return;

  locationHead.textContent = weather.resolvedAddress;
  temperature.textContent = formatTemp(weather.currentConditions.temp);
  conditions.textContent = weather.currentConditions.conditions;
  feelsLike.textContent = formatTemp(weather.currentConditions.feelslike);
  humidity.textContent = `${weather.currentConditions.humidity}%`;
  windSpeed.textContent = `${weather.currentConditions.windspeed} km/h`;
  precip.textContent = `${weather.currentConditions.precipprob}%`;
  forecast.innerHTML = "";
  weather.days.forEach((date) => {
    const dayName = getDayName(date.datetime);
    const card = `
      <li>
        <span>${dayName}</span>
        <strong>${formatTemp(date.tempmax)}°</strong>
        <span class="low">${formatTemp(date.tempmin)}°</span>
      </li>
    `;
    forecast.innerHTML += card;
  });
}

function getDayName(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

function formatTemp(celsius) {
  const unit = document.querySelector('input[name="unit"]:checked').value;
  const value = unit === "f" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit.toUpperCase()}`;
}

document.querySelectorAll('input[name="unit"]').forEach((radio) => {
  radio.addEventListener("change", showWeather);
});