export async function getWeather(latitude, longitude, forecastDur) {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.append('latitude', latitude);
  url.searchParams.append('longitude', longitude);
  url.searchParams.append('current', 'temperature_2m,weather_code,wind_speed_10m');
  url.searchParams.append('hourly', 'temperature_2m,relative_humidity_2m,wind_speed_10m');
  url.searchParams.append('timezone', 'auto');

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const current = {
      time: data.current.time,
      temperature: data.current.temperature_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code
    };

    const now = new Date(current.time);
    const forecasts = [];

    const times = data.hourly.time;
    const temps = data.hourly.temperature_2m;
    const humidity = data.hourly.relative_humidity_2m;
    const wind = data.hourly.wind_speed_10m;

    let count = 0;
    for (let i = 0; i < times.length && count < forecastDur; i++) {
      const forecastTime = new Date(times[i]);
      if (forecastTime > now) {
        forecasts.push({
          time: forecastTime.toISOString(),
          temperature: temps[i],
          humidity: humidity[i],
          windSpeed: wind[i]
        });
        count++;
      }
    }

    return {
      current,
      forecast: forecasts
    };

  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
}

