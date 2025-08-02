import express from 'express';
import { getuser, login, signup } from '../controllers/usercontroller.js';
import { authmiddleware } from '../middleware.js';

const router = express.Router();

// Define the route
router.post("/signup", signup);
router.post("/login",login);
router.get("/get",authmiddleware,getuser);


// Export the router
export default router;
