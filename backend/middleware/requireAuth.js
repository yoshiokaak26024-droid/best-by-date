import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
    const token = req.cookies?.token;
    if(!token){
        return res.status(401).json({error: "ログインしてください"})
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {user_id: payload.user_id};
        next();
    } catch (error) {
        res.status(401).json({error: "認証に失敗しました"})
    }
}