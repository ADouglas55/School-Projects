const forecastURL = "https://api.openweathermap.org/data/2.5/forecast?lat=41.22276&lon=-111.97042&appid=bdc18c3c83f3b30877e8028a22b7c78a&units=imperial";

fetch(forecastURL)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Forecast request failed: ${response.status}`);
    }
    return response.json();
  })
  .then((jsObject) => {
    console.log(jsObject);

    const days = new Map();

    jsObject.list.forEach((forecast) => {
      const date = forecast.dt_txt.split(" ")[0];

      if (!days.has(date)) {
        days.set(date, { min: forecast.main.temp_min, max: forecast.main.temp_max, timestamp: forecast.dt });
      } else {
        const values = days.get(date);
        values.min = Math.min(values.min, forecast.main.temp_min);
        values.max = Math.max(values.max, forecast.main.temp_max);
      }
    });

    const today = new Date().toISOString().split("T")[0];
    const upcomingDays = [...days.entries()].filter(([date]) => date !== today).slice(0, 3);
    const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    upcomingDays.forEach(([date, values], index) => {
      const dayName = weekday[new Date(values.timestamp * 1000).getDay()];
      document.getElementById(`dayofweek${index + 1}`).textContent = dayName;
      document.getElementById(`forecast${index + 1}`).textContent =
        `${values.min.toFixed(0)} / ${values.max.toFixed(0)}`;
    });
  })
  .catch((error) => {
    console.error(error);
    for (let index = 1; index <= 3; index++) {
      document.getElementById(`dayofweek${index}`).textContent = "Unavailable";
      document.getElementById(`forecast${index}`).textContent = "--";
    }
  });