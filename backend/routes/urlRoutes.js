import express from 'express';
import { shortenUrl, getUrls, deleteUrl } from '../controllers/urlController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getUrls);
router.route('/shorten').post(protect, shortenUrl);
router.route('/:code').delete(protect, deleteUrl);

export default router;
