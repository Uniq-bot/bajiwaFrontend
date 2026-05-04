import { AuthDataContext } from "@/context/AuthContext";
import { useContext } from "react";



export const useAuth=()=>{
    const authContext=useContext(AuthDataContext);
    
    if(!authContext){
        throw new Error("useAuth must be used within an AuthContextProvider");
    }

    return authContext;
}