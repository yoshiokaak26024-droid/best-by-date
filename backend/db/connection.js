//まだ接続できないので、操作項目のSQLリストのみ作成

//1.アイテム取得
// SELECT * FROM ITEMS WHERE user_id = {userID(後にフロント→バックで定義)} ORDER BY expiriration_date

//2.アイテム追加
// INSERT INTO ITEMS (item_id,name, expiriration_date, user_id) VALUES ({id},{name}, {expire_date}, {user_id} (from ../index.js)})

//3.アイテム削除
// DELETE FROM ITEMS WHERE id = {id(from ../index.js)}