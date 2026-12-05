import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const App = () => {
  const [items, setItems] = useState([]);
  const [inputName, setInputName] = useState('');
  const [inputDate, setInputDate] = useState('');
  const [itemID, setItemID] = useState(0);
  const onChangeItemName = (e) => setInputName(e.target.value);
  const onChangeExpirationDate = (e) => setInputDate(e.target.value);


  const onClickAdd = () => {
    if (!inputName || !inputDate) {
      alert("商品名と賞味期限を入力してください。");
      return;
    }

    const newItemID = Date.now();
    setItemID(newItemID);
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
          <button id="addItem" onClick={onClickAdd}>追加</button>
        </div>
        {/* {<!-- 一覧エリア（ダミーデータ入り） --> */}
  </>
);
};
export default App
