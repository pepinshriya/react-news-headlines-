function NewsItem({ title, description, url, urlToImage }) {
  return (
    <div style={{
      marginBottom: '20px',
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    }}>
      <a href={url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h3>{title}</h3>
        {urlToImage && (
          <img
            src={urlToImage}
            alt={title}
            style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', marginTop: '10px' }}
          />
        )}
        <p style={{ marginTop: '10px' }}>{description}</p>
      </a>
    </div>
  );
}

export default NewsItem;

