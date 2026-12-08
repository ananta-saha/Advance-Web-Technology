
import { createContext, useState } from "react"

export const ThemeContext = createContext<any>(null)

export default function ThemeProvider({ children }: any) {
    let [theme, setTheme] = useState<string>("light")
    function toggleTheme() {
        if (theme === "light") {
            setTheme("dark")
        }
        else {
            setTheme("light")
        }
    }
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}
