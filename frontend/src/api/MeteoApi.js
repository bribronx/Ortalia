import {request} from "./ClientApi.js";

export async function getForecastByCity(city) {
    return request(`/weather/forecast/${encodeURIComponent(city)}`, { method: 'GET' });
}

export async function getForecast(lat, lon) {
    return request(`/weather/forecast?lat=${lat}&lon=${lon}`, { method: 'GET' });
}

export async function searchCities(city) {
    return request(`/weather/search?city=${encodeURIComponent(city)}`, { method: 'GET' });
}