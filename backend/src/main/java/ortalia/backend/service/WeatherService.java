package ortalia.backend.service;

import java.util.Collections;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import ortalia.backend.dto.GeocodingResponse;
import ortalia.backend.dto.GeocodingResponse.CityResult;
import ortalia.backend.dto.WeatherApiResponse;

@Service
public class WeatherService {

    private final RestClient forecastClient;
    private final RestClient geocodingClient;

    public WeatherService() {
        this.forecastClient = RestClient.builder()
                .baseUrl("https://api.open-meteo.com/v1")
                .build();

        this.geocodingClient = RestClient.builder()
                .baseUrl("https://geocoding-api.open-meteo.com/v1")
                .build();
    }

   //Cerca le prime 5 città rispetto al nome passato
    public List<CityResult> searchCities(String cityName) {
        if (cityName == null || cityName.isBlank()) {
            return Collections.emptyList();
        }

        GeocodingResponse response = geocodingClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/search")
                        .queryParam("name", cityName)
                        .queryParam("count", 5)
                        .queryParam("language", "it")
                        .queryParam("format", "json")
                        .build())
                .retrieve()
                .body(GeocodingResponse.class);

        return (response != null && response.results() != null)
                ? response.results()
                : Collections.emptyList();
    }

    //Ottiene le previsioni meteo fornite le coordinate GPS
    public WeatherApiResponse getForecast(double lat, double lon) {
        return forecastClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/forecast")
                        .queryParam("latitude", lat)
                        .queryParam("longitude", lon)
                        .queryParam("daily", "temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max")
                        .queryParam("forecast_days", 1)
                        .queryParam("timezone", "auto")
                        .build())
                .retrieve()
                .body(WeatherApiResponse.class);
    }

    //Cerca la prima città corrispondente al nome e ne restituisce le previsioni meteo
    public WeatherApiResponse getForecastByCity(String cityName) {
        List<CityResult> cities = searchCities(cityName);
        if (cities.isEmpty()) {
            throw new IllegalArgumentException("Nessuna città trovata con il nome: " + cityName);
        }

        CityResult primaryCity = cities.getFirst();
        return getForecast(primaryCity.latitude(), primaryCity.longitude());
    }
}
