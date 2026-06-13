import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { BarcodeService } from './barcode.service';

@ApiTags('barcode')
@Controller('barcode')
export class BarcodeController {
  constructor(private readonly barcodeService: BarcodeService) {}

  // GET /api/v1/barcode/:codigo
  @Get(':codigo')
  @ApiOperation({ summary: 'Buscar medicamento por código de barras' })
  @ApiParam({
    name: 'codigo',
    example: '7702117012345',
    description: 'Código de barras escaneado',
  })
  @ApiResponse({ status: 200, description: 'Medicamento encontrado' })
  @ApiResponse({ status: 404, description: 'Producto no registrado' })
  findByCode(@Param('codigo') codigo: string) {
    return this.barcodeService.findByCode(codigo);
  }
}