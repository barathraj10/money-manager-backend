import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import {getIncomeSummary, getCategorySummary} from '../controllers/summary-controller.js'

const router=express.Router();

router.use(protect);

router.use("/income-expense",getIncomeSummary);
router.use("/category",getCategorySummary);

export default router;