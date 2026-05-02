import React from "react";
function SearchBar({ searchTerm, onSearch, categories, activeCategory, onCategoryChange }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input type="text" className="search-input" placeholder="Search projects…" value={searchTerm} onChange={(e) => onSearch(e.target.value)} aria-label="Search projects" />
        {searchTerm && (<button className="search-clear" onClick={() => onSearch("")} aria-label="Clear search">✕</button>)}
      </div>
      <div className="category-filters">
        {categories.map((cat) => (<button key={cat} className={`filter-btn ${activeCategory === cat ? "active" : ""}`} onClick={() => onCategoryChange(cat)}>{cat}</button>))}
      </div>
    </div>
  );
}
export default SearchBar;
