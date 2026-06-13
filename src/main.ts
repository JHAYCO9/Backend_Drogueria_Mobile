import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ─── Prefijo global de la API ─────────────────────────
  app.setGlobalPrefix('api/v1');

  // ─── Validación automática de DTOs ───────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // elimina campos no declarados en el DTO
      forbidNonWhitelisted: true,// lanza error si llegan campos extra
      transform: true,           // convierte tipos automáticamente
    }),
  );

  // ─── CORS (para que Flutter pueda consumir la API) ────
  app.enableCors({
    origin: '*', // en producción cambia esto por tu IP o dominio
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // ─── Swagger (documentación automática) ──────────────
  const config = new DocumentBuilder()
    .setTitle('Droguería API')
    .setDescription('API para gestión de medicamentos con escáner de código de barras')
    .setVersion('1.0')
    .addTag('medicamentos')
    .addTag('barcode')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // ─── Puerto ───────────────────────────────────────────
  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(` Servidor corriendo en: http://localhost:${port}`);
  console.log(` Documentación en:      http://localhost:${port}/api/docs`);
}

bootstrap();