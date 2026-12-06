import { createShortUrlWithoutUserService } from "../../services/shortUrl/shortUrl.service.js";
import { validateUrl } from "../../validations/shortUrl/shortUrl.validation.js";

export const createShortUrl = async (req, res) => {
    try{
        const {url} = req.body;

        // Validate the URL
        const validationResult = validateUrl(url);
        if(!validationResult.success){
            return res.status(400).json(validationResult);
        }

        const parsedUrl = validationResult.data.href;
        // Create a short URL using the service
        const shortUrl = await createShortUrlWithoutUserService(parsedUrl);


        return res.status(201).json({success:true,message: "Short URL created successfully",data: `${process.env.APP_URL}${shortUrl}`});
    } catch (error) {
        console.error(error);
        return res.status(500).json({success:false,message: "Internal Server Error"});
    }

}