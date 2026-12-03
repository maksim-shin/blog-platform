import { useState, useEffect } from "react";
import { getPopularTags } from "../services/popularTags";

const useFetch = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPopularTags()
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        setError(error);    
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);
  return { data, isLoading, error };
};

export default useFetch;
