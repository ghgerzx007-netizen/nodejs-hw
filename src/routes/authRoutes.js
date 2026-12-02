import { Router } from 'express';
import { celebrate } from 'celebrate';
import { loginUserSchema, registerUserSchema } from '../validations/authValidation';
import { loginUser, logoutUser, refrechSession, registerUser } from '../controllers/authController';

 const router = Router();

 router.post("/auth/register", celebrate(registerUserSchema,registerUser));
 router.post("/auth/login", celebrate(loginUserSchema,loginUser));
 router.post("/auth/logout",logoutUser);
 router.post("/auth/refresh", refrechSession);


export default router;
