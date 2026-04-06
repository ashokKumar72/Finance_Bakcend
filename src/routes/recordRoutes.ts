import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { createRecord, getRecords, updateRecord, deleteRecord } from "../controllers/recordController";

const router = Router();

router.post("/", authMiddleware, createRecord);
router.get("/", authMiddleware, getRecords);
router.put("/:id", authMiddleware, updateRecord);
router.delete("/:id", authMiddleware, deleteRecord);

export default router;