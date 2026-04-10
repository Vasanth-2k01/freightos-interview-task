import React, { memo } from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const Pagination: React.FC<PaginationProps> = memo(({ 
  currentPage, 
  totalPages, 
  onPageChange,
  disabled 
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button 
        disabled={disabled || currentPage <= 1} 
        onClick={() => onPageChange(currentPage - 1)}
        className="pagination-button"
      >
        &larr; Previous
      </button>
      <span className="page-info">
        Page {currentPage} of {totalPages}
      </span>
      <button 
        disabled={disabled || currentPage >= totalPages} 
        onClick={() => onPageChange(currentPage + 1)}
        className="pagination-button"
      >
        Next &rarr;
      </button>
    </div>
  );
});

export default Pagination;
