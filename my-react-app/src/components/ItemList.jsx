export const ItemList = (props) => {
  const {items, onClick} = props;
  return (
      <ul id="itemList" className="item-list">
              {items.map((item) => (
                <li className="item-row" key={item.id}>
                  <span className="item-name">{item.name}</span>
                  <span className="expiration-date">{item.expirationDate}</span>
                  <button className="deleteItem" onClick={() => onClick(item.id)}>削除</button>
                </li>
              ))}
            </ul>
 )
}