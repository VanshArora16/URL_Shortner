/**
 * Theme Storage
 *
 * Purpose:
 * Handles persistence of the user's theme preferences.
 *
 * Responsibilities:
 * - Load theme preferences from storage.
 * - Save theme preferences to storage.
 * - Validate stored values.
 * - Return default values when storage is invalid.
 *
 * Not Responsible For:
 * - Managing React state.
 * - Applying themes to the DOM.
 * - Rendering UI.
 */

import { storage } from "@/utils/storage";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { DEFAULT_THEME_PREFERENCES } from "@/app/config/theme";
import { APPEARANCE, ACCENT } from "@/constants/theme";


/**
 * Checks whether the appearance value is valid.
 */
const isValidAppearance = (value) => {
    return Object.values(APPEARANCE).includes(value);
};

const isValidAccent = (value) => {
    return Object.values(ACCENT).includes(value);
};



/**
 * Loads the user's theme preferences.
 */
export const loadThemePreferences = () => {
    const storedPreferences = storage.getItem(
        STORAGE_KEYS.THEME_PREFERENCES
    );

    if (!storedPreferences) {
        return DEFAULT_THEME_PREFERENCES;
    }

    try {
        const parsedPreferences = JSON.parse(storedPreferences);

        return {
            appearance: isValidAppearance(parsedPreferences.appearance)
            ? parsedPreferences.appearance
            : DEFAULT_THEME_PREFERENCES.appearance,

            accent: isValidAccent(parsedPreferences.accent)
            ? parsedPreferences.accent
            : DEFAULT_THEME_PREFERENCES.accent,
        };
    } catch (error) {
        console.error("Failed to parse theme preferences.", error);
        return DEFAULT_THEME_PREFERENCES;
    }
};

/**
 * Saves the user's theme preferences.
 */
export const saveThemePreferences = (preferences) => {
    storage.setItem(
        STORAGE_KEYS.THEME_PREFERENCES,
        JSON.stringify(preferences)
    );
};