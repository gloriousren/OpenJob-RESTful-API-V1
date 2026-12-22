import express from 'express';
import { postUser, getUserById } from '../controllers/usersController.js';
import validate from '../middlewares/validate.js';
import { PostUserPayloadSchema } from '../validators/usersValidator.js';

const router = express.Router();

router.post('/', validate(PostUserPayloadSchema), postUser);
router.get('/:id', getUserById);

export default router;