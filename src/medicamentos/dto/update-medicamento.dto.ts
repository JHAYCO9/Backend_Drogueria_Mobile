import { PartialType } from '@nestjs/swagger';
import { CreateMedicamentoDto } from './create-medicamento.dto';

// Extiende CreateMedicamentoDto pero todos los campos son opcionales
export class UpdateMedicamentoDto extends PartialType(CreateMedicamentoDto) {}