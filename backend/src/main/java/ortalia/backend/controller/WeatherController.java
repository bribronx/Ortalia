package ortalia.backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ortalia.backend.dto.GeocodingResponse.CityResult;
import ortalia.backend.dto.WeatherApiResponse;
import ortalia.backend.service.WeatherService;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "*")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    //Endpoint per cercare le prime 5 città rispetto al nome passato
    @GetMapping("/search")
    public List<CityResult> searchCities(@RequestParam String city) {
        return weatherService.searchCities(city);
    }

    //Endpoint per ottenere le previsioni per coordinate GPS
    @GetMapping("/forecast")
    public WeatherApiResponse getForecast(
            @RequestParam double lat,
            @RequestParam double lon) {
        return weatherService.getForecast(lat, lon);
    }

    //Endpoint diretto per ottenere le previsioni specificando solo il nome della città
    @GetMapping("/forecast/{city}")
    public WeatherApiResponse getForecastByCity(@PathVariable String city) {
        return weatherService.getForecastByCity(city);
    }
}
