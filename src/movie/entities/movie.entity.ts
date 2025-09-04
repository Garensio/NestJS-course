import { ActorEntity } from "src/actor/entities/actor.entity";
import { ReviewEntity } from "src/review/entity/review.entity";
import { Column, CreateDateColumn, Entity, Generated, JoinColumn, JoinTable, ManyToMany, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { MoviePosterEntity } from "./poster.entity";


export enum Genre {
    ACTION = 'action',
    COMEDY = 'comedy',
    DRAMA = 'drama',
    HORROR = 'horror'
}

@Entity({ name: 'movies' })
export class MovieEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({
        type: 'varchar',
        length: 128,
    })
    title: string;

    @Column({
        type: 'text',
        nullable: true, //Необязательное поле
    })
    description: string;

    @Column({
        name: 'release_year', //Отображаемое в таблице имя - лучше в таком формате (с маленьких букв, нижнее подчёркивание между словами)
        type: 'integer',
        unsigned: true, //Только положительный
    })
    releaseYear: number;

    @Column({
        type: 'decimal',
        precision: 3, //Количество максимальное цифр в числе
        scale: 1, //количеситво чисел после запятой 
        default: 0.0

    })
    rating: number;

    @Column({
        name: 'is_available',
        type: 'boolean',
        default: false
    })
    isAvailable: boolean;

    @Column({
        type: 'enum',
        enum: Genre,
        default: Genre.ACTION,
    })
       genre: Genre;

    @Column({name: 'poster_id', type: 'uuid', nullable: true})
    posterId: string;

    @OneToOne(() => MoviePosterEntity, (poster) => poster.movie, {onDelete: 'CASCADE', nullable: true})
    @JoinColumn({name: 'poster_id'})
    poster: MoviePosterEntity | null;

    @OneToMany(() => ReviewEntity, (review) => review.movie)
    reviews: ReviewEntity[];

    @ManyToMany(() => ActorEntity, (actor) => actor.movies)
    @JoinTable({
        name: 'movie_actors',
        joinColumn: {name: 'movie_id', referencedColumnName: 'id'},
        inverseJoinColumn: {name: 'actor_id', referencedColumnName: 'id'}
    })
    actors: ActorEntity[];


    @CreateDateColumn({
        name: 'ceated_at'
    })
    createdAt: Date;

    @UpdateDateColumn({
        name: 'updated_at'
    })
    updatedAt: Date;
}