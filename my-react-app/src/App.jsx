import { useState } from 'react'
import { InputArea } from './components/InputArea'
import { ItemList } from './components/ItemList'


const App = () => {
  const [items, setItems] = useState([]);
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
  }
  const onClickDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
  }


  return(
    <>
      <header>
          <h1>賞味期限管理アプリ</h1>
      </header>
      {/* 入力エリア */}
      <main>
          <InputArea name={inputName} expirationDate={inputDate} onChangeItemName={onChangeItemName} onChangeDate={onChangeDate} onClick={onClickAdd}/>
          {/* {一覧エリア*/}
          <ItemList items={items} onClick={onClickDelete}/>
      </main>
    </>
  );
};
export default App
