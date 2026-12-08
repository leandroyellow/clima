import type {
  CurrentWeather,
  ForecastResponse,
  GeocodingResponse,
  GeocodingResult,
} from '../types/index.ts'

const REQUEST_TIMEOUT_MS = 10_000
const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast'

export function validateGeocodingParams(cityName: string): boolean {
  return typeof cityName === 'string' && cityName.trim().length > 0
}

export function validateWeatherParams(
  latitude: number,
  longitude: number,
  timezone: string,
): boolean {
  return (
    typeof latitude === 'number' &&
    Number.isFinite(latitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    typeof longitude === 'number' &&
    Number.isFinite(longitude) &&
    longitude >= -180 &&
    longitude <= 180 &&
    typeof timezone === 'string' &&
    timezone.trim().length > 0
  )
}

export async function searchCity(cityName: string): Promise<GeocodingResult | null> {
  if (!validateGeocodingParams(cityName)) {
    return null
  }

  const controller = new AbortController()
  const timeoutId = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const params = new URLSearchParams({
      name: cityName.trim(),
      language: 'pt',
      countryCode: 'BR',
      count: '1',
    })
    const response = await fetch(`${GEOCODING_ENDPOINT}?${params.toString()}`, {
      signal: controller.signal,
    })

    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as GeocodingResponse
    if (!Array.isArray(data.results) || data.results.length === 0) {
      return null
    }

    const result = data.results[0]
    if (
      typeof result.name !== 'string' ||
      typeof result.latitude !== 'number' ||
      typeof result.longitude !== 'number' ||
      typeof result.country_code !== 'string' ||
      typeof result.timezone !== 'string'
    ) {
      return null
    }

    return {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country_code: result.country_code,
      timezone: result.timezone,
    } as GeocodingResult
  } catch {
    return null
  } finally {
    globalThis.clearTimeout(timeoutId)
  }
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<CurrentWeather | null> {
  if (!validateWeatherParams(latitude, longitude, timezone)) {
    return null
  }

  const controller = new AbortController()
  const timeoutId = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      timezone: timezone.trim(),
      hourly: 'temperature_2m',
      current:
        'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,weather_code',
    })
    const response = await fetch(`${FORECAST_ENDPOINT}?${params.toString()}`, {
      signal: controller.signal,
    })

    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as ForecastResponse
    if (!data.current || !data.current_units) {
      return null
    }

    const current = data.current
    const units = data.current_units
    const numericFields: (keyof CurrentWeather)[] = [
      'interval',
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation_probability',
      'precipitation',
      'wind_speed_10m',
      'wind_direction_10m',
      'weather_code',
    ]

    if (
      typeof current.time !== 'string' ||
      numericFields.some((field) => typeof current[field] !== 'number') ||
      numericFields.some((field) => !Number.isFinite(current[field] as number))
    ) {
      return null
    }

    const requiredUnits = [
      units.time,
      units.interval,
      units.temperature_2m,
      units.relative_humidity_2m,
      units.apparent_temperature,
      units.is_day,
      units.precipitation_probability,
      units.precipitation,
      units.wind_speed_10m,
      units.wind_direction_10m,
      units.weather_code,
    ]

    if (requiredUnits.some((unit) => typeof unit !== 'string')) {
      return null
    }

    return {
      time: current.time,
      interval: current.interval,
      temperature_2m: current.temperature_2m,
      relative_humidity_2m: current.relative_humidity_2m,
      apparent_temperature: current.apparent_temperature,
      is_day: current.is_day,
      precipitation_probability: current.precipitation_probability,
      precipitation: current.precipitation,
      wind_speed_10m: current.wind_speed_10m,
      wind_direction_10m: current.wind_direction_10m,
      weather_code: current.weather_code,
      current_units: units,
    }
  } catch {
    return null
  } finally {
    globalThis.clearTimeout(timeoutId)
  }
}
