const getArticle = async (slug) => {
  const response = await fetch(
    `https://realworld.habsida.net/api/articles/${slug}`,
  );
  if (!response.ok) {
    throw new Error('Failed to load article');}
  const data = await response.json();
  return data.article;
};

export default getArticle;
