package ortalia.backend.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import ortalia.backend.dto.UserPlantDto.AddUserPlantRequest;
import ortalia.backend.dto.UserPlantDto.UpdateWateringRequest;
import ortalia.backend.dto.UserPlantDto.UserPlantResponse;
import ortalia.backend.dto.UserPlantDto.WaterPlantRequest;
import ortalia.backend.dto.UserPlantMapper;
import ortalia.backend.model.Plant;
import ortalia.backend.model.User;
import ortalia.backend.model.UserPlant;
import ortalia.backend.repository.PlantRepository;
import ortalia.backend.repository.UserPlantRepository;
import ortalia.backend.repository.UserRepository;

import java.time.LocalDate;
import java.util.List;

@Service
public class UserPlantService {

    private final UserPlantRepository userPlantRepository;
    private final PlantRepository plantRepository;
    private final UserRepository userRepository;

    public UserPlantService(
            UserPlantRepository userPlantRepository,
            PlantRepository plantRepository,
            UserRepository userRepository) {
        this.userPlantRepository = userPlantRepository;
        this.plantRepository = plantRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<UserPlantResponse> getUserPlants(User user, boolean needsWateringOnly) {
        return userPlantRepository.findByUserIdOrderByIdAsc(user.getId())
                .stream()
                .filter(up -> !needsWateringOnly || up.isNeedsWatering())
                .map(UserPlantMapper::toDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public UserPlantResponse getUserPlantById(Long plantId, User user) {
        UserPlant userPlant = findOwnedUserPlant(plantId, user.getId());
        return UserPlantMapper.toDto(userPlant);
    }

    @Transactional
    public UserPlantResponse addUserPlant(User user, AddUserPlantRequest request) {
        if (request == null || request.plantId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "plantId is required");
        }
        validateCustomInterval(request.customWateringIntervalDays());

        Plant plant = plantRepository.findById(request.plantId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Plant not found"));
        User managedUser = userRepository.getReferenceById(user.getId());

        UserPlant userPlant = new UserPlant();
        userPlant.setUser(managedUser);
        userPlant.setPlant(plant);
        userPlant.setCustomWateringIntervalDays(request.customWateringIntervalDays());
        userPlant.setLastWateredAt(request.lastWateredAt());

        UserPlant saved = userPlantRepository.save(userPlant);
        return UserPlantMapper.toDto(saved);
    }

    @Transactional
    public UserPlantResponse updateWatering(Long plantId, User user, UpdateWateringRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Request body is required");
        }
        validateCustomInterval(request.customWateringIntervalDays());

        UserPlant userPlant = findOwnedUserPlant(plantId, user.getId());
        userPlant.setCustomWateringIntervalDays(request.customWateringIntervalDays());
        if (request.lastWateredAt() != null) {
            userPlant.setLastWateredAt(request.lastWateredAt());
        }

        UserPlant saved = userPlantRepository.save(userPlant);
        return UserPlantMapper.toDto(saved);
    }

    @Transactional
    public UserPlantResponse waterPlant(Long plantId, User user, WaterPlantRequest request) {
        UserPlant userPlant = findOwnedUserPlant(plantId, user.getId());
        LocalDate wateredAt = (request != null && request.lastWateredAt() != null)
                ? request.lastWateredAt()
                : LocalDate.now();
        userPlant.setLastWateredAt(wateredAt);

        UserPlant saved = userPlantRepository.save(userPlant);
        return UserPlantMapper.toDto(saved);
    }

    @Transactional
    public void deleteUserPlant(Long plantId, User user) {
        UserPlant userPlant = findOwnedUserPlant(plantId, user.getId());
        userPlantRepository.delete(userPlant);
    }

    private UserPlant findOwnedUserPlant(Long plantId, Long userId) {
        return userPlantRepository.findByUserIdAndPlantId(userId, plantId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "UserPlant not found"));
    }

    private void validateCustomInterval(Integer customWateringIntervalDays) {
        if (customWateringIntervalDays != null && customWateringIntervalDays <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "customWateringIntervalDays must be greater than 0");
        }
    }
}
