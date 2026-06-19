import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ElectronicCard } from './electronicCard.entity';

@Entity()
export class user {
  @PrimaryGeneratedColumn()
  username: string;

  @Column()
  password: string;

  @Column()
  electronic_card_id: number;
  @ManyToOne(() => ElectronicCard)
  @JoinColumn({ name: 'electronic_card_id' })
  electronic_card: ElectronicCard;
}
