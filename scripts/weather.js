const date = document.getElementById('date');
const city = document.getElementById('city');
const description = document.getElementById('description');
const temp = document.getElementById('temp');
const tempImg = document.getElementById('tempImg');
const tempMax = document.getElementById('tempMax');
const tempMin = document.getElementById('tempLow');

const inputCity = document.getElementById('searchBarInput');
const searchBtn = document.getElementById('searchIcon');

const months = ["January", "February", "March", "April"
  , "May", "June", "July", "August", "September"
  , "October", "November", "December"];

let dateObj = new Date();
let month = months[dateObj.getUTCMonth()];
let day = dateObj.getUTCDate() - 1;
let year = dateObj.getUTCFullYear();

date.innerHTML = `${month} ${day} ${year}`;

const app = document.getElementById('app');

const getWeather = async () => {
  try{
    const weatherResponse = await fetch(
      `http://api.openweathermap.org/data/2.5/weather?q=${inputCity.value}&appid="api-token"`
    , {
      headers: {
        Accept: "application/json"
      }
    });

    const weatherData = await weatherResponse.json();

    console.log(weatherData);

    city.innerHTML = `${weatherData.name}`;
    description.innerHTML = `${weatherData.weather[0].main}`;
    tempImg.innerHTML = `<img src="http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png" />`;
    temp.innerHTML = `<h2>${Math.round(weatherData.main.temp - 273.15)}°C</h2>`
    tempMax.innerHTML = `${(weatherData.main.temp_max -273.15).toFixed(2)}°C`;
    tempMin.innerHTML = `${(weatherData.main.temp_min - 273.15).toFixed(2)}°C`;

  } catch(error){
    console.log(error)
  }
};

searchBtn.addEventListener('click', () => {
  getWeather();
})
