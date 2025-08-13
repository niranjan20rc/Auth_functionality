import express from "express";
const router = express.Router();


import {getUsers,signIn,logIn} from "../controllers/app.js"
router.get("/",getUsers);
router.post("/signin",signIn);
router.post("/login",logIn);

export default router;