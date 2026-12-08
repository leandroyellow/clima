import {
  fetchWeather,
  searchCity,
  validateGeocodingParams,
  validateWeatherParams,
} from '../api/openmeteo.ts'
import type { WeatherDisplayData } from '../types/index.ts'
import { getWeatherDescription } from '../utils/weather-codes.ts'

export async function getWeatherForCity(
  cityName: string,
): Promise<WeatherDisplayData | null> {
  if (!validateGeocodingParams(cityName)) {
    return null
  }

  const location = await searchCity(cityName)
  if (!location) {
    return null
  }

  if (
    !validateWeatherParams(
      location.latitude,
      location.longitude,
      location.timezone,
    )
  ) {
    return null
  }

  const current = await fetchWeather(
    location.latitude,
    location.longitude,
    location.timezone,
  )
  if (!current || !current.current_units) {
    return null
  }

  const units = current.current_units

  return {
    city: location.name,
    countryCode: location.country_code,
    temperature: current.temperature_2m,
    temperatureUnit: units.temperature_2m,
    humidity: current.relative_humidity_2m,
    humidityUnit: units.relative_humidity_2m,
    apparentTemperature: current.apparent_temperature,
    apparentTempUnit: units.apparent_temperature,
    isDay: current.is_day === 1,
    precipitationProbability: current.precipitation_probability,
    precipProbUnit: units.precipitation_probability,
    windSpeed: current.wind_speed_10m,
    windSpeedUnit: units.wind_speed_10m,
    windDirection: current.wind_direction_10m,
    windDirectionUnit: units.wind_direction_10m,
    weatherCode: current.weather_code,
    weatherDescription: getWeatherDescription(current.weather_code),
    currentDate: new Intl.DateTimeFormat('pt-BR').format(new Date()),
  }
}
