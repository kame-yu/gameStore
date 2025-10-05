import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_jogos' })
export class Jogo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  nome: string;

  @Column({ type: 'float' })
  anoLancamento: number;

  @Column({ length: 500 })
  descricao: string;

  @Column({ type: 'float', nullable: false })
  preco: number;

  @UpdateDateColumn()
  dataAtualizacao: Date;

  @ManyToOne(() => Categoria, (categoria) => categoria.jogos, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria;
}
