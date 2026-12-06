export const ItemList = (props) => {
  const {items, onClick} = props;

  //残りの期間に合わせて色を変更
  const getItemClassName = (expirationDate) => {
    const today = new Date();
    const Today = today.setHours(0, 0, 0, 0);
    const expirationDateObj = new Date(expirationDate + "T00:00:00");
    const diffTime = expirationDateObj - Today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) {
      return "item-row expired";
    } else if (diffDays <= 3) {
      return "item-row warning";
    } else {
      return "item-row";
    }
  };
  return (
      <ul id="itemList" className="item-list">
              {items.map((item) => (
                <li className={getItemClassName(item.expirationDate)} key={item.id}>
                  <span className="item-name">{item.name}</span>
                  <span className="expiration-date">{item.expirationDate}</span>
                  <button className="deleteItem" onClick={() => onClick(item.id)}>削除</button>
                </li>
              ))}
            </ul>
 )
}