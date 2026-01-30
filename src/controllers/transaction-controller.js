import Transaction from "../models/tranaction-model.js";

const addTransaction = async (req, res) => {
    try {
        const { type, amount, category, division, description } = req.body;

        if (!type || !amount || !category || !division)
            return res.status(400).json({ message: "All fields are required" });

        const transaction = await Transaction.create({
            userId: req.user._id,
            type,
            amount,
            category,
            division,
            description
        });

        res.status(201).json(transaction);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
}

const getTransaction = async (req, res) => {
    try {
        const { type, category, division, startDate, endDate } = req.query;

        const query = { userId: req.user._id };

        if (type) query.type = type;
        if (category) query.category = category;
        if (division) query.division = division;

        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate);
            if (endDate) query.createdAt.$lte = new Date(endDate);
        }

        const transactions = await Transaction.find(query).sort({ createdAt: -1 });

        res.json(transactions);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
}

const editTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            userId: req.user._id,
        })

        if (!transaction) {
            return res.status(404).json({ message: "Tranasaction not found" });
        }

        const createdAt = new Date(transaction.createdAt).getTime();
        const now = Date.now();
        const diff = (now - createdAt) / (1000 * 60 * 60);

        if (diff > 12) {
            return res.status(403).json({ message: "Editing past 12hours is not allowed" });
        }

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            transaction._id,
            { ...req.body },
            { new: true }
        );

        res.json(updatedTransaction);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
}

const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        res.json({ message: "Transaction deleted successfully" });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

export { addTransaction, editTransaction, getTransaction, deleteTransaction };