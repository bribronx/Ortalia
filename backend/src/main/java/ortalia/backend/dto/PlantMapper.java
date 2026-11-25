package ortalia.backend.dto;

import io.hypersistence.utils.hibernate.type.range.Range;
import java.time.LocalDate;
import org.springframework.stereotype.Component;
import ortalia.backend.dto.PlantDto.RangeDto;
import ortalia.backend.model.Plant;

@Component
public class PlantMapper {

    public static PlantDto toDto(Plant plant) {
        if (plant == null) {
            return null;
        }
        return new PlantDto(
            plant.getId(),
            plant.getName(),
            plant.getScientificName(),
            plant.getFamily(),
            plant.getDescription(),
            plant.getHabitat(),
            plant.getDefaultWateringIntervalDays(),
            plant.getSoilType(),
            toDateRangeDto(plant.getSowingPeriod()),
            plant.getSunlightRequirements(),
            plant.getFertilizerRequirements(),
            plant.getPestControlMethods(),
            toDoubleRangeDto(plant.getTemperatureRequirements()),
            toDoubleRangeDto(plant.getHumidityRequirements()),
            toDateRangeDto(plant.getFloweringPeriod()),
            toDateRangeDto(plant.getFruitPeriod()),
            toDoubleRangeDto(plant.getHeight()),
            toDoubleRangeDto(plant.getWidth()),
            plant.getColor(),
            plant.getImageUrl()
        );
    }

    private static RangeDto<Double> toDoubleRangeDto(Range<?> range) {
        if (range == null || range.isEmpty()) {
            return null;
        }
        Double lower = range.hasLowerBound() && range.lower() instanceof Number number
            ? number.doubleValue()
            : null;
        Double upper = range.hasUpperBound() && range.upper() instanceof Number number
            ? number.doubleValue()
            : null;
        return new RangeDto<>(lower, upper);
    }

    private static RangeDto<LocalDate> toDateRangeDto(Range<LocalDate> range) {
        if (range == null || range.isEmpty()) {
            return null;
        }
        LocalDate lower = null;
        if (range.hasLowerBound() && range.lower() != null) {
            lower = range.isLowerBoundClosed() ? range.lower() : range.lower().plusDays(1);
        }
        LocalDate upper = null;
        if (range.hasUpperBound() && range.upper() != null) {
            upper = range.isUpperBoundClosed() ? range.upper() : range.upper().minusDays(1);
        }
        return new RangeDto<>(lower, upper);
    }

}
