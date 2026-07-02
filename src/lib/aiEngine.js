// Simulated AI Engine for SEM SCHOLARS SKILLS
// Performs JD vs Resume skills matching, study roadmap planning, chat responses, and basic post moderation.

const TECH_KEYWORDS = [
  'Arrays', 'Two Pointer', 'Sliding Window', 'Linked List', 'Stack', 'Queue', 'Recursion',
  'Binary Search', 'Trees', 'Graphs', 'Dynamic Programming', 'Greedy Algorithms',
  'SQL', 'Normalization', 'Indexing', 'NoSQL', 'MongoDB', 'Redis', 'DBMS',
  'React', 'Node.js', 'Express', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js',
  'Git', 'Docker', 'Kubernetes', 'AWS', 'Python', 'Java', 'C++', 'System Design'
];

export const aiEngine = {
  // 1. Matches Resume vs. JD and returns matching/missing skills + roadmap
  matchResumeAndJd(resumeText, jdText, daysRemaining) {
    const resume = (resumeText || '').toLowerCase();
    const jd = (jdText || '').toLowerCase();
    const days = parseInt(daysRemaining) || 7;

    const matched = [];
    const unmatched = [];

    TECH_KEYWORDS.forEach(skill => {
      const skillLower = skill.toLowerCase();
      const inJd = jd.includes(skillLower);
      const inResume = resume.includes(skillLower);

      if (inJd) {
        if (inResume) {
          matched.push(skill);
        } else {
          unmatched.push(skill);
        }
      }
    });

    // If JD is empty or has no matches, populate some dummy values for demo purposes
    if (unmatched.length === 0 && matched.length === 0) {
      unmatched.push('Dynamic Programming', 'System Design', 'Indexing');
      matched.push('React', 'JavaScript', 'SQL');
    }

    // Generate day-by-day roadmap based on unmatched skills and remaining days
    const roadmap = [];
    const totalDays = Math.min(Math.max(days, 1), 30); // limit to 1-30 days for clarity
    
    // Distribute skills over the days
    const skillsToStudy = unmatched.length > 0 ? unmatched : ['General Prep', 'Mock Interviews'];

    for (let day = 1; day <= totalDays; day++) {
      let task = '';
      if (day === totalDays) {
        task = 'Final review of matched skills and complete a full length mock interview.';
      } else if (day === totalDays - 1) {
        task = 'Review core technical subjects (DBMS, OS) and solve mock questions.';
      } else {
        // Distribute remaining skills
        const skillIdx = (day - 1) % skillsToStudy.length;
        const currentSkill = skillsToStudy[skillIdx];
        task = `Deep dive into: ${currentSkill}. Read resources, solve 3 Medium problems, and explain the concepts to a peer.`;
      }

      roadmap.push({
        day: day,
        title: `Day ${day} Preparation`,
        task: task,
        completed: false
      });
    }

    return {
      matchedSkills: matched,
      unmatchedSkills: unmatched,
      roadmap: roadmap
    };
  },

  // 2. Chatbot Mentor for student questions
  askMentor(message, studentSkills = {}) {
    const msg = message.toLowerCase();
    
    if (msg.includes('dsa') || msg.includes('algorithm') || msg.includes('structure')) {
      const dsaProgress = studentSkills['DSA'] || 0;
      if (dsaProgress < 50) {
        return `Your DSA progress is currently at ${dsaProgress}%. I suggest focusing heavily on linear structures: Arrays, Two-pointers, and Linked Lists. Solve 5 problems on these topics daily before moving to Trees and Graphs.`;
      } else {
        return `Your DSA progress is strong at ${dsaProgress}%. To take it to the next level, start practicing Dynamic Programming and Graph traversals (BFS/DFS). Also, try competing in weekly contest challenges to build speed.`;
      }
    }

    if (msg.includes('dbms') || msg.includes('sql') || msg.includes('database')) {
      const dbmsProgress = studentSkills['DBMS'] || 0;
      return `For DBMS (currently at ${dbmsProgress}%), the core areas interviews focus on are Normalization (1NF, 2NF, 3NF, BCNF), indexing mechanisms (B-Trees / Hash indexing), and ACID properties. I recommend building a custom relational design schema to test these concepts.`;
    }

    if (msg.includes('resume') || msg.includes('interview') || msg.includes('jd')) {
      return `Preparing for an interview? Try using our JD & Resume Skill Matcher in the tab on the right! Paste the job posting and your resume, set your deadline, and I will outline your exact study timetable.`;
    }

    if (msg.includes('project') || msg.includes('development') || msg.includes('web')) {
      return `Web development requires hands-on experience. Focus on building 1 end-to-end full stack project rather than multiple simple sites. Implement proper authentication, API routers, database queries, and deploy it to a public cloud provider.`;
    }

    return `Interesting question! Let's tailor your preparation. Tell me more about your immediate goal: are you gearing up for a placement drive, learning a new framework, or practicing coding challenges?`;
  },

  // 3. Toxicity / Spam checker for content moderation
  checkContent(text) {
    const lowerText = (text || '').toLowerCase();
    const toxicKeywords = ['cheat', 'hack', 'fuck', 'shit', 'scam', 'abuse', 'buy solutions', 'spam link'];
    
    const matched = toxicKeywords.filter(word => lowerText.includes(word));
    return {
      isSafe: matched.length === 0,
      flaggedWords: matched,
      score: matched.length > 0 ? 0.9 : 0.0 // higher is more toxic
    };
  }
};
