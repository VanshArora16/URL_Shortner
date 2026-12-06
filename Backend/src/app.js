// Imports & loading env variables
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./config/mongo-db/config.js";
import ShortUrl from "./models/ShortUrl/shortUrl.model.js";
import shortUrlRouter from "./routes/shortUrl/shortUrl.route.js";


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
app.get("/:shortCode", async (req, res) => {
    try{
        const {shortCode} = req.params;
        
        if(!shortCode){
            return res.status(400).json({success:false,message: "Short URL ID is required"});
        }

        const shortUrl = await ShortUrl.findOneAndUpdate({short_url: shortCode}, {$inc: {click_count: 1}}, {returnDocument: "after"});

        if(shortUrl){
            return res.redirect(shortUrl.original_url);
        
        }else{
            return res.status(404).json({success:false,message: "Short URL not found"});
        }
        
    }catch (error) {
        console.error(error);
        return res.status(500).json({success:false,message: "Internal Server Error"});
    }
});

// Start the server
app.listen(PORT, () => {
    connectDB();
    console.log(`Server is listening on ${PORT}`);
});
