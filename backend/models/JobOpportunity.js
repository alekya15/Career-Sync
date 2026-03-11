import mongoose from 'mongoose';

const JobOpportunitySchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  requiredSkills: [{
    type: String,
  }],
  matchPercentage: {
    type: Number,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

const JobOpportunity = mongoose.model('JobOpportunity', JobOpportunitySchema);

export default JobOpportunity;
