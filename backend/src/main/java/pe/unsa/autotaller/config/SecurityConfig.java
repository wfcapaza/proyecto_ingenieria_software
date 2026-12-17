package pe.unsa.autotaller.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;

import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Bean
    SecurityFilterChain filtros(HttpSecurity http)
            throws Exception {

        http
                .csrf(AbstractHttpConfigurer::disable)

                .cors(Customizer.withDefaults())

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(reglas -> reglas

                        // LOGIN PUBLICO
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/auth/login"
                        ).permitAll()

                        .requestMatchers("/error")
                        .permitAll()

                        // USUARIO AUTENTICADO
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/auth/me"
                        ).authenticated()

                        // CLIENTES
                        .requestMatchers(
                                "/api/clientes/**"
                        ).hasAnyRole(
                                "ADMINISTRADOR",
                                "RECEPCIONISTA"
                        )

                        // VEHICULOS
                        .requestMatchers(
                                "/api/vehiculos/**"
                        ).hasAnyRole(
                                "ADMINISTRADOR",
                                "RECEPCIONISTA"
                        )

                        // CONSULTA DE SERVICIOS
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/servicios/**"
                        ).authenticated()

                        // MANTENIMIENTO DE SERVICIOS
                        .requestMatchers(
                                "/api/servicios/**"
                        ).hasRole("ADMINISTRADOR")

                        // CONSULTA DE REPUESTOS
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/repuestos/**"
                        ).authenticated()

                        // MANTENIMIENTO DE REPUESTOS
                        .requestMatchers(
                                "/api/repuestos/**"
                        ).hasRole("ADMINISTRADOR")

                        // FUTUROS ENDPOINTS
                        .anyRequest().denyAll()
                )

                .oauth2ResourceServer(oauth ->
                        oauth.jwt(jwt ->
                                jwt.jwtAuthenticationConverter(
                                        leerRoles()
                                )
                        )
                );

        return http.build();
    }

    private JwtAuthenticationConverter leerRoles() {

        JwtGrantedAuthoritiesConverter roles =
                new JwtGrantedAuthoritiesConverter();

        roles.setAuthoritiesClaimName("roles");

        roles.setAuthorityPrefix("ROLE_");

        JwtAuthenticationConverter convertidor =
                new JwtAuthenticationConverter();

        convertidor.setJwtGrantedAuthoritiesConverter(
                roles
        );

        return convertidor;
    }

    @Bean
    PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }

    @Bean
    AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuracion)
            throws Exception {

        return configuracion.getAuthenticationManager();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration cors =
                new CorsConfiguration();

        cors.setAllowedOrigins(
                List.of("http://localhost:4200")
        );

        cors.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "PATCH",
                        "DELETE",
                        "OPTIONS"
                )
        );

        cors.setAllowedHeaders(
                List.of(
                        "Authorization",
                        "Content-Type"
                )
        );

        UrlBasedCorsConfigurationSource fuente =
                new UrlBasedCorsConfigurationSource();

        fuente.registerCorsConfiguration(
                "/**",
                cors
        );

        return fuente;
    }
}