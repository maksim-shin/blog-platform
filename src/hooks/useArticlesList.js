import { useState, useEffect } from "react";
import getArticlesList from "../services/getArticlesList";

const useArticlesList = (limit, offset, author) => {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [articlesCount, setArticlesCount] = useState(0);

  useEffect(() => {
    getArticlesList(limit, offset, author)
      .then((data) => {
        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      })
      .catch((error) => setError(error))
      .finally(() => setIsLoading(false));
  }, [limit, offset, author]);

  return {
    articles,
    isLoading,
    error,
    articlesCount,
  };
};

export default useArticlesList;
