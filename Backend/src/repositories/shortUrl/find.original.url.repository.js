import ShortUrl from "../../models/ShortUrl/url.model.js";

export const findByOriginalUrl = async (originalUrl)=>{
    return await ShortUrl.findOne({
        original_url: originalUrl
    });
};