
const followProfile = async (username, following, user) => {
  const method = following ? 'DELETE' : 'POST'

  const response = await fetch(
    `https://realworld.habsida.net/api/profiles/${username}/follow`,
    {
      method: method,
      headers: {
        Authorization: `Token ${user.token}`
      }
    }
  )

  if (!response.ok) {
    const errorData = await response.json()
console.log(errorData.errors.body)
    throw new Error('Follow request failed')
  }


  const data = await response.json()

  return data.profile
}

export default followProfile
