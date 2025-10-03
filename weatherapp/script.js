const apiKey = 'YOUR_API_KEY_HERE';

document.getElementById('getWeatherBtn').addEventListener('click', () => {
    const location = document.getElementById('locationInput').value.trim();
    const resultDiv = document.getElementById('weatherResult');

    if (location === '') {
        resultDiv.innerHTML = 'Please enter a location.';
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    resultDiv.innerHTML = 'Loading...';

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = `Error: ${data.error.message}`;
                return;
            }

            const tempC = data.current.temp_c;
            const condition = data.current.condition.text;
            const locationName = `${data.location.name}, ${data.location.country}`;

            resultDiv.innerHTML = `
                <h2>${locationName}</h2>
                <p>Temperature: ${tempC}°C</p>
                <p>Condition: ${condition}</p>
            `;
        })
        .catch(err => {
            resultDiv.innerHTML = 'Error fetching weather data.';
            console.error(err);
        });
});
