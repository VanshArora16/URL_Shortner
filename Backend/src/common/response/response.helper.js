export const successResponse = (res,statusCode,message,data) => {
    // This function send success response to the client
    return res.status(statusCode).json({
        success: true,
        statusCode,
        message,
        data,
        timestamp: new Date().toISOString()
    });
}




export const errorResponse = (res, statusCode, message, data = null) => {
    // This function send error response to the client
    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        data,
        timestamp: new Date().toISOString()
    });
}