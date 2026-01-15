/**
 * Configuración de Base de Datos para Laragon
 * Sin usar .env - Simulación de producción
 */

import { User } from "src/users/entities/user.entity";

export const databaseConfig = {
  // Conexión MySQL en Laragon
  type: 'mysql',
  host: 'localhost',        // Laragon corre localmente
  port: 3306,               // Puerto MySQL por defecto
  username: 'root',         // Usuario por defecto en Laragon
  password: '',             // Sin contraseña por defecto
  database: 'auth_taller',  // Nombre de la BD que crearás
  entities: [User],
  synchronize: true,        // Crea tablas automáticamente
  logging: true,            // Muestra queries en consola
};

export const jwtConfig = {
  secret: 'mi_clave_secreta_muy_segura_2024_auth_taller',
  expiresIn: '24h',
};