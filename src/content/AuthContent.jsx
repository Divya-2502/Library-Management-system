import {createContext, useState } from "react"

export const Authcontext = createContext()

function AuthContent({children}){
    console.log("Children", children)
    const [user, Setuser] = useState(()=>{
        return JSON.parse(localStorage.getItem("user")) || null;
    });

    const login = (userData) =>{
        Setuser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    }
    const logout = ()=>{
        Setuser(null);
        localStorage.removeItem("user");
    }
    return(
    <>
        <Authcontext.Provider value={{user, login, logout}}>
            {children}
        </Authcontext.Provider>
    </>
    )
}

export default AuthContent
