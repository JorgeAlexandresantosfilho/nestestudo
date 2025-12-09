import { BeforeInsert, Column, Entity, PrimaryColumn } from "typeorm";
const { nanoid } = require("nanoid");

@Entity()
export class Developer {
    @PrimaryColumn()    
    id: string;
    @Column()
    name: string;
    @Column({unique: true})
    email: string;
    @Column()
    dateOfBirth: string;
    @BeforeInsert()
    generateID(){
        this.id = `dev_${nanoid()}`
        }
}
