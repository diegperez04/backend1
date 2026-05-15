import { Router } from "express";
import { getCard } from "../controllers/cardController";

const router = Router();

router.get("/", getCard);

export default router;
