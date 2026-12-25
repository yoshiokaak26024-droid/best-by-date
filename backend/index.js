import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import {authRouter} from "./routes/auth.js";
import {itemRouter} from "./routes/item.js";

const app = express();

const HOST = process.env.HOST || "localhost";
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(cookieParser());
app.use(authRouter);
app.use(itemRouter);

app.use((err, req, res, next) => { 
   res.status(500).json({error:"Internal server error"});
 });

app.listen(PORT, () => {
  console.log(`http://${HOST}:${PORT}`);
});
