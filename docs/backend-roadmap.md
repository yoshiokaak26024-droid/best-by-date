# 賞味期限管理アプリ バックエンド開発 学習ロードマップ＆計画

本ドキュメントは、現在の React（Vite）版『賞味期限管理アプリ』に自前のバックエンド・データベース・ログイン機能を追加して公開し、最終的に TypeScript 化するまでの段階的な学習計画です。

---

## 現在の前提（スタート地点）

- **フロントエンド**: `my-react-app/`（Vite + React）が動作している状態
- **現在のデータ保存**: `my-react-app/src/api/itemApi.js` を通じてブラウザの `localStorage` に保存している（扱う項目：`id`, `name`, `expirationDate`）
- **方針**:
  - 今回は Next.js は使わず、**フロントエンド（React）とバックエンド（Node.js + Express）を明確に分けて**基礎から仕組みを理解する
  - 各段階ごとに「学ぶ → このアプリに組み込む」のサイクルで進める
- **Udemy（SSOアカウント）活用のポイント**:
  - SSO（Udemy Business 等）では契約内容や時期によって見放題の対象講座が変わる場合があります。各段階に複数候補と**検索キーワード**を載せているので、社内・学内ポータルの検索窓にタイトルやキーワードを入れて探してください。
  - 講座は最初から最後まで完璧に見切る必要はありません。**その段階で必要な章だけ視聴して、すぐ自分のアプリで手を動かす**進め方が最も定着します。

---

## 全体スケジュール（5段階ロードマップ）

| 段階 | テーマ | この段階のゴール | 目安期間（学習ペース次第） |
| :--- | :--- | :--- | :--- |
| **第1段階（完了）** | Node.js + Express で API 作成 | `localStorage` をやめて、Express の API 経由でアイテムを一覧表示・追加・削除できる | 1〜2週間 |
| **第2段階（現在地）** | SQL・データベースの基礎 | RDB と基本 SQL を理解し、このアプリのテーブル設計書（ER図）を書ける | 1〜2週間 |
| **第3段階** | DB連携・ログイン・セキュリティ | データを DB に永続化し、ユーザーごとのログイン機能と基本的なセキュリティ対策を実装できる | 2〜4週間 |
| **第4段階** | デプロイして公開 | Cloudflare Pages 等を使ってインターネット上に公開し、スマホからも使える状態にする | 1週間 |
| **第5段階** | TypeScript で書き直し | フロントエンド・バックエンドを TypeScript 化し、型安全な構成にする | 2〜3週間 |

---

## 第1段階：Node.js + Express でバックエンド（API）を作成する（完了）

まずはデータベースを使わず、**「ブラウザ（React）とサーバー（Express）が HTTP 通信で JSON をやり取りする仕組み」**を体感します。

### 学ぶこと
- **Node.js の基礎**: ブラウザの外で JavaScript を動かす仕組み、`package.json`・`npm` でのパッケージ管理
- **HTTP と REST API の基本**:
  - HTTP メソッドの使い分け（`GET`: 取得 / `POST`: 追加 / `DELETE`: 削除）
  - ステータスコードの意味（`200`, `201`, `400`, `404`, `500`）
  - リクエスト・レスポンスでの JSON データのやり取り
- **Express の基礎**: ルーティング、ミドルウェア（`express.json()`）、エラーハンドリング
- **CORS（重要）**: React（例：`localhost:5173`）から Express（例：`localhost:3000`）へ通信する際に発生するセキュリティ制限と、`cors` パッケージによる許可設定
- **非同期通信**: フロントエンドから `fetch` と `async / await` で API を呼び出す方法

### このアプリで作るもの
1. プロジェクト直下にバックエンド用フォルダ（例：`backend/`）を作成する
2. 以下の 3 つのエンドポイントを Express で作成する（データ保存先はまずはサーバー内の配列、または JSON ファイルで OK）
   - `GET /api/items`（一覧取得）
   - `POST /api/items`（1件追加）
   - `DELETE /api/items/:id`（1件削除）
3. `my-react-app/src/api/itemApi.js` の中身を、`localStorage` ではなく Express API へ `fetch` する実装へ差し替える

### 完了チェックリスト
- [x] `npm run dev`（React）と Express サーバーを同時に起動できる
- [x] ブラウザの画面から追加・削除したデータが、Express サーバー経由で反映される
- [x] ブラウザの開発者ツール（Network タブ）で通信内容とステータスコードを確認できる

### Udemy おすすめ講座（第1段階）
- **【初心者向け】初めてのNode.js入門。Expressフレームワークを用いた本格Webサーバー構築やJSONを学ぼう！**（講師：Atsushi）
  - Express を使ったサーバー構築や JSON の扱いをコンパクトに学べるため、最初の一歩に最適です。
- **Node.jsで学ぶWebシステムとソフトウェア開発基礎！Node.js完全入門ガイド**（講師：CodeMafia）
  - Node.js の仕組みや REST API、Web システム全体の土台を体系的に押さえたい場合におすすめです。
- **（Web・HTTP の仕組みから整理したい場合）JavaScriptで学ぶWebアプリ開発の必須知識〜Node.js・Web API・Ajax・async/await〜**
  - 非同期処理（`async/await`）や Web API のやり取りに不安がある場合の補助に向いています。
- **（英語・日本語字幕 OK で網羅的に学ぶ場合）NodeJS – The Complete Guide (MVC, REST APIs, GraphQL, Deno)**（講師：Maximilian Schwarzmüller）

『JavaScriptで学ぶWebアプリ開発の必須知識〜Node.js・Web API・Ajax・async/await〜』
おすすめの理由: 今回抜けていた async / await・fetch（Web API 通信）・CORS がちょうどまとまって解説されています。
見る範囲: Node.js の導入部分は飛ばして、「非同期処理（Promise / async・await）」「fetch / Web API（Ajax）」「CORS」 あたりの章だけつまみ食いすれば十分です。
- **SSO ポータル検索キーワード**: `Node.js Express` / `Express 入門` / `REST API Node`

---

## 第2段階：SQL・データベースの基礎を学習する

第1段階のメモリ保存はサーバーを再起動するとデータが消えてしまいます。ここでは、データを安全・確実に保存する **リレーショナルデータベース（RDB）** と **SQL** の基礎を学びます。

### 学ぶこと
- **RDB の基本概念**: テーブル、カラム（列）、レコード（行）、データ型、主キー（Primary Key）、外部キー（Foreign Key）、制約（`NOT NULL`, `UNIQUE` など）
- **基本 SQL（CRUD）**:
  - `SELECT`（取得、`WHERE` 条件絞り込み、`ORDER BY` 並び替え）
  - `INSERT`（登録）
  - `UPDATE`（更新）
  - `DELETE`（削除）
  - `JOIN`（テーブル結合：ユーザーとアイテムを紐づけるために使用）
- **テーブル設計の基礎**: 正規化の考え方、1対多（1人のユーザーが複数のアイテムを持つ）の関係、ER 図の書き方

### どのデータベースを選ぶか（初心者向けの目安）
SQL の基本文法はどの RDB でもほぼ共通です。このプロジェクトでは次のいずれかが扱いやすいです。
- **SQLite**: ファイル1つで動くためローカルの環境構築が最も簡単（複数PCでの Git 同期環境でも試しやすい）。
- **PostgreSQL**: 実務でも非常に人気が高く、第4段階のデプロイ時に無料枠のあるクラウド DB（Neon / Supabase / Render PostgreSQL 等）へそのまま繋ぎやすい。
- **MySQL**: 日本語の学習教材・Udemy 講座が最も豊富。第3段階の実践講座と合わせやすい。

> **ヒント**: 学習段階では講座で使われている DB（MySQL や SQLite 等）で基本 SQL を身につけ、アプリ本番用にはデプロイしやすい PostgreSQL 等を選んでも、SQL の基礎知識はそのまま活かせます。

### このアプリで作るもの（テーブル設計イメージ）
第3段階のログイン機能も見据えて、テーブル構造を設計します。

- `users` テーブル: `id`, `email`（一意）, `password_hash`, `created_at`
- `items` テーブル: `id`, `user_id`（`users.id` への外部キー）, `name`, `expiration_date`, `created_at`

### 完了チェックリスト
- [ ] ローカル環境（またはオンライン実行環境）でテーブル作成と `SELECT / INSERT / UPDATE / DELETE` を手書きで実行できる
- [ ] `ORDER BY expiration_date ASC` のように、賞味期限順に並び替えて取得できる
- [ ] `users` と `items` の 2 テーブルを `JOIN` で結合するイメージが説明できる
- [ ] このアプリのテーブル定義（カラム名・型・制約）をメモにまとめられた

### Udemy おすすめ講座（第2段階）

#### 1. おすすめの組み合わせ（SSO カタログで受講可能を確認済み）
- **【SQL操作】はじめてのSQL ・データ分析入門 -データベースのデータをビジネスパーソンが現場で活用するためのSQL初心者向コース**（講師：中村 祐太）
  - MySQL の環境構築から `SELECT / WHERE / ORDER BY / JOIN` に加え、`INSERT / UPDATE / DELETE` やテーブル作成まで一通り学べます。
  - **見る範囲の目安**: 高度な集計や表計算ソフト連携などデータ分析寄りの章は飛ばし、**基本 SQL（CRUD・JOIN・テーブル作成）**を中心につまみ食いすれば十分です。
  必ず見るセクション（必須）

第2段階のチェックリストとアプリ実装に直結します。

コースイントロダクション
データベースとSQL（RDB の基本概念）
学習環境構築（MySQL / MySQL Workbench の導入）
SQL文の基礎（SELECT・WHERE での取得と絞り込み）
データの並び替え（ORDER BY：賞味期限順に並べるのに必須）
テーブルの結合（JOIN：users と items の紐づけ理解に必須）
データの更新（INSERT / UPDATE / DELETE：登録・更新・削除に必須）
データベース構造の操作（CREATE TABLE 等：テーブル作成の理解に必須）
余裕があれば軽く見るセクション（スキップでもOK）

今回の必須要件ではありませんが、知っておくと今後役立ちます。

データの集約（COUNT・GROUP BY など：件数カウント等に使う）
関数と演算子（日付や文字列の扱いなど：必要なときに調べる形でもOK）
- **【テーブル設計】はじめてのテーブル設計・データベース設計【わかりやすい解説 + 身近なテーマでレッスン】**（講師：ひらまつ しょうたろう）
  - 約 3.5 時間とコンパクトで、正規化・1対多・ER 図など「このアプリのテーブルをどう設計するか」を図解でわかりやすく学べます。

#### 2. その他の候補（1本でまとめたい場合・PostgreSQL で学びたい場合 ※SSO カタログ対象か検索して確認）
- **（1本で CRUD〜テーブル設計まで網羅・MySQL）【22日間で学ぶ】SQL文、分析関数、テーブル設計、SQLチューニングまでMySQLで覚えるSQL実践講座**（講師：NAOKI MATSUMOTO）
  - 全体は長めですが、基本 SQL（CRUD・JOIN）とテーブル設計の章だけつまみ食いする使い方も可能です。
- **（CRUD 中心・MySQL）【SQL-超入門】初心者向け『データベース』＆『SQL』超入門コース～MySQL操作実践・演習と 解りやすい図解で学ぶ～**（講師：たかはし みのる）
  - 図解と演習で MySQL の基本操作（`SELECT / INSERT / UPDATE / DELETE`）を丁寧に学べます。
- **（最初から PostgreSQL で学びたい場合・日本語）PostgreSQL入門！新入社員研修向け！現場で最低限必要なSQLの基本文法を短時間で学ぶ！**（講師：KUMIKO） / **SQL未経験者OK！現場で使える【PostgreSQL実践ガイド】**（講師：ITペンギンの隠れ家）
  - 最初から PostgreSQL 環境で基本 SQL に触れたい場合の候補です（※基本 SQL は 9 割以上共通なので、MySQL 講座で学んでから本番で PostgreSQL に切り替えても問題ありません）。
- **（最初から PostgreSQL で学びたい場合・英語／日本語字幕）The Complete SQL Bootcamp: Go from Zero to Hero**（講師：Jose Portilla）
  - Udemy Business の定番人気コースで、PostgreSQL + pgAdmin を使って基礎〜JOIN〜テーブル作成まで学べます。

- **SSO ポータル検索キーワード**: `SQL 入門` / `テーブル設計` / `データベース 基礎` / `MySQL` / `PostgreSQL`

---

## 第3段階：DB連携・ログイン認証・セキュリティを学ぶ

第1段階で作った Express API と第2段階のデータベースを接続し、**「ログインした本人のデータだけを安全に読み書きできる」**状態へ仕上げます。バックエンド開発の要となる段階です。

### 学ぶこと
1. **Express と DB の連携**
   - DB 接続ライブラリ（例：PostgreSQL なら `pg`、MySQL なら `mysql2`、SQLite なら `better-sqlite3`）または ORM（例：**Prisma**）の使い方
   - ※最初は SQL を直接書いて「プレースホルダ（バインド変数）」の仕組みを体験するか、Prisma を使って型やマイグレーションに慣れる方法があります（第5段階の TypeScript とも Prisma は好相性です）。
2. **ログイン・認証と認可**
   - **パスワードのハッシュ化**: パスワードは平文のまま保存せず、`bcrypt` 等でハッシュ化して保存・照合する
   - **認証方式の選択**:
     - **JWT（JSON Web Token）認証** または **セッション認証（Cookie）** の仕組みの違いを理解する
     - 認証ミドルウェアを作成し、ログイン済みのリクエストだけ `items` API を通す
   - **認可（アクセス制御）**: 削除や取得時に「そのアイテムの `user_id` がログイン中のユーザーと一致しているか」を必ずサーバー側でチェックする
3. **Web セキュリティの基礎**
   - **SQL インジェクション対策**: 文字列連結で SQL を組み立てず、必ずプレースホルダ（`?` や `$1`）や ORM を使う
   - **XSS / CSRF の概要**: トークンや Cookie（`HttpOnly`, `Secure`, `SameSite` 属性）の安全な扱い方
   - **入力バリデーション**: 空文字や不正な日付形式をサーバー側でも検証して弾く
   - **環境変数（`.env`）管理**: DB の接続情報や JWT の秘密鍵をコードに直書きせず `.env` で管理し、**`.gitignore` に `.env` を追加して GitHub に上げない**（複数 PC 同期用には値だけ伏せた `.env.example` を置くと便利）

### このアプリで作るもの
1. Express から DB に接続し、`items` の登録・一覧取得・削除を DB 保存へ切り替える
2. 認証用 API の追加
   - `POST /api/auth/register`（新規登録）
   - `POST /api/auth/login`（ログイン）
   - `POST /api/auth/logout`（ログアウト）
   - `GET /api/auth/me`（ログイン中ユーザーの確認）
3. React 側にログイン・新規登録画面を追加し、ログイン後に自分の賞味期限リストだけが表示されるようにする

### 完了チェックリスト
- [ ] Express サーバーを再起動しても登録したアイテムが消えない
- [ ] DB 上のパスワードがハッシュ化されており、元の文字列が見えない
- [ ] ユーザー A で登録したアイテムがユーザー B には見えず、API を直接叩いても削除できない
- [ ] `.env` が Git の管理対象外になっている

### Udemy おすすめ講座（第3段階）
- **Node.js + Express + MySQL で作る 安全な Webアプリケーション 実践講座**（講師：津郷 晶也）
  - Node.js + Express + RDB に加え、セキュリティ対策を意識した実践的な実装を日本語で体系的に学べるため、第3段階の目的に非常に近い講座です。
- **初心者のためのOWASP Top 10で学ぶアプリケーションセキュリティ入門**
  - SQL インジェクション・認証の不備・アクセス制御の不備といった代表的な脆弱性と対策を基礎から理解できます。
- **手を動かして理解する！OAuth2 / OpenID Connect の基礎と活用** または **認可(オーソライゼーション)入門 〜 10年使える「最小権限の原則」を実現するための「認可」の知識**
  - 認証と認可の違いや、将来の Google ログイン対応などにも繋がる考え方を整理できます。
- **（英語・日本語字幕 OK で JWT 認証を深く実装したい場合）Node.js, Express, MongoDB & More: The Complete Bootcamp**（講師：Jonas Schmedtmann） / **Mastering JWT Authentication in Node.js with Express.**
- **SSO ポータル検索キーワード**: `Node.js セキュリティ` / `OWASP` / `認証 認可` / `Express MySQL` / `Prisma` / `JWT`

---

## 第4段階：デプロイして公開する（Cloudflare Pages 活用）

ローカル環境で動くアプリをインターネット上に公開し、自分のスマホや他の人からもアクセスできるようにします。

### Cloudflare Pages を使う際の構成のポイント（重要）
興味を持たれている **Cloudflare Pages** は、GitHub と連携して無料・高速に公開できる非常に優れたサービスですが、仕組み上 **1つだけ知っておきたい制約** があります。

- **Cloudflare Pages が得意なこと**: Vite + React を `npm run build` して作る**フロントエンド（静的ファイル）の配信**
- **注意点**: 通常の **Node.js + Express サーバーは、そのままでは Cloudflare Pages 単体では動かせません**（Cloudflare のバックエンドはエッジ環境である Cloudflare Workers 上で動くため）

そのため、これまで学んだ Express を活かして公開するには、次の **構成 A（おすすめ）** から始めるのが最もつまずきにくいです。

| パターン | フロントエンド | バックエンド（Express） | データベース | 特徴 |
| :--- | :--- | :--- | :--- | :--- |
| **構成 A（おすすめ）** | **Cloudflare Pages** | **Render**（または Railway / Fly.io） | **Neon** / **Supabase** / Render PostgreSQL | 学んだ Express をそのまま動かせて、Cloudflare Pages も活用できる王道構成 |
| **構成 B（発展・Cloudflare 統一）** | Cloudflare Pages（または Workers Static Assets） | Cloudflare Workers（Express アダプタまたは Hono へ移行） | Cloudflare D1 | すべて Cloudflare に統一できるが、Workers 固有の制約対応が必要 |

### 学ぶこと
- **開発環境と本番環境の違い**: `npm run dev` と `npm run build`（`dist/` 生成）の違い
- **本番用の環境変数設定**:
  - フロントエンド側（Cloudflare Pages）：`VITE_API_URL=https://自分のバックエンドURL`
  - バックエンド側（Render 等）：`DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`（CORS 許可先）
- **本番向け CORS と HTTPS**: `localhost` ではなく本番の Cloudflare Pages の URL（`https://xxx.pages.dev`）を許可する設定、Cookie を使う場合のクロスドメイン設定
- **GitHub 連携による自動デプロイ**: `git push` するだけで自動ビルド・反映される流れ（CI/CD の基礎）
- **無料枠の挙動理解**: Render の無料枠などは一定時間アクセスがないとスリープし、初回アクセスに数十秒かかることがある点などを知っておく

### このアプリで行う作業
1. DB ホスティング（Neon 等）に本番用 DB を作成し、テーブルを作成する
2. バックエンド（Express）を Render 等へ GitHub 連携でデプロイし、環境変数を設定する
3. フロントエンド（`my-react-app/`）を Cloudflare Pages へ GitHub 連携でデプロイする
   - ルートディレクトリ：`my-react-app`
   - ビルドコマンド：`npm run build`
   - 出力ディレクトリ：`dist`
   - 環境変数：`VITE_API_URL` にバックエンドの本番 URL を設定
4. スマホや別の PC から公開 URL にアクセスし、登録・ログイン・アイテム追加/削除の動作を確認する

### 完了チェックリスト
- [ ] `https://〜.pages.dev`（Cloudflare Pages）からアプリが表示される
- [ ] 本番環境でユーザー登録・ログイン・アイテムの保存と再読み込み後の維持ができる
- [ ] スマホからアクセスして問題なく操作できる
- [ ] 開発用・本番用の設定切り替えが環境変数で行われている

### Udemy おすすめ講座（第4段階）
> ※Cloudflare Pages や Render の画面操作だけに特化した日本語 Udemy 講座はまだ少ないため、**Udemy では「Web公開・CI/CD・Cloudflare の仕組み」を学び、具体的な画面手順は Cloudflare Pages / Render の公式ドキュメントと併用する**のが最も効率的です。

- **GitHub Actionsで学ぶCI/CD入門―ビルド・デプロイの基本からAPI自動テスト・AWSへの自動デプロイまで**
  - 「ビルド」「デプロイ」「GitHub と連携した自動公開」の基礎概念を初心者向けに整理できます。
- **【IT基礎】Webの仕組み入門：わかりやすく解説するHTTP・API・通信の基本**
  - DNS・HTTP/HTTPS・URL・サーバー通信など、公開時につまずきやすい土台知識を復習できます。
- **次世代アーキテクチャ実践 セキュアCMS設計入門**
  - Cloudflare Workers や D1 といった Cloudflare 中心の構成（構成 B）にも興味が湧いたときの参考になります。
- **（任意・発展） 【初心者歓迎】速習！Docker「docker 実はわからん」はこれで終わりだ！（DevOps入門）**（講師：津留 将史）
  - 複数 PC 間でのローカル DB 環境の統一や、将来のインフラ学習に役立ちます（公開自体は Docker なしでも進められます）。
- **SSO ポータル検索キーワード**: `CI/CD 入門` / `Webの仕組み` / `Cloudflare` / `デプロイ` / `Docker 入門`

---

## 第5段階（発展）：TypeScript で書き直す

バックエンドと公開まで一通り動いたあとに、フロントエンド（React）とバックエンド（Express）を **TypeScript** へ書き直します。動作する完成品が手元にあるため、「型をつけることでどんなミスが事前に防げるのか」を実感しながら学べます。

### 学ぶこと
- **TypeScript の基礎**: 基本の型（`string`, `number`, `boolean`）、配列・オブジェクト型、`type` / `interface`、ユニオン型、オプショナル（`?`）、ジェネリクス、`tsconfig.json` の基本設定
- **React + TypeScript**:
  - コンポーネントの `Props` の型定義
  - `useState<Item[]>([])` のような State の型指定
  - フォームイベント（`React.ChangeEvent<HTMLInputElement>` 等）の型
- **Node.js + Express + TypeScript**:
  - 型定義パッケージ（`@types/node`, `@types/express`, `@types/cors` 等）の導入
  - 開発時の実行ツール（`tsx` 等）と本番ビルド（`tsc`）
  - `Request` / `Response` の型付けと、認証ユーザー情報を扱う際の型拡張
- **フルスタックならではの利点**: アイテム型（`Item`）などのデータ構造をフロントとバックで揃えて管理する設計感覚

### 書き直しの進め方（スモールステップ）
いきなり全体を変換せず、動く状態を保ちながら少しずつ移行します。

1. **フロントエンド（`my-react-app/`）の移行**
   - `typescript` を導入し、`tsconfig.json` を作成する
   - 型の定義ファイル（例：`src/types/item.ts`）を作る
   - `src/api/itemApi.js` → `itemApi.ts` に書き換える
   - `components/` 配下と `App.jsx` → `App.tsx` へ順次移行し、`npm run build` が通ることを確認する
2. **バックエンド（Express）の移行**
   - `typescript` と各種 `@types/*` を導入し、`tsconfig.json` を作成する
   - ルーティング・認証ミドルウェア・DB 処理のファイルを `.js` → `.ts` へ移行する
   - ビルドして再デプロイし、本番でも変わらず動作することを確認する

### 完了チェックリスト
- [ ] フロントエンドの `.js / .jsx` が `.ts / .tsx` になり、型エラーなしで `npm run build` が通る
- [ ] バックエンドが TypeScript でビルド・起動できる
- [ ] `any` 型をむやみに使わず、アイテムやユーザーのデータに明確な型が定義されている

### Udemy おすすめ講座（第5段階）
- **【世界で7万人が受講】Understanding TypeScript 日本語版**（講師：Maximilian Schwarzmüller、翻訳・吹替：Yota Hamada）
  - 基礎から応用まで網羅されており、後半に **React との連携・Node.js（Express）との連携** パートもあるため、本プロジェクトの構成に最もフィットします。
- **React開発のためのTypeScript入門：Props・State・イベント型まで基礎から学ぶ**（講師：じゃけぇ / 岡田 拓巳）
  - React コンポーネントへの型付けをピンポイントでわかりやすく学びたい場合におすすめです。
- **Reactに入門した人のためのもっとReactが楽しくなるステップアップコース完全版**（講師：じゃけぇ / 岡田 拓巳）
  - React × TypeScript での実践的な書き方を深めたい場合の候補です。
- **SSO ポータル検索キーワード**: `TypeScript` / `Understanding TypeScript` / `React TypeScript`

---

## さらにその先の拡張アイデア（`report.md` の将来目標より）

第4段階（または第5段階）まで完了すると、`report.md` にメモされていた以下の機能にもスムーズに挑戦できます。

- **賞味期限間近のメール自動通知機能**:
  - 必要な仕組み：定期実行（Cron ジョブ：Render Cron Jobs / GitHub Actions のスケジュール実行 / Cloudflare Workers の Cron Triggers 等）＋ メール送信サービス（Resend や Nodemailer 等）
  - 毎日決まった時間に「賞味期限が 3 日以内のアイテム」を DB から抽出し、対象ユーザーのメールアドレスへ通知を送るバッチ処理として実装できます。
