import { nanoid } from "nanoid";
import { AppError } from "../../common/error/AppError.js";

export const generateNanoId = (length) =>{
    try{
    return nanoid(length);
    }catch{
        throw new AppError(
            "failed to generate Short Url code",
            400
        )
    }
}

