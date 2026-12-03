// Imports & loading env variables
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import {nanoid} from "nanoid";



// variable declarations
const app = express();
const PORT = process.env.PORT

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routing
app.post("/api/create", (req, res) => {
    const {URL} = req.body;
    console.log(URL)
    const id = nanoid(7);
    res.send(id);
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`)
});
