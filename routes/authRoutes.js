     const express = require('express')
   const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
   const User = require('../models/User')

const router = express.Router()
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  try {
         const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' })

              const hashed = await bcrypt.hash(password, 10)
          const newUser = await User.create({ name, email, password: hashed })
    res.status(201).json({ message: 'Signup successful' })
  }        catch (err) {
          res.status(500).json({ message: 'Signup failed', error: err.message });
  }
})
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
         const user = await User.findOne({ email })
             if (!user) return res.status(401).json({ message: 'Invalid email or password' })
    const match = await bcrypt.compare(password, user.password)
              if (!match) return res.status(401).json({ message: 'Invalid email or password' })
    const token = jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    })
    res.json({ token });
  }       catch (err) {
        res.status(500).json({ message: 'Login failed', error: err.message });
  }
})
module.exports = router