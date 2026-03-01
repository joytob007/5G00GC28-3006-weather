let chart;

async function loadData(variable, days = 1) {
  const data = await fetchWeather(variable, days);

  displayTable(data.time, data.values);
  drawChart(data.time, data.values);
  displayStats(data.values);
}

function displayTable(times, values) {
  const table = document.getElementById("dataTable");
  table.innerHTML = "";

  for (let i = values.length - 20; i < values.length; i++) {
    table.innerHTML += `
      <tr>
        <td>${times[i]}</td>
        <td>${values[i]}</td>
      </tr>
    `;
  }
}

function drawChart(times, values) {
  const ctx = document.getElementById('chart');

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: times.slice(-20),
      datasets: [{
        label: 'Weather Data',
        data: values.slice(-20)
      }]
    }
  });
}

function displayStats(values) {
  const statsDiv = document.getElementById("stats");
  if (!statsDiv) return;

  statsDiv.innerHTML = `
    <h3>Statistics</h3>
    <p>Mean: ${mean(values).toFixed(2)}</p>
    <p>Median: ${median(values).toFixed(2)}</p>
    <p>Min: ${min(values)}</p>
    <p>Max: ${max(values)}</p>
    <p>Range: ${range(values)}</p>
    <p>Std Dev: ${stdDev(values).toFixed(2)}</p>
  `;
}