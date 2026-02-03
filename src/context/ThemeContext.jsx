import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("cyber"); // default to cyber

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        // You can also add specific class manipulation here based on theme
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "cyber" ? "minimal" : prev === "minimal" ? "corporate" : "cyber"));
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
