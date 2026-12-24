import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db/connection.js";

export const authRouter = Router();
const SALT_ROUNDS = 12;

authRouter.post("/api/auth/register", async (req, res, next)=> {
    const {user_name, password} = req.body;

    const cleanName = typeof user_name === "string" ? user_name.trim() : "";

    if(!cleanName){
    res.status(400).json({error: "名前を入力してください"})
    }
    if(typeof password !== "string" || password.length < 8 || password.length > 72){
        res.status(400).json({error: "パスワードは8文字以上72文字以下で入力してください"})
    }

    try{
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
        const result = await pool.query(        
        `INSERT INTO users (user_name, password_hash)
        VALUES ($1, $2)
        RETURNING user_id, user_name`,
        [cleanName, passwordHash]
    );

    res.status(201).json({ member: result.rows[0] });
    }catch(err){
    next(err)
    }
});

//ログイン

authRouter.post("/login", async(req, res, next)=>{
    const{user_name, password} = req.body;

    try{
        const result = await pool.query(
            "SELECT user_id, name, password_hash"
        )
    }
})