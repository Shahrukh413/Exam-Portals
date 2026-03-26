const mongoose = require('mongoose');

const schema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  category: {
    type: String,
    default: 'General'
  },

  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'easy'
  },

  duration: {
    type: Number,
    default: 60   // ✅ only one duration
  },

  totalQuestions: {
    type: Number,
    default: 0
  },

  // 🔥 VERY IMPORTANT (ADD THIS)
  questions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question'
    }
  ],

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  scheduledAt: {
    type: Date
  }

}, { timestamps: true });

module.exports = mongoose.model('Exam', schema);