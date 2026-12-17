package pe.unsa.autotaller.controller;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import pe.unsa.autotaller.dto.LoginRequest;
import pe.unsa.autotaller.dto.LoginResponse;
import pe.unsa.autotaller.dto.UsuarioActual;

import pe.unsa.autotaller.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {

        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request) {

        try {

            return authService.login(request);

        } catch (AuthenticationException ex) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Credenciales incorrectas"
            );
        }
    }

    @GetMapping("/me")
    public UsuarioActual yo(
            Authentication autenticacion) {

        try {

            return authService.actual(
                    autenticacion.getName()
            );

        } catch (AuthenticationException ex) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuario no autorizado"
            );
        }
    }
}