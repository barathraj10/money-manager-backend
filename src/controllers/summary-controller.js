import Transaction from "../models/tranaction-model.js";

const getRange = (range) => {
    const now = new Date();
    let start;

    if (range === "week") {
        start = new Date(now);
        start.setDate(start.getDate() - 7);
    } else if (range === "month") {
        start = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (range === "year") {
        start = new Date(now.getFullYear(), 0, 1);
    } else return null;

    return { start, end: now };
}

export const getIncomeSummary = async (req, res) => {
    try {
        const { range = "month" } = req.query;

        const dates = getRange(range);

        if (!dates) return res.status(400).json({ message: "Invalid range. Try someother range" });

        const { start, end } = dates;

        const result = await Transaction.aggregate([
            {
                $match: {
                    userId: req.user._id,
                    createdAt: { $gte: start, $lte: end }
                }
            }, {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ])

        let income = 0;
        let expense = 0;

        result.forEach((r) => {
            if (r._id === "income") income = r.total;
            if (r._id === "expense") expense = r.total;
        })

        res.json({
            range,
            start,
            end,
            income,
            expense,
            balance: income - expense
        })
    } catch (e) {
        console.error("Error in getIncomeSummary:", e);
        res.status(500).json({ message: e.message });
    }
}

export const getCategorySummary = async (req, res) => {
    try {
        const { division, start, end } = req.query;

        const match = {
            userId: req.user._id,
            type: "expense"
        }

        if (division) match.division = division;

        if (start || end) {
            match.createdAt = {};
            if (start) match.createdAt.$gte = new Date(start);
            if (end) match.createdAt.$lte = new Date(end);
        }

        const result = await Transaction.aggregate([
            { $match: match },
            {
                $group: {
                    _id: "$category",
                    total: { $sum: "$amount" },
                    count: { $sum: 1 }
                }
            }, { $sort: { total: -1 } },
        ])

        res.json(result.map((r) => (
            {
                category: r._id,
                total: r.total,
                count: r.count
            }
        )))
    } catch (e) {
        console.error("Error in getCategorySummary:", e);
        return res.status(500).json({ message: e.message })
    }
}