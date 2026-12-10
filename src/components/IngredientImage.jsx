import { useState } from "react";

function IngredientImage({ name, allIngredients }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!name || !allIngredients) {
    return <span className="ingredient-placeholder">🍽️</span>;
  }

  const found = allIngredients.find(
    (item) => item.strIngredient?.toLowerCase() === name.trim().toLowerCase(),
  );

  if (found === undefined || imageFailed) {
    return <span className="ingredient-placeholder">🍽️</span>;
  }

  const fileName = found.strIngredient.toLowerCase().replaceAll(" ", "_");

  return (
    <img
      className="ingredient-image"
      src={`https://www.themealdb.com/images/ingredients/${fileName}.png`}
      alt={name}
      onError={() => setImageFailed(true)}
    />
  );
}

export default IngredientImage;
