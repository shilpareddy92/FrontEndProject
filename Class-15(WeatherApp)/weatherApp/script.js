const form = document.querySelector("form");
const searchField = document.querySelector(".searchField");
const tempratureField = document.querySelector(".temp");
const cityField = document.querySelector(".time_location p");
const dateField = document.querySelector(".time_location span");
const emojiField = document.querySelector(".weather-icon img");
const weatherField = document.querySelector(".weather_condition span");

const values = document.querySelectorAll(".detail-item .value");

const feelsLikeField = values[0];
const humidityField = values[1];
const windField = values[2];
const visibilityField = values[3];
const uvField = values[4];
const pressureField = values[5];

let target = "Augsburg";

form.addEventListener("submit", search);
function search(e) {
  e.preventDefault(); //to avoid refresh
  target = searchField.value;
  fetchData(target);
}
async function fetchData(target) {
  try {
    let endPoint = `http://api.weatherapi.com/v1/current.json?key=7366f000d8ea4eaab72112350252911&q=${target}&aqi=no`;
    let response = await fetch(endPoint);//meta data
    let data = await response.json();//json data

    console.log(response);
    console.log(data);

    let currTemp = data.current.temp_c;
    let cityName = data.location.name;
    let localTime = data.location.localtime;
    let condition = data.current.condition.text;
    let conditionIcon = data.current.condition.icon;
    let feelslike = data.current.feelslike_c;
    let humidity = data.current.humidity;
    let wind = data.current.wind_kph;
    let visibility = data.current.vis_km;
    let uvIndex = data.current.uv;
    let pressure = data.current.pressure_mb;
    updateWeather(
      currTemp,
      cityName,
      localTime,
      condition,
      conditionIcon,
      feelslike,
      humidity,
      wind,
      visibility,
      uvIndex,
      pressure
    );
  } catch (error) {
    console.log(error);
  }
}

function updateWeather(
  currTemp,
  cityName,
  localTime,
  condition,
  conditionIcon,
  feelslike,
  humidity,
  wind,
  visibility,
  uvIndex,
  pressure
) {
  tempratureField.innerText = currTemp + "°";
  cityField.innerText = cityName;
  dateField.innerText = localTime;
  weatherField.innerText = condition;
  emojiField.src = conditionIcon;
  feelsLikeField.innerText = feelslike + "°";
  humidityField.innerText = humidity + "%";
  windField.innerText = wind + " km/h";
  visibilityField.innerText = visibility + " km";
  uvField.innerText = uvIndex;
  pressureField.innerText = pressure + " hPa";

  searchField.value = " ";
}

fetchData(target);
