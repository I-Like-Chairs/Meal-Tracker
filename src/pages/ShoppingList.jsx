import { useEffect, useState } from "react";
import ShoppingListItem from "../components/ShoppingListItem.jsx";
import "./ShoppingList.css";

function ShoppingList() {
  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("shoppingList") || "[]"),
  );
  const [allIngredients, setAllIngredients] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
      .then((response) => response.json())
      .then((data) => setAllIngredients(data.meals));
  }, []);

  useEffect(() => {
    localStorage.setItem("shoppingList", JSON.stringify(items));
  }, [items]);

  function toggleDone(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }

  function toggleImportant(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, important: !item.important } : item,
      ),
    );
  }

  function deleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  const sortedItems = [...items].sort((a, b) => b.important - a.important);

  return (
    <div className="shopping-list">
      <h1>Shopping List</h1>

      {items.length === 0 && (
        <p>Your list is empty. Add ingredients from a recipe's page.</p>
      )}

      <ul>
        {sortedItems.map((item) => (
          <ShoppingListItem
            key={item.id}
            item={item}
            allIngredients={allIngredients}
            onToggleDone={toggleDone}
            onToggleImportant={toggleImportant}
            onDelete={deleteItem}
          />
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
