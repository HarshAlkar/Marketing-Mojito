import { useState, useEffect } from 'react';

// Fallback quotes in case API fails
// Design note: Subtle, understated presentation - no decorative elements,
// minimal visual weight, feels like a thoughtful learning note
const fallbackQuotes = [
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { content: "Learning never exhausts the mind.", author: "Leonardo da Vinci" }
];

function QuoteCard() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        setLoading(true);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        
        // Fetch from Quotable API
        const response = await fetch('https://api.quotable.io/random', {
          method: 'GET',
          mode: 'cors',
          signal: controller.signal,
          headers: {
            'Accept': 'application/json',
          }
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setQuote(data.content);
        setAuthor(data.author);
        setError(null);
      } catch (err) {
        // Use fallback quote if API fails
        const randomFallback = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        setQuote(randomFallback.content);
        setAuthor(randomFallback.author);
        setError(null);
        console.warn('Using fallback quote. API fetch failed:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, []);

  return (
    <div className="quote-card">
      {loading && <p className="quote-loading">Loading...</p>}
      {error && <p className="quote-error">{error}</p>}
      {!loading && !error && quote && (
        <>
          <p className="quote-text">{quote}</p>
          <p className="quote-author">— {author}</p>
        </>
      )}
    </div>
  );
}

export default QuoteCard;

