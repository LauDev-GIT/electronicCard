import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { ElectronicCard } from './electronicCard.entity';

@Entity()
export class Visitor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  pseudo: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  electronic_card_id: number;

  //Pour la relation avec ElectronicCard (la table ElectronicCard doit être définie avant d'utiliser cette relation)
  // La relation ManyToOne indique que plusieurs visiteurs peuvent être associés à une carte électronique
  // La relation JoinColumn spécifie la colonne de jointure dans la table Visitor qui fait référence
  //  à la clé primaire de la table ElectronicCard
  // La propriété electronicCard est un tableau d'instances de la classe ElectronicCard,
  // ce qui signifie que chaque visiteur peut être associé à plusieurs cartes électroniques

  @ManyToOne(() => ElectronicCard)
  @JoinColumn({ name: 'electronic_card_id' }) // Specifier la colonne de jointure
  electronicCard: ElectronicCard[];
}
