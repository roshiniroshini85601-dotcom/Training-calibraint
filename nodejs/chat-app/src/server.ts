import "reflect-metadata";
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cookieParser from "cookie-parser";
import passport from "./config/passport.js";
import { createServer } from "http";
import { WebSocket, WebSocketServer } from "ws";
import { db } from "./config/datasource.js";
import { chatuser } from "./entities/user.js";
import { Message } from "./entities/message.js";
import { ChatPart } from "./entities/chatPart.js";
import jwt from "jsonwebtoken";
import router from "./auth/routes.js";
import { log } from "console";

const app = express();
app.use(passport.initialize());
app.use(express.json());
app.use(cookieParser());
app.use("/", router);

const chatrooms = new Map<number, Set<WebSocket>>();
const httpServer = createServer(app);
const wss = new WebSocketServer({ server: httpServer });

wss.on("connection", async (socket, req) => {

    const url = new URL(req.url!, "ws://localhost:3000");
    const chatIdString = url.searchParams.get("chatId") || url.searchParams.get("chatid") || "";
    const chatId = parseInt(chatIdString);
    let token = "";

    if (url.searchParams.has("token")) {
        token = url.searchParams.get("token") || "";
    }
    else if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        const parts = req.headers.authorization.split(" ");
        token = parts[1] || "";
    }
    else if (req.headers.cookie) {
        token = req.headers.cookie.split("token=")[1]?.split(";")[0] || "";
    }

    if (!token || !chatId || isNaN(chatId)) {
        socket.send(JSON.stringify({ error: "token and chatId required" }));
        socket.close();
        return;
    }
    let decoded: { id: number };
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!) as { id: number };
    } catch (err) {
        socket.send(JSON.stringify({ error: "Invalid token" }));
        socket.close();
        return;
    }
    const participant = await db.getRepository(ChatPart).findOne({
        where: [
            { Person1Id: decoded.id, chatid: chatId },
            { Person2Id: decoded.id, chatid: chatId },
        ],
    });

    if (!participant) {
        socket.send(JSON.stringify({ error: "you are not part of this chat" }));
        socket.close();
        return;
    }

    if (!chatrooms.has(decoded.id)) chatrooms.set(decoded.id, new Set());
    chatrooms.get(decoded.id)!.add(socket);
    console.log(chatrooms);

    socket.on("message", async (data) => {
        try {
            const receiverId = participant.Person1Id === decoded.id
                ? participant.Person2Id
                : participant.Person1Id;

            const msgRepo = db.getRepository(Message);
            const newMsg = msgRepo.create({
                message: data.toString(),
                senderId: decoded.id,
                receiverId,
                createdAt: new Date(),
            });

            await msgRepo.save(newMsg);

            const receiverSockets = chatrooms.get(receiverId);
            if (receiverSockets) {
                receiverSockets.forEach((rec) => {
                    if (rec.readyState === WebSocket.OPEN) {
                        rec.send(JSON.stringify(data.toString()));
                    }
                });
            }
        } catch (err) {
            console.error("WebSocket message error:", err);
            socket.send(JSON.stringify({ error: "Internal server error during message processing" }));
        }
    });

    socket.on("close", () => {
        chatrooms.get(decoded.id)?.delete(socket);
        if (chatrooms.get(decoded.id)?.size === 0) chatrooms.delete(decoded.id);
    });
});

const port = process.env.PORT || 3000;
db.initialize()
    .then(() => {
        console.log("DB Connected Successfully");
        httpServer.listen(port, () => {
            console.log(`Server Running at http://localhost:${port}`);
        });
    })
    .catch((err: Error) => {
        console.error("DB Fatal Connection Error:", err.message);
    });
