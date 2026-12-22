// imports
import { AppError } from "../../common/error/AppError.js";

// validator
export const validateUrl = (url) => {
    // check if the URL is provided
    if(!url){
            throw new AppError("URL is required", 400);
        }
    let parsedUrl;
    try{
        // parse the URL to check if it's valid
        parsedUrl = new URL(url);
    }catch {
        throw new AppError(
            "Invalid URL Format", 
            400
        );
    }
        // check if the protocol is http or https
        if(parsedUrl.protocol !== "http:" 
            && 
            parsedUrl.protocol !== "https:"
        ) {
            throw new AppError(
                "Invalid URL protocol. Only http and https are allowed", 
                400
            );
        }

        return parsedUrl;

};


