import { Injectable, NotFoundException } from '@nestjs/common';
import { MedicamentosService } from '../medicamentos/medicamentos.service';
import { Medicamento } from '../medicamentos/entities/medicamento.entity';

@Injectable()
export class BarcodeService {
  constructor(private readonly medicamentosService: MedicamentosService) {}

  async findByCode(codigo: string): Promise<Medicamento> {
    const medicamento = await this.medicamentosService.findByBarcode(codigo);
    if (!medicamento) {
      throw new NotFoundException(
        `No se encontró ningún producto con el código: ${codigo}`,
      );
    }
    return medicamento;
  }
}