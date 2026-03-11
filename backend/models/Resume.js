import mongoose from 'mongoose';

const ResumeSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  fileUrl: {
    type: String,
    required: true,
  },
  atsScore: {
    type: Number,
    min: 0,
    max: 100
  },
  suggestions: [{
    type: String
  }]
}, {
  timestamps: true
});

const Resume = mongoose.model('Resume', ResumeSchema);

export default Resume;
