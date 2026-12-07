import { createContext, useState, useEffect } from "react";


const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            const getUser = async (token) => {
                try {
                    const response = await fetch('https://realworld.habsida.net/api/user', {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                })
                if (!response.ok) {
                    throw new Error("Data loading failed");
                }
                const userData = await response.json()
                setUser(userData.user)
                } catch (error) {
                    console.log(error);
                    localStorage.removeItem('token')
                }
            }
            getUser(token)
        }
    },[])


    return (
    <AuthContext.Provider value={{ user, setUser }}>
        {children}
    </AuthContext.Provider>
)
}
   





export { AuthContext, AuthProvider }