const deleteArticle = async (slug, token) => {
  const response = await fetch(
    `https://realworld.habsida.net/api/articles/${slug}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Token ${token}`,
      },
    },
  );
if (!response.ok) {
    throw new Error("Failed to  delete article.");
    
}
  return response;
};

export default deleteArticle;
