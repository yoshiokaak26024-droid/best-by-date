# ミス・エラー記録ログ

編集作業中に発生したミスやエラーの原因・対処内容を、学習段階ごとに日時と共に記録するファイルです。

<!-- 記録フォーマット例
### YYYY-MM-DD HH:MM - 概要
- **対象ファイル**: `path/to/file`
- **起きたこと**: 
- **原因**: 
- **対処・学び**: 
-->

---

## 第0段階：JavaScript → React

### 2026-11-26 11:56 - `import './style.css'` 構文エラー・関数未呼び出し・`id` 重複とCSSセレクタ不一致（修正済み）
- **対象ファイル**: `src/script.js`, `index.html`, `src/style.css`
- **起きたこと**: 追加ボタンをクリックしてもアラートが表示されなかった。
- **原因**:
  - バンドラーを使わない通常の `<script src="src/script.js">` 環境で `import './style.css';` を記述しており、構文エラーでスクリプト全体が実行されていなかった（CSSはすでに `index.html` の `<link>` で読み込み済み）。
  - `const OnClickAdd = () => { ... };` と関数を定義しただけで呼び出しておらず、クリックイベントが登録されていなかった。
  - あわせて `index.html` 内で `<input>` と `<span>` に `id="itemName"` が重複しており、`style.css` 側では `id="addItem"` に対してクラスセレクタ `.addItem` を指定していた。
- **対処・学び**: 不要な `import` 文を削除し、イベント登録が実行される形へ修正済み。`id` はページ内で重複させず、CSS の `#`（id）と `.`（class）を一致させる。

### 2026-12-01 11:58 - 入力チェック未実装・日付計算のタイムゾーンズレ・重複アイテム削除ズレ（修正済み）
- **対象ファイル**: `src/script.js`
- **起きたこと**: 初期機能実装後のチェックで、空入力のまま追加できてしまう問題、賞味期限当日の色判定が午前9時を境に変わる問題、同商品名・同日付のアイテム削除時に `localStorage` から両方消える問題が見つかった。
- **原因**:
  - `onClickAdd` に入力値の空チェック（バリデーション）が無かった。
  - `new Date(inputDate)`（UTC 0:00＝日本時間 9:00）と現在時刻 `new Date()` の差分を `Math.ceil` で日数計算していたため、時刻によって判定がズレていた。
  - 削除時の `filter` 条件が `name` と `date` の一致判定のみだったため、同じ内容の複数アイテムを区別できなかった。
  - `JSON.parse(...) || []` で必ず配列になる `items` に不要な `if (items !== null)` が残っていた。
- **対処・学び**: 空チェックを追加し、`today.setHours(0, 0, 0, 0)` と `new Date(inputDate + "T00:00:00")` でローカル時刻の0時同士を比較するよう修正。削除は一意な `id` で判定する方式へ変更し、色変更も CSS クラス（`.warning` / `.expired`）管理へ移行済み。

### 2026-12-01 13:51 - ID削除対応時の `id` 渡し忘れ・`Date.now()` 二重生成・入力クリア順序と `id` 重複（修正済み）
- **対象ファイル**: `src/script.js`, `src/style.css`
- **起きたこと**: ID による削除を実装したが、ページをリロードした後に削除しても `localStorage` から消えない（再リロードで復活する）不具合や、追加直後に ID がズレる恐れがある状態になっていた。
- **原因**:
  - ページ読み込み時の `items.forEach` で `createItem(item.name, item.date)` に第3引数 `item.id` を渡し忘れており、`createItem` 内で現在時刻の `Date.now()` が新たに採番されて保存済みの ID と一致しなくなっていた。
  - 追加時にも `createItem` へ `id` を渡さず、`createItem` 内と `items.push` の2箇所で別々に `Date.now()` を呼んでいた。
  - 入力チェック（`if (!inputName || !inputDate)`）より前に入力欄の値を空にしてしまっていた。
  - 複数生成される削除ボタンに `id="deleteItem"` を付けており、ページ内で `id` が重複していた。
- **対処・学び**: `onClickAdd` で `id` を1回だけ生成して `createItem` と `items.push` の両方に渡し、読み込み時にも `item.id` を渡すよう修正済み。入力欄のクリアはバリデーション通過後に移動し、削除ボタンは `className = "deleteItem"`（CSS `.deleteItem`）に変更済み。

### 2026-12-01 15:00 - `src/style.css` の誤削除コミットと `git revert` 対象の誤指定によるコンフリクト（修正済み）
- **対象ファイル**: `src/style.css`, Git 履歴
- **起きたこと**: `src/style.css` を誤って削除・コミット（`c95ae31`）してしまい、復元しようとした際に `git revert` がコンフリクトで停止し、`index.html` や `src/script.js` まで削除予定の状態になった。
- **原因**: `style.css` を削除したコミット（`c95ae31`）ではなく、全ファイルを追加した初回コミット（`a1ea364`）に対して `git revert a1ea364` を実行してしまったため。
- **対処・学び**: `git revert --abort` で進行中の revert を中止してから、削除コミット（`c95ae31`）のみを対象に復元する手順で解消済み。`git revert` 実行前には `git log --stat` 等で対象コミットの内容を確認する。

### 2026-12-02 11:53 - ソート後の DOM 未再描画による並び替えの即時反映漏れ（修正済み）
- **対象ファイル**: `src/script.js`
- **起きたこと**: アイテム追加時に日付順の自動並び替えを実装したが、ページを再読み込みするまで画面上の並び順に反映されなかった。
- **原因**: `items.sort(...)` で配列と `localStorage` は並び替えていたものの、画面側は `createItem` 内の `appendChild` で新しい `<li>` を常に末尾に追加するだけになっていたため。
- **対処・学び**: `itemList.innerHTML = ""` で一度一覧を空にしてから、ソート済み `items` 配列をもとに `createItem` を順番に呼び直す `renderItem` を導入して修正済み。

### 2026-12-06 01:19 - JSX内のタグ閉じ忘れとHTMLコメント残存による空タグエラー（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: 空タグ（Reactフラグメント `<>...</>`）の箇所に構文エラーが表示された。
- **原因**: `<input>` タグに自己終了の `/` が抜けていたことと、JSX内にHTMLのコメント記法 `<!--` が残っており `<` がタグの開始と誤認され、タグの対応関係が崩れていたため。
- **対処・学び**: `<input ... />` と末尾に `/` を付けて閉じ、JSX内のコメントは `{/* ... */}` で囲むよう修正済み。空タグにエラーが出たときは内側のタグ閉じ忘れや構文ミスを疑う。

### 2026-12-06 01:31 - `index.html` の `type="module"` 抜けによる読み込みエラー（修正済み）
- **対象ファイル**: `my-react-app/index.html`
- **起きたこと**: ブラウザで開いても何も表示されず、`Uncaught SyntaxError: Cannot use import statement outside a module` が発生した。
- **原因**: `main.jsx` 内で `import` 文を使っているのに、`<script src="src/main.jsx">` に `type="module"` を付けていなかったため（加えて、Vite開発サーバー経由で開く必要や `git clone` 後の `npm install` も必要だった）。
- **対処・学び**: `<script type="module" src="src/main.jsx"></script>` に修正し、`npm install` → `npm run dev` で開発サーバーから表示するよう修正済み。

### 2026-12-06 23:58 - `items` の初期値への空要素混入と、`map` 内での固定 `id` 重複（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: 何も追加していない初期状態で空の行が1件表示された。また、アイテムを複数追加すると削除ボタンに同じ `id="deleteItem"` が重複生成される状態になっていた。
- **原因**: `useState([{ name: '', expirationDate: '', id: 0 }])` と初期配列に空のダミー要素を入れていたこと、および `items.map(...)` の中でページ内一意であるべき `id` を固定値で付けていたこと。
- **対処・学び**: 初期値を空配列 `useState([])` に変更し、繰り返し要素の削除ボタンからは `id` を外して `className="deleteItem"` のみを使うよう修正済み。

### 2026-12-07 01:07 - `ItemList` コンポーネント化時の命名・props受け渡し・配列参照ミス（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`, `my-react-app/src/components/ItemList.jsx`
- **起きたこと**: 一覧エリアをコンポーネント化した際、日付などのデータが読み取れず表示・削除が動作しなくなった。
- **原因**:
  - コンポーネント名が小文字始まりの `itemList` になっていた（Reactでは大文字始まりが必須）。
  - 渡す側が `item={items}`、受け取る側が `items` と props 名が食い違っていた。
  - 配列である `items` に対して `items.id` / `items.name` / `items.Date` を直接参照して渡していた（配列自体にはそのプロパティがなく `undefined` になる）。
  - 日付のプロパティ名・変数名に組み込みオブジェクトと衝突する大文字の `Date` を使っていた。
- **対処・学び**: コンポーネント名を `ItemList` にし、親からは配列 `items` と削除関数のみを渡して `ItemList` 側の `map` 内で `item.id` / `item.name` / `item.expirationDate` を参照するよう修正済み。

### 2026-12-07 01:28 - `InputArea` の引数 `({props})` 記述ミスと `ItemList` の export 名不一致（修正済み）
- **対象ファイル**: `my-react-app/src/components/InputArea.jsx`, `my-react-app/src/components/ItemList.jsx`
- **起きたこと**: コンポーネント化後の修正でも画面表示・削除が動作しなかった。
- **原因**:
  - `InputArea` の引数を `(props)` ではなく `({props})` と波括弧で囲んでしまい、`props.props`（`undefined`）を取り出そうとして分割代入エラーになっていた。
  - `ItemList.jsx` の export 名が小文字の `itemList` のまま残っており、`App.jsx` の `import { ItemList }` と一致していなかった。
  - 削除ボタンが `onClick={onClick}` のままで、`item.id` ではなくクリックイベントが渡っていた。
- **対処・学び**: 引数を `(props)`、export 名を `ItemList` に修正済み。

### 2026-12-07 01:35 - 削除ボタンの `onClick` に即時実行を書いて描画中 state 更新エラーが発生（修正済み）
- **対象ファイル**: `my-react-app/src/components/ItemList.jsx`
- **起きたこと**: `Cannot update a component (App) while rendering a different component (ItemList)` エラーが発生した。
- **原因**: `onClick={onClick(item.id)}` と `()` を付けて直接書いたため、クリック時ではなくコンポーネントの描画時に即座に実行されて `setItems` が走ってしまったため。
- **対処・学び**: `onClick={() => onClick(item.id)}` とアロー関数で包み、クリックされたタイミングで `item.id` を渡して実行されるよう修正済み。

### 2026-12-07 01:41 - コンポーネント化時の追加ボタン属性（`id` → `className`）とCSSのズレ（修正済み）
- **対象ファイル**: `my-react-app/src/components/InputArea.jsx`, `my-react-app/src/index.css`
- **起きたこと**: コンポーネント化後に追加ボタンのスタイルが外れてしまった。
- **原因**: 追加ボタンを `id="addItem"` から `className="addItem"` に変更した一方、CSS側が `#addItem` のままになっていたため。
- **対処・学び**: CSS側のセレクタも `.addItem` に揃えて修正済み。

### 2026-12-07 03:38 - コンポーネント直下での `setItems` 呼び出しによる無限ループ（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: `localStorage` からの初期読み込みを実装したところ、アプリが動かなくなった。
- **原因**: コンポーネント関数の直下で無条件に `setItems(JSON.parse(storedItems))` を呼んでしまい、再レンダリングと `setItems` の無限ループが発生したため。
- **対処・学び**: コンポーネント直下での `setState` 呼び出しをやめ、`useState` に初期値を返す関数を渡す遅延初期化を使う方針へ修正済み。

### 2026-12-07 04:09 - `localStorage` 読み込み時の `useEffect` と `useState` の書き間違い（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: `useEffect` での自動保存を導入する際、読み込み側の記述に誤りがあった。
- **原因**: `useEffect` のつもりで `useState(() => { ... setItems(...); }, [])` と記述していた（また、仮に `useEffect(..., [])` にしても初期値 `[]` を保存用 `useEffect` が初回に上書きしてしまう罠がある）。
- **対処・学び**: 読み込みは `items` 自体の `useState(() => { ... })` で初回に初期化し、保存だけを `useEffect(..., [items])` で行う形に修正済み。

### 2026-12-07 04:15 - `useState` 遅延初期化時の二重ネストと旧コードの消し忘れ（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: 遅延初期化へ書き直した際に、`items` に正しい配列が入らない状態になった。
- **原因**: `useState(useState(() => { ... }))` と `useState` を二重にネストしてしまい、さらに下部に旧読み込み処理の `useState(..., [])` も残っていたため。
- **対処・学び**: `useState` を1重に直し、重複していた旧コードを削除して修正済み。

### 2026-12-07 05:27 - `itemApi.js` 切り出し時の `useState(getItems())` 即時実行（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: 動作はするものの、再レンダリングのたびに不要な `getItems()` が毎回実行される状態になっていた。
- **原因**: `useState(getItems)` ではなく `useState(getItems())` と `()` を付けて呼び出した結果を渡していたため。
- **対処・学び**: 初回レンダリング時のみ実行させたい場合は `()` を付けず関数そのもの（`useState(getItems)`）を渡す形に修正済み。

## 第1段階：Node.js + Express でバックエンド（API）を作成する

### 2026-12-08 23:10 - CORS未設定による通信ブロック（修正済み）
- **対象ファイル**: `backend/index.js`
- **起きたこと**: React（`localhost:5173`）から Express（`localhost:3000`）への `fetch` がブラウザによりブロックされた。
- **原因**: ポート番号が異なるオリジン間通信に対する CORS 許可設定（`app.use(cors())`）が無かったため。
- **対処・学び**: `cors` を導入し、`index.js` に `app.use(cors())` を追加して修正済み。

### 2026-12-08 23:10 - API化に伴う `App.jsx` の非同期処理（`async/await`・`useEffect`）未対応（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: `itemApi.js` を `fetch` を使った `async` 関数へ切り替えた際、画面でエラーが発生して動作しなくなった。
- **原因**: `useState(getItems)` や `addItem(newItem); setItems(getItems());` のように非同期関数を `localStorage` 時代と同じ同期処理のまま呼び出し、`items` に配列ではなく `Promise` が入っていたため。
- **対処・学び**: `onClickAdd` / `onClickDelete` を `async / await` で完了を待ってから `setItems` する形へ変更し、初回取得は `useEffect` で行うよう修正済み。

### 2026-12-08 23:10 - 削除APIでの `req.params.id` と `item.id` の型不一致（修正済み）
- **対象ファイル**: `backend/index.js`
- **起きたこと**: `DELETE /api/items/:id` を実行しても配列から該当アイテムが削除されない状態になっていた。
- **原因**: 保存時の `id` は `Date.now()` の数値（`number`）である一方、URL パラメータから取得する `req.params.id` は文字列（`string`）のため、`item.id !== id` の厳密比較が常に不一致になっていたため。
- **対処・学び**: `const id = Number(req.params.id);` と数値に変換してから比較するよう修正済み。

### 2026-12-09 00:20 - `cors` パッケージ未インストールおよび `useState()`・`useEffect` の記述ミス（修正済み）
- **対象ファイル**: `backend/package.json`, `my-react-app/src/App.jsx`
- **起きたこと**: バックエンド起動時およびフロント画面表示時に動作しない状態が続いていた。
- **原因**:
  - `backend/index.js` に `import cors from "cors"` を追記したものの、`backend/` 配下で `npm install cors` を実行しておらず `package.json` に未導入だった。
  - `useState()` の初期値を空（`undefined`）にしてしまい、`[...items]` で配列展開エラーになった。
  - `useEffect(async () => { await getItems(); setItems(getItems()); }, [items])` と記述したため、① `useEffect` への直接 `async` 指定、② `setItems(getItems())` の `await` 抜け（`Promise` 渡し）、③ 依存配列 `[items]` による無限ループが発生する状態になっていた。
- **対処・学び**: `backend/` で `npm install cors` を実行し、初期値を `useState([])` に変更、`useEffect` 内に `async` 関数を定義して依存配列 `[]` で実行するよう修正済み。

### 2026-12-09 01:03 - `.gitignore` 未作成による `backend/node_modules/` のGitコミット（修正済み）
- **対象ファイル**: `.gitignore`, `backend/node_modules/`
- **起きたこと**: `backend/node_modules/` 配下（570ファイル以上）が Git の追跡対象に含まれてコミットされていた。
- **原因**: Vite と異なり `npm install express` では `.gitignore` が自動生成されず、リポジトリルートにも `backend/` にも `.gitignore` が無い状態でコミットしたため。
- **対処・学び**: `.gitignore` で `node_modules/`（および今後の `.env` 等）を除外対象に設定し、`git rm -r --cached` で追跡から外すよう修正済み。

### 2026-12-09 01:56 - React 側への不要な `id: Date.now()` 残存によるID採番の重複（修正済み）
- **対象ファイル**: `my-react-app/src/App.jsx`
- **起きたこと**: サーバー側（`backend/index.js`）で `id: Date.now()` を発行しているにもかかわらず、フロント側からも `newItem` に `id: Date.now()` を含めて送信していた。
- **原因**: `localStorage` 時代の実装の名残が残っていたため。
- **対処・学び**: ID の採番はサーバー側（将来は DB）の責務として一元化し、フロント側の `newItem` から `id` を削除して修正済み。

## 第2段階：SQL・データベースの基礎を学習する

### 2026-12-15 22:42 - ER図（`docs/db-design.md`）のテーブル名・カラム漏れ・UK指定・Mermaid記法ミス
- **対象ファイル**: `docs/db-design.md`
- **起きたこと**: ER図と設計意図のチェック時に、図と設計意図の矛盾および Mermaid 記法の誤りが見つかった。
- **原因**:
  - リレーションと設計意図では `ITEMS` としているのに、テーブル定義側が `STRAGE` になっており名前が不一致だった。
  - 設計意図にある `USERS` のユーザー名カラムと、`ITEMS` の外部キー `user_id FK` が ER 図から抜けていた。
  - 一意制約（`UK`）を `email` ではなく `password_hash` に付けていた。
  - Mermaid のリレーション記法を `USERS || --0 {ITEMS` と書いていた（スペース位置の誤りと、`o` ではなく数字の `0` を使用）。
- **対処・学び**: テーブル名を `ITEMS` に統一し、不足カラム（ユーザー名・`user_id FK`）を追加、`UK` は `email` に付与、リレーションは `USERS ||--o{ ITEMS : "所有"` と記述する。

### 2026-12-15 23:20 - `schema.sql` の `CREATE TABLE` 構文ミス（波括弧 `{}` の使用・セミコロン抜け）
- **対象ファイル**: `backend/db/schema.sql`
- **起きたこと**: テーブル定義のチェック時に、`CREATE TABLE` の括弧に `{ }` を使用しており、文末のセミコロン `;` も抜けていた。また、`user_id` / `item_id` に `AUTO_INCREMENT` や、`ITEMS.user_id` に `NOT NULL` が未指定だった。
- **原因**: JavaScript や Mermaid 記法の感覚で `{ }` を使ってしまったため。
- **対処・学び**: SQL の `CREATE TABLE` は丸括弧 `( ... );` で囲み、文末に `;` を付ける。自動採番したい主キーには `AUTO_INCREMENT`、必須の外部キーには `NOT NULL` を付ける。

### 2026-12-16 11:24 - `schema.sql` の外部キー型不一致・テーブル名大文字不一致および ER 図の Mermaid 記法ミス
- **対象ファイル**: `backend/db/schema.sql`, `docs/db-design.md`
- **起きたこと**: 第2段階クリア確認のチェック時に、`schema.sql` をそのまま MySQL（Linux/WSL）で実行するとエラーになる箇所と、Mermaid ER 図の記法ミスが見つかった。
- **原因**:
  - `users.user_id` が `BIGINT` なのに対し、参照側の `items.user_id` が `INT` になっており、外部キーの型が不一致だった。
  - テーブル定義は小文字の `users` なのに、外部キー参照先が大文字の `REFERENCES USERS(user_id)` になっていた（Linux 環境の MySQL では大文字・小文字が区別されエラーになる）。
  - 主キーへの自動採番（`AUTO_INCREMENT`）および `items.user_id` への `NOT NULL` が未指定だった。
  - `docs/db-design.md` の Mermaid リレーション記法が `users || --o{items : "所有"` となっており、記号途中のスペース混入および `{` 後のスペース抜けがあった。
- **対処・学び**: 外部キーは親の主キーとデータ型を完全一致させ、テーブル名も小文字で統一する。Mermaid のリレーションは `users ||--o{ items : "所有"` のように記号を繋げて前後にスペースを入れる。

## 第3段階：DB連携・ログイン認証・セキュリティを学ぶ

### 2026-12-22 13:39 - `backend/node_modules/` 未導入による `ERR_MODULE_NOT_FOUND`
- **対象ファイル**: `backend/index.js`, `backend/package.json`
- **起きたこと**: `backend/` で `node index.js` を実行したところ、`Cannot find package 'express'` エラーが発生した。
- **原因**: `node_modules/` は `.gitignore` で除外されているため、Git で同期した環境で `backend/` 配下のパッケージ（`express` や `cors`）がまだインストールされていなかったため。
- **対処・学び**: 新しいPCや `git clone` 直後の環境では、`backend/` フォルダ内で `npm install` を実行してから `node index.js` を起動する。

### 2026-12-23 11:56 - DB接続設定の環境変数不一致・`Router` 未登録・`DELETE` パス抜け・SQLカラム名不一致
- **対象ファイル**: `backend/db/connection.js`, `backend/.env`, `backend/index.js`
- **起きたこと**: Express と PostgreSQL の連携を実装したが、API が正常に動作しなかった。
- **原因**:
  - `connection.js` が `process.env.DATABASE_URL` を参照している一方、`.env` には `DB_HOST` / `DB_PORT` 等が書かれており環境変数名が不一致だった（また `.env` の `DB_PASSWORD=` の後ろに不要な半角スペースが入っていた）。
  - `index.js` で `itemRouter` を定義したものの、`app.use(itemRouter)` で Express アプリに登録していなかった。
  - 削除ルートのパスが `"api/items"` になっており、先頭の `/` とパラメータ `/:id` が抜けていた。
  - SQL 内で `schema.sql` の定義（`item_id`, `item_name`, 必須の外部キー `user_id`）と異なるカラム名（`id`, `name`）を指定しており、`INSERT` 時に `user_id` も不足していた。
- **対処・学び**: `.env` と `connection.js` の参照方式を統一し、`=` の前後にスペースを入れない。`Router` を使う場合は `app.use(itemRouter)` で登録する。SQL のカラム名・必須制約は `schema.sql` の定義と一致させる。

### 2026-12-23 12:11 - `INSERT` 文のカラム指定構文ミス・`user_id` 型不一致・`DELETE` の `id` 残存とフロント側プロパティ名ズレ
- **対象ファイル**: `backend/index.js`
- **起きたこと**: DB 接続設定とルーティング修正後のチェックで、`INSERT`・`DELETE` の SQL ミスとフロント表示用のプロパティ名不一致が見つかった。
- **原因**:
  - `INSERT INTO items (user_id="test", item_name, expiration_date) VALUES ($1, $2)` とカラム一覧の中に代入文を書いてしまい、さらに `INTEGER` 型の外部キー `user_id` に文字列 `"test"` を指定していた。
  - `DELETE FROM ITEMS WHERE id=$1` に `item_id` ではなく `id` が残っていた。
  - DB のカラム名（`item_id`, `item_name`, `expiration_date`）と、React 側が期待するプロパティ名（`id`, `name`, `expirationDate`）が一致していなかった。
- **対処・学び**: `INSERT` のカッコ内にはカラム名のみを並べ、値は `VALUES ($1, $2, $3)` と配列で渡す（`user_id` は `users` テーブルに存在する数値 ID）。`DELETE` は `item_id` を使い、`SELECT` で `AS` を付けてフロント側のプロパティ名に揃える。

### 2026-12-23 12:27 - `INSERT` 文のプレースホルダ `$3` 抜けおよび `DATE` 型の返却形式ズレ
- **対象ファイル**: `backend/index.js`
- **起きたこと**: 仮ユーザー作成後もアイテムの追加が正常に動作しなかった。
- **原因**:
  - `INSERT INTO items (user_id, item_name, expiration_date) VALUES ($1, $2)` となっており、3 つ目のカラムに対する `$3` が抜けていた（カラム 3 つ・配列 3 要素に対して `VALUES` が 2 つで SQL エラー）。
  - `GET /api/items` で `expiration_date` をそのまま取得していたため、`pg` が `Date` オブジェクト（JSON 化時に UTC タイムスタンプ文字列）として返し、React 側（`YYYY-MM-DD` 前提）の表示・日数計算と合わなくなる状態だった。
- **対処・学び**: カラム数・`VALUES` のプレースホルダ数・配列の要素数は必ず一致させる（`VALUES ($1, $2, $3)`）。PostgreSQL の `DATE` 型を `"YYYY-MM-DD"` のまま返したい場合は `TO_CHAR(expiration_date, 'YYYY-MM-DD')` を使う。

### 2026-12-23 13:52 - バリデーション・404判定の `catch` 内配置ミスとエラーハンドラの `app.use` 忘れ
- **対象ファイル**: `backend/index.js`
- **起きたこと**: 入力チェック・存在チェック・共通エラーハンドラの追加後にチェックしたところ、意図通りに動作しない箇所が 3 点見つかった。
- **原因**:
  - `POST` の `if (!name || !expirationDate)` と `DELETE` の `if (!Number.isInteger(id))` を `catch` ブロック内に書いてしまい、DB 実行前に弾けなくなっていた（特に空文字 `""` は PostgreSQL の `NOT NULL` エラーにならずそのまま登録されてしまう）。
  - `DELETE` の `if (result.rows.length === 0)` も `catch` 内に書いていた（0 件削除は SQL エラーにならず `catch` に入らない上、`try` 内の `const result` はスコープ外で参照不可）。
  - 末尾の `(err, req, res, next) => { ... }` が `app.use(...)` でラップされておらず、Express に登録されていなかった。
- **対処・学び**: 入力チェックは `try`（DB 処理）の前に書き、0 件時の 404 チェックは `try` 内で `res.status(200)` の直前に書く。Express の共通エラーハンドラは必ず `app.use((err, req, res, next) => { ... })` で登録する。

### 2026-12-23 13:59 - `POST` の入力チェック内の `return;` 抜けによる後続処理の実行
- **対象ファイル**: `backend/index.js`
- **起きたこと**: 入力チェックを `try` の前に移動した後の確認で、`POST /api/items` の `if (!name || !expirationDate)` 内に `return;` が抜けていた。
- **原因**: `res.status(400).json(...)` だけでは関数が終了せず、そのまま下の `try` ブロック（`INSERT` 処理と `res.status(201)`）まで続けて実行されてしまうため。
- **対処・学び**: エラーレスポンスを返して処理を打ち切るときは、必ず `return;`（または `return res.status(400).json(...)`）で関数を抜ける。

### 2026-12-25 12:42 - `.env` への `JWT_SECRET` 設定漏れによるログイン API の 500 エラー
- **対象ファイル**: `backend/.env`, `backend/routes/auth.js`
- **起きたこと**: 新規登録（`/api/auth/register`）は成功したものの、ログイン（`/api/auth/login`）を `curl` で実行すると失敗（500 エラー）になった。
- **原因**: `auth.js` 内で `jwt.sign({ user_id: user.user_id }, process.env.JWT_SECRET, ...)` を実行しているが、`.env` に `JWT_SECRET` が定義されておらず `undefined` になっていたため。
- **対処・学び**: 新しく `process.env.XXX` をコードで使ったときは、必ず `.env` にもその環境変数を追加してサーバーを再起動する。また、共通エラーハンドラに `console.error(err);` を入れておくと 500 エラー時の原因をターミナルで即確認できる。

### 2026-12-25 14:50 - `cookie-parser` の名前付きインポートによる CommonJS エラー
- **対象ファイル**: `backend/index.js`
- **起きたこと**: サーバー起動時に「`cookie-parser` は CommonJS モジュールです」という趣旨の `SyntaxError` が発生した。
- **原因**: `import { cookieParser } from "cookie-parser";` と波括弧 `{}`（名前付きインポート）で読み込んでいたため。CommonJS パッケージのデフォルトエクスポートは `{}` なしで読み込む必要がある。
- **対処・学び**: `express` や `cors` と同様に、波括弧なしのデフォルトインポート `import cookieParser from "cookie-parser";` で読み込む。

### 2026-12-25 15:01 - `app.use(cookieParser())` の登録順ミスによる `req.cookies` 未取得（401 エラー）
- **対象ファイル**: `backend/index.js`
- **起きたこと**: ログイン後の Cookie 付きで `GET /api/auth/me` を実行しても、`401 ログインしてください` が返ってしまった。
- **原因**: `app.use(cookieParser())` を `app.use(authRouter)` や `app.use(itemRouter)` より下に書いていたため、`requireAuth` 実行時点で Cookie がパースされておらず `req.cookies` が `undefined` になっていた。
- **対処・学び**: Express のミドルウェアは上から順に実行されるため、`express.json()`・`cors()`・`cookieParser()` といった前処理ミドルウェアは必ず各ルーター（`authRouter` / `itemRouter`）より前に登録する。

### 2026-12-25 15:03 - `cookie-parser` のリポジトリ直下誤インストールと `/api/auth/register` の `return` 抜け
- **対象ファイル**: `package.json`（リポジトリ直下）, `backend/package.json`, `backend/routes/auth.js`
- **起きたこと**: 認証 API（`register` / `login` / `me` / `logout`）の動作確認後のチェックで、依存パッケージの配置ミスとバリデーション後の `return` 抜けが見つかった。
- **原因**:
  - `backend/` ではなくリポジトリ直下（`best-by date/`）で `npm install cookie-parser` を実行したため、`backend/package.json` に `cookie-parser` が登録されず、リポジトリ直下に不要な `package.json`・`package-lock.json`・`node_modules/` が生成されていた（別 PC やデプロイ時にエラーになる＋直下の `node_modules/` を誤コミットする危険あり）。
  - `backend/routes/auth.js` の `/api/auth/register` で、2 つの入力チェック（`if (!cleanName)` と `if (password ...)`）に `return` が抜けており、400 を返したあとも後続の `bcrypt.hash`・`INSERT` 処理へ進んでしまう状態だった。
- **対処・学び**: `npm install` は必ず対象のディレクトリ（`backend/` または `my-react-app/`）に移動してから実行する。バリデーションで 400 エラーを返す際は必ず `return res.status(400).json(...)` で処理を打ち切る。

### 2026-12-25 15:20 - `cookie-parser` のハイフン抜け誤インストールと `/api/auth/me` の `result` 宣言前参照
- **対象ファイル**: `backend/package.json`, `backend/routes/auth.js`
- **起きたこと**: 修正後の再チェックで、パッケージ名の打ち間違いと変数の参照順ミスが見つかった。
- **原因**:
  - `backend/` で `cookie-parser`（ハイフンあり）ではなく `cookieparser`（ハイフンなしの別パッケージ）をインストールしていた。
  - `GET /api/auth/me` で `const result = await pool.query(...)` より上の行に `if (result.rows.length === 0)` を書いており、実行時に `ReferenceError`（500 エラー）になる状態だった。
- **対処・学び**: パッケージ名はハイフンの有無まで正確に確認してインストールする（不要なパッケージは `npm uninstall` で外す）。クエリ結果のチェックは必ず `const result = await pool.query(...)` の後ろに書く。

### 2026-12-25 22:04 - `psql -f` 実行時のカレントディレクトリと相対パスの不一致による `No such file or directory`
- **対象ファイル**: `backend/db/schema.sql`（コマンド実行時のパス指定）
- **起きたこと**: PostgreSQL のテーブル作成コマンド `psql ... -f backend/db/schema.sql` を実行したところ、`No such file or directory` エラーになった。
- **原因**:
  - 1回目はホームディレクトリ（`~`）にいる状態で相対パス `backend/db/schema.sql` を指定していたため。
  - 2回目は `backend/` の中に移動したあとも `backend/db/schema.sql` を指定してしまい、`backend/backend/db/schema.sql` を探しに行っていたため。
- **対処・学び**: 相対パスは「今いるディレクトリ（プロンプトに表示される現在地）」を基準に解決される。`backend/` の中にいるときは `-f db/schema.sql`、プロジェクト直下（`best-by-date/`）にいるときは `-f backend/db/schema.sql` を指定する。

### 2026-12-25 22:49 - `backend/.env` の `DB_URL` への不要な `"` 混入とパスワードの大文字・小文字不一致
- **対象ファイル**: `backend/.env`, `backend/.env.exaple`
- **起きたこと**: バックエンドの DB 接続テスト時に `password authentication failed for user "dev"`（エラーコード `28P01`）が発生した。
- **原因**:
  - `backend/.env.exaple` の `DB_URL` に不要な `"` が混ざっており、それをコピーした `backend/.env` の `DB_URL` にも `"` が残っていた。
  - `DB_URL` 内のパスワードの先頭文字が、PostgreSQL に設定したパスワード（`DB_PASSWORD`）と大文字・小文字で一致していなかった。
- **対処・学び**: `DB_URL` は `postgresql://ユーザー名:パスワード@ホスト:ポート/DB名` の形式で余計な引用符を入れず、PostgreSQL 側で設定したパスワードと大文字・小文字まで完全一致させる。

### 2026-12-25 23:44 - 認可実装後のバックエンド全体チェックで見つかった設定・ルート・バリデーションの不備
- **対象ファイル**: `backend/index.js`, `backend/routes/item.js`, `backend/routes/auth.js`
- **起きたこと**: 認可機能の動作確認後のコードチェックで、今後のフロント連携や異常系リクエストで問題になる箇所が 3 点見つかった。
- **原因**:
  - `backend/index.js` が `app.use(cors())`（全許可・Cookie 非対応）のままで、React から Cookie 付きリクエスト（`credentials: "include"`）を送るとブラウザにブロックされる状態だった。
  - `backend/routes/item.js` でパス指定なしの `itemRouter.use(requireAuth)` を使っており、`app.use(itemRouter)` がルート全体にかかっているため、存在しない URL や後ろに足すルートまで `401` で遮断される構成になっていた。
  - `backend/routes/auth.js` の `POST /api/auth/login` に入力チェックがなく、`password` 未送信時などに `bcrypt.compare` が例外を出して 500 エラーになる状態だった。
- **対処・学び**: Cookie 認証を使う CORS は `origin` を明示して `credentials: true` を設定する。ルーター単位の `use(requireAuth)` を使う場合は `itemRouter.use("/api/items", requireAuth)` のように対象パスを絞る。`login` でも `register` 同様に入力値の存在・型チェックを行う。

### 2026-12-26 00:11 - `res.clearCookie` に未定義変数を直接引数で渡したことによる `ReferenceError`
- **対象ファイル**: `backend/routes/auth.js`
- **起きたこと**: ログアウト処理（`POST /api/auth/logout`）の修正チェック時に、実行すると `ReferenceError: httpOnly is not defined` で 500 エラーになる記述が見つかった。
- **原因**: `res.clearCookie("token", httpOnly, secure, sameSite);` と、オブジェクトのプロパティではなく存在しない変数を第 2〜第 4 引数として渡していたため。
- **対処・学び**: `res.clearCookie` の第 2 引数にはオプションのオブジェクト（`{ httpOnly, secure, sameSite }`）を 1 つ渡す。`const { maxAge, ...clearOptions } = COOKIE_OPTIONS;` のように分割代入で `maxAge` を除いたオブジェクトを作ると再利用しやすい。

### 2026-12-26 23:31 - `AuthContext.jsx` の波括弧閉じ位置・大文字小文字ミスと `authapi.js` の `fetch` 設定不備
- **対象ファイル**: `my-react-app/src/context/AuthContext.jsx`, `my-react-app/src/api/authapi.js`
- **起きたこと**: フロントエンドの認証 API・Context 作成時のチェックで、構文エラーおよび通信が失敗する原因が複数見つかった。
- **原因**:
  - `AuthContext.jsx` で `AuthProvider` の閉じ波括弧 `}` が 23 行目に置かれており、`login`・`logout`・`return (...)` が関数の外に出て構文エラーになっていた。
  - `AuthContext.jsx` の `import` 先が `"../api/authApi"` なのに対し、実ファイル名が小文字の `authapi.js` になっており Linux（WSL）上で不一致だった。
  - `authapi.js` の `apiFetch` に `credentials: "include"` が抜けており、Cookie が送受信されない状態だった。
  - `apiFetch` に `method: "POST"` がデフォルトで書かれており、`GET` であるべき `/api/auth/me` も `POST` 送信になる状態だった。
  - 各パスの先頭に `/` が抜けており、`http://localhost:3000api/auth/...` のように URL が壊れる状態だった。
  - エラーメッセージ参照が `body.err` になっていた（バックエンドの返却キーは `body.error`）。
- **対処・学び**: 関数の `{ ... }` の対応範囲とファイル名の大文字・小文字を一致させる。Cookie 認証の `fetch` には `credentials: "include"` を付け、ベース URL と結合するパスは先頭に `/` を入れる。`GET` と `POST` を使い分けるため共通 `fetch` に `method: "POST"` を固定しない。

### 2026-12-27 01:15 - `App.jsx` の Hook より前の早期 `return`・`if (!user)` 抜け・`useEffect` 依存配列未対応と `itemApi.js` の先頭 `/` 抜け
- **対象ファイル**: `my-react-app/src/App.jsx`, `my-react-app/src/api/itemApi.js`
- **起きたこと**: ログイン画面の組み込み後、画面表示・一覧取得が正常に動作しなかった。
- **原因**:
  - `App.jsx` で `if (loading) { return ... }` を `useState` や `useEffect` より上に書いており、React の Hook のルール違反（`Rendered more hooks than during the previous render`）になっていた。
  - `App.jsx` に `if (!user) { return <LoginForm />; }` が抜けており、未ログイン時（`user === null`）に `user.user_name` を参照してクラッシュしていた。
  - `App.jsx` の `useEffect(..., [])` が未ログイン時にも `getItems()` を呼んで 401 になり、ログイン後に再取得されない状態だった。
  - `itemApi.js` の `deleteItem` でパスが `` `api/items/${id}` `` となっており、先頭の `/` が抜けていた。
- **対処・学び**: React の `useState` / `useEffect` などの Hook は、必ず `if (...) return ...` より上にすべて書く。未ログイン時の `if (!user) return <LoginForm />;` を入れ、アイテム取得の `useEffect` は `[user]` に依存させてログイン時のみ取得する。

## 第4段階：デプロイして公開する（Cloudflare Pages 活用）

### 2026-12-27 03:41 - `backend/package.json` の変更を `git push` し忘れたことによる Render デプロイ失敗（`Missing script: "start"`）
- **対象ファイル**: `backend/package.json`
- **起きたこと**: Render での初回デプロイ時に `npm error Missing script: "start"` で失敗した。
- **原因**: `backend/package.json` に `"start": "node index.js"` を追加してローカルで `git commit` したものの、`git push` をしていなかったため、GitHub（`origin/main`）上に反映されていなかった。
- **対処・学び**: Render などのクラウドデプロイは GitHub 上の最新コミットを参照するため、`git commit` のあとに必ず `git push` まで完了しているか `git status` で確認する。

## 第5段階（発展）：TypeScript で書き直す
