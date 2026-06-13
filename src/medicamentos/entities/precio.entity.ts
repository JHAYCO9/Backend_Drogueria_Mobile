import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Medicamento } from './medicamento.entity';

export enum TipoPrecio {
  PASTILLA = 'pastilla',
  CAJA = 'caja',
  PAQUETE = 'paquete',
}

@Entity('precios')
export class Precio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: TipoPrecio,
  })
  tipo: TipoPrecio;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  valor: number;

  // ─── Relación con Medicamento ─────────────────────────
  @ManyToOne(() => Medicamento, (medicamento) => medicamento.precios, {
    onDelete: 'CASCADE', // si se elimina el medicamento, se eliminan sus precios
  })
  @JoinColumn({ name: 'medicamento_id' })
  medicamento: Medicamento;
}