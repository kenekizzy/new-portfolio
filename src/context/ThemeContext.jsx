import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode');
        return saved === 'true' || false;
    });

    const [accentColor, setAccentColor] = useState(() => {
        return localStorage.getItem('accentColor') || 'Green';
    });

    const colors = [
        { name: "Violet", hex: "#7D66D9" },
        { name: "Blue", hex: "#0588F0" },
        { name: "Green", hex: "#3E9B4F" },
        { name: "Orange", hex: "#EF5F00" },
    ];

    useEffect(() => {
        localStorage.setItem('darkMode', isDarkMode);
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    useEffect(() => {
        localStorage.setItem('accentColor', accentColor);
        const selected = colors.find(c => c.name === accentColor);
        if (selected) {
            document.documentElement.style.setProperty('--accent-color', selected.hex);
        }
    }, [accentColor]);

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, accentColor, setAccentColor, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
