  const express = require('express')
    const Note = require('../models/Note')
  const authMiddleware = require('../middleware/authMiddleware')

          const router = express.Router()
     router.use(authMiddleware)
       router.post('/', async (req, res) => {
  const { title, content } = req.body;

  try {
              const note = await Note.create({
      title,
      content,
      createdBy: req.user.userId,
    });
    res.status(201).json(note);
  } catch (err) {
           res.status(500).json({ message: 'Failed to create note', error: err.message })
  }
})
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ createdBy: req.user.userId });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch notes', error: err.message });
  }
})
          router.put('/:id', async (req, res) => {
  try {
              const note = await Note.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.userId },
      req.body,
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Note not found or not yours' });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update note', error: err.message });
  }
})
router.delete('/:id', async (req, res) => {
  try {
            const note = await Note.findOneAndDelete({
      _id: req.params.id,
              createdBy: req.user.userId,
    })
               if (!note) return res.status(404).json({ message: 'Note not found or not yours' })
          res.json({ message: 'Note deleted' })
  }      catch (err) {
            res.status(500).json({ message: 'Failed to delete note', error: err.message })
  }
})
module.exports = router