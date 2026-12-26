/**
 * Theme Utilities
 *
 * Purpose:
 * Provides helper functions for resolving the application's appearance.
 *
 * Responsibilities:
 * - Detect the user's preferred system appearance.
 * - Resolve the effective appearance.
 *
 * Not Responsible For:
 * - Managing React state.
 * - Reading or writing storage.
 * - Applying themes to the DOM.
 */

import { APPEARANCE } from "@/constants/theme";

/**
 * Returns the user's preferred system appearance.
 *
 * @returns {"light" | "dark"}
 */
export const getSystemAppearance = () => {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? APPEARANCE.DARK
        : APPEARANCE.LIGHT;
};

/**
 * Resolves the effective appearance.
 *
 * If the user selected "system",
 * return the operating system's appearance.
 * Otherwise return the selected appearance.
 */
export const resolveAppearance = (appearance) => {
    if (appearance === APPEARANCE.SYSTEM) {
        return getSystemAppearance();
    }
    return appearance;
};