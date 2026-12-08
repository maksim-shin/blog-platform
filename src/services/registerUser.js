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
  const data = await response.json()
  if (!response.ok) {
    throw data;
  }
  
  return data;
}

export default registerUser