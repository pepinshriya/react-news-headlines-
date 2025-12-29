import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import NewsList from '../components/NewsList';
import SearchBar from '../components/SearchBar';

function CategoryNews() {
  const { name } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!name) {
      setError("No category specified.");
      setLoading(false);
      return;
    }

    const fetchCategoryNews = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&category=${name}&apiKey=6022bd60848843729c3fb5589b09a0d8`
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

    fetchCategoryNews();
  }, [name]);

  const filteredArticles = articles.filter(article =>
    article.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: 'auto' }}>
      <h2 style={{ textTransform: 'capitalize' }}>{name} News 🗞️</h2>

      <SearchBar value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

      {loading && <p>Loading {name} news...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <>
          {filteredArticles.length === 0 ? (
            <p>No articles found in this category.</p>
          ) : (
            <NewsList articles={filteredArticles} />
          )}
        </>
      )}
    </div>
  );
}

export default CategoryNews;


