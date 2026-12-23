import ShortUrl from "../../models/ShortUrl/url.model.js";

export const findByShortUrlCode = async (shortCode)=>{
    return await ShortUrl.findOne({
        short_url: shortCode
    });
};