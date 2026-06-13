import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Medicamento } from './medicamento.entity';

@Entity('ubicaciones')
export class Ubicacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 10 })
  estante: string; // Ej: "A", "B", "C"

  @Column({ type: 'int' })
  fila: number; // Ej: 1, 2, 3

  // ─── Relación con Medicamento ─────────────────────────
  @OneToOne(() => Medicamento, (medicamento) => medicamento.ubicacion, {
    onDelete: 'CASCADE', // si se elimina el medicamento, se elimina la ubicación
  })
  @JoinColumn({ name: 'medicamento_id' })
  medicamento: Medicamento;
}