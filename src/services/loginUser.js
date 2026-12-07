const loginUser = async (userData) => {
  const response = await fetch(
      "https://realworld.habsida.net/api/users/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      },
    );

  if (!response.ok) {
    throw new Error("Login failed");
  }
  const data = await response.json();

  return data;
};

export default loginUser;
