import { AppError } from "../../common/error/AppError.js";
import ShortUrl from "../../models/ShortUrl/url.model.js";

export const findUrlFromShortUrl = async (shortCode) => {
        const originalUrl = await ShortUrl.findOneAndUpdate(
            {short_url: shortCode}, 
            {$inc: 
                {click_count: 1}
            }, 
            {returnDocument: "after"}
        );

        if(!originalUrl){
            throw new AppError(
                "Short Url Not Found", 
                404
            );
        }
        return originalUrl;

}