import React from 'react';

/**
 * SearchBar component for filtering students by name.
 */
function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search students by name..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search students by name"
      />
      {searchQuery && (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onSearchChange('')}
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
