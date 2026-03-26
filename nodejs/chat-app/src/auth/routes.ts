import { Router } from "express";
import passport from "../config/passport.js";
import { signup, login, currentuser, users, messages, googleCallback, chat } from "../controllers/userController.js";
import { ChatPart } from "../entities/chatPart.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/currentuser", currentuser);
router.get("/users", users);
router.get("/messages/:userId1/:userId2", messages);
router.post("/chat",chat);

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback", passport.authenticate("google", { session: false }), googleCallback);

export default router;
