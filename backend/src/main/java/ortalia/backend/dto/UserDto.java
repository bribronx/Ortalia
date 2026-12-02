package ortalia.backend.dto;

public class UserDto {

    public record RegisterRequest(String username, String email, String password) {}

    public record LoginRequest(String email, String password) {}

    public record UpdateProfileRequest(String username, String email, String password) {}

    public record UserResponse(String username, String email) {}
}
