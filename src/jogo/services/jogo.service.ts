import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, ILike, Repository } from 'typeorm';
import { CategoriaService } from '../../categoria/services/categoria.service';
import { Jogo } from '../entities/jogo.entity';

@Injectable()
export class JogoService {
  constructor(
    @InjectRepository(Jogo)
    private jogoRepository: Repository<Jogo>,
    private categoriaService: CategoriaService,
  ) {}

  async findAll(): Promise<Jogo[]> {
    return this.jogoRepository.find({
      relations: { categoria: true },
    });
  }

  async findById(id: number): Promise<Jogo> {
    const jogo = await this.jogoRepository.findOne({
      where: { id },
      relations: { categoria: true },
    });

    if (!jogo) {
      throw new NotFoundException('Jogo não encontrado');
    }
    return jogo;
  }

  async findByNome(nome: string): Promise<Jogo> {
    const jogo = await this.jogoRepository.findOne({
      where: { nome: ILike(`%${nome}%`) },
      relations: { categoria: true },
    });

    if (!jogo) {
      throw new NotFoundException('Jogo não encontrado');
    }
    return jogo;
  }

  async create(jogo: Jogo): Promise<Jogo> {
    await this.categoriaService.findById(jogo.categoria.id);
    return this.jogoRepository.save(jogo);
  }

  async update(jogo: Jogo): Promise<Jogo> {
    const jogoExistente = await this.findById(jogo.id);
    await this.categoriaService.findById(jogo.categoria.id);

    if (!jogoExistente) {
      throw new NotFoundException('Jogo não encontrado');
    }
    return this.jogoRepository.save(jogo);
  }

  async delete(id: number): Promise<DeleteResult> {
    const jogoExistente = await this.findById(id);
    if (!jogoExistente) {
      throw new NotFoundException('Jogo não encontrado');
    }
    return await this.jogoRepository.delete(id);
  }
}
