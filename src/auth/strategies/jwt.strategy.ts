import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

//  CLAVE SECRETA - En producción usar variables de entorno
export const JWT_SECRET = 'mi_clave_secreta_muy_segura_2024_auth_taller';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // Extrae el token del header Authorization: "Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      
      // Ignora si el token expiró (para desarrollo)
      ignoreExpiration: false,
      
      // Clave secreta para verificar la firma del token
      secretOrKey: JWT_SECRET,
    });
  }

  /**
   * Este método se ejecuta automáticamente después de verificar la firma
   * @param payload - Contenido decodificado del token (sub, email, nombre)
   * @returns Objeto que se asigna a req.user
   */
  async validate(payload: any) {
    return {
      id: payload.sub,
      email: payload.email,
      nombre: payload.nombre,
    };
  }
}