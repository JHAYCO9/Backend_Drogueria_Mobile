import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Ubicacion } from './ubicacion.entity';
import { Precio } from './precio.entity';

@Entity('medicamentos')
export class Medicamento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'codigo_barras', unique: true, length: 100 })
  codigoBarras: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  // ─── Relación con Ubicacion (uno a uno) ──────────────
  @OneToOne(() => Ubicacion, (ubicacion) => ubicacion.medicamento, {
    cascade: true,    // al guardar medicamento, guarda la ubicación
    eager: true,      // siempre trae la ubicación al consultar
  })
  ubicacion: Ubicacion;

  // ─── Relación con Precios (uno a muchos) ─────────────
  @OneToMany(() => Precio, (precio) => precio.medicamento, {
    cascade: true,    // al guardar medicamento, guarda los precios
    eager: true,      // siempre trae los precios al consultar
  })
  precios: Precio[];

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_actualizacion' })
  fechaActualizacion: Date;
}