export class User {
  // Identificador único del usuario
  id: number;

  // Nombre completo del usuario
  nombre: string;

  // Email del usuario (se usará para login)
  email: string;

  // Contraseña HASHEADA (NUNCA guardar texto plano)
  password: string;

  // Fecha de creación del usuario
  createdAt: Date;
}
