import { addTransaction, getTransaction, editTransaction, deleteTransaction } from '../controllers/transaction-controller.js'
import { protect } from '../middleware/auth.middleware.js'
import express from 'express'

const router = express.Router();

router.use(protect);
router.post("/", addTransaction);
router.get("/", getTransaction);
router.patch("/:id", editTransaction);
router.delete("/:id", deleteTransaction);

export default router;