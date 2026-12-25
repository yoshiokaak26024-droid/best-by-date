import { Router } from "express";
import { pool } from "../db/connection.js"
import { requireAuth } from "../middleware/requireAuth.js";

export const itemRouter = Router();

//以下の処理はログイン認証必須
itemRouter.use("/api/items", requireAuth);

//一覧取得
itemRouter.get("/api/items", async(req, res, next) => {
  try{
    const result = await pool.query(`SELECT item_id AS id,
       item_name AS name, 
       TO_CHAR(expiration_date, 'YYYY-MM-DD') AS "expirationDate" 
       FROM items WHERE user_id = $1
       ORDER BY expiration_date ASC`, [req.user.user_id]);
    res.json(result.rows);
  } catch (err){
    console.error(err);
    next(err);
  }
});

//1件追加
itemRouter.post("/api/items", async(req, res, next)=>{
  const {name, expirationDate} = req.body;
  if (!name || !expirationDate){
      res.status(400).json({error:"Bad request: name and expirationDate are required"});
      return;
    };
  try{
    const result = await pool.query(`INSERT INTO items (user_id, item_name, expiration_date) VALUES ($1, $2, $3) RETURNING *`, [req.user.user_id, name, expirationDate]);
    res.status(201).json(result.rows[0]);
  }catch(err){
    console.error(err);
    next(err);
  }
});

//1件削除
itemRouter.delete("/api/items/:id", async(req, res, next)=>{
  const item_id = Number(req.params.id);
  if(!Number.isInteger(item_id)){
      res.status(400).json({error:"Bad request: id must be an integer"});
      return;
    };
  try {
    const result = await pool.query(`DELETE FROM items WHERE item_id=$1 AND user_id=$2 RETURNING *`, [item_id, req.user.user_id]);
    if(result.rows.length === 0){
      res.status(404).json({error:"Not found: item not found"});
      return;
    };
    res.status(200).json(result.rows[0]);
  } catch (err) {
      console.error(err);
      next(err);
    };
});