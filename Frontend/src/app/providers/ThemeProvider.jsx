/**
 * ThemeProvider
 *
 * Purpose:
 * Manages the application's theme state and provides it to all components.
 *
 * Responsibilities:
 * - Hold appearance and accent state.
 * - Provide theme values through ThemeContext.
 * - Persist user preferences (later).
 * - Detect system theme (later).
 *
 * Not Responsible For:
 * - Rendering theme controls.
 * - Defining color palettes.
 * - Styling components.
 */

import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "@/app/context/ThemeContext";
import { loadThemePreferences, saveThemePreferences, } from "@/app/config/themeStorage";
import { resolveAppearance } from "@/utils/theme";

export const ThemeProvider = ({children}) =>{
    const [theme, setTheme] = useState(loadThemePreferences);

    const setAppearance = (appearance) => {
    setTheme((previousTheme) => (
        {
        ...previousTheme,
        appearance,
        }
    ));
    };

    const setAccent = (accent) => {
        setTheme((previousTheme) => (
            {
            ...previousTheme,
            accent,
            }
    ));
    };

    useEffect(() => {
    saveThemePreferences(theme);
    }, [theme]);

    useEffect(() => {
        const appearance = resolveAppearance(theme.appearance);

        document.documentElement.setAttribute(
            "data-theme",
            appearance
        );
    }, 
        [theme]
    );
    const contextValue = useMemo(()=>
        (
            {
            theme,
            setAppearance,
            setAccent,
            }
        ),
        [theme]
    );

    return(
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
};