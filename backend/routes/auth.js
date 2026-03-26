const express = require('express');
const router = express.Router();

const User = require('../models/User');
const jwt = require('jsonwebtoken');

// ================= REGISTER =================
router.post('/register', async (req, res) => {
  try {

    const { name, email, password, role } = req.body;

    const user = new User({
      name,
      email: email.toLowerCase(),   // ✅ FIX
      password,
      role
    });

    await user.save();

    res.send('Registered Successfully');

  } catch (err) {
    console.log(err);
    res.status(500).send('Error');
  }
});


// ================= LOGIN =================
router.post('/login', async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase()   // ✅ FIX
    });

    if (!user) return res.status(400).send('User not found');

    const valid = await user.comparePassword(password);

    if (!valid) return res.status(400).send('Wrong password');

    const token = jwt.sign(
      { id: user._id, role: user.role },
      'secret'
    );

    res.send({ token, role: user.role });

  } catch (err) {
    console.log(err);
    res.status(500).send('Error');
  }
});

module.exports = router;