const getArticlesList = async (limit, offset) => {
    const response = await fetch(`https://realworld.habsida.net/api/articles?limit=${limit}&offset=${offset}`)
    if (!response.ok) {
        throw new Error("Load error")
    }
    const data = await response.json()

    return data;
}

export default getArticlesList