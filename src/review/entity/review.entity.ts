import { MovieEntity } from "src/movie/entities/movie.entity";
import { Column, CreateDateColumn, Entity, Generated, JoinColumn, ManyToOne, PrimaryColumn, UpdateDateColumn } from "typeorm";


@Entity({ name: 'reviews' })
export class ReviewEntity {
    @PrimaryColumn()
    @Generated('uuid')
    id: string;

    @Column({
        type: 'text',
    })
    text: string;

    @Column({
        type: 'decimal',
        precision: 3, //Количество максимальное цифр в числе
        scale: 1, //количеситво чисел после запятой 
        default: 0.0

    })
    rating: number;

    @Column({
        name: 'movie_id',
        type: 'uuid'
    })
    movieId: string; //Хранит идентификатор фильма. Это внешний ключ (foreign key), который связывает отзыв с конкретным фильмом.

    @ManyToOne(() => MovieEntity, (movie) => movie.reviews, {
        onDelete: 'CASCADE' // Если удаляется фильм то и все комменты за ним
    })
    @JoinColumn({ name: 'movie_id' })
    movie: MovieEntity;


    @CreateDateColumn({
        name: 'ceated_at'
    })
    createdAt: Date;

    @UpdateDateColumn({
        name: 'updated_at'
    })
    updatedAt: Date;
}