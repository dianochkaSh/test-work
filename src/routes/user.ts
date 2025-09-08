import { Router } from 'express';
import { blockedUser, getOneUserByID, getUsers, login, signup } from '../controllers/user';
import { checkAuthorization, checkPermissionUser, isAdmin } from '../middleware/user';

const router = Router();
router.post('/login', login);
router.post('/signup', signup);
//only admin
router.get('/users{/:page}{/:limit}', checkAuthorization, isAdmin,  getUsers);
router.get('/user/:id', checkAuthorization, checkPermissionUser, getOneUserByID);
router.get('/user/blocked/:id',checkAuthorization, checkPermissionUser, blockedUser);
export default  router;
