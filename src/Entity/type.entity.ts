import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { ElectronicCard } from './electronicCard.entity';

@Entity()
export class Type {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => ElectronicCard, (electronicCard) => electronicCard.type)
  electronicCard: ElectronicCard[];
}
