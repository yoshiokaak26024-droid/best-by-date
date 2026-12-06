import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const App = () => {
  const [items, setItems] = useState([{ name: '牛乳', expirationDate: '2024-06-30', id: 0 }]);
  const [inputName, setInputName] = useState('');
  const [inputDate, setInputDate] = useState('');
  const onChangeItemName = (e) => setInputName(e.target.value);
  const onChangeExpirationDate = (e) => setInputDate(e.target.value);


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
      {/* {<!-- 入力エリア --> */}
          <div class="input-area">
            <input type="text" id="itemNameInput" placeholder="商品名を入力" value={inputName} onChange={onChangeItemName}/>
            <input type="date" id="expirationDateInput" value={inputDate} onChange={onChangeExpirationDate}/>
            <button id="addItem" onClick={()=>onClickAdd()}>追加</button>
          </div>
          {/* {<!-- 一覧エリア（ダミーデータ入り） --> */}
            <ul id="itemList" class="item-list">
              {items.map((item) => (
                <li class="item-row" key={item.id}>
                  <span class="item-name">{item.name}</span>
                  <span class="expiration-date">{item.expirationDate}</span>
                  <button id="deleteItem" onClick={()=>onClickDelete(item.id)}>削除</button>
                </li>
              ))}
            </ul>
    </>
  );
};
export default App
