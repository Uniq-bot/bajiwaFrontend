import { createContext, createElement } from "react";
import { BajiwaTheme } from "@/constants/theme";

type ThemeContextType={
    theme: typeof BajiwaTheme;
}

export const ThemeContextData=createContext<ThemeContextType | null>(null);

export const ThemeContextProvider=({children}:{children:React.ReactNode})=>{
    const theme=BajiwaTheme;


    return createElement(ThemeContextData.Provider,{value:{theme}},children)
}