/**
 * ThemeContext
 *
 * Creates the shared React context for the application's theme.
 * The ThemeProvider supplies the values, and useTheme() allows components to access them.
 */

import { createContext } from "react";

export const ThemeContext = createContext(null);

ThemeContext.displayName = "ThemeContext";