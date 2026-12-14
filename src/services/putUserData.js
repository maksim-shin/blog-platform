const updateUserData = async (userData) => {
  const token = localStorage.getItem("token");
  const updateData = { user: userData };
  const response = await fetch("https://realworld.habsida.net/api/user", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify(updateData),
  });

  if (!response.ok) {
    const errorData = await response.json()
    throw errorData;
  }

  const data = await response.json();
  return data;
};

export default updateUserData;