
import express from 'express'
import { authenticate } from '../middleware/auth.js';
import checkPermission from '../middleware/checkPermission.js';
import { PERMISSIONS } from '../utils/permission.js';
import { getAgentResponse } from '../controllers/chatController.js';

const router = express.Router();

//   endDate    - ISO date, inclusive
router.post('/chat', authenticate,getAgentResponse);

export default router;

