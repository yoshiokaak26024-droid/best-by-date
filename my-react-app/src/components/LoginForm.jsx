import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { registerUser } from "../api/authApi";

export const LoginForm = () => {
  const { login } = useAuth();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // フォーム送信によるページ再読み込みを防ぐ
    setError("");
    try{
    if (isRegister) {
        await registerUser(userName, password); // 新規登録
        await login(userName, password);        // そのままログイン
      } else {
        await login(userName, password);
      }
    } catch (err) {
      setError(err.message);
    }
  };

   const toggleMode = () => {
    setIsRegister((prev) => !prev);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isRegister ? "新規登録" : "ログイン"}</h2>
      <div>
        <input
          type="text"
          placeholder="ユーザー名"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder={isRegister ? "パスワード（8文字以上）" : "パスワード"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}
    <button type="submit">{isRegister ? "登録する" : "ログイン"}</button>
      <button type="button" onClick={toggleMode}> 
        {isRegister ? "ログイン画面に戻る" : "アカウントをお持ちでない方（新規登録）"}
        </button>
    </form>
  );
};