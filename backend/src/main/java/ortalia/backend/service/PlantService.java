package ortalia.backend.service;

import ortalia.backend.model.Plant;
import ortalia.backend.repository.PlantRepository;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class PlantService {

    private final PlantRepository plantRepository;

    public PlantService(PlantRepository plantRepository) {
        this.plantRepository = plantRepository;
    }

    public Plant getPlantById(Long id) {
        return plantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plant not found"));
    }

    public Plant getPlantByName(String commonName) {
        return plantRepository.findByName(commonName)
                .orElseThrow(() -> new RuntimeException("Plant not found"));
    }

    public List<Plant> getAllPlants() {
        return plantRepository.findAll();
    }


}
