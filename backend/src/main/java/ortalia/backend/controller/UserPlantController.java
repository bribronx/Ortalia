package ortalia.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import ortalia.backend.dto.UserPlantDto.AddUserPlantRequest;
import ortalia.backend.dto.UserPlantDto.UpdateWateringRequest;
import ortalia.backend.dto.UserPlantDto.UserPlantResponse;
import ortalia.backend.dto.UserPlantDto.WaterPlantRequest;
import ortalia.backend.model.User;
import ortalia.backend.service.UserPlantService;

import java.util.List;

@RestController
@RequestMapping("/api/userplant")
public class UserPlantController {

    private final UserPlantService userPlantService;

    public UserPlantController(UserPlantService userPlantService) {
        this.userPlantService = userPlantService;
    }

    @GetMapping
    public ResponseEntity<List<UserPlantResponse>> getUserPlants(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "false") boolean needsWatering) {
        User authenticatedUser = requireUser(user);
        return ResponseEntity.ok(userPlantService.getUserPlants(authenticatedUser, needsWatering));
    }

    @GetMapping("/{plantId}")
    public ResponseEntity<UserPlantResponse> getUserPlantById(
            @PathVariable Long plantId,
            @AuthenticationPrincipal User user) {
        User authenticatedUser = requireUser(user);
        return ResponseEntity.ok(userPlantService.getUserPlantById(plantId, authenticatedUser));
    }

    @PostMapping
    public ResponseEntity<UserPlantResponse> addUserPlant(
            @RequestBody AddUserPlantRequest request,
            @AuthenticationPrincipal User user) {
        User authenticatedUser = requireUser(user);
        UserPlantResponse created = userPlantService.addUserPlant(authenticatedUser, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{plantId}")
    public ResponseEntity<UserPlantResponse> updateWatering(
            @PathVariable Long plantId,
            @RequestBody UpdateWateringRequest request,
            @AuthenticationPrincipal User user) {
        User authenticatedUser = requireUser(user);
        return ResponseEntity.ok(userPlantService.updateWatering(plantId, authenticatedUser, request));
    }

    @PatchMapping("/{plantId}/water")
    public ResponseEntity<UserPlantResponse> waterPlant(
            @PathVariable Long plantId,
            @RequestBody(required = false) WaterPlantRequest request,
            @AuthenticationPrincipal User user) {
        User authenticatedUser = requireUser(user);
        return ResponseEntity.ok(userPlantService.waterPlant(plantId, authenticatedUser, request));
    }

    @DeleteMapping("/{plantId}")
    public ResponseEntity<Void> deleteUserPlant(
            @PathVariable Long plantId,
            @AuthenticationPrincipal User user) {
        User authenticatedUser = requireUser(user);
        userPlantService.deleteUserPlant(plantId, authenticatedUser);
        return ResponseEntity.noContent().build();
    }

    private User requireUser(User user) {
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated");
        }
        return user;
    }
}
