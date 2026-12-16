import { useState, useEffect } from "react";
import getProfile from "../services/getProfile";

const useProfile = (username) => {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getProfile(username);
        setProfile(response);
      } catch (error) {
          setError(error)
        } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [username]);

  return {
    profile,
    isLoading,
    error,
    setProfile
  };
}

export default useProfile;
