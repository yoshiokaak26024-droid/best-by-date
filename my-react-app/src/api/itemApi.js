// localStorage から一覧を取得して返す
export const getItems = () => {
  const items = localStorage.getItem("items");
  return items ? JSON.parse(items) : [];
};

// localStorage に1件追加して保存
export const addItem = (item) => {
  const items = getItems();
  const newItems = [...items, item];
  localStorage.setItem("items", JSON.stringify(newItems));
}
// localStorage から該当IDを消して保存
export const deleteItem = (id) => {
  const items = getItems();
  const newItems = items.filter(item => item.id !== id);
  localStorage.setItem("items", JSON.stringify(newItems));
}