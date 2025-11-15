import express from 'express';
import Semester from '../models/Semester.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get all semesters
router.get('/', protect, async (req, res) => {
  try {
    const semesters = await Semester.find().sort({ createdAt: -1 });
    res.json(semesters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create semester (admin only)
router.post('/', protect, admin, async (req, res) => {
  try {
    const semester = await Semester.create(req.body);
    res.status(201).json(semester);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update semester (admin only)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const semester = await Semester.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!semester) {
      return res.status(404).json({ message: 'Semester not found' });
    }
    
    res.json(semester);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete semester (admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const semester = await Semester.findByIdAndDelete(req.params.id);
    if (!semester) {
      return res.status(404).json({ message: 'Semester not found' });
    }
    res.json({ message: 'Semester deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;