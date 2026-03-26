import { Entity, PrimaryGeneratedColumn,Column } from "typeorm";
@Entity()
export class ChatPart {
  @PrimaryGeneratedColumn()
  chatid!:number;
  @Column()
  Person1Id!:number;
  @Column()
  Person2Id!:number;
}