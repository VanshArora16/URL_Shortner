/**
 * Theme Configuration
 *
 * Purpose:
 * Defines the application's default theme configuration.
 *
 * Responsibilities:
 * - Provide default appearance.
 * - Provide default accent.
 *
 * Not Responsible For:
 * - Managing theme state.
 * - Applying themes.
 * - Persisting preferences.
 */

import { APPEARANCE, ACCENT } from "@/constants/theme";

export const DEFAULT_THEME_PREFERENCES = {
  appearance: APPEARANCE.SYSTEM,
  accent: ACCENT.WALNUT,
};