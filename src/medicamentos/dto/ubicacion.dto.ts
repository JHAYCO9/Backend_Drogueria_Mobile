import { IsString, IsInt, IsPositive, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UbicacionDto {
  @ApiProperty({
    example: 'A',
    description: 'Letra del estante donde está el producto',
  })
  @IsString({ message: 'El estante debe ser texto' })
  @Length(1, 10, { message: 'El estante debe tener entre 1 y 10 caracteres' })
  estante: string;

  @ApiProperty({
    example: 3,
    description: 'Número de fila dentro del estante',
  })
  @IsInt({ message: 'La fila debe ser un número entero' })
  @IsPositive({ message: 'La fila debe ser mayor a 0' })
  fila: number;
}