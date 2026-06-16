import { CourseResource } from "../types";

export const learningResources: CourseResource[] = [
  // Mathematics
  {
    id: "m1",
    title: "Linear Algebra & Calculus Videos",
    category: "Math",
    provider: "3Blue1Brown (YouTube)",
    url: "https://www.youtube.com/@3blue1brown",
    description: "Incredibly intuitive, visual animations explaining vectors, matrices, gradients, and eigenvalues.",
    isFree: true
  },
  {
    id: "m2",
    title: "Engineering Mathematics",
    category: "Math",
    provider: "Gajendra Purohit (YouTube)",
    url: "https://www.youtube.com/@GP sir",
    description: "Excellent step-by-step topic discussions optimized for Indian university and polytechnic syllabi details.",
    isFree: true
  },
  {
    id: "m3",
    title: "Discrete Mathematics Playlist",
    category: "Math",
    provider: "Neso Academy (YouTube)",
    url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRhqJPDXcvYlLfXPh37L89g3",
    description: "Clear and highly structured modules covering sets, logic, propositions, relations, and combinatorics.",
    isFree: true
  },

  // Python
  {
    id: "p1",
    title: "Python Programming Beginner Course",
    category: "Python",
    provider: "freeCodeCamp (YouTube)",
    url: "https://www.youtube.com/watch?v=rfscVS0vtbw",
    description: "A comprehensive 4-hour absolute beginner crash course introducing standard syntax and modules.",
    isFree: true
  },
  {
    id: "p2",
    title: "Python OOP & Core Concepts",
    category: "Python",
    provider: "Corey Schafer (YouTube)",
    url: "https://www.youtube.com/@coreyms",
    description: "The gold standard for learning Object-Oriented programming, decorator properties, and complex scopes.",
    isFree: true
  },
  {
    id: "p3",
    title: "Interactive Coding Assignments",
    category: "Python",
    provider: "HackerRank (Website)",
    url: "https://www.hackerrank.com/domains/python",
    description: "Great starting platform to practice syntax constraints and build problem-solving muscle memory.",
    isFree: true
  },

  // DSA
  {
    id: "d1",
    title: "Data Structures & Algorithms Course",
    category: "DSA",
    provider: "Abdul Bari (YouTube)",
    url: "https://www.youtube.com/@abdul_bari",
    description: "Famous for breaking down master theorems, tree traversals, recurrences, and complex sorting logically.",
    isFree: true
  },
  {
    id: "d2",
    title: "Algorithms & Structure Modules",
    category: "DSA",
    provider: "GeeksforGeeks (Website)",
    url: "https://www.geeksforgeeks.org/data-structures/",
    description: "Highly structural written syllabus containing visual animations, custom snippets, and direct quiz tests.",
    isFree: true
  },
  {
    id: "d3",
    title: "Tech Interview Coding Practice",
    category: "DSA",
    provider: "LeetCode (Website)",
    url: "https://leetcode.com/",
    description: "The primary coding dashboard to solve algorithms of various difficulties to brace for software interviews.",
    isFree: true
  },

  // AI & ML
  {
    id: "a1",
    title: "Machine Learning Specialization",
    category: "AI/ML",
    provider: "Andrew Ng / Stanford (YouTube)",
    url: "https://www.youtube.com/playlist?list=PLkDaE6sC76KbX1IEonGZclg9VzK9gK9Gg",
    description: "The world's most popular primer on classic regression, neural structures, clustering, and optimization.",
    isFree: true
  },
  {
    id: "a2",
    title: "StatQuest Machine Learning Basics",
    category: "AI/ML",
    provider: "Joshua Starmer (YouTube)",
    url: "https://www.youtube.com/@statquest",
    description: "Fun, highly conceptual videos on Decision Trees, Naive Bayes, PCA, SVMs, and neural systems.",
    isFree: true
  },
  {
    id: "a3",
    title: "Kaggle Hands-On Tutorials",
    category: "AI/ML",
    provider: "Kaggle (Website)",
    url: "https://www.kaggle.com/learn",
    description: "Interactive browser-based notebooks teaching data pre-cleaning, Pandas, SciKit Learn, and neural networks.",
    isFree: true
  },

  // Aptitude
  {
    id: "ap1",
    title: "Quantitative & Logical Aptitude",
    category: "Aptitude",
    provider: "IndiaBIX (Website)",
    url: "https://www.indiabix.com/",
    description: "Fantastic depository of thousands of free solved quantitative aptitude, verbal, and logical questions.",
    isFree: true
  },
  {
    id: "ap2",
    title: "Quantitative Aptitude Videos",
    category: "Aptitude",
    provider: "Feel Free to Learn (YouTube)",
    url: "https://www.youtube.com/@FeelFreetoLearn",
    description: "Tricks and shortcuts for solving time-speed-distance, mixtures, work, and syllogisms efficiently.",
    isFree: true
  },

  // GATE Prep
  {
    id: "g1",
    title: "GATE Computer Science / CS lectures",
    category: "GATE Prep",
    provider: "Gate Smashers (YouTube)",
    url: "https://www.youtube.com/@GateSmashers",
    description: "The absolute best crash course lectures for DBMS, Operating Systems, Computer Networks, and TOC.",
    isFree: true
  },
  {
    id: "g2",
    title: "Official Previous GATE Papers",
    category: "GATE Prep",
    provider: "GATE IIT Kharagpur/IISC (Official)",
    url: "https://gate.iitkgp.ac.in/",
    description: "Direct PDF documents of actual past gate exams representing exact formulas and syllabus difficulties.",
    isFree: true
  },
  {
    id: "g3",
    title: "Kreatryx GATE General Aptitude",
    category: "GATE Prep",
    provider: "Kreatryx (YouTube)",
    url: "https://www.youtube.com/@GATEAspirants",
    description: "Focused sessions on engineering math formulas, shortcuts, and high-yield scoring units.",
    isFree: true
  },

  // Web Dev
  {
    id: "w1",
    title: "The Odin Project Curriculum",
    category: "Web Dev",
    provider: "The Odin Project (Website)",
    url: "https://www.theodinproject.com/",
    description: "Free, structured, community-driven path for full-stack JavaScript, React, and Git source management.",
    isFree: true
  },
  {
    id: "w2",
    title: "Full Stack Web Developer Path",
    category: "Web Dev",
    provider: "freeCodeCamp (Website)",
    url: "https://www.freecodecamp.org/",
    description: "Self-paced coding modules with direct interactive sandboxes for HTML/CSS, React, and Node servers.",
    isFree: true
  }
];
