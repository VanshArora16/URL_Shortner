export class AppError extends Error {
    // This is a custom error class that extends the built-in Error class
    constructor(message,statusCode){
        super(message);

        this.name = this.constructor.name;
        this.statusCode = statusCode;

    }
}

