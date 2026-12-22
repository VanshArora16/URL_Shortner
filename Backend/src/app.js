// Imports & loading env variables
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./config/mongo-db/config.js";
import shortUrlRouter from "./routes/shortUrl/create.url.route.js";
import redirectUrlRouter from "./routes/shortUrl/redirect.url.route.js";
import { errorMiddleware } from "./common/error/error.middleware.js";
import {AppError} from "./common/error/AppError.js";



// variable declarations
const app = express();
const PORT = process.env.PORT;

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routing
// creating a short URL
app.use("/api/create",shortUrlRouter);
// redirecting to the original URL
app.use("/",redirectUrlRouter);


app.use(errorMiddleware);
// Start the server
const startServer = async()=>{
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is listening on ${PORT}`);
    });
};

startServer();
