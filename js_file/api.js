async function fetchWeather(variable, pastDays = 1) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=61.4991&longitude=23.7871&hourly=${variable}&past_days=${pastDays}&forecast_days=0&timezone=Europe/Helsinki`;

  const response = await fetch(url);
  const data = await response.json();

  return {
    time: data.hourly.time,
    values: data.hourly[variable]
  };
}