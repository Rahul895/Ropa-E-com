const Order = require('../models/order');
const sendEmail = require('../utils/sendEmail');

// Create Order
const createOrder = async (req, res) => {
    try {
        const { items, totalPrice, address, paymentId } = req.body;

        if (!items || items.length === 0 || !totalPrice || !address) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const order = new Order({
            user: req.user._id,
            items,
            totalPrice,
            address,
            paymentId
        });

        await order.save();

        const message = `Dear ${req.user.name},

Thank you for your order.

Your order has been successfully placed.

Order ID: ${order._id}

Thank you for shopping with us!`;

        await sendEmail(
            req.user.email,
            'Order Confirmation',
            message
        );

        res.status(201).json({
            message: 'Order created successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error creating order',
            error: error.message
        });
    }
};

// Get My Orders
const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id
        }).populate('items.productId', 'name price');

        res.status(200).json({ orders });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching orders',
            error: error.message
        });
    }
};

// Get All Orders (Admin)
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('user', 'name email');

        res.status(200).json({ orders });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching orders',
            error: error.message
        });
    }
};

// Update Order Status
const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        order.status = req.body.status;

        await order.save();

        res.status(200).json({
            message: 'Order status updated successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error updating order status',
            error: error.message
        });
    }
};

module.exports = {
    createOrder,
    myOrders,
    getOrders,
    updateOrderStatus
};