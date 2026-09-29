package ortalia.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ortalia.backend.service.UserPlantService;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/userplant")
public class UserPlantController {

    private final UserPlantService userPlantService;

    public UserPlantController(UserPlantService userPlantService) {
        this.userPlantService = userPlantService;
    }

    @GetMapping()
    public LocalDate getNextWateringDate(@RequestParam Long userId) {
        return userPlantService.getNextWateringDate(userId);
    }
}
