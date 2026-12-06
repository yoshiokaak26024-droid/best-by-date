import { useState } from 'react'
import { InputArea } from './components/InputArea'
import { ItemList } from './components/ItemList'


const App = () => {
  const [items, setItems] = useState([]);
  const [inputName, setInputName] = useState('');
  const [inputDate, setInputDate] = useState('');
  const onChangeItemName = (e) => setInputName(e.target.value);
  const onChangeDate = (e) => setInputDate(e.target.value);

  // const [storedItems, setStoredItems] = useState(() => {
  //   const savedItems = localStorage.getItem("items");
  //   return savedItems ? JSON.parse(savedItems) : [];
  // });

  const onClickAdd = () => {
    if (!inputName || !inputDate) {
      alert("商品名と賞味期限を入力してください。");
      return;
    }

    const newItem = {
      name: inputName,
      expirationDate: inputDate,
      id: Date.now()
    };

    setItems([...items, newItem]);


    setInputName('');
    setInputDate('');

     // JSON配列の中身をlocalStorageに保存
    localStorage.setItem("items", JSON.stringify([...items, newItem]));
  };
  const onClickDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    // 削除したアイテムをlocalStorageからも削除
    localStorage.setItem("items", JSON.stringify(updatedItems));
  }
  
  //追加したアイテムを、日付が短い順に並び変えた配列
  const sortedItems = [...items].sort((a, b) => new Date(a.expirationDate) - new Date(b.expirationDate));

  // ページ読み込み時にlocalStorageからデータを取得して表示
  useState(() => {
    const savedItems = localStorage.getItem("items");
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  return(
    <>
      <header>
          <h1>賞味期限管理アプリ</h1>
      </header>
      {/* 入力エリア */}
      <main>
          <InputArea name={inputName} expirationDate={inputDate} onChangeItemName={onChangeItemName} onChangeDate={onChangeDate} onClick={onClickAdd}/>
          {/* {一覧エリア*/}
          <ItemList items={sortedItems} onClick={onClickDelete}/>;
      </main>
    </>
  );
};
export default App
