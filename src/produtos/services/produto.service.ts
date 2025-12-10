import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";


@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>
    ) { }

    async findAll(): Promise<Produto[]> {
        return await this.produtoRepository.find()
    }

    async findAllByNome(nome: string): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                categoria: true
            }
        })
    }

    async findById(id: number): Promise<Produto> {

        let postagem = await this.produtoRepository.findOne({
            where: {
                id
            },
            relations: {
                categoria: true
            }
        });

        if (!postagem)
            throw new HttpException('Produto não encontrada!', HttpStatus.NOT_FOUND);

        return postagem;
    }

    async create(postagem: Produto): Promise<Produto> {
        return await this.produtoRepository.save(postagem);
    }

    async update(postagem: Produto): Promise<Produto> {

        await this.findById(postagem.id);

        return await this.produtoRepository.save(postagem);
    }

    async delete(id: number): Promise<DeleteResult> {

        await this.findById(id);

        return await this.produtoRepository.delete(id);

    }

}