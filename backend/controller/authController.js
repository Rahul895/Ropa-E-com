const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
};

// Register User
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Generate OTP
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        const message = `
Welcome to Ropa!

Your account has been created successfully.

Your OTP for verification is: ${otp}
`;

        // Send Welcome Email
        await sendEmail(
            email,
            'Welcome to Ropa - OTP Verification',
            message
        );

        res.status(201).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            token: generateToken(newUser._id),
            message:
                'User registered successfully. Please check your email for OTP.'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error registering user'
        });
    }
};

// Login User
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const foundUser = await User.findOne({ email });

        if (
            foundUser &&
            await bcrypt.compare(password, foundUser.password)
        ) {
            res.status(200).json({
                _id: foundUser._id,
                name: foundUser.name,
                email: foundUser.email,
                role: foundUser.role,
                token: generateToken(foundUser._id)
            });
        } else {
            res.status(400).json({
                message: 'Invalid email or password'
            });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error logging in user'
        });
    }
};

// Get All Users
const getUsers = async (req, res) => {
    try {
        const users = await User.find({})
            .select('-password');

        res.status(200).json(users);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error fetching users'
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers
};