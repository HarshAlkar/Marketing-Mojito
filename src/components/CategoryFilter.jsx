function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const categories = ['All', 'Frontend', 'Backend', 'Design', 'Programming'];

  return (
    <div className="category-filter">
      <label htmlFor="category-select" className="filter-label">
        Filter by Category:
      </label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="category-select"
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;

