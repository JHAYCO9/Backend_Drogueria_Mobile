import {
  IsString,
  IsNotEmpty,
  IsOptional,
  Length,
  ValidateNested,
  ArrayMinSize,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PrecioDto } from './precio.dto';
import { UbicacionDto } from './ubicacion.dto';

export class CreateMedicamentoDto {
  @ApiProperty({
    example: '7702117012345',
    description: 'Código de barras único del producto',
  })
  @IsString()
  @IsNotEmpty({ message: 'El código de barras es obligatorio' })
  @Length(1, 100)
  codigoBarras: string;

  @ApiProperty({
    example: 'Acetaminofén 500mg',
    description: 'Nombre del medicamento o producto',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @Length(1, 200)
  nombre: string;

  @ApiPropertyOptional({
    example: 'Analgésico y antipirético de uso común',
    description: 'Descripción opcional del producto',
  })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({
    type: UbicacionDto,
    description: 'Ubicación del producto en el estante',
  })
  @ValidateNested()
  @Type(() => UbicacionDto)
  ubicacion: UbicacionDto;

  @ApiProperty({
    type: [PrecioDto],
    description: 'Lista de precios (al menos uno requerido)',
    example: [
      { tipo: 'pastilla', valor: 500 },
      { tipo: 'caja', valor: 12000 },
    ],
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'Debe tener al menos un precio' })
  @ValidateNested({ each: true })
  @Type(() => PrecioDto)
  precios: PrecioDto[];
}