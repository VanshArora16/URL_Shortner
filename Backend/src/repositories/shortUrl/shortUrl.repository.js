import ShortUrl from "../../models/ShortUrl/shortUrl.model.js";

export const saveShortUrl = async (originalUrl, shortUrl,userId) => {
    try {
        // Instance of the model
        const newShortUrl = new ShortUrl({
            original_url: originalUrl,
            short_url: shortUrl,
        });
        if(userId){
            newShortUrl.user = userId;
        }
        const savedShortUrl = await newShortUrl.save();
        return {
            success: true,
            message: "Short URL saved successfully",
            data: savedShortUrl,
        };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Error saving short URL" };
    }
};
