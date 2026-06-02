import { createContext, useState } from "react";

export let FormAuth = createContext()

export let ContextProvider = ({children})=>{

    const [registerUser, setRegisterUser] = useState(
        JSON.parse(localStorage.getItem("regUser")) || []
    )

    const [loggedInUser, setLoggedInUser] = useState(
        JSON.parse(localStorage.getItem("logUser")) || []
    )

     const [loginError, setLoginError] = useState("");

    return <FormAuth.Provider
     value={{registerUser, setRegisterUser,loggedInUser,setLoggedInUser,loginError,setLoginError}}
     >
      {children}
    </FormAuth.Provider>
}