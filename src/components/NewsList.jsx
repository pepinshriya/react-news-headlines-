import NewsItem from './NewsItem';

function NewsList({ articles }) {
  return (
    <div>
      {articles.map((article, index) => (
        <NewsItem
          key={index}
          title={article.title}
          description={article.description}
          url={article.url}
          urlToImage={article.urlToImage}
        />
      ))}
    </div>
  );
}

export default NewsList;

