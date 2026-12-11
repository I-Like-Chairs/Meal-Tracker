import IngredientImage from "./IngredientImage.jsx";

function IngredientItem({ item, allIngredients, isAdded, onAdd }) {
  return (
    <div
      className={isAdded ? "ingredient added" : "ingredient"}
      onClick={() => onAdd(item)}
    >
      <IngredientImage name={item.name} allIngredients={allIngredients} />
      <span>
        {item.measure} {item.name}
      </span>
      {isAdded && <span>✓</span>}
    </div>
  );
}

export default IngredientItem;
