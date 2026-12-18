const writePost = async ({
  title,
  description,
  body,
  tagList,
  token,
  isEdit,
  slug,
}) => {
  let method;
  if (isEdit) {
    method = "PUT";
  } else {
    method = "POST";
  }
  const response = await fetch(
    `https://realworld.habsida.net/api/articles${slug ? `/${slug}` : ""}`,
    {
      method: `${method}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        article: {
          title: title,
          description: description,
          body: body,
          tagList: tagList,
        },
      }),
    },
  );
  const data = await response.json();

  if (!response.ok) {
    console.log("Creation article failed");
  }
  return data.article;
};

export default writePost;
