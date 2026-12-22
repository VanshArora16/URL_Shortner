
import { saveShortUrl } from "../../repositories/shortUrl/save.url.repository.js";
import {generateNanoId} from "../../utils/shortUrl/url.utils.js";

export const createAnonymousShortUrl= async(originalUrl)=>{
// Generate a unique short URL using nanoid
    const shortUrl = generateNanoId(8);

    // return & save the original URL and the generated short URL to the database
    return await saveShortUrl(originalUrl, shortUrl);
    
};

export const createUserShortUrl= async(originalUrl,userId)=>{
// Generate a unique short URL using nanoid
    const shortUrl = generateNanoId(8);
    
    // return & save the original URL and the generated short URL to the database with userId
    return await saveShortUrl(originalUrl, shortUrl,userId);
};

