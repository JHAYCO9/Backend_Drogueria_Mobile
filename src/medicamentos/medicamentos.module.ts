import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicamentosService } from './medicamentos.service';
import { MedicamentosController } from './medicamentos.controller';
import { Medicamento } from './entities/medicamento.entity';
import { Ubicacion } from './entities/ubicacion.entity';
import { Precio } from './entities/precio.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Medicamento, Ubicacion, Precio]),
  ],
  controllers: [MedicamentosController],
  providers: [MedicamentosService],
  exports: [MedicamentosService], // lo usará el módulo de barcode
})
export class MedicamentosModule {}