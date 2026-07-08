import { createContext, useContext, useEffect, useState } from "react";
import { login as loginService } from "../api/authService";
import useAuth from "../hooks/useAuth";

export const AuthContext = createContext();

const AuthProvider = ({children}) =>{
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const storedUser = localStorage.getItem("user")
        if(storedUser){
            setUser(JSON.parse(storedUser))
        }
        setLoading(false)
    },[])

    const login = async (formData) => {
        const data = await loginService(formData)
        localStorage.setItem("token", data.accessToken)
        localStorage.setItem("user", JSON.stringify(data))

        setUser(data)
    }

    return(
        <AuthContext.Provider value={{user, login, loading, isAuthenticated: !!user}}>

            {children}

        </AuthContext.Provider>
    )

}

export default AuthProvider