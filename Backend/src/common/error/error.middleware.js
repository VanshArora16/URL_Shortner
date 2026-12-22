import { errorResponse } from "../response/response.helper.js";

export const errorMiddleware = (error, req, res, next) =>{
    // This is a middleware function that handles errors in the application
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';

    return errorResponse(res, statusCode, message);
}