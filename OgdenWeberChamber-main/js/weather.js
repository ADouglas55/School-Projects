function toggleweather(){
    console.log(document.getElementById("weathertable").classList)
    document.getElementById("weathertable").classList.toggle("hide")
}

const weatherURL = "https://api.openweathermap.org/data/2.5/weather?lat=41.22276&lon=-111.97042&appid=bdc18c3c83f3b30877e8028a22b7c78a&units=imperial";

fetch(weatherURL)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Weather request failed: ${response.status}`);
    }
    return response.json();
  })
  .then((jsObject) => {
    console.log(jsObject);
    document.getElementById('temp').textContent = jsObject.main.temp.toFixed(0);
    document.getElementById('Humidity').textContent = `${jsObject.main.humidity}%`;
    document.getElementById('sky').textContent = jsObject.weather[0].description;
  })
  .catch((error) => {
    console.error(error);
    document.getElementById('temp').textContent = "--";
    document.getElementById('sky').textContent = "Unavailable";
  });