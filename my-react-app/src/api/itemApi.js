//APIからデータを取得する関数
export const getItems = async () =>{
  const res = await fetch('http://localhost:3000/api/items');
  const created = await res.json();
  return created;
}

//APIにアイテムを追加する関数
export const addItem = async (item) =>{
  const res = await fetch('http://localhost:3000/api/items',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(item)
  });
  const created = await res.json();
  return created;
}

//APIからアイテムを削除する関数
export const deleteItem = async (id) =>{
  const res = await fetch(`http://localhost:3000/api/items/${id}`,{
    method: 'DELETE'
  });
  const created = await res.json();
  return created;
}