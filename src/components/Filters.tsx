import React, { memo } from 'react';

interface FiltersProps {
  name: string;
  status: string;
  onNameChange: (name: string) => void;
  onStatusChange: (status: string) => void;
  disabled?: boolean;
}

const Filters: React.FC<FiltersProps> = memo(({ 
  name, 
  status, 
  onNameChange, 
  onStatusChange,
  disabled 
}) => {
  return (
    <div className="filters-container">
      <div className="filter-group">
        <label htmlFor="name-search">Search by Name</label>
        <div className="input-wrapper">
          <input
            id="name-search"
            type="text"
            placeholder="e.g. Rick Sanchez"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            className="filter-input"
            disabled={disabled}
          />
          {name && (
            <button 
              className="clear-input-btn" 
              onClick={() => onNameChange('')}
              aria-label="Clear search"
              disabled={disabled}
            >
              &times;
            </button>
          )}
        </div>
      </div>
      <div className="filter-group">
        <label htmlFor="status-select">Status</label>
        <select
          id="status-select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="filter-select"
          disabled={disabled}
        >
          <option value="">All Statuses</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>
    </div>
  );
});

export default Filters;
