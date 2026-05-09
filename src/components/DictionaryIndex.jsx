export default function DictionaryIndex({ alphabetIndex, onNavigateToPage }) {
  const letters = Object.keys(alphabetIndex).sort();

  return (
    <div className="dictionary-index animate-fade-in">
      <h2>Alphabetical Index</h2>
      <div className="index-grid">
        {letters.map((letter) => {
          const { startPage, endPage, count } = alphabetIndex[letter];
          if (count === 0) return null;

          const pageText = startPage === endPage ? `Page ${startPage}` : `Pages ${startPage}-${endPage}`;

          return (
            <div key={letter} className="index-item" onClick={() => onNavigateToPage(startPage)}>
              <span className="index-letter">{letter}</span>
              <span className="index-dots"></span>
              <span className="index-pages">{pageText}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
