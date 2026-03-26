const router = require('express').Router();   // ✅ MUST
const Question = require('../models/Question'); // ✅ ADD THIS
const Exam = require('../models/Exam');
const auth = require('../middleware/auth');


// ================= ADD QUESTION =================
router.post('/add', auth, async (req, res) => {
  try {

    if (req.user.role !== 'admin' && req.user.role !== 'examiner') {
      return res.status(403).json({ msg: 'Access Denied ❌' });
    }

    const { examId, question, options, answer } = req.body;

    const newQuestion = await Question.create({
      examId,
      question,
      options,
      answer,
      createdBy: req.user.id
    });

    // 🔥 UPDATE EXAM
    await Exam.findByIdAndUpdate(
      examId,
      {
        $push: { questions: newQuestion._id },
        $inc: { totalQuestions: 1 }
      }
    );

    res.json({ msg: 'Question Added ✅' });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
});


// ================= GET QUESTIONS =================
router.get('/:examId', auth, async (req, res) => {
  try {
    const questions = await Question.find({
      examId: req.params.examId
    });

    res.json(questions);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


// ✅ EXPORT ROUTER
module.exports = router;