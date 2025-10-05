import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Jogo } from '../../jogo/entities/jogo.entity';

@Entity({ name: 'tb_categorias' })
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  genero: string;

  @Column({ length: 400 })
  descricao: string;

  @UpdateDateColumn()
  dataAtualizacao: Date;

  @OneToMany(() => Jogo, (jogo) => jogo.categoria)
  jogos: Jogo[];
}
