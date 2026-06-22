const order = require("../models/order");
const user = require("../models/user");
const product = require("../models/Product");

const getAdminstats = async (req, res) => {
    try {
        // ✅ FIXED COUNT LOGIC
        const totalOrders = await order.countDocuments({});
        const totalUsers = await user.countDocuments({});
        const totalProducts = await product.countDocuments({});

        // ✅ REVENUE CALCULATION
        const totalRevenuedata = await order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount" // ⚠️ change if your schema differs
                    },
                },
            },
        ]);

        const totalRevenue =
            totalRevenuedata.length > 0
                ? totalRevenuedata[0].totalRevenue
                : 0;

        // ✅ RESPONSE
        res.status(200).json({
            totalOrders,
            totalUsers,
            totalProducts,
            totalRevenue,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    getAdminstats,
};