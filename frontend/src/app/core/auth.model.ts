export type Rol =
  | 'ADMINISTRADOR'
  | 'RECEPCIONISTA'
  | 'MECANICO';

export interface LoginRequest {
  correo: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  nombre: string;
  rol: Rol;
}

export interface UsuarioActual {
  id: number;
  nombre: string;
  correo: string;
  rol: Rol;
}
