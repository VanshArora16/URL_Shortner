// Imports & loading env variables
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import {nanoid} from "nanoid";
import connectDB from "./config/mongo-db/config.js";
import ShortUrl from "./models/ShortUrl/model.js";


// variable declarations
const app = express();
const PORT = process.env.PORT;

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routing
// creating a short URL
app.post("/api/create", async (req, res) => {
    try{
        const {url} = req.body;
        if(!url){
            return res.status(400).json({success:false,message: "URL is required"});
        }
        // Generate a unique short URL using nanoid
        const shortUrl = nanoid(7);
        // Instance of the model
        const newShortUrl = new ShortUrl({
            original_url: url,
            short_url: shortUrl
        })
        const savedShortUrl = await newShortUrl.save();
        return res.status(201).json({success:true,message: "Short URL created successfully",data: savedShortUrl});
    } catch (error) {
        console.error(error);
        return res.status(500).json({success:false,message: "Internal Server Error"});
    }

});


// redirecting to the original URL
app.get("/:shortCode", async (req, res) => {
    try{
        const {shortCode} = req.params;
        
        if(!shortCode){
            return res.status(400).json({success:false,message: "Short URL ID is required"});
        }

        const shortUrl = await ShortUrl.findOneAndUpdate({short_url: shortCode}, {$inc: {click_count: 1}}, {new: true});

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
