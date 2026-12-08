import express from "express";
import fs from "fs";
const app = express();
const dataPath = "./data.json";
const port = 3000;

app.use(express.json());

let items = [{
    id: "1",
    name: "牛乳",
    date: "2026-12-10",
}];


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
  const id = req.params.id;
  items = items.filter((item) => item.id !== id);
  res.json({ message: "削除しました" });
});


app.listen(port,()=>{
    console.log(items)
})
