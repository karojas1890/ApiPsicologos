import express from "express";
import Psicologos from "../Services/Psicologos.service.js";

const router = express.Router();

router.use("/Psicologos", Psicologos);

export default router;