import { Router } from 'express';
import { authenticate } from '../middleware/authenticate';
import { updateAvatar } from '../controllers/userController';
import { upload } from '../middleware/multer';
const router = Router();

router.patch(
  '/users/me/avatar',
  authenticate,
  upload.single('avatar'),
  updateAvatar,
);
export default router;
