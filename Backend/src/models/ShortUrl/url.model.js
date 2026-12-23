// Imports
import mongoose from "mongoose";

// Schema definition
const urlSchema= new mongoose.Schema(
    {
        original_url:{
        type: String,
        required: true
        },
        short_url:{
            type: String,
            required: true,
            index: true,
            unique: true
        },
        click_count:{
            type: Number,
            default: 0
        },
        user:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    },
    {
        timestamps: true
    }
);

// Model creation
const ShortUrl = mongoose.model("ShortUrl", urlSchema);

// Export the model
export default ShortUrl;