import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import WordCard from './components/WordCard';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [theme, setTheme] = useState('dark');
  const [searchResult, setSearchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleRefresh = () => {
    setSearchTerm('');
    setSearchResult(null);
    setError(null);
  };

  const fetchWordData = async (word) => {
    setLoading(true);
    setError(null);
    setSearchResult(null);

    try {
      // 1. Fetch Dictionary Data (Pronunciation, Part of Speech, English Meaning)
      const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
      if (!dictRes.ok) {
        throw new Error(`This word is not available in the dictionary.`);
      }
      const dictData = await dictRes.json();
      
      const englishData = dictData[0];
      const partOfSpeech = englishData.meanings[0]?.partOfSpeech || "word";
      const definition = englishData.meanings[0]?.definitions[0]?.definition || "No definition available.";
      const pronunciation = englishData.phonetics.find(p => p.text)?.text || `/${word}/`;

      // 2. Fetch Hindi Translation (using Google Translate API for higher accuracy)
      const hiRes = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(word)}`);
      const hiData = await hiRes.json();
      const hindiMeaning = hiData[0][0][0];

      // 3. Fetch Nepali Translation
      const neRes = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ne&dt=t&q=${encodeURIComponent(word)}`);
      const neData = await neRes.json();
      const nepaliMeaning = neData[0][0][0];

      const newWord = {
        id: word,
        english: englishData.word || word,
        definition,
        partOfSpeech,
        pronunciation,
        hindi: { meaning: hindiMeaning },
        nepali: { meaning: nepaliMeaning }
      };
      
      setSearchResult(newWord);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Header 
        theme={theme}
        toggleTheme={toggleTheme}
        onRefresh={handleRefresh}
      />
      
      <div className="dictionary-view animate-fade-in">
        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm}
          onSearchSubmit={fetchWordData}
          loading={loading}
        />

        {error && (
          <div className="error-message animate-fade-in">
             <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <h3>Oops!</h3>
            <p>{error}</p>
          </div>
        )}

        {searchResult && !error && (
          <div className="single-result-container">
            <WordCard 
              word={searchResult} 
              index={0} 
            />
          </div>
        )}

        {!searchResult && !error && !loading && (
          <div className="welcome-message animate-fade-in">
            <h2>Search any word</h2>
            <p>Type an English word above to find its exact definition, Hindi translation, and Nepali translation instantly from our massive online database!</p>
          </div>
        )}
      </div>
    </div>
  );
}
