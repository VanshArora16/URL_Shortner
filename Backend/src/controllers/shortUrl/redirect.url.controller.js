import { AppError } from "../../common/error/AppError.js";
import { asyncHandler } from "../../common/middleware/asyncHandler.js";
import { getRedirectUrl } from "../../services/shortUrl/redirect.url.service.js";


export const redirectUrl = asyncHandler(async (req, res) => {
        const {shortCode} = req.params;
        const url = await getRedirectUrl(shortCode);
        return res.redirect(url.original_url)
        throw new AppError(
            result.message,
            404
        );
});