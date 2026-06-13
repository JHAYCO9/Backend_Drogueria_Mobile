import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export default registerAs('database', (): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // SSL requerido por Aiven
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,

  // Crea/actualiza tablas automáticamente según las entities
  synchronize: process.env.NODE_ENV !== 'production',
  autoLoadEntities: true,

  logging: process.env.NODE_ENV === 'development',
}));