import express from "express";

const app = express();
const PORT = 1632

app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}!`)
});
