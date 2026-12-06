import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const App = () => {
  const [items, setItems] = useState([{ name: '', expirationDate: '', id: 0 }]);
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
          <div className="input-area">
            <input type="text" id="itemNameInput" placeholder="商品名を入力" value={inputName} onChange={onChangeItemName}/>
            <input type="date" id="expirationDateInput" value={inputDate} onChange={onChangeExpirationDate}/>
            <button id="addItem" className="add-button" onClick={()=>onClickAdd()}>追加</button>
          </div>
          {/* {<!-- 一覧エリア（ダミーデータ入り） --> */}
            <ul id="itemList" className="item-list">
              {items.map((item) => (
                <li className="item-row" key={item.id}>
                  <span className="item-name">{item.name}</span>
                  <span className="expiration-date">{item.expirationDate}</span>
                  <button id="deleteItem" className="deleteItem" onClick={()=>onClickDelete(item.id)}>削除</button>
                </li>
              ))}
            </ul>
    </>
  );
};
export default App
