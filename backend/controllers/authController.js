const User = require('../models/User'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

require('dotenv').config();

const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
};

const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendOtpEmail = async (toEmail, otp) => {
    const from = process.env.FROM_EMAIL || process.env.SMTP_USER;
    const mailOptions = {
        from,
        to: toEmail,
        subject: 'Your YamYard verification code',
        text: `Your verification code is ${otp}. It will expire in 10 minutes.`,
    };
    await transporter.sendMail(mailOptions);
};



exports.registerCustomer = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User({ name, email, password, role: 'customer', isVerified: true });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        const payload = { userId: user.id, role: user.role };
        const token = generateToken(payload);
        
        res.status(201).json({ token, user: { id: user.id, email: user.email, role: user.role } });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.registerCustomerWithOtp = async (req, res) => {
    const { name, email, phone, password } = req.body;

    try {
        let user = await User.findOne({ email });

        if (user && user.isVerified) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        const otp = generateOtp();
        const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        if (!user) {
            user = new User({ name, email, phone, password, role: 'customer', isVerified: false });
        } else {
            user.name = name;
            user.phone = phone || user.phone;
            user.password = password;
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        user.otpCode = otp;
        user.otpExpiresAt = otpExpiresAt;
        user.isVerified = false;

        await user.save();

        try {
            await sendOtpEmail(email, otp);
        } catch (emailErr) {
            console.error('Error sending OTP email (continuing anyway):', emailErr.message);
        }

        res.status(200).json({ msg: 'OTP sent to your email. Please verify to complete signup.' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.verifyCustomerOtp = async (req, res) => {
    const { email, otp } = req.body;
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        if (!user.otpCode || !user.otpExpiresAt) {
            return res.status(400).json({ msg: 'No OTP pending for this user' });
        }

        if (user.otpCode !== otp) {
            return res.status(400).json({ msg: 'Invalid OTP' });
        }

        if (user.otpExpiresAt < new Date()) {
            return res.status(400).json({ msg: 'OTP has expired' });
        }

        user.isVerified = true;
        user.otpCode = undefined;
        user.otpExpiresAt = undefined;
        await user.save();

        res.status(200).json({ msg: 'Email verified successfully. You can now sign in.' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};


exports.registerOwner = async (req, res) => {
    const { name, email, password, restaurantName } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User({ name, email, restaurantName, password, role: 'restaurantOwner' });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        const payload = { userId: user.id, role: user.role };
        const token = generateToken(payload);
        
        res.status(201).json({ token, user: { id: user.id, email: user.email, role: user.role } });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.registerPartner = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User({
            name,
            email,
            password,
            role: 'deliveryPartner',
            isAvailable: true 
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        const payload = { userId: user.id, role: user.role };
        const token = generateToken(payload);
        
        res.status(201).json({ token, user: { id: user.id, email: user.email, role: user.role } });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};



exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        
        if (!user) {
            return res.status(404).json({ msg: 'Invalid credentials' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ msg: 'Invalid credentials' });
        }

        const payload = { userId: user.id, role: user.role };
        const token = generateToken(payload); 
        
        res.json({ 
            token, 
            user: { 
                id: user.id, 
                email: user.email, 
                role: user.role, 
                name: user.name 
            } 
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};