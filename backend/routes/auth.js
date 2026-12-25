import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db/connection.js";
import {requireAuth} from "../middleware/requireAuth.js";

export const authRouter = Router();
const SALT_ROUNDS = 12;

const isProd = process.env.NODE_ENV === "production";
export const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
}

authRouter.post("/api/auth/register", async (req, res, next)=> {
    const {user_name, password} = req.body;

    const cleanName = typeof user_name === "string" ? user_name.trim() : "";

    if(!cleanName){
        return res.status(400).json({error: "名前を入力してください"});
    }
    if(typeof password !== "string" || password.length < 8 || password.length > 72){
        return res.status(400).json({error: "パスワードは8文字以上72文字以下で入力してください"});
    }

    try{
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
        const result = await pool.query(        
        `INSERT INTO users (user_name, password_hash)
        VALUES ($1, $2)
        RETURNING user_id, user_name`,
        [cleanName, passwordHash]
    );
    res.status(201).json({ user: result.rows[0] });
    }catch(err){
        if (err.code === "23505") return res.status(409).json({ error: "このユーザー名は既に使われています" });
        console.error(err);
        next(err)
    }
});

//ログイン

authRouter.post("/api/auth/login", async(req, res, next)=>{
    const{user_name, password} = req.body;
    try{
        if(typeof user_name !== "string" || typeof password !== "string"){
            return res.status(400).json({error: "ユーザー名またはパスワードを入力してください"});
        }
        const result = await pool.query(
            "SELECT user_id, user_name, password_hash FROM users WHERE user_name = $1",
            [user_name]
        );
        if(result.rows.length === 0){
            return res.status(401).json({error: "ユーザー名またはパスワードが正しくありません"})
        }
        const user = result.rows[0];
        const passwordMatch = await bcrypt.compare(password, user.password_hash);
        if(!passwordMatch){
            return res.status(401).json({error: "ユーザー名またはパスワードが正しくありません"})
        }
        const token = jwt.sign({user_id: user.user_id}, process.env.JWT_SECRET, {expiresIn: `${COOKIE_OPTIONS.maxAge}ms`});
        res.cookie("token", token, COOKIE_OPTIONS);

        res.json({
            user : {user_id: user.user_id, user_name: user.user_name}
        });
    }catch(err){
        console.error(err);
        next(err);
    }
});

//ログイン中のユーザー情報の取得
authRouter.get("/api/auth/me", requireAuth, async(req, res, next)=>{
    try{
        const result = await pool.query(
            "SELECT user_id, user_name FROM users WHERE user_id = $1",
            [req.user.user_id]
        )
        if (result.rows.length === 0) return res.status(401).json({ error: "ユーザーが見つかりません" });   
        res.json({user : result.rows[0]});
    }catch(err){
        console.error(err);
        next(err);
    }
});

//ログアウト
authRouter.post("/api/auth/logout", (req, res)=>{
    const { maxAge, ...clearCookieOptions } = COOKIE_OPTIONS;
    res.clearCookie("token", clearCookieOptions);
    res.json({message: "ログアウトしました"});
});