import { apiFetch } from "./authApi";

//APIからデータを取得する関数
export const getItems = () =>apiFetch('/api/items')

//APIにアイテムを追加する関数
export const addItem =  (item) => apiFetch("/api/items", {
  method: 'POST',
  body:JSON.stringify(item)
})

//APIからアイテムを削除する関数
export const deleteItem =  (id) =>apiFetch(`/api/items/${id}`, {
    method: 'DELETE'
});