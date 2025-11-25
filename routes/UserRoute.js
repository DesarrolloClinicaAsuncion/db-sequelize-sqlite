import { Router } from "express";
import UserController from "../controllers/UserController.js";
const { crearUsuario, verUsuarios } = UserController;


const router = Router();

router.get("/ver", verUsuarios);
router.post("/crear", crearUsuario);


export default router;