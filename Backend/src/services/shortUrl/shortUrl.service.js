
import { saveShortUrl } from "../../repositories/shortUrl/shortUrl.repository.js";
import {generateNanoId} from "../../utils/shortUrl/shortUrl.utils.js";

export const createShortUrlWithoutUserService= async(originalUrl)=>{
// Generate a unique short URL using nanoid
    const shortUrl = generateNanoId(8);
    
    // save the original URL and the generated short URL to the database
    const saveResult = await saveShortUrl(originalUrl, shortUrl);
    return shortUrl;
};

export const createShortUrlWithUserService= async(originalUrl,userId)=>{
// Generate a unique short URL using nanoid
    const shortUrl = generateNanoId(8);
    
    // save the original URL and the generated short URL to the database with userId
    const saveResult = await saveShortUrl(originalUrl, shortUrl,userId);
    return shortUrl;
};

