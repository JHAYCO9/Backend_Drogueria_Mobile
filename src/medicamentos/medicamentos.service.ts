import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicamento } from './entities/medicamento.entity';
import { Ubicacion } from './entities/ubicacion.entity';
import { Precio } from './entities/precio.entity';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto';

@Injectable()
export class MedicamentosService {
  constructor(
    @InjectRepository(Medicamento)
    private readonly medicamentoRepo: Repository<Medicamento>,

    @InjectRepository(Ubicacion)
    private readonly ubicacionRepo: Repository<Ubicacion>,

    @InjectRepository(Precio)
    private readonly precioRepo: Repository<Precio>,
  ) {}

  // ─── CREAR ────────────────────────────────────────────
  async create(dto: CreateMedicamentoDto): Promise<Medicamento> {
    const existe = await this.medicamentoRepo.findOne({
      where: { codigoBarras: dto.codigoBarras },
    });
    if (existe) {
      throw new ConflictException(
        `Ya existe un producto con el código de barras: ${dto.codigoBarras}`,
      );
    }

    const ubicacion = this.ubicacionRepo.create(dto.ubicacion);
    const precios = dto.precios.map((p) => this.precioRepo.create(p));

    const medicamento = this.medicamentoRepo.create({
      codigoBarras: dto.codigoBarras,
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      ubicacion,
      precios,
    });

    return await this.medicamentoRepo.save(medicamento);
  }

  // ─── LISTAR TODOS ─────────────────────────────────────
  async findAll(): Promise<Medicamento[]> {
    return await this.medicamentoRepo.find({
      order: { nombre: 'ASC' },
    });
  }

  // ─── BUSCAR POR ID ────────────────────────────────────
  async findOne(id: string): Promise<Medicamento> {
    const medicamento = await this.medicamentoRepo.findOne({
      where: { id },
    });
    if (!medicamento) {
      throw new NotFoundException(`Medicamento con id ${id} no encontrado`);
    }
    return medicamento;
  }

  // ─── BUSCAR POR CÓDIGO DE BARRAS ──────────────────────
  async findByBarcode(codigoBarras: string): Promise<Medicamento> {
    const medicamento = await this.medicamentoRepo.findOne({
      where: { codigoBarras },
    });
    if (!medicamento) {
      throw new NotFoundException(
        `No se encontró producto con código: ${codigoBarras}`,
      );
    }
    return medicamento;
  }

  // ─── ACTUALIZAR ───────────────────────────────────────
  async update(id: string, dto: UpdateMedicamentoDto): Promise<Medicamento> {
    const medicamento = await this.findOne(id);

    if (dto.ubicacion) {
      await this.ubicacionRepo.update(
        { medicamento: { id } },
        dto.ubicacion,
      );
    }

    if (dto.precios && dto.precios.length > 0) {
      await this.precioRepo.delete({ medicamento: { id } });
      const precios = dto.precios.map((p) =>
        this.precioRepo.create({ ...p, medicamento }),
      );
      await this.precioRepo.save(precios);
    }

    if (dto.nombre) medicamento.nombre = dto.nombre;
    if (dto.descripcion !== undefined) medicamento.descripcion = dto.descripcion;
    if (dto.codigoBarras) medicamento.codigoBarras = dto.codigoBarras;

    await this.medicamentoRepo.save(medicamento);
    return await this.findOne(id);
  }

  // ─── ELIMINAR ─────────────────────────────────────────
  async remove(id: string): Promise<{ message: string }> {
    const medicamento = await this.findOne(id);
    await this.medicamentoRepo.remove(medicamento);
    return { message: `Medicamento "${medicamento.nombre}" eliminado correctamente` };
  }
}