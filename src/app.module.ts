import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from './config/database.config';
import { Medicamento } from './medicamentos/entities/medicamento.entity';
import { Ubicacion } from './medicamentos/entities/ubicacion.entity';
import { Precio } from './medicamentos/entities/precio.entity';
import { MedicamentosModule } from './medicamentos/medicamentos.module';
import { BarcodeModule } from './barcode/barcode.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...configService.get('database'),
        entities: [Medicamento, Ubicacion, Precio],
      }),
      inject: [ConfigService],
    }),
    MedicamentosModule,
    BarcodeModule,
  ],
})
export class AppModule {}