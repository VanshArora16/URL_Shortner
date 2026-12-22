import ShortUrl from "../../models/ShortUrl/url.model.js";

export const saveShortUrl = async (originalUrl, shortUrl,userId) => {
        // Instance of the model
        const newShortUrl = new ShortUrl({
            original_url: originalUrl,
            short_url: shortUrl,
        });

        if(userId){
            newShortUrl.user = userId;
        }

        return await newShortUrl.save();
        
};
