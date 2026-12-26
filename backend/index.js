import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import {authRouter} from "./routes/auth.js";
import {itemRouter} from "./routes/item.js";

const app = express();

const HOST = process.env.HOST || "localhost";
const isProd = process.env.NODE_ENV === "production";
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");

if (isProd) {
  app.set("trust proxy", 1);
}

app.use(express.json());
app.use(cors({
  origin: FRONTEND_URL,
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
