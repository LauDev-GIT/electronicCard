import {
  Entity,
  Column,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ElectronicCard } from './electronicCard.entity';
@Entity()
export class Component {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  price: number;

  @Column()
  diagram_reference: string;

  @Column()
  manufacturer_reference: string;

  @Column()
  features: string;

  // ✅ La bonne façon de définir une clé étrangère
  @Column() // Colonne FK explicite
  electronic_card_id: number;

  // ✅ Définition de la relation
  @ManyToOne(() => ElectronicCard, (card) => card.components)
  @JoinColumn({ name: 'electronic_card_id' }) // Lie à la colonne ci-dessus
  electronic_card: ElectronicCard;
}
