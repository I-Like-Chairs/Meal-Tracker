import { useState } from "react";

function MealForm({ defaultDate, onAdd }) {
  const [date, setDate] = useState(defaultDate);
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stops the page from reloading
    if (name.trim() === "") return;

    onAdd(date, name.trim());
    setName("");
  }

  return (
    <form className="meal-form" onSubmit={handleSubmit}>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="What will you cook?"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default MealForm;
