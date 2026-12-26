import { createContext, useContext, useEffect, useState } from "react";
import { fetchCurrentUser, loginUser, logoutUser } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const restoreSession = async() => {
            try{
                const data = await fetchCurrentUser();
                setUser(data.user);
            }catch{
                setUser(null);
            }finally{
                setLoading(false);
            }
        }
        restoreSession();
    },[]);


    const login = async(user_name,  password)=>{
        const data = await loginUser(user_name,  password);
        setUser(data.user);   
    };

    const logout = async()=>{
        await logoutUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider value = {{user, login, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);