import { useState, useEffect } from "react";
import getArticlesList from "../services/getArticlesList";

const useArticlesList = (limit, offset) => {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [articlesCount, setArticlesCount] = useState(0);

  useEffect(() => {
    getArticlesList(limit, offset)
      .then((data) => {
        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      })
      .catch((error) => setError(error))
      .finally(() => setIsLoading(false));
  }, [limit, offset]);

  return {
    articles,
    isLoading,
    error,
    articlesCount,
  };
};

export default useArticlesList;
