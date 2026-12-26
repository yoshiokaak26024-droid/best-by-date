import { useEffect, useState } from 'react'
import { InputArea } from './components/InputArea'
import { ItemList } from './components/ItemList'
import {getItems,addItem,deleteItem} from './api/itemApi.js'
import { useAuth } from './context/AuthContext';
import { LoginForm } from './components/LoginForm';



const App = () => {
  const { user, logout, loading } = useAuth();
    // ページ読み込み時にサーバーからデータを取得して表示　無いなら空の配列を返す
  const [items, setItems] = useState([]);
  const [inputName, setInputName] = useState('');
  const [inputDate, setInputDate] = useState('');
  const onChangeItemName = (e) => setInputName(e.target.value);
  const onChangeDate = (e) => setInputDate(e.target.value);

  const onClickAdd = async() => {
    if (!inputName || !inputDate) {
      alert("商品名と賞味期限を入力してください。");
      return;
    }

    const newItem = {
      name: inputName,
      expirationDate: inputDate,
    };

    await addItem(newItem);
    const updated = await getItems();
    setItems(updated);
  

    setInputName('');
    setInputDate('');
  };
  const onClickDelete = async(id) => {
    await deleteItem(id);
    const updated = await getItems();
    setItems(updated);
  }
  
  //追加したアイテムを、日付が短い順に並び変えた配列
  const sortedItems = [...items].sort((a, b) => new Date(a.expirationDate) - new Date(b.expirationDate));

  //itemの状態が変化したときにlocalStorageへデータを書き込む(コメントアウトしているのは、addItemとdeleteItemでlocalStorageに書き込むように変更したため)
  // useEffect(() => {
  //   localStorage.setItem("items", JSON.stringify(items));
  // }, [items]);

  useEffect(() =>{
    if (!user) {
      setItems([]);
      return;
    }
    const fetchItems =async()=>{
      const data = await getItems();
      setItems(data);
    };
    fetchItems()
  },[user]
  );

  if (loading) {
      return <p>読み込み中...</p>;
    }

    if (!user) {
    return <LoginForm />;
  }

  return(
    <>
      <header>
          <h1>賞味期限管理アプリ</h1>
      </header>
      <div className="userinfo">
          <span>{user.user_name} さん</span>
          <button onClick={logout}>ログアウト</button>
      </div>
      {/* 入力エリア */}
      <main>
          <InputArea name={inputName} expirationDate={inputDate} onChangeItemName={onChangeItemName} onChangeDate={onChangeDate} onClick={onClickAdd}/>
          {/* 一覧エリア*/}
          <ItemList items={sortedItems} onClick={onClickDelete}/>
      </main>
    </>
  );
};
export default App