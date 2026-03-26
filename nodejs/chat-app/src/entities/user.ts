import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class chatuser {
    @PrimaryGeneratedColumn()
    id!: number;
    @Column({ unique: true })
    username!: string;
    @Column()
    password!: string;
    @Column({ nullable: true, type: "varchar" })
    socketId!: string | null;
    @CreateDateColumn()
    createdAt!: Date;
}