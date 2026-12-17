package pe.unsa.autotaller.dto;

public record LoginResponse(

        String token,
        String nombre,
        String rol

) {
}