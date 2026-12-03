const getArticle = async (slug) => {
  const response = await fetch(
    `https://realworld.habsida.net/api/articles/${slug}`,
  );
  const data = await response.json();
  return data.article;
};

export default getArticle;
