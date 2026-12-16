const getProfile = async (username) => {

    const response = await fetch(`https://realworld.habsida.net/api/profiles/${username}`)

    if (!response.ok) {
        throw new Error("Something went wrong...");
    }

    const data = await response.json()
    return data.profile;

}

export default getProfile