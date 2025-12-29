import { useEffect, useState } from 'react';
import NewsList from '../components/NewsList';
import SearchBar from '../components/SearchBar';

function MainNews() {
  const [articles, setArticles] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://newsapi.org/v2/everything?q=${searchText || 'latest'}&language=en&apiKey=6022bd60848843729c3fb5589b09a0d8`
        );
        const data = await response.json();

        if (data.status === 'ok') {
          setArticles(data.articles);
          setError(null);
        } else {
          setError(data.message || 'Failed to fetch news');
        }
      } catch (err) {
        setError('Network error: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [searchText]);

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '40px auto',
      padding: '30px',
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      fontFamily: 'Segoe UI'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px',
        marginBottom: '10px'
      }}>
        <img src="/logo.png" alt="Logo" style={{ width: 70, height: 64 }} />
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#2c3e50', margin: 0 }}>
          InfoBuzz
        </h1>
      </div>

      <p style={{ textAlign: 'center', fontSize: '1.1rem', fontStyle: 'italic', color: '#7f8c8d' }}>
        Find top trending news anytime and anywhere.
      </p>

      <SearchBar searchText={searchText} setSearchText={setSearchText} />

      {loading && <p style={{ textAlign: 'center' }}>Loading news...</p>}
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {!loading && !error && (
        <>
          {articles.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888' }}>No news articles found.</p>
          ) : (
            <NewsList articles={articles} />
          )}
        </>
      )}
    </div>
  );
}

export default MainNews;
