import React from "react";

function SearchBar({ searchTerm, onSearch, categories, activeCategory, onCategoryChange }) {
  function handleInputChange(e) {
    onSearch(e.target.value);
  }

  function handleClear() {
    onSearch("");
  }

  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search projects…"
          value={searchTerm}
          onChange={handleInputChange}
          aria-label="Search projects"
        />
        {searchTerm && (
          <button className="search-clear" onClick={handleClear} aria-label="Clear search">✕</button>
        )}
      </div>
      <div className="category-filters">
        {categories.map(function(cat) {
          return (
            <button
              key={cat}
              className={"filter-btn" + (activeCategory === cat ? " active" : "")}
              onClick={function() { onCategoryChange(cat); }}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SearchBar;
