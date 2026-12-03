import { useState, useEffect } from "react";
import getArticle from "../services/getArticle";

const useArticle = (slug) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(true)
    setError(null)
    
    getArticle(slug)
    .then(article => setData(article))
    .catch(error => setError(error))
    .finally(() => setIsLoading(false))

  }, [slug]);

  return {
    article: data,
    isLoading,
    error
  }
};

export default useArticle
