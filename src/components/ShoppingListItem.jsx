import IngredientImage from "./IngredientImage.jsx";

function ShoppingListItem({
  item,
  allIngredients,
  onToggleDone,
  onToggleImportant,
  onDelete,
}) {
  return (
    <li className={item.important ? "item important" : "item"}>
      <input
        type="checkbox"
        checked={item.done}
        onChange={() => onToggleDone(item.id)}
      />
      <IngredientImage name={item.name} allIngredients={allIngredients} />
      <span className={item.done ? "item-text done" : "item-text"}>
        {item.measure} {item.name}
      </span>
      <button onClick={() => onToggleImportant(item.id)}>
        {item.important ? "★" : "☆"}
      </button>
      <button onClick={() => onDelete(item.id)}>🗑️</button>
    </li>
  );
}

export default ShoppingListItem;
