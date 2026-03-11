// @desc    Calculate placement readiness score
// @route   POST /api/student/readiness
// @access  Public (Can be protected with JWT later)
export const calculateReadiness = async (req, res) => {
  try {
    const { skills, projectExperience, codingComfort } = req.body;

    // Simple Scoring Logic (can be replaced with actual AI/Gemini integration later if desired)
    let score = 0;
    let skillGaps = [];
    let recommendedSkills = [];

    // 1. Analyze Skills (Max 40 points)
    const essentialSkills = ['javascript', 'react', 'node', 'python', 'java', 'c++', 'sql', 'dsa'];
    const userSkills = skills ? skills.map(s => s.toLowerCase()) : [];
    
    let matchedSkills = 0;
    userSkills.forEach(skill => {
      if (essentialSkills.includes(skill)) matchedSkills++;
    });

    score += Math.min(40, matchedSkills * 10);

    // Identify Gaps
    essentialSkills.forEach(skill => {
      if (!userSkills.includes(skill) && skillGaps.length < 3) {
        skillGaps.push(skill);
      }
    });

    // 2. Analyze Project Experience (Max 30 points)
    // Assuming projectExperience is a number of projects or a string describing them
    const projectCount = parseInt(projectExperience) || 0;
    score += Math.min(30, projectCount * 10);
    
    if (projectCount < 2) {
      recommendedSkills.push("Build more full-stack projects");
    }

    // 3. Analyze Coding Comfort (Max 30 points)
    // Assuming codingComfort is a scale 1-10
    const comfortLevel = parseInt(codingComfort) || 0;
    score += Math.min(30, comfortLevel * 3);

    if (comfortLevel < 7) {
      recommendedSkills.push("Practice Daily DSA on LeetCode/HackerRank");
    }

    if (skillGaps.length > 0) {
      recommendedSkills.push(`Learn basic ${skillGaps[0]}`);
    }

    // Cap at 100
    const finalScore = Math.min(100, Math.max(0, score));

    res.json({
      readinessScore: finalScore,
      skillGaps: skillGaps,
      recommendedSkills: recommendedSkills
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get student skills profile
// @route   GET /api/student/skills
// @access  Public (Can be protected with JWT later)
import Student from '../models/Student.js';

export const getStudentSkills = async (req, res) => {
  try {
    const { email } = req.query; // Assuming email is passed for now since JWT isn't strictly enforced on dashboard fetch

    if (!email) {
       return res.status(400).json({ message: 'Email is required to fetch skills' });
    }

    const student = await Student.findOne({ email });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Default categories for unstructured skills to map to the UI's expected format
    const formattedSkills = student.skills.map((skillName, index) => {
       let category = 'Programming';
       const nameLower = skillName.toLowerCase();
       if (nameLower.includes('react') || nameLower.includes('html') || nameLower.includes('web')) category = 'Web Development';
       if (nameLower.includes('sql') || nameLower.includes('mongo') || nameLower.includes('database')) category = 'Database';
       if (nameLower.includes('machine learning') || nameLower.includes('ai')) category = 'AI/ML';
       if (nameLower.includes('data structure') || nameLower.includes('algorithm')) category = 'Core CS';

       return {
         id: `db-${index}`,
         name: skillName,
         level: 50, // Default passing level for newly extracted resume skills
         category: category
       };
    });

    res.json({
      skills: formattedSkills,
      readinessScore: student.readinessScore || 0
    });

  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch student skills', error: error.message });
  }
};
