package ortalia.backend.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ortalia.backend.dto.UserDto.LoginRequest;
import ortalia.backend.dto.UserDto.UserResponse;
import ortalia.backend.dto.UserDto.RegisterRequest;
import ortalia.backend.model.User;
import ortalia.backend.service.UserService;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody RegisterRequest request){
        User user = userService.register(request.username(),request.password(),request.email());
        return new UserResponse(user.getId(), user.getUsername(), user.getEmail());
    }

    @PostMapping("/login")
    public UserResponse login(@RequestBody LoginRequest request){
        User user = userService.login(request.email(), request.password());
        return new UserResponse(user.getId(), user.getUsername(), user.getEmail());
    }
}
