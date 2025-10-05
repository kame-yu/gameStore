import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriaModule } from '../categoria/categoria.module';
import { Jogo } from '../jogo/entities/jogo.entity';
import { JogoController } from './controller/jogo.controller';
import { JogoService } from './services/jogo.service';

@Module({
  imports: [TypeOrmModule.forFeature([Jogo]), CategoriaModule],
  providers: [JogoService],
  controllers: [JogoController],
  exports: [],
})
export class JogoModule {}
