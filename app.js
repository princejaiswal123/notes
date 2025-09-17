require('dotenv').config()
       const express = require('express')
const mongoose = require('mongoose')
      const authRoutes = require('./routes/authRoutes')
const noteRoutes = require('./routes/noteRoutes')

      const app = express()
app.use(express.json())
     app.use('/api/auth', authRoutes)
   app.use('/api/notes', noteRoutes)
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(process.env.PORT, () => console.log(`✅ Server running on port ${process.env.PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err))