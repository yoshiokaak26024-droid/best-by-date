const BACKEND_ORIGIN = "https://best-by-date.onrender.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // /api/ で始まるリクエストだけ Render のバックエンドへ中継する
    if (url.pathname.startsWith("/api/")) {
      const targetUrl = `${BACKEND_ORIGIN}${url.pathname}${url.search}`;

      // Host ヘッダーは転送先（Render）に自動設定させるため消す
      const headers = new Headers(request.headers);
      headers.delete("host");

      const backendRequest = new Request(targetUrl, {
        method: request.method,
        headers,
        body:
          request.method === "GET" || request.method === "HEAD"
            ? undefined
            : request.body,
        redirect: "manual",
      });

      return fetch(backendRequest);
    }

    // それ以外はビルド済みの React 画面（dist）を返す
    return env.ASSETS.fetch(request);
  },
};