import "reflect-metadata"
import { DataSource } from "typeorm"    
import { chatuser } from "../entities/user.js"
import { Message } from "../entities/message.js"
import { ChatPart } from "../entities/chatPart.js"


export const db= new DataSource({
    type:"mysql",
    host:"127.0.0.1",
    port:3306,
    username:"root",
    password:"roshini c",
    database:"chat-app",
    entities:[chatuser,Message,ChatPart],
    synchronize:true
    
})