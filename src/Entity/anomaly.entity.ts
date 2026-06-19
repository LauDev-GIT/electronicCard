import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Anomaly {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  solution: string;

  @Column()
  test_id: number;
}
