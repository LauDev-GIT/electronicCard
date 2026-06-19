import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { user } from './user.entity';
import { Role } from './role.entity';

@Entity()
export class userRole {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @ManyToOne(() => user)
  @JoinColumn({ name: 'user_id' })
  user: user;

  @Column()
  @ManyToOne(() => Role)
  @JoinColumn({ name: 'role_id' })
  role: Role;
}
