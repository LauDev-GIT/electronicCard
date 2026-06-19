import {
  Entity,
  Column,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ElectronicCard } from './electronicCard.entity';

@Entity()
export class Test {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  @ManyToOne(() => ElectronicCard)
  @JoinColumn({ name: 'electronic_card_id' })
  electronic_card: ElectronicCard;
}
