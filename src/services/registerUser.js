const registerUser = async(userData) => {
    const response = await fetch( "https://realworld.habsida.net/api/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    },
  );
  if (!response.ok) {
    throw new Error("Register failed");
  }
  const data = await response.json()
  return data;
}

export default registerUser