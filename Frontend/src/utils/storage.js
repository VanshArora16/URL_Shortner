/**
 * Storage Utility
 *
 * Purpose:
 * Provides a safe wrapper around the browser's localStorage API.
 *
 * Responsibilities:
 * - Read values from localStorage.
 * - Write values to localStorage.
 * - Remove stored values.
 * - Clear all stored values.
 * - Handle browser storage errors gracefully.
 *
 * Not Responsible For:
 * - Validating stored data.
 * - Managing application state.
 * - Choosing storage keys.
 */

export const storage = {
    getItem(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        console.error("Failed to read from localStorage:", error);
        return null;
    }},

    setItem(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.error("Failed to write to localStorage:", error);
    }},

    removeItem(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error("Failed to remove from localStorage:", error);
    }},

    clear() {
    try {
        localStorage.clear();
    } catch (error) {
        console.error("Failed to clear localStorage:", error);
    }},
};