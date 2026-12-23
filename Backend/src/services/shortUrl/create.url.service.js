
import { findByOriginalUrl } from "../../repositories/shortUrl/find.original.url.repository.js";
import { findByShortUrlCode } from "../../repositories/shortUrl/find.short.url.repository.js";
import { saveShortUrl } from "../../repositories/shortUrl/save.url.repository.js";
import {generateNanoId} from "../../utils/shortUrl/url.utils.js";

export const createAnonymousShortUrl= async(originalUrl)=>{
    // Check for an existing original URL
    const existingUrl = await findByOriginalUrl(originalUrl);
    if(existingUrl){
        return existingUrl
    }

    // Generate a unique short code
    let shortUrl;
    let existingShortUrl;
    do{
        shortUrl = generateNanoId(8);
        existingShortUrl = await findByShortUrlCode(shortUrl);
    }while(existingShortUrl);
    // return & save the original URL and the generated short URL to the database
    return await saveShortUrl(originalUrl, shortUrl);
    
};

export const createUserShortUrl= async(originalUrl,userId)=>{
// Generate a unique short URL using nanoid
    let shortUrl;
    let existingUrl;
    do{
        shortUrl = generateNanoId(8);
        existingShortUrl = await findByShortUrlCode(shortUrl);
    }while(existingShortUrl);
    
    // return & save the original URL and the generated short URL to the database with userId
    return await saveShortUrl(originalUrl, shortUrl,userId);
};

