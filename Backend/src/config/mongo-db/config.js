// Imports
import mongoose from "mongoose";



const connectDB = async()=> {

    try{
        const connection= await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${connection.connection.host}`);
    }catch(error){
        console.error(`Error: ${error.message}`);
        process.exit(1); // exit if DB fails
    }
};


export default connectDB;