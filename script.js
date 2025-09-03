const apiKey = "f8189fbef8a69677c0ba9c3a483dba63"; // Replace with your OpenWeather API key

document.getElementById('getTemp').onclick = function() {
  const city = document.getElementById('cityInput').value;
  if (!city) {
    document.getElementById('result').textContent = "Please enter a city name.";
    return;
  }
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      document.getElementById('result').innerHTML = `Temperature at <span style="color:aqua">${data.name}</span> ${Math.round(data.main.temp)}&deg;C`;
    })
    .catch(() => {
      document.getElementById('result').textContent = "City not found. Please try another.";
    });
};
