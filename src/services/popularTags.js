export const getPopularTags = async() => {
    const response = await fetch('https://realworld.habsida.net/api/tags')
        if (!response.ok) {
            throw new Error("Loading tags error")
        }

        const data = await response.json()

        return data.tags
    }
