export interface WeatherSnapshot {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  weatherLabel: string;
  location: string;
  latitude: number;
  longitude: number;
  observedAt: string;
}

const weatherLabels: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Light rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Light rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Thunderstorm with heavy hail",
};

export async function getWeather(
  latitude: number,
  longitude: number,
): Promise<WeatherSnapshot> {
  const url = new URL(
    "https://api.open-meteo.com/v1/forecast",
  );

  url.searchParams.set(
    "latitude",
    String(latitude),
  );

  url.searchParams.set(
    "longitude",
    String(longitude),
  );

  url.searchParams.set(
    "current",
    [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
  );

  url.searchParams.set(
    "timezone",
    "Africa/Nairobi",
  );

  const response = await fetch(
    url.toString(),
  );

  if (!response.ok) {
    throw new Error(
      "Unable to retrieve weather data.",
    );
  }

  const data = await response.json();

  const current = data.current;

  if (!current) {
    throw new Error(
      "Weather service returned no current conditions.",
    );
  }

  return {
    temperature: current.temperature_2m,
    apparentTemperature:
      current.apparent_temperature,
    humidity:
      current.relative_humidity_2m,
    windSpeed:
      current.wind_speed_10m,
    weatherCode:
      current.weather_code,
    weatherLabel:
      weatherLabels[
        current.weather_code
      ] ?? "Environmental conditions",
    location: "Current location",
    latitude,
    longitude,
    observedAt: current.time,
  };
}