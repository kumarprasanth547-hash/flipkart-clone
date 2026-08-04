import express from 'express';
import { searchFlights, bookFlight } from '../controllers/travelController.js';

const router = express.Router();

router.get('/flights', searchFlights);
router.post('/book', bookFlight);

export default router;
