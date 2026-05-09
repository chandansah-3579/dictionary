export default function WordCard({ word, index }) {
  const playAudio = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word.english);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Sorry, your browser doesn't support text to speech!");
    }
  };

  return (
    <div 
      className="word-card glass animate-fade-in" 
      style={{ animationDelay: `${0.1 + (index * 0.05)}s` }}
    >
      <div className="word-card-header">
        <div>
          <div className="english-word-container">
            <h2 className="english-word">{word.english}</h2>
            <button className="play-audio-btn" onClick={playAudio} aria-label={`Play pronunciation of ${word.english}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            </button>
          </div>
          <span className="pronunciation">{word.pronunciation}</span>
        </div>
        <span className="part-of-speech">{word.partOfSpeech}</span>
      </div>

      <div className="definition-block">
        <h3>English Meaning:</h3>
        <p>{word.definition}</p>
      </div>

      <div className="translations">
        <div className="translation-block">
          <div className="lang-label">
            <span className="lang-flag">🇮🇳</span> Hindi Meaning
          </div>
          <div className="translated-word">{word.hindi.meaning}</div>
        </div>
        
        <div className="translation-block">
          <div className="lang-label">
            <span className="lang-flag">🇳🇵</span> Nepali Meaning
          </div>
          <div className="translated-word">{word.nepali.meaning}</div>
        </div>
      </div>
    </div>
  );
}
