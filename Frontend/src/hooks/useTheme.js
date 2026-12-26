/**
 * useTheme
 *
 * Purpose:
 * Provides access to the application's theme context.
 *
 * Responsibilities:
 * - Read the ThemeContext.
 * - Ensure it is used within ThemeProvider.
 * - Return the current theme state and actions.
 *
 * Not Responsible For:
 * - Managing theme state.
 * - Applying themes.
 * - Persisting user preferences.
 */

import { useContext } from "react";
import { ThemeContext } from "@/app/context/ThemeContext";

export const useTheme = () => {
    const context = useContext(ThemeContext);
    
    if (context === null) {
    throw new Error(
        "useTheme must be used within a ThemeProvider."
    )};

  return context;
};