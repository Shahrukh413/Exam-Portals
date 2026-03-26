const router = require('express').Router();
const Exam = require('../models/Exam');
const auth = require('../middleware/auth');

// ================= CREATE EXAM =================
router.post('/create', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.role !== 'examiner') {
      return res.status(403).json({ msg: 'Access Denied' });
    }

    const exam = await Exam.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.json({ msg: 'Exam Created', exam });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'Error creating exam' });
  }
});


// ================= GET ALL EXAMS =================
// 🔍 search + 🎯 filter + 📅 schedule
router.get('/', auth, async (req, res) => {
  try {
    const { search, category, difficulty } = req.query;

    let filter = {};

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (category) {
      filter.category = category;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    const exams = await Exam.find(filter).sort({ createdAt: -1 });

    res.json(exams);

  } catch (err) {
    res.status(500).json({ msg: 'Error fetching exams' });
  }
});


// ================= DELETE EXAM =================
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ msg: 'Only admin can delete' });
    }

    await Exam.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Exam deleted successfully' });

  } catch (err) {
    res.status(500).json({ msg: 'Error deleting exam' });
  }
});


// ================= GET SINGLE EXAM =================
router.get('/:id', auth, async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);

    if (!exam) return res.status(404).json({ msg: 'Exam not found' });

    res.json(exam);

  } catch (err) {
    res.status(500).json({ msg: 'Error fetching exam' });
  }
});

module.exports = router;