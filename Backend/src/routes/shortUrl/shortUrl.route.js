// Imports
import express from 'express';
import { createShortUrl } from '../../controllers/shortUrl/shortUrl.controller.js';

// Router instance
const router = express.Router();

// routing Request
router.post("/", createShortUrl);


// export the router
export default router;
