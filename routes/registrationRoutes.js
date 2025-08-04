import express from 'express';
const router = express.Router();

import webhookController from '../controller/Webhook.constroller.js';
import { testWAmessage } from '../controller/Test-WA-message.js';


router.get('/register', testWAmessage);


router.post('/whatsapp/webhook', webhookController)

export default router;