import express from 'express';
import { redirectUrl } from '../../controllers/shortUrl/redirect.url.controller.js';

const ROUTER = express.Router();

// router: redirecting to the original URL 
ROUTER.get("/:shortCode", redirectUrl);

export default ROUTER;
