CREATE DATABASE autotaller_db;

use autotaller_db;

select * from cliente;
select * from vehiculo;

select * from rol;
select * from usuario;

SELECT 
    u.id,
    u.nombre,
    u.correo,
    r.nombre AS rol,
    u.activo
FROM usuario u
INNER JOIN rol r ON u.rol_id = r.id;