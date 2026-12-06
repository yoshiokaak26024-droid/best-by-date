export const InputArea = (props) => {
    const {name, expirationDate, onChangeItemName, onChangeDate, onClick} = props;
    return(
      <div className="input-area">
        <input type="text" id="itemNameInput" placeholder="商品名を入力" value={name} onChange={onChangeItemName}/>
        <input type="date" id="expirationDateInput" value={expirationDate} onChange={onChangeDate}/>
        <button className="addItem" onClick={onClick}>追加</button>
      </div>
    );
}