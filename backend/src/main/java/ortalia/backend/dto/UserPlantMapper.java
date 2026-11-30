package ortalia.backend.dto;

import org.springframework.stereotype.Component;
import ortalia.backend.dto.UserPlantDto.UserPlantResponse;
import ortalia.backend.model.UserPlant;

@Component
public class UserPlantMapper {

    public static UserPlantResponse toDto(UserPlant userPlant) {
        if (userPlant == null) {
            return null;
        }
        return new UserPlantResponse(
                userPlant.getId(),
                PlantMapper.toDto(userPlant.getPlant()),
                userPlant.getCustomWateringIntervalDays(),
                userPlant.getEffectiveWateringIntervalDays(),
                userPlant.getLastWateredAt(),
                userPlant.getNextWateringDate(),
                userPlant.isNeedsWatering()
        );
    }
}
