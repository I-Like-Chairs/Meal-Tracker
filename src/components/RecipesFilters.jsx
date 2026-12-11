function RecipesFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}) {
  return (
    <div className="filters">
      <input
        className="search-bar"
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="category-select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat.idCategory} value={cat.strCategory}>
            {cat.strCategory}
          </option>
        ))}
      </select>
    </div>
  );
}

export default RecipesFilters;
