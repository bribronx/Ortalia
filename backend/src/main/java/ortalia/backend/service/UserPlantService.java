package ortalia.backend.service;

import org.springframework.stereotype.Service;
import ortalia.backend.model.UserPlant;
import ortalia.backend.repository.UserPlantRepository;

import java.time.LocalDate;
import java.util.Optional;

@Service
public class UserPlantService {

    private final UserPlantRepository userPlantRepository;
    public UserPlantService(UserPlantRepository userPlantRepository) {
        this.userPlantRepository = userPlantRepository;
    }

    public LocalDate getNextWateringDate(Long userId) {
        UserPlant up = userPlantRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return up.getNextWateringDate();
    }
}
