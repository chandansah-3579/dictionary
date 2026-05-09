export default function SearchBar({ searchTerm, onSearchChange, onSearchSubmit, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim() && !loading) {
      onSearchSubmit(searchTerm.trim());
    }
  };

  return (
    <form className="search-container animate-fade-in" onSubmit={handleSubmit} style={{ animationDelay: '0.1s' }}>
      <svg 
        className="search-icon" 
        width="20" height="20" viewBox="0 0 24 24" fill="none" 
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input 
        type="text" 
        className="search-input" 
        placeholder="Search any English word (Press Enter)..." 
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        disabled={loading}
      />
      <button type="submit" className="search-btn" disabled={loading || !searchTerm.trim()}>
        {loading ? <span className="spinner"></span> : "Search"}
      </button>
    </form>
  );
}
