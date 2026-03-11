import Resume from '../models/Resume.js';

// @desc    Upload resume and get ATS score
// @route   POST /api/resume/upload
// @access  Public (Can be protected with JWT)
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // Usually, you'd extract text from the PDF/Word doc here using pdf-parse or mammoth
    // And then pass that text to Gemini/OpenAI for real ATS suggestions.
    // For now, we will simulate the AI resume processing logic.

    const simulatedAtsScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60; // Random score between 60-95
    const suggestions = [];

    if (simulatedAtsScore < 70) {
      suggestions.push("Lacking quantifiable metrics in experience section.");
      suggestions.push("Missing strong action verbs (e.g., 'Implemented', 'Led').");
      suggestions.push("Consider formatting your skills section more clearly.");
    } else if (simulatedAtsScore < 85) {
      suggestions.push("Good foundation, but add links to GitHub or live projects.");
      suggestions.push("Optimize keywords to better match the target job description.");
    } else {
      suggestions.push("Excellent formatting and strong keywords.");
      suggestions.push("Ready for most ATS applications.");
    }

    // We can simulate a studentId for now or let the frontend pass it.
    const studentId = req.body.studentId || null; 
    
    // Create resume record in database
    const newResume = await Resume.create({
      studentId: studentId,
      fileUrl: `/uploads/${req.file.filename}`,
      atsScore: simulatedAtsScore,
      suggestions: suggestions,
    });

    res.status(201).json({
      message: 'Resume analyzed successfully',
      resume: newResume
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
