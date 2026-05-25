const express = require('express');
const router = express.Router();
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');

router.post('/ping', protect, async (req, res) => {
  try {
    console.log('Ping hit, user id:', req.user.id)
    const user = await User.findById(req.user.id);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const last = new Date(user.lastActive);
    const lastDay = new Date(last.getFullYear(), last.getMonth(), last.getDate());
    const diffDays = Math.floor((today - lastDay) / (1000 * 60 * 60 * 24));
    console.log('today:', today, 'lastDay:', lastDay, 'diffDays:', diffDays)
    console.log('User found:', user)

    if (diffDays === 0) {
  // Already active today — but if streak is 0, fix it
  if (user.streak === 0) {
    user.streak = 1;
  }
}

    if (!user.lastActive) {
      // First time ever
      user.streak = 1;
      user.lastActive = today;
    } else {
      const last = new Date(user.lastActive);
      const lastDay = new Date(last.getFullYear(), last.getMonth(), last.getDate());
      const diffDays = Math.floor((today - lastDay) / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        // Already active today, no change
      } else if (diffDays === 1) {
        // Active yesterday, continue streak
        user.streak += 1;
        user.lastActive = today;
      } else {
        // Missed a day, reset streak
        user.streak = 1;
        user.lastActive = today;
      }
    }

    // Update longest streak
    if (user.streak > user.longestStreak) {
      user.longestStreak = user.streak;
    }

    await user.save();

    res.json({
      streak: user.streak,
      longestStreak: user.longestStreak,
      lastActive: user.lastActive,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json({
      streak: user.streak,
      longestStreak: user.longestStreak,
      lastActive: user.lastActive,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;