package ortalia.backend.dto;

import java.time.LocalDate;

public class UserPlantDto {

    public record AddUserPlantRequest(
            Long plantId,
            Integer customWateringIntervalDays,
            LocalDate lastWateredAt
    ) {}

    public record UpdateWateringRequest(
            LocalDate lastWateredAt,
            Integer customWateringIntervalDays
    ) {}

    public record WaterPlantRequest(
            LocalDate lastWateredAt
    ) {}

    public record UserPlantResponse(
            Long id,
            PlantDto plant,
            Integer customWateringIntervalDays,
            int effectiveWateringIntervalDays,
            LocalDate lastWateredAt,
            LocalDate nextWateringDate,
            boolean needsWatering
    ) {}
}
