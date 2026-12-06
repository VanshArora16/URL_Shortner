export const validateUrl = (url) => {
    // check if the URL is provided
    if(!url){
            return {success: false, message: "URL is required"};
        }
    
    try{

        // parse the URL to check if it's valid
        const parsedUrl = new URL(url);

        // check if the protocol is http or https
        if(parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
            return {success: false, message: "Invalid URL protocol. Only http and https are allowed."};
        }

        return {success: true, message: "Valid URL", data: parsedUrl};

    }catch (error) {

        return {success: false, message: "Invalid URL format"};
    
    }
};