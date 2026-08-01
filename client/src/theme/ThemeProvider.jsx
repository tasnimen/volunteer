import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeContext } from './ThemeContext';

const THEME_STORAGE_KEY = 'volunteer-link-theme';
const themes = ['light', 'dark'];

const getSystemTheme = () => {
    if (typeof window === 'undefined') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'light';

    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (themes.includes(savedTheme)) return savedTheme;

    return getSystemTheme();
};

const applyTheme = (theme) => {
    const root = document.documentElement;

    // Keep the DOM, Tailwind dark variant, and native browser controls in sync.
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
};

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(getInitialTheme);

    const setTheme = useCallback((nextTheme) => {
        if (!themes.includes(nextTheme)) return;

        // Only explicit user choices are persisted; first visit still follows the OS.
        setThemeState(nextTheme);
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        applyTheme(nextTheme);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    }, [setTheme, theme]);

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        // If the visitor has not chosen a theme, continue honoring OS changes.
        const handleSystemThemeChange = (event) => {
            const hasSavedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
            if (!hasSavedTheme) {
                setThemeState(event.matches ? 'dark' : 'light');
            }
        };

        mediaQuery.addEventListener('change', handleSystemThemeChange);
        return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    }, []);

    const value = useMemo(
        () => ({
            theme,
            isDark: theme === 'dark',
            setTheme,
            toggleTheme,
        }),
        [setTheme, theme, toggleTheme],
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
