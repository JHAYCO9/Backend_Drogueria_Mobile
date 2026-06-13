import { Module } from '@nestjs/common';
import { BarcodeService } from './barcode.service';
import { BarcodeController } from './barcode.controller';
import { MedicamentosModule } from '../medicamentos/medicamentos.module';

@Module({
  imports: [MedicamentosModule], // reutiliza el servicio de medicamentos
  controllers: [BarcodeController],
  providers: [BarcodeService],
})
export class BarcodeModule {}