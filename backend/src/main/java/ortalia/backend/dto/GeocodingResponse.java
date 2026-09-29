package ortalia.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record GeocodingResponse(
    List<CityResult> results
) {
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record CityResult(
        Long id,
        String name,
        Double latitude,
        Double longitude,
        String country,
        String country_code,
        String admin1
    ) {}
}
