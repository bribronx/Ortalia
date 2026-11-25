package ortalia.backend.controller;

import ortalia.backend.dto.PlantDto;
import ortalia.backend.dto.PlantMapper;
import ortalia.backend.model.Plant;
import ortalia.backend.service.PlantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;


@RestController
@RequestMapping("/api/plants")
public class PlantController {

    private final PlantService plantService;

    @Autowired
    public PlantController(PlantService plantService) {
        this.plantService = plantService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<PlantDto>> getAllPlants() {
        List<Plant> plants = plantService.getAllPlants();
        List<PlantDto> plantDtos = plants.stream()
            .map(PlantMapper::toDto)
            .toList();
        return ResponseEntity.ok(plantDtos);
    }

    @GetMapping ("{id}")
    public ResponseEntity<PlantDto> getPlantById(@PathVariable Long id) {
        Plant plant = plantService.getPlantById(id);
        return ResponseEntity.ok(PlantMapper.toDto(plant));
    }

}
