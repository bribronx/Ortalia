package ortalia.backend.controller;

import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import ortalia.backend.dto.UserDto.LoginRequest;
import ortalia.backend.dto.UserDto.UserResponse;
import ortalia.backend.dto.UserDto.RegisterRequest;
import ortalia.backend.model.User;
import ortalia.backend.service.JwtService;
import ortalia.backend.service.UserService;

import java.time.Duration;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    @Autowired
    JwtService jwtService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    private ResponseCookie createJwtCookie(String token, Duration duration){
        return ResponseCookie.from("jwt", token)
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(duration)
                .sameSite("Lax")
                .build();
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody RegisterRequest request){
        User user = userService.register(request.username(),request.password(),request.email());
        String jwt = jwtService.generateToken(user.getEmail());
        ResponseCookie cookie = createJwtCookie(jwt, Duration.ofDays(1));

        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new UserResponse(user.getUsername(), user.getEmail()));
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@RequestBody LoginRequest request){
        User user = userService.login(request.email(), request.password());
        String jwt = jwtService.generateToken(user.getEmail());
        ResponseCookie cookie = createJwtCookie(jwt, Duration.ofDays(1));

        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new UserResponse(user.getUsername(), user.getEmail()));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(){
        ResponseCookie cookie = createJwtCookie("", Duration.ZERO);
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie.toString())
                .build();
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(@AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(new UserResponse(user.getUsername(), user.getEmail()));
    }
}
