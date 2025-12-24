import { Router } from "express";
import { RegisterUser, LoginUser, GetUser } from "../controller/auth.controller.js";

const router = Router();

// Define your authentication routes here
router.post('/register', RegisterUser)
router.post('/login', LoginUser)
router.get('/user', GetUser)

export default router;