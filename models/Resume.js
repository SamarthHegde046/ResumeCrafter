const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    default: 'My Resume'
  },
  resumeData: {
    personal: {
      name: String,
      email: String,
      phone: String,
      linkedin: String
    },
    summary: String,
    education: [{
      degree: String,
      institution: String,
      year: String,
      cgpa: String
    }],
    skills: {
      technical: [String],
      functional: [String]
    },
    experience: [{
      title: String,
      company: String,
      duration: String,
      bullets: [String]
    }],
    projects: [{
      name: String,
      tech: String,
      bullets: [String]
    }],
    achievements: [String]
  },
  template: {
    type: String,
    default: 'classic'
  },
  version: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Resume', ResumeSchema);