import { Router } from 'express';
import * as admin from '../controllers/adminController.js';

import { requireLogin } from '../middlewares/requireLogin.js';

const router = Router();
router.get('/', requireLogin, admin.admin);
router.post('/add', requireLogin, admin.add);
router.post('/delete', requireLogin, admin.deleteUserPost);

export default router;