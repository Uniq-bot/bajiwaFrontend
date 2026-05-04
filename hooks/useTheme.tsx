import { ThemeContextData } from "@/context/ThemeContext";
import { useContext } from "react";


export const useTheme=()=>{
    const themeContext=useContext(ThemeContextData);

    if(!themeContext){
        throw new Error("useTheme must be used within a ThemeContextProvider");
    }

    return themeContext.theme;
}