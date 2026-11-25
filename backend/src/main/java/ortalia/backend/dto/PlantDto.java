package ortalia.backend.dto;

import java.time.LocalDate;

public record PlantDto(
    Long id,
    String name,
    String scientificName,
    String family,
    String description,
    String habitat,
    Integer defaultWateringIntervalDays,
    String soilType,
    RangeDto<LocalDate> sowingPeriod,
    String sunlightRequirements,
    String fertilizerRequirements,
    String pestControlMethods,
    RangeDto<Double> temperatureRequirements,
    RangeDto<Double> humidityRequirements,
    RangeDto<LocalDate> floweringPeriod,
    RangeDto<LocalDate> fruitPeriod,
    RangeDto<Double> height,
    RangeDto<Double> width,
    String color,
    String imageUrl
) {
    public record RangeDto<T>(T lowerEndpoint, T upperEndpoint) {
    }
}
