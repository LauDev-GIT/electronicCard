import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Type } from './type.entity';
import { Component } from './component.entity';

@Entity()
export class ElectronicCard {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  type_id: number;

  //Pour la relation avec Type (la table Type doit être définie avant d'utiliser cette relation)
  // La relation ManyToOne indique que plusieurs cartes électroniques peuvent être associées à un type
  // La relation JoinColumn spécifie la colonne de jointure dans la table ElectronicCard qui fait référence
  //  à la clé primaire de la table Type
  // La propriété type est une instance de la classe Type, ce qui signifie que chaque carte électronique
  // est associée à un seul type
  @ManyToOne(() => Type)
  @JoinColumn({ name: 'type_id' }) // Specifier la colonne de jointure
  type: Type;

  @OneToMany(() => Component, (Component) => Component.electronic_card)
  components: Component[];
}
