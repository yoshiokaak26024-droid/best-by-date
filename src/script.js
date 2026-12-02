const onClickAdd = () =>{
    const inputName = document.getElementById("itemNameInput").value;
    const inputDate = document.getElementById("expirationDateInput").value;
    const itemID = Date.now();
    if (!inputName || !inputDate) {
        alert("商品名と賞味期限を入力してください。");
        return;
    }

    //テキストボックスを空にする
    document.getElementById("itemNameInput").value = "";
    document.getElementById("expirationDateInput").value = "";

    //配列はcreateItemより前に追加
    items.push({ name: inputName, date: inputDate, id: itemID }); // ユニークなIDを追加
     //追加したアイテムを、日付が短い順に並び変える
    items.sort((a, b) => new Date(a.date) - new Date(b.date));

    const renderItem = ()=>{
    const itemList = document.getElementById("itemList");
    itemList.innerHTML = ""; // 既存のリストをクリア
    items.forEach((item)=>{
        createItem(item.name, item.date, item.id);
        });
    };
    renderItem();
    // createItem(inputName, inputDate,itemID)

    // JSON配列の中身をlocalStorageに保存
    localStorage.setItem("items", JSON.stringify(items));
};

const createItem = (inputName, inputDate, itemID) =>{
    const li = document.createElement("li");
    li.className = "item-row";
    const spanName = document.createElement("span");
    spanName.className = "item-name";
    spanName.textContent = inputName;
    li.appendChild(spanName);
    const spanDate = document.createElement("span");
    spanDate.className = "expiration-date";
    spanDate.textContent = inputDate;
    li.appendChild(spanDate);
    // 削除ボタンを作成
    const deleteButton = document.createElement("button");
    deleteButton.className = "deleteItem";
    deleteButton.textContent = "削除";
    deleteButton.addEventListener("click", () => {
        li.remove();
        items = items.filter(item => item.id !== itemID); // ユニークなIDで削除
        localStorage.setItem("items", JSON.stringify(items));
    });
    li.appendChild(deleteButton);

    //残りの期間に合わせて色を変更
    const today = new Date();
    const Today = today.setHours(0, 0, 0, 0);
    const expirationDate = new Date(inputDate + "T00:00:00");
    const diffTime = expirationDate - Today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) {
        li.classList.add("expired");
    }else if (diffDays <= 3) {
        li.classList.add("warning");
    }

    // 一覧に追加
    document.getElementById("itemList").appendChild(li);
}

// ページ読み込み時にlocalStorageからデータを取得して表示
let items = JSON.parse(localStorage.getItem("items")) || [];
items.forEach((item)=>{
    createItem(item.name, item.date,item.id);
});


document.getElementById("addItem").addEventListener("click", onClickAdd);