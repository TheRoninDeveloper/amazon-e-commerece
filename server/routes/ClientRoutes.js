import express from 'express';
import { getClientById,login, registerClient, userChecker,googleLogin,updateAddress } from "../controllers/ClientController.js";




const router = express.Router();

router.post("/register",registerClient )
router.post("/check-email",userChecker)
router.post("/login",login)
router.post("/google-login", googleLogin);
router.put("/address/:userId", updateAddress);
router.get("/:id", getClientById);




export default router;