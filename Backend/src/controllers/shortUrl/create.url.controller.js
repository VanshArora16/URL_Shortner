import { createAnonymousShortUrl } from "../../services/shortUrl/create.url.service.js";
import { validateUrl } from "../../validations/shortUrl/url.validation.js";
import {asyncHandler} from "../../common/middleware/asyncHandler.js";
import { successResponse } from "../../common/response/response.helper.js";

// controller: creating a short URL
export const createUrl = asyncHandler(async (req, res) => {
    
        const {url} = req.body;
        // Validate the URL
        const parsedUrl = validateUrl(url);
        // Create a short URL using the service
        const shortUrl = await createAnonymousShortUrl(parsedUrl.href);
        return successResponse(
            res,
            201,
            "Short URL created successfully", 
            {"shortUrl":`${process.env.APP_URL}${shortUrl.short_url}`}
        );
});


