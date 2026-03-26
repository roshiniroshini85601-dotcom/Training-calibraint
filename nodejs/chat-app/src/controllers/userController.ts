import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import dotenv from 'dotenv';
import { db } from "../config/datasource.js";
import { chatuser } from "../entities/user.js";
import { Message } from "../entities/message.js";
import jwt from "jsonwebtoken";
import { ChatPart } from "../entities/chatPart.js";

dotenv.config();
export const signup = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const userRepo = db.getRepository(chatuser);
    const existing = await userRepo.findOneBy({ username });
    if (existing) return res.status(400).json({ message: "Username already taken" });
    const hashpass = await bcrypt.hash(password, 10);
    const user = userRepo.create({ username, password: hashpass });
    await userRepo.save(user);
    res.send({ message: "signup successful", data: user });
};

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const userRepo = db.getRepository(chatuser);
    const user = await userRepo.findOneBy({ username });
    if (!user) return res.send("user not found");
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.send("invalid credentials");
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET_KEY!, { expiresIn: "12h" });
    res.cookie("token", token, { httpOnly: true });
    res.json({ message: "login successful", token });
};

export const currentuser = async (req: Request, res: Response) => {
    const token = req.cookies.token;
    if (!token) return res.send("No token provided");
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!);
        res.json({ user: decoded });
    } catch (error) {
        res.send("Invalid token");
    }
};

export const users = async (_req: Request, res: Response) => {
    const users = await db.getRepository(chatuser).find({ select: ["id", "username"] });
    res.json(users);
};

export const messages = async (req: Request, res: Response) => {
    const id1 = parseInt(req.params.userId1 as string);
    const id2 = parseInt(req.params.userId2 as string);
    const messages = await db.getRepository(Message).find({
        where: [
            { senderId: id1, receiverId: id2 },
            { senderId: id2, receiverId: id1 },
        ],
        order: { createdAt: "ASC" },
    });
    res.json(messages);
};
export const chat = async (req: Request, res: Response) => {
  try{
  const participant = db.getRepository(ChatPart).create({
    Person1Id: req.body.Person1Id,
    Person2Id: req.body.Person2Id
  });
  res.status(201).json({message:"chat created"});
  await db.getRepository(ChatPart).save(participant);
  }catch(err){
    if(err instanceof Error){
      return res.status(500).json({error: err.message});
    } 
}
}
export const googleCallback = (req: Request, res: Response) => {
    const user = req.user as chatuser;
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET_KEY!, { expiresIn: "1h" });
    res.cookie("token", token, { httpOnly: true });
    res.send("Google login successful");
};