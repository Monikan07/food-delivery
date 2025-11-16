const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// GET /api/user/me - get current logged-in user's full profile
router.get('/me', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.json({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      phone: user.phone || '',
      vehicleNo: user.vehicleNo || '',
      restaurantName: user.restaurantName || '',
    });
  } catch (err) {
    console.error('Error fetching current user:', err.message || err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT /api/user/me - update current logged-in user's basic profile
router.put('/me', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const updates = {};

    if (req.body.name !== undefined) updates.name = req.body.name;
    if (req.body.phone !== undefined) updates.phone = req.body.phone;
    if (req.body.vehicleNo !== undefined) updates.vehicleNo = req.body.vehicleNo;
    if (req.body.restaurantName !== undefined) updates.restaurantName = req.body.restaurantName;

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      phone: user.phone || '',
      vehicleNo: user.vehicleNo || '',
      restaurantName: user.restaurantName || '',
    });
  } catch (err) {
    console.error('Error updating current user:', err.message || err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

// PUT /api/user/password - change current logged-in user's password
router.put('/password', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { currentPassword, newPassword } = req.body || {};

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ msg: 'Current password and new password are required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password || '');
    if (!isMatch) {
      return res.status(401).json({ msg: 'Current password is incorrect' });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    return res.json({ msg: 'Password updated successfully' });
  } catch (err) {
    console.error('Error updating password:', err.message || err);
    res.status(500).json({ msg: 'Server error' });
  }
});
