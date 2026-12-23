// Imports
import express from 'express';
import { createUrl } from '../../controllers/shortUrl/create.url.controller.js';

// Router instance
const ROUTER = express.Router();

// routing Request
ROUTER.post("/", createUrl);


// export the router
export default ROUTER;
