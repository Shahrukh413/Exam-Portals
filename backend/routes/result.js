const router = require('express').Router();
const Result = require('../models/Result');
const Question = require('../models/Question');
const auth = require('../middleware/auth');


// ================= GET RESULTS =================
router.get('/', auth, async (req, res) => {
  try {

  

    let results;

    // 👨‍💼 ADMIN → ALL RESULTS
    if (req.user.role === 'admin') {
      results = await Result.find()
        .populate('examId', 'title')
        .populate('userId', 'name email');
    }

    // 🎓 STUDENT → OWN RESULTS
    else {
      results = await Result.find({ userId: req.user.id })
        .populate('examId', 'title');
    }

    res.json(results);

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'Error fetching results' });
  }
});


// ================= SUBMIT EXAM =================
router.post('/submit', auth, async (req, res) => {
  try {

    const { examId, answers } = req.body;

    const questions = await Question.find({ examId });

    let score = 0;
    let totalMarks = 0;

    const evaluatedAnswers = answers.map(ans => {
      const q = questions.find(q => q._id.toString() === ans.questionId);

      let isCorrect = false;

      if (q) {
        totalMarks += q.marks || 1;

        if (q.answer === ans.selectedOption) {
          score += q.marks || 1;
          isCorrect = true;
        } else {
          score -= q.negativeMarks || 0;
        }
      }

      return {
        questionId: ans.questionId,
        selectedOption: ans.selectedOption,
        isCorrect
      };
    });

    const percentage = totalMarks > 0 ? (score / totalMarks) * 100 : 0;

    await Result.create({
      userId: req.user.id,
      examId,
      answers: evaluatedAnswers,
      score,
      totalMarks,
      percentage
    });

    res.json({
      msg: 'Exam submitted',
      score,
      totalMarks,
      percentage
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'Error submitting exam' });
  }
});

module.exports = router;