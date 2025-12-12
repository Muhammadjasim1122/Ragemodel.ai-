//This file defines the routes for the analyze endpoint.
//Connect backend endpoints.

import express from 'express';
import { analyzeUpdate } from '../controllers/analyze.controller.js';
import validateAnalyzeRequest from '../middleware/validateAnalyzeRequest.js';

const router = express.Router();

// POST /api/analyze-update
router.post('/analyze-update', validateAnalyzeRequest, analyzeUpdate);

export default router;

