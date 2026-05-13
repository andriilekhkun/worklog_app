import { Router } from 'express';
import * as worklog from '../controllers/worklogController.js';

import { requireLogin } from '../middlewares/requireLogin.js';

const router = Router();
router.get('/', requireLogin, worklog.page);
router.post('/start', requireLogin, worklog.start);
router.post('/close', requireLogin, worklog.closeLog);
router.get('/history', requireLogin, worklog.history);

export default router;