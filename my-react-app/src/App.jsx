import { useEffect, useState } from 'react'
import { InputArea } from './components/InputArea'
import { ItemList } from './components/ItemList'


const App = () => {
    // ページ読み込み時にlocalStorageからデータを取得して表示　無いなら空の配列を返す
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem("items");
    return savedItems ? JSON.parse(savedItems) : [];
  });
  const [inputName, setInputName] = useState('');
  const [inputDate, setInputDate] = useState('');
  const onChangeItemName = (e) => setInputName(e.target.value);
  const onChangeDate = (e) => setInputDate(e.target.value);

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
  };
  const onClickDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
  }
  
  //追加したアイテムを、日付が短い順に並び変えた配列
  const sortedItems = [...items].sort((a, b) => new Date(a.expirationDate) - new Date(b.expirationDate));

  // ページ読み込み時にlocalStorageからデータを取得して表示

  //itemの状態が変化したときにlocalStorageへデータを書き込む
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  return(
    <>
      <header>
          <h1>賞味期限管理アプリ</h1>
      </header>
      {/* 入力エリア */}
      <main>
          <InputArea name={inputName} expirationDate={inputDate} onChangeItemName={onChangeItemName} onChangeDate={onChangeDate} onClick={onClickAdd}/>
          {/* {一覧エリア*/}
          <ItemList items={sortedItems} onClick={onClickDelete}/>
      </main>
    </>
  );
};
export default App
