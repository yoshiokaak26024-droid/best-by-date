import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const dataPath = "./data.json";

const HOST = process.env.HOST || "localhost";
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

let items = [];


//一覧取得
app.get("/api/items", (req, res) => {
  res.json(items);
});

//1件追加
app.post("/api/items", (req, res) => {
  const { name, expirationDate } = req.body; // 送られてきたデータを受け取る
  const newItem = {
    id: Date.now(),
    name,
    expirationDate,
  };
  items.push(newItem);
  res.status(201).json(newItem); // 作ったデータを返す
});

//1件削除
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  items = items.filter((item) => item.id !== id);
  res.json({ message: "削除しました" });
});

app.listen(PORT, () => {
  console.log(`http://${HOST}:${PORT}`);
});
