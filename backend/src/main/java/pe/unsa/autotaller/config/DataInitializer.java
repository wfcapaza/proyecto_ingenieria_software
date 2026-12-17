package pe.unsa.autotaller.config;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.crypto.password.PasswordEncoder;

import pe.unsa.autotaller.dao.RolRepository;
import pe.unsa.autotaller.dao.UsuarioRepository;

import pe.unsa.autotaller.model.Rol;
import pe.unsa.autotaller.model.Usuario;

@Configuration
public class DataInitializer {

    @Bean
    @ConditionalOnProperty(
            name = "app.seed.enabled",
            havingValue = "true"
    )
    CommandLineRunner inicializarDatos(

            RolRepository rolRepository,

            UsuarioRepository usuarioRepository,

            PasswordEncoder passwordEncoder,

            @Value("${app.seed.password}")
            String passwordInicial) {

        return args -> {

            Rol administrador = crearRol(
                    rolRepository,
                    "ADMINISTRADOR"
            );

            Rol recepcionista = crearRol(
                    rolRepository,
                    "RECEPCIONISTA"
            );

            Rol mecanico = crearRol(
                    rolRepository,
                    "MECANICO"
            );

            crearUsuario(
                    usuarioRepository,
                    passwordEncoder,
                    "Administrador",
                    "admin@autotaller.pe",
                    passwordInicial,
                    administrador
            );

            crearUsuario(
                    usuarioRepository,
                    passwordEncoder,
                    "Recepcionista",
                    "recepcion@autotaller.pe",
                    passwordInicial,
                    recepcionista
            );

            crearUsuario(
                    usuarioRepository,
                    passwordEncoder,
                    "Mecanico",
                    "mecanico@autotaller.pe",
                    passwordInicial,
                    mecanico
            );
        };
    }

    private Rol crearRol(
            RolRepository repository,
            String nombre) {

        return repository.findByNombre(nombre)
                .orElseGet(() ->
                        repository.save(
                                new Rol(nombre)
                        )
                );
    }

    private void crearUsuario(

            UsuarioRepository repository,

            PasswordEncoder encoder,

            String nombre,

            String correo,

            String password,

            Rol rol) {

        if (repository.existsByCorreo(correo)) {
            return;
        }

        Usuario usuario = new Usuario();

        usuario.setNombre(nombre);

        usuario.setCorreo(correo);

        usuario.setPasswordHash(
                encoder.encode(password)
        );

        usuario.setRol(rol);

        usuario.setActivo(true);

        repository.save(usuario);
    }
}