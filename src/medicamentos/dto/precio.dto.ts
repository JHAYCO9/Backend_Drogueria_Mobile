import { IsEnum, IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoPrecio } from '../entities/precio.entity';

export class PrecioDto {
  @ApiProperty({
    enum: TipoPrecio,
    example: TipoPrecio.CAJA,
    description: 'Tipo de precio: pastilla, caja o paquete',
  })
  @IsEnum(TipoPrecio, {
    message: 'El tipo debe ser: pastilla, caja o paquete',
  })
  tipo: TipoPrecio;

  @ApiProperty({
    example: 15000,
    description: 'Valor del precio en pesos colombianos',
  })
  @IsNumber({}, { message: 'El valor debe ser un número' })
  @IsPositive({ message: 'El valor debe ser mayor a 0' })
  valor: number;
}