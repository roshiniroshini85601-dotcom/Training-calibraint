import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { db } from "./datasource.js";
import { chatuser } from "../entities/user.js";
import dotenv from "dotenv";

dotenv.config();
passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            callbackURL: "http://localhost:3000/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {
            const email = profile.emails?.[0]?.value;
            if (!email) return done(new Error("Email not received from Google"), undefined);
            const userRepo = db.getRepository(chatuser);
            let user = await userRepo.findOneBy({ username: email });
            if (!user) {
                user = userRepo.create({ username: email!, password: "google-login" });
                await userRepo.save(user);
            }
            return done(null, user);
        }
    )
);
export default passport;
