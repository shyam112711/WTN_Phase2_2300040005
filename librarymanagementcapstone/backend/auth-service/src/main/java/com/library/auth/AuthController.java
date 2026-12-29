
package com.library.auth;

import java.util.Map;

import org.springframework.http.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserAccountRepository repo;
    private final JwtService jwtService;

    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    public AuthController(UserAccountRepository repo,
                          JwtService jwtService) {
        this.repo = repo;
        this.jwtService = jwtService;
    }

    public record RegisterRequest(
            @NotBlank String fullName,
            String studentId,
            @Email @NotBlank String email,
            String phone,
            @Size(min = 8) @NotBlank String password,
            @NotBlank String role
    ) {}

    public record LoginRequest(
            @Email @NotBlank String email,
            @NotBlank String password,
            @NotBlank String role
    ) {}

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest req) {

        if (repo.findByEmail(req.email()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        String role = req.role().trim().toUpperCase();

        if (!role.equals("STUDENT") &&
                !role.equals("LIBRARIAN")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Role must be STUDENT or LIBRARIAN"
            );
        }

        // Student ID is required only for students
        String studentId = null;

        if (role.equals("STUDENT")) {
            if (req.studentId() == null ||
                    req.studentId().trim().isEmpty()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Student ID is required for student registration"
                );
            }

            studentId = req.studentId().trim();

            if (repo.existsByStudentId(studentId)) {
                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Student ID already registered"
                );
            }
        }

        UserAccount u = new UserAccount();

        u.setFullName(req.fullName().trim());
        u.setStudentId(studentId);
        u.setEmail(req.email().trim());
        u.setPhone(req.phone());
        u.setPasswordHash(encoder.encode(req.password()));
        u.setRole(role);

        repo.save(u);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of(
                        "id", u.getId(),
                        "fullName", u.getFullName(),
                        "email", u.getEmail(),
                        "role", u.getRole()
                ));
    }

    @PostMapping("/login")
    public Map<String, Object> login(
            @Valid @RequestBody LoginRequest req) {

        UserAccount u = repo.findByEmail(req.email())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Invalid email or password. Please check your credentials and try again."
                        )
                );

        if (!encoder.matches(req.password(), u.getPasswordHash())
                || !u.getRole().equalsIgnoreCase(req.role())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password. Please check your credentials and try again."
            );
        }

        String token = jwtService.generateToken(u);

        return Map.of(
                "token", token,
                "tokenType", "Bearer",
                "id", u.getId(),
                "fullName", u.getFullName(),
                "studentId", u.getStudentId() == null
                        ? "" : u.getStudentId(),
                "email", u.getEmail(),
                "role", u.getRole()
        );
    }
}
