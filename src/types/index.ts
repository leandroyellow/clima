export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id: number;
  admin2_id: number;
  timezone: string;
  population: number;
  country_id: number;
  country: string;
  admin1: string;
  admin2: string;
}

export interface GeocodingResponse {
  results: GeocodingResult[];
  generationtime_ms: number;
}

export interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  apparent_temperature: string;
  is_day: string;
  precipitation_probability: string;
  precipitation: string;
  wind_speed_10m: string;
  wind_direction_10m: string;
  weather_code: string;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation_probability: number;
  precipitation: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  weather_code: number;
  current_units?: CurrentUnits;
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentUnits;
  current: CurrentWeather;
  hourly_units: { time: string; temperature_2m: string };
  hourly: { time: string[]; temperature_2m: number[] };
}

export interface WeatherDisplayData {
  city: string;
  countryCode: string;
  temperature: number;
  temperatureUnit: string;
  humidity: number;
  humidityUnit: string;
  apparentTemperature: number;
  apparentTempUnit: string;
  isDay: boolean;
  precipitationProbability: number;
  precipProbUnit: string;
  windSpeed: number;
  windSpeedUnit: string;
  windDirection: number;
  windDirectionUnit: string;
  weatherCode: number;
  weatherDescription: string;
  currentDate: string;
}
