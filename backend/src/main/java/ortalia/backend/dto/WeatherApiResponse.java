package ortalia.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record WeatherApiResponse(
    Double latitude,
    Double longitude,
    String timezone,
    Daily daily
) {
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Daily(
        List<String> time,
        @JsonProperty("temperature_2m_max") List<Double> temperatureMax,
        @JsonProperty("temperature_2m_min") List<Double> temperatureMin,
        @JsonProperty("precipitation_sum") List<Double> precipitationSum,
        @JsonProperty("precipitation_probability_max") List<Double> precipitationProb
    ) {}
}
