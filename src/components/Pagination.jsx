export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination">
      <button 
        className="btn-paginate" 
        onClick={handlePrev} 
        disabled={currentPage === 1}
      >
        Previous
      </button>
      
      <div className="page-info">
        Page <span className="current-page">{currentPage}</span> of {totalPages}
      </div>

      <button 
        className="btn-paginate" 
        onClick={handleNext} 
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
