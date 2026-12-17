package pe.unsa.autotaller.service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.unsa.autotaller.dao.UsuarioRepository;
import pe.unsa.autotaller.model.Usuario;

import pe.unsa.autotaller.dto.LoginRequest;
import pe.unsa.autotaller.dto.LoginResponse;
import pe.unsa.autotaller.dto.UsuarioActual;

@Service
@Transactional(readOnly = true)
public class AuthService {

    private final AuthenticationManager authenticationManager;

    private final JwtEncoder jwtEncoder;

    private final UsuarioRepository repository;

    private final long minutos;

    public AuthService(
            AuthenticationManager authenticationManager,
            JwtEncoder jwtEncoder,
            UsuarioRepository repository,
            @Value("${app.jwt.minutos}") long minutos) {

        this.authenticationManager =
                authenticationManager;

        this.jwtEncoder = jwtEncoder;

        this.repository = repository;

        this.minutos = minutos;
    }

    public LoginResponse login(LoginRequest request) {

        // 1. AUTENTICAR CREDENCIALES
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.correo(),
                        request.password()
                )
        );

        // 2. RECUPERAR USUARIO
        Usuario usuario = buscarUsuario(
                request.correo()
        );

        String rol = usuario.getRol().getNombre();

        Instant ahora = Instant.now();

        // 3. CONSTRUIR CLAIMS
        JwtClaimsSet datos = JwtClaimsSet.builder()
                .subject(usuario.getCorreo())
                .issuedAt(ahora)
                .expiresAt(
                        ahora.plus(
                                minutos,
                                ChronoUnit.MINUTES
                        )
                )
                .claim("roles", List.of(rol))
                .build();

        // 4. CONFIGURAR ALGORITMO
        JwsHeader encabezado = JwsHeader
                .with(MacAlgorithm.HS256)
                .build();

        // 5. GENERAR Y FIRMAR JWT
        String token = jwtEncoder.encode(
                JwtEncoderParameters.from(
                        encabezado,
                        datos
                )
        ).getTokenValue();

        // 6. DEVOLVER RESPUESTA
        return new LoginResponse(
                token,
                usuario.getNombre(),
                rol
        );
    }

    public UsuarioActual actual(String correo) {

        Usuario usuario = buscarUsuario(correo);

        return new UsuarioActual(
                usuario.getId(),
                usuario.getNombre(),
                usuario.getCorreo(),
                usuario.getRol().getNombre()
        );
    }

    private Usuario buscarUsuario(String correo) {

        Usuario usuario = repository
                .findByCorreo(correo)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Usuario no encontrado"
                        )
                );

        if (!usuario.isActivo()) {
            throw new DisabledException(
                    "Usuario inactivo"
            );
        }

        return usuario;
    }
}