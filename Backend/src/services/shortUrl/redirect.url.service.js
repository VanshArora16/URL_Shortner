import { findUrlFromShortUrl } from "../../repositories/shortUrl/find.url.repository.js";

export const getRedirectUrl = (shortCode) => {
        return findUrlFromShortUrl(shortCode);
}