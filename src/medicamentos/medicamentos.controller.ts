import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MedicamentosService } from './medicamentos.service';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto';

@ApiTags('medicamentos')
@Controller('medicamentos')
export class MedicamentosController {
  constructor(private readonly medicamentosService: MedicamentosService) {}

  // POST /api/v1/medicamentos
  @Post()
  @ApiOperation({ summary: 'Crear un nuevo medicamento' })
  @ApiResponse({ status: 201, description: 'Medicamento creado correctamente' })
  @ApiResponse({ status: 409, description: 'Código de barras ya existe' })
  create(@Body() dto: CreateMedicamentoDto) {
    return this.medicamentosService.create(dto);
  }

  // GET /api/v1/medicamentos
  @Get()
  @ApiOperation({ summary: 'Obtener todos los medicamentos' })
  @ApiResponse({ status: 200, description: 'Lista de medicamentos' })
  findAll() {
    return this.medicamentosService.findAll();
  }

  // GET /api/v1/medicamentos/:id
  @Get(':id')
  @ApiOperation({ summary: 'Obtener un medicamento por ID' })
  @ApiResponse({ status: 200, description: 'Medicamento encontrado' })
  @ApiResponse({ status: 404, description: 'Medicamento no encontrado' })
  findOne(@Param('id') id: string) {
    return this.medicamentosService.findOne(id);
  }

  // PATCH /api/v1/medicamentos/:id
  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un medicamento' })
  @ApiResponse({ status: 200, description: 'Medicamento actualizado' })
  @ApiResponse({ status: 404, description: 'Medicamento no encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdateMedicamentoDto) {
    return this.medicamentosService.update(id, dto);
  }

  // DELETE /api/v1/medicamentos/:id
  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un medicamento' })
  @ApiResponse({ status: 200, description: 'Medicamento eliminado' })
  @ApiResponse({ status: 404, description: 'Medicamento no encontrado' })
  remove(@Param('id') id: string) {
    return this.medicamentosService.remove(id);
  }
}