import { Router } from 'express';
import dashboard from '../controllers/dashboardController.js';

import { requireLogin } from '../middlewares/requireLogin.js';

const router = Router();
router.get('/', requireLogin, dashboard);

export default router;