import React, { useState, useEffect, useRef } from "react";
import { 
  BookOpen, 
  CheckCircle, 
  Circle, 
  Clock, 
  MessageSquare, 
  Award, 
  Flame, 
  HelpCircle, 
  Search, 
  ExternalLink, 
  RefreshCw, 
  Send, 
  ShieldAlert, 
  Info, 
  Settings, 
  Lightbulb, 
  Calendar, 
  ChevronRight, 
  Layers, 
  Filter, 
  BookMarked, 
  CheckSquare, 
  AlertCircle,
  FileText,
  Play,
  RotateCcw,
  Zap,
  GraduationCap
} from "lucide-react";

import { initialRoadmapData } from "./data/roadmapData";
import { learningResources } from "./data/resourceData";
import { MonthPlan, StudyBlock, QuizQuestion, MentorMessage } from "./types";

// Standard daily study blocks for typical 6-hour rigorous routine
const NORMAL_STUDY_BLOCKS: StudyBlock[] = [
  {
    id: "ns1",
    name: "Mathematics Foundation",
    durationMinutes: 90,
    description: "Discrete Maths, Linear Algebra, Probability distributions. Work through proofs and solve at least 5 standard problems.",
    icon: "layers",
    subject: "math"
  },
  {
    id: "break1",
    name: "Brain Reset Break",
    durationMinutes: 15,
    description: "Walk away from screen, hydrate, perform light stretching exercises.",
    icon: "coffee",
    subject: "break"
  },
  {
    id: "ns2",
    name: "Python Coding & DSA",
    durationMinutes: 90,
    description: "Data Structures implementation, dry-run algorithms, solve 2 classic OOP or recursion tasks in IDE.",
    icon: "code",
    subject: "python_dsa"
  },
  {
    id: "break2",
    name: "Mindful Lunch/Dinner Break",
    durationMinutes: 30,
    description: "Healthy meal, disconnect from chat forums and visual inputs.",
    icon: "utensils",
    subject: "break"
  },
  {
    id: "ns3",
    name: "AI/ML core Fundamentals",
    durationMinutes: 90,
    description: "Read statistical theory of models, configure training loops in PyTorch, plot distributions on Jupyter.",
    icon: "cpu",
    subject: "ai_ml"
  },
  {
    id: "break3",
    name: "Quick Recharge Stretch",
    durationMinutes: 15,
    description: "Step outdoors or look out the window to reduce optical physical strain.",
    icon: "battery",
    subject: "break"
  },
  {
    id: "ns4",
    name: "Aptitude Drills & GATE prep",
    durationMinutes: 90,
    description: "Solve 10 Quantitative Aptitude MCQs, solve previous GATE Computer Science papers (DBMS, OS, or Networks).",
    icon: "award",
    subject: "aptitude_gate"
  },
  {
    id: "ns5",
    name: "Daily Reflection & Active Recall",
    durationMinutes: 30,
    description: "Close all textbooks. Write a 5-bullet summary from memory on what you learned today. Map tomorrow's targets.",
    icon: "edit",
    subject: "revision"
  }
];

// Scaled down schedule for busy periods or semester exams
const EXAM_STUDY_BLOCKS: StudyBlock[] = [
  {
    id: "es1",
    name: "College Semester Focus",
    durationMinutes: 90,
    description: "Review academic exam folders, rewrite key answers, address core polytechnic syllabi details.",
    icon: "book",
    subject: "revision"
  },
  {
    id: "ebreak1",
    name: "Formula Flush Break",
    durationMinutes: 10,
    description: "Close eyes, relax, prepare for quick math transition.",
    icon: "coffee",
    subject: "break"
  },
  {
    id: "es2",
    name: "Critical Formula Maintenance",
    durationMinutes: 60,
    description: "Keep contact with competitive concepts. Write down 5 formulas of Math or Automata / DBMS.",
    icon: "award",
    subject: "math"
  },
  {
    id: "ebreak2",
    name: "Water Intake Break",
    durationMinutes: 10,
    description: "Keep circulation active.",
    icon: "battery",
    subject: "break"
  },
  {
    id: "es3",
    name: "Fast Mock Recall Quiz",
    durationMinutes: 30,
    description: "Take a rapid 5-question mock test of aptitude or AI metrics from our simulator.",
    icon: "zap",
    subject: "aptitude_gate"
  }
];

export default function App() {
  // State for persistent roadmap
  const [roadmap, setRoadmap] = useState<MonthPlan[]>(() => {
    const saved = localStorage.getItem("planner_roadmap");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved roadmap", e);
      }
    }
    return initialRoadmapData;
  });

  // State for selected month
  const [selectedMonthId, setSelectedMonthId] = useState<number>(1);
  const selectedMonth = roadmap.find(m => m.id === selectedMonthId) || roadmap[0];

  // College Balance Exam Mode
  const [isExamMode, setIsExamMode] = useState<boolean>(() => {
    return localStorage.getItem("planner_exam_mode") === "true";
  });

  // State for AI Mentor Chat
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<MentorMessage[]>(() => {
    const saved = localStorage.getItem("planner_chat_history_v2");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "sys-init",
        role: "model",
        text: "Greetings! I am Dr. Athena, your Academic Mentor and Study Companion. I can help explain high-weightage GATE topics, resolve Python bugs, design machine learning algorithms from scratch, or create tailored schedules to manage your upcoming web development projects. How can I facilitate your studies today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // State for Quiz Engine
  const [quizSubject, setQuizSubject] = useState<string>("Mathematics & Foundations");
  const [quizLevel, setQuizLevel] = useState<string>("Beginner Core");
  const [isQuizGenerating, setIsQuizGenerating] = useState<boolean>(false);
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<QuizQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizMessage, setQuizMessage] = useState<string | null>(null);

  // Resource Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("All");

  // Streak tracker
  const [userStreak, setUserStreak] = useState<number>(() => {
    const saved = localStorage.getItem("planner_streak_days");
    return saved ? parseInt(saved, 10) : 5; // Default starts at 5 to encourage them
  });

  // Pomodoro Timer Widget
  const [timerMinutes, setTimerMinutes] = useState<number>(25);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerMode, setTimerMode] = useState<"Focus" | "Break">("Focus");
  const [timerDuration, setTimerDuration] = useState<number>(25); // Target duration
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Chat window scroll ref
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Status state of API connection
  const [apiIsAvailable, setApiIsAvailable] = useState<boolean>(true);
  const [checkingApi, setCheckingApi] = useState<boolean>(true);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("planner_roadmap", JSON.stringify(roadmap));
  }, [roadmap]);

  useEffect(() => {
    localStorage.setItem("planner_exam_mode", String(isExamMode));
  }, [isExamMode]);

  useEffect(() => {
    localStorage.setItem("planner_chat_history_v2", JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem("planner_streak_days", String(userStreak));
  }, [userStreak]);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  // Check backend server connection
  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch("/api/health");
        const data = await res.json();
        setApiIsAvailable(data.apiKeyConfigured);
      } catch (err) {
        console.error("API check failed:", err);
        setApiIsAvailable(false);
      } finally {
        setCheckingApi(false);
      }
    }
    checkHealth();
  }, []);

  // Pomodoro Timer logic
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds(prev => prev - 1);
        } else if (timerSeconds === 0) {
          if (timerMinutes > 0) {
            setTimerMinutes(prev => prev - 1);
            setTimerSeconds(59);
          } else {
            // Timer finished
            clearInterval(timerRef.current!);
            setIsTimerRunning(false);
            if (timerMode === "Focus") {
              alert("Focus session complete! Take a relaxing break.");
              setTimerMode("Break");
              setTimerMinutes(5);
              setTimerDuration(5);
            } else {
              alert("Break complete! Ready to lock back in?");
              setTimerMode("Focus");
              setTimerMinutes(25);
              setTimerDuration(25);
            }
            setTimerSeconds(0);
          }
        }
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, timerMinutes, timerSeconds, timerMode]);

  // Toggle local weekly goal
  const handleToggleGoal = (monthId: number, weekIndex: number) => {
    setRoadmap(prev => prev.map(m => {
      if (m.id === monthId) {
        const updatedGoals = [...m.weeklyGoals];
        updatedGoals[weekIndex] = {
          ...updatedGoals[weekIndex],
          completed: !updatedGoals[weekIndex].completed
        };
        // Auto check if all are completed, but allow manual Month completed state
        return {
          ...m,
          weeklyGoals: updatedGoals
        };
      }
      return m;
    }));
  };

  // Toggle whole month completed
  const handleToggleMonthComplete = (monthId: number) => {
    setRoadmap(prev => prev.map(m => {
      if (m.id === monthId) {
        return { ...m, completed: !m.completed };
      }
      return m;
    }));
  };

  // Save specific notes for month
  const handleUpdateNotes = (monthId: number, text: string) => {
    setRoadmap(prev => prev.map(m => {
      if (m.id === monthId) {
        return { ...m, notes: text };
      }
      return m;
    }));
  };

  // Increment today's streak
  const handleIncrementStreak = () => {
    setUserStreak(prev => prev + 1);
  };

  // Reset progress data
  const handleResetProgress = () => {
    if (confirm("Are you sure you want to restore default goals and reset notes? Your ChatGPT history and completed checkboxes will be reverted.")) {
      setRoadmap(initialRoadmapData);
      setChatMessages([
        {
          id: "sys-init",
          role: "model",
          text: "System refreshed. I've reset the study curriculum to Month 1. How can I help you construct your academic goals today?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setUserStreak(5);
      setIsExamMode(false);
      localStorage.removeItem("planner_roadmap");
      localStorage.setItem("planner_streak_days", "5");
      localStorage.setItem("planner_exam_mode", "false");
    }
  };

  // Handle sending message to Dr. Athena AI Mentor
  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = customMessage || chatInput;
    if (!textToSend.trim()) return;

    // Add user message
    const newMessage: MentorMessage = {
      id: "msg-" + Date.now(),
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMessage]);
    if (!customMessage) setChatInput("");
    setIsChatLoading(true);

    try {
      // Keep only last 8 messages as context history to limit API token overhead
      const formattedHistory = chatMessages.slice(-8).map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/mentor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: formattedHistory
        })
      });

      if (!response.ok) {
        throw new Error("Failed to contact the backend service.");
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, {
        id: "msg-reply-" + Date.now(),
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err: any) {
      console.error(err);
      // Fallback response with beautiful mentoring details if API key is not yet configured offline
      const offlineWarning = !apiIsAvailable 
        ? "*(Dr. Athena's Live Engine is in Sandbox mode because your GEMINI_API_KEY is not defined in the AI Studio Secrets menu yet!)* "
        : "*(Connection glitch)* ";
      
      let fallbackText = offlineWarning + "Let me share some critical study guidance for you on that. When diving into AI/ML, focus intensely on Mathematics foundations first: Vectors, gradient matrices, and joint probability variables are foundational. For your academic balance, structure your university calendar and create a 2-hour daily cheat-sheet block of formulas.";
      
      if (textToSend.toLowerCase().includes("exam") || textToSend.toLowerCase().includes("balance") || textToSend.toLowerCase().includes("semester")) {
        fallbackText = offlineWarning + "To successfully balance Semester Exams, swap your typical rigorous 6-hour plan for our **High-Yield Exam Mode (2.5 Hour schedule)**. It limits external scope and guarantees you spend 90 minutes purely on your polytechnic syllabus, 60 minutes writing out active-recall formulas, and 30 minutes on rapid aptitude quizzes. Rest assured, maintaining active formula recall for just 1 hour daily protects your competitive exam foundations perfectly!";
      } else if (textToSend.toLowerCase().includes("python") || textToSend.toLowerCase().includes("oops")) {
        fallbackText = offlineWarning + "In Python, mastering OOP is critical. Ensure you practice declaring **Classes**, configuring **Inheritance hierarchies** to recycle code, and applying **Polymorphism** using custom magic methods (like `__repr__` and `__str__`). Combine this with Python's basic `collections` module to write fast Stacks and Queues for your programming modules.";
      } else if (textToSend.toLowerCase().includes("bayes") || textToSend.toLowerCase().includes("probability")) {
        fallbackText = offlineWarning + "Bayes Theorem calculates conditional hypothesis: P(A|B) = [ P(B|A) * P(A) ] / P(B). In Machine Learning, we leverage this in **Naive Bayes Classifiers** to calculate text spam probability based on individual word frequencies, under the simplifying (naive) assumption that word presence is independent of each other!";
      }

      setChatMessages(prev => [...prev, {
        id: "msg-reply-" + Date.now(),
        role: "model",
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Generate Interactive Mock Concept Quiz
  const handleTriggerQuiz = async () => {
    setIsQuizGenerating(true);
    setQuizSubmitted(false);
    setSelectedAnswers({});
    setQuizMessage(null);

    try {
      const response = await fetch("/api/mentor/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: quizSubject,
          level: quizLevel
        })
      });

      if (!response.ok) {
        throw new Error("Unable to create custom quiz parameters.");
      }

      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        setActiveQuizQuestions(data.questions);
      } else {
        throw new Error("Empty list returned.");
      }
    } catch (err) {
      console.error(err);
      // Fallback offline high-quality practice quiz if server is keyless
      const fallbackQuestions: QuizQuestion[] = [
        {
          question: "For a dataset with massive features, if model precision is 1.0 but recall is 0.10, what is happening to our predictions?",
          options: [
            "We predict true positive elegantly, but miss 90% of actual positive values.",
            "We have classified everything as positive, causing massive false alarms.",
            "The model is predicting perfectly without any margin for failure.",
            "The model has zero true positives and massive true negatives."
          ],
          correctIndex: 0,
          explanation: "High precision (1.0) means everything predicted positive was actually positive (no false negatives are penalizing precision directly). Extremely low recall (0.1) signifies we only detected 10% of total actual positive items, omitting the other 90% completely!"
        },
        {
          question: "Which data structure is critical for performing Breadth-First Search (BFS) over graphical structures?",
          options: [
            "LIFO Stack",
            "FIFO Queue",
            "Binary Search Tree",
            "Hash Map Table with linear probing"
          ],
          correctIndex: 1,
          explanation: "BFS is a level-order traversal requiring we check immediate neighbors completely before deep levels. A FIFO Queue ensures nodes are visited in the absolute chronological order they were discovered."
        },
        {
          question: "If P(A) = 0.4, P(B) = 0.5, and A & B are independent random events, what is P(A ∩ B)?",
          options: [
            "0.90",
            "0.10",
            "0.20",
            "0.45"
          ],
          correctIndex: 2,
          explanation: "For completely independent events, the probability of union intersection is the simple multiplication of their individual probabilities: P(A) * P(B) = 0.4 * 0.5 = 0.20."
        },
        {
          question: "What is the primary worst-case time complexity of retrieving an item from a balanced Hash Map with minimal collisions?",
          options: [
            "O(log N)",
            "O(N)",
            "O(1)",
            "O(N log N)"
          ],
          correctIndex: 2,
          explanation: "A balanced hash map uses cryptographic hashing functions to calculate direct lookup indices directly, securing O(1) constant search time. (In extreme collusive failure, it can degenerate to O(N))."
        },
        {
          question: "In Propositional logic, under which binary truth condition will P → Q evaluates strictly to FALSE?",
          options: [
            "P is True, and Q is True",
            "P is False, and Q is True",
            "P is True, and Q is False",
            "P is False, and Q is False"
          ],
          correctIndex: 2,
          explanation: "An implication P → Q asserts 'If P is true, then Q is bound to be true'. It only breaks (evaluates to False) when the premise P actually transpires as True, but the consequence Q turns out False."
        }
      ];
      setActiveQuizQuestions(fallbackQuestions);
      setQuizMessage("✨ Loaded High-Yield Syllabus Review Questions. Set up your GEMINI_API_KEY in secrets to query endless dynamic subject questions!");
    } finally {
      setIsQuizGenerating(false);
    }
  };

  // Select option in quiz
  const handleSelectQuizOption = (questionIdx: number, optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIdx]: optionIdx
    }));
  };

  // Submit and grade quiz
  const handleSubmitQuiz = () => {
    if (activeQuizQuestions.length === 0) return;
    setQuizSubmitted(true);
    let score = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score++;
      }
    });

    if (score === activeQuizQuestions.length) {
      setUserStreak(prev => prev + 1); // Reward correct quiz streak!
      setQuizMessage(`🌟 Masterful Score: ${score}/${activeQuizQuestions.length}! You earned +1 Day to your academic commitment streak! Read the explanations below to solidify your understanding.`);
    } else {
      setQuizMessage(`Review Results: Scored ${score}/${activeQuizQuestions.length}. Review the explanations below to turn mistakes into powerful skills!`);
    }
  };

  // Timer configuration actions
  const startTimer = () => setIsTimerRunning(true);
  const pauseTimer = () => setIsTimerRunning(false);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerMinutes(timerMode === "Focus" ? 25 : 5);
    setTimerSeconds(0);
  };

  // Filter resources
  const filteredResources = learningResources.filter(res => {
    const matchesSearch = 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategoryFilter === "All" || res.category === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Calculate current month's completion percentage
  const calculatedMonthProgress = selectedMonth.weeklyGoals.length > 0 
    ? Math.round((selectedMonth.weeklyGoals.filter(g => g.completed).length / selectedMonth.weeklyGoals.length) * 100)
    : 0;

  // Render current selected study block set
  const activeStudyBlocks = isExamMode ? EXAM_STUDY_BLOCKS : NORMAL_STUDY_BLOCKS;
  const totalStudyMinutes = activeStudyBlocks.reduce((acc, b) => acc + (b.subject !== "break" ? b.durationMinutes : 0), 0);

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans antialiased" id="root-dashboard">
      
      {/* HEADER SECTION */}
      <header className="border-b border-[#21262d] bg-[#161b22] px-6 py-4 sticky top-0 z-50 shadow-md" id="header-bar">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2.5 rounded-xl shadow-lg shadow-emerald-950/40 text-[#0d1117]" id="logo-icon-box">
              <GraduationCap className="h-6 w-6 stroke-[2.5]" id="logo-icon" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2" id="app-title">
                Academic Mentor & Study Planner
                <span className="text-xs bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full font-medium border border-emerald-500/30">
                  Diploma Portfolio Pro
                </span>
              </h1>
              <p className="text-xs text-[#8b949e]">Your 12-Month roadmap to Software Engineering, AI/ML expertise, and GATE Qualification</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            
            {/* Streak Counter */}
            <div 
              onClick={handleIncrementStreak}
              className="bg-[#21262d] hover:bg-[#30363d] cursor-pointer transition border border-[#30363d] px-3.5 py-1.5 rounded-lg flex items-center gap-2 text-[#ff983e] font-semibold"
              title="Click to manually award a day for completed sessions!"
              id="streak-button"
            >
              <Flame className="h-4 w-4 fill-current animate-pulse text-amber-500" />
              <span>{userStreak} Day Streak</span>
            </div>

            {/* Exam Mode Toggle Button */}
            <div className="flex items-center gap-2 bg-[#21262d] border border-[#30363d] p-1 rounded-lg" id="mode-selector">
              <button
                onClick={() => setIsExamMode(false)}
                className={`px-3 py-1 rounded text-xs transition font-medium ${!isExamMode ? "bg-emerald-500 text-[#0d1117] font-semibold" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
                id="normal-mode-btn"
              >
                Normal Routine (6H)
              </button>
              <button
                onClick={() => setIsExamMode(true)}
                className={`px-3 py-1 rounded text-xs transition font-medium flex items-center gap-1 ${isExamMode ? "bg-amber-500 text-[#0d1117] font-semibold animate-pulse" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
                id="exam-mode-btn"
                title="Reduces standard study time and centers college exam priorities"
              >
                <Zap className="h-3 w-3" />
                Exam Mode
              </button>
            </div>

            {/* Reset Stats */}
            <button 
              onClick={handleResetProgress}
              className="text-[#8b949e] hover:text-rose-400 p-2 rounded transition hover:bg-rose-950/20"
              title="Reset all monthly progress parameters"
              id="reset-dashboard-btn"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

        </div>
      </header>

      {/* API KEY WARNING BANNER FOR USER TRUST */}
      {!checkingApi && !apiIsAvailable && (
        <div className="bg-gradient-to-r from-amber-950/40 to-yellow-950/20 border-b border-amber-500/20 px-6 py-2 text-center text-xs text-amber-300 flex items-center justify-center gap-2" id="key-warning">
          <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0" />
          <span>No <strong>GEMINI_API_KEY</strong> detected in workspace settings. Chat & Quiz responses are initialized in simulation mode. Configure it under your <strong>AI Studio Secrets panel</strong> for custom dynamic answers!</span>
          <div className="px-2 py-0.5 bg-amber-500/10 rounded border border-amber-500/30 font-mono text-[10px]">Lazy Init Active</div>
        </div>
      )}

      {/* CORE WRAPPER */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8" id="core-content-grid">
        
        {/* LEFT COLUMN: MONTHLY ROADMAP NAVIGATION & VIEW (SPAN 7) */}
        <section className="lg:col-span-7 flex flex-col gap-6" id="roadmap-section">
          
          {/* MONTH BY MONTH TIMELINE RAIL */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-4 shadow-sm" id="timeline-navigation">
            <h3 className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Select Study Milestone (Months 1 - 12)</span>
              <span className="text-xs text-emerald-400 normal-case font-normal">Check off weeks below to update progress</span>
            </h3>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2" id="month-button-grid">
              {roadmap.map((m) => {
                const isSelected = selectedMonthId === m.id;
                const completedGoalCount = m.weeklyGoals.filter(wg => wg.completed).length;
                const isCompleted = m.completed || completedGoalCount === m.weeklyGoals.length;
                
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMonthId(m.id)}
                    className={`p-2.5 rounded-lg border text-left transition relative flex flex-col justify-between h-20 ${
                      isSelected 
                        ? "bg-emerald-950/20 border-emerald-500 text-white" 
                        : isCompleted
                        ? "bg-[#1f2a22] border-emerald-900/60 text-emerald-300 hover:border-emerald-800"
                        : "bg-[#0d1117] border-[#21262d] hover:bg-[#161b22] text-[#8b949e] hover:text-[#c9d1d9]"
                    }`}
                    id={`month-tab-${m.id}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-mono font-bold tracking-wider">M{m.id}</span>
                      {isCompleted && (
                        <CheckSquare className="h-3.5 w-3.5 text-emerald-400" />
                      )}
                    </div>
                    <div className="text-[11px] leading-tight font-medium truncate w-full mt-2">
                      {m.name.split(":")[1] || m.name}
                    </div>
                    
                    {/* Tiny micro progress indicator */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#101319] rounded-b-lg overflow-hidden">
                      <div 
                        className={`h-full ${isCompleted ? 'bg-emerald-400' : 'bg-emerald-500/65'}`} 
                        style={{ width: `${(completedGoalCount / m.weeklyGoals.length) * 100}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE MONTH DETAILED CARD */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6 shadow-md relative overflow-hidden" id="active-month-card">
            
            {/* Corner Decorative Badge */}
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-emerald-500/5 rounded-full blur-xl" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#21262d]">
              <div>
                <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Phased Goal Tracker
                </span>
                <h2 className="text-xl font-bold text-white mt-1.5" id="active-month-title">{selectedMonth.name}</h2>
              </div>

              {/* Progress ring percentage indicator */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs text-[#8b949e]">Milestone Progress</div>
                  <div className="text-sm font-bold text-white font-mono">{calculatedMonthProgress}% Complete</div>
                </div>
                <div className="w-12 h-12 rounded-full border-4 border-[#21262d] flex items-center justify-center relative bg-[#090d16]" style={{
                  backgroundImage: `conic-gradient(#10b981 ${calculatedMonthProgress * 3.6}deg, #21262d 0deg)`
                }}>
                  <div className="w-9 h-9 rounded-full bg-[#161b22] flex items-center justify-center text-[10px] font-bold font-mono text-emerald-400">
                    {calculatedMonthProgress}%
                  </div>
                </div>
              </div>
            </div>

            {/* Core Focus statement */}
            <div className="my-5 p-4 bg-[#0d1117] border-l-2 border-emerald-500 rounded-r-lg" id="month-focus-callout">
              <div className="text-xs text-[#8b949e] uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
                <Lightbulb className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                Primary Monthly Mission
              </div>
              <p className="text-sm text-[#e6edf3] font-medium leading-relaxed">{selectedMonth.focus}</p>
            </div>

            {/* TAB CONTENT: CURRICULUM SUBJECTS SPLIT */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-[#8b949e] uppercase tracking-wider mb-3">Core Subject Syllabus Split</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="subject-split-grid">
                
                {/* Math */}
                <div className="bg-[#0d1117] p-3.5 rounded-lg border border-[#21262d] hover:border-emerald-500/20 transition">
                  <div className="flex items-center gap-2 mb-2 text-white">
                    <div className="p-1.5 rounded bg-blue-500/10 text-blue-400">
                      <Layers className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e6edf3]">Engineering Math</span>
                  </div>
                  <p className="text-xs text-[#8b949e] leading-relaxed">{selectedMonth.subjectFocus.Math}</p>
                </div>

                {/* Python/DSA */}
                <div className="bg-[#0d1117] p-3.5 rounded-lg border border-[#21262d] hover:border-emerald-500/20 transition">
                  <div className="flex items-center gap-2 mb-2 text-white">
                    <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400">
                      <BookOpen className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e6edf3]">Python & OOP/DSA</span>
                  </div>
                  <p className="text-xs text-[#8b949e] leading-relaxed">{selectedMonth.subjectFocus.PythonAndDsa}</p>
                </div>

                {/* AI / ML / Web */}
                <div className="bg-[#0d1117] p-3.5 rounded-lg border border-[#21262d] hover:border-emerald-500/20 transition">
                  <div className="flex items-center gap-2 mb-2 text-white">
                    <div className="p-1.5 rounded bg-purple-500/10 text-purple-400">
                      <Zap className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e6edf3]">AI/ML & Systems Web</span>
                  </div>
                  <p className="text-xs text-[#8b949e] leading-relaxed">{selectedMonth.subjectFocus.AiMlLg}</p>
                </div>

                {/* Aptitude & GATE */}
                <div className="bg-[#0d1117] p-3.5 rounded-lg border border-[#21262d] hover:border-emerald-500/20 transition">
                  <div className="flex items-center gap-2 mb-2 text-white">
                    <div className="p-1.5 rounded bg-amber-500/10 text-amber-400">
                      <Award className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e6edf3]">Aptitude & GATE Core</span>
                  </div>
                  <p className="text-xs text-[#8b949e] leading-relaxed">{selectedMonth.subjectFocus.AptitudeAndGate}</p>
                </div>

              </div>
            </div>

            {/* WEEKLY MICRO GOALS WITH CHECKBOXES */}
            <div className="mb-6 border-t border-[#21262d] pt-5">
              <h4 className="text-xs font-bold text-[#8b949e] uppercase tracking-wider mb-3">Weekly Assignments & Focus Targets</h4>
              
              <div className="flex flex-col gap-2" id="weekly-goals-checklist">
                {selectedMonth.weeklyGoals.map((wg, idx) => {
                  return (
                    <div 
                      key={idx}
                      onClick={() => handleToggleGoal(selectedMonth.id, idx)}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition ${
                        wg.completed 
                          ? "bg-emerald-950/10 border-emerald-500/40 text-emerald-200" 
                          : "bg-[#0d1117] border-[#21262d] hover:border-[#30363d] text-[#c9d1d9]"
                      }`}
                      id={`weekly-goal-row-${idx}`}
                    >
                      <button className="shrink-0 mt-0.5" id={`goal-cb-${idx}`}>
                        {wg.completed ? (
                          <CheckCircle className="h-5 w-5 text-emerald-400" />
                        ) : (
                          <Circle className="h-5 w-5 text-[#30363d] hover:text-emerald-500" />
                        )}
                      </button>
                      <div>
                        <div className="text-xs font-mono font-semibold text-[#8b949e]">Week {wg.weekNumber} Target</div>
                        <p className={`text-sm mt-0.5 leading-relaxed ${wg.completed ? 'line-through text-[#8b949e]' : ''}`}>
                          {wg.goal}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MONTHLY MILESTONE SUBMISSION */}
            <div className="bg-[#1f1b2c] border border-purple-500/20 p-4 rounded-xl mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4" id="milestone-block">
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-xs uppercase font-extrabold text-purple-300 tracking-wider">Required Milestone Project</h5>
                  <p className="text-sm font-medium text-white mt-1">{selectedMonth.milestone}</p>
                </div>
              </div>
              <button
                onClick={() => handleToggleMonthComplete(selectedMonth.id)}
                className={`py-2 px-4 rounded-lg text-xs font-semibold transition shrink-0 ${
                  selectedMonth.completed
                    ? "bg-purple-900/30 text-purple-300 border border-purple-500/40"
                    : "bg-purple-500 hover:bg-purple-400 text-white shadow-md shadow-purple-900/20"
                }`}
                id="milestone-action-btn"
              >
                {selectedMonth.completed ? "✓ Milestone Achieved" : "Submit Milestone"}
              </button>
            </div>

            {/* PERSONAL STUDY NOTES AREA */}
            <div className="border-t border-[#21262d] pt-5" id="notes-area">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-[#8b949e] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-emerald-400" />
                  Sprint Notes & Saved Resources
                </label>
                <span className="text-[10px] text-[#8b949e] font-sans">Saves locally continuously</span>
              </div>
              <textarea
                value={selectedMonth.notes || ""}
                onChange={(e) => handleUpdateNotes(selectedMonth.id, e.target.value)}
                placeholder="List your reference articles, mock exam marks, current roadblocks, or key questions to address during self-revision blocks..."
                className="w-full bg-[#0d1117] border border-[#21262d] rounded-lg p-3 text-sm text-white placeholder-[#484f58] focus:outline-none focus:border-emerald-500 min-h-[90px] resize-y leading-relaxed"
                id="notes-textbox"
              />
            </div>

          </div>

          {/* ACTIVE BALANCING MANUAL & DECREASE STRATEGIES */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-5" id="balance-guide-card">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Info className="h-4 w-4 text-emerald-400" />
              How to Balance Polytechnic Studies & Competitive Exams
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#8b949e]">
              <div className="p-3 bg-[#0d1117] rounded-lg border border-[#21262d]">
                <h4 className="font-bold text-[#e6edf3] mb-1">1. Overlap Syllabi</h4>
                <p className="leading-relaxed">Map your polytechnic subjects (like OOP Python or Discrete Math) to concurrent roadmap months. Leverage your college hours to read the detailed engineering background.</p>
              </div>
              <div className="p-3 bg-[#0d1117] rounded-lg border border-[#21262d]">
                <h4 className="font-bold text-[#e6edf3] mb-1">2. Short Exams Buffer</h4>
                <p className="leading-relaxed">When college tests occur, immediately click <strong>Exam Mode</strong> above. Do not skip days completely—do just 1 hour of key formulas to sustain your study momentum.</p>
              </div>
              <div className="p-3 bg-[#0d1117] rounded-lg border border-[#21262d]">
                <h4 className="font-bold text-[#e6edf3] mb-1">3. Sunday PYQs</h4>
                <p className="leading-relaxed">Keep Sundays explicitly clear for Previous Years Questions (PYQs). Do not learn new topics on Sundays. Re-try mistakes made during the weekday's practice sessions.</p>
              </div>
            </div>
          </div>

        </section>

        {/* RIGHT COLUMN: RECURRING HOURLY TRACKER, CHAT & PRACTISE QUIZ (SPAN 5) */}
        <section className="lg:col-span-5 flex flex-col gap-6" id="dashboard-widgets-section">
          
          {/* POMODORO TIMER WORKER */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-5 shadow-md flex items-center justify-between gap-4" id="pomodoro-box">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400 animate-pulse">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Commitment Pomodoro</h4>
                <p className="text-[11px] text-[#8b949e]">{timerMode} block configured</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Display counter */}
              <div className="font-mono font-bold text-2xl text-orange-400 bg-[#0d1117] px-3 py-1 rounded border border-[#21262d]">
                {String(timerMinutes).padStart(2, "0")}:{String(timerSeconds).padStart(2, "0")}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 bg-[#0d1117] px-1 py-1 rounded border border-[#21262d]">
                {isTimerRunning ? (
                  <button 
                    onClick={pauseTimer}
                    className="p-1 text-[#8b949e] hover:text-white transition"
                    id="pause-timer-btn"
                  >
                    Hold
                  </button>
                ) : (
                  <button 
                    onClick={startTimer}
                    className="p-1 px-1.5 bg-orange-500 text-[#0d1117] text-xs font-bold rounded flex items-center gap-1 hover:bg-orange-400 transition"
                    id="start-timer-btn"
                  >
                    <Play className="h-3 w-3 fill-current" /> Run
                  </button>
                )}
                <button 
                  onClick={resetTimer}
                  className="p-1 text-[#484f58] hover:text-rose-400 transition"
                  id="reset-timer-btn"
                  title="Reset clock configuration"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* CHRONOLOGICAL DAILY 6-HOUR TIMELINE SCHEDULER */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-5 shadow-md" id="daily-scheduler-widget">
            <div className="flex items-center justify-between pb-3 border-b border-[#21262d] mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-emerald-400" />
                Rigorous daily {isExamMode ? "2.5H" : "6H"} schedule breakdown
              </h3>
              <span className="text-[11px] text-emerald-400 font-mono font-medium">
                {totalStudyMinutes} mins execution
              </span>
            </div>

            <div className="flex flex-col gap-3 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-[#21262d]" id="scheduler-blocks-list">
              {activeStudyBlocks.map((block) => {
                
                // Style variables depending on the subject type
                let colorClass = "border-l-rose-500";
                let textClass = "text-rose-400";
                let bgStyleClass = "bg-rose-500/5";

                if (block.subject === "math") {
                  colorClass = "border-l-blue-500";
                  textClass = "text-blue-400";
                  bgStyleClass = "bg-blue-500/5";
                } else if (block.subject === "python_dsa") {
                  colorClass = "border-l-emerald-500";
                  textClass = "text-emerald-400";
                  bgStyleClass = "bg-emerald-500/5";
                } else if (block.subject === "ai_ml") {
                  colorClass = "border-l-purple-500";
                  textClass = "text-purple-400";
                  bgStyleClass = "bg-purple-500/5";
                } else if (block.subject === "aptitude_gate") {
                  colorClass = "border-l-amber-500";
                  textClass = "text-amber-400";
                  bgStyleClass = "bg-amber-500/5";
                } else if (block.subject === "break") {
                  colorClass = "border-l-[#484f58]";
                  textClass = "text-[#8b949e]";
                  bgStyleClass = "bg-zinc-800/10";
                } else if (block.subject === "revision") {
                  colorClass = "border-l-teal-500";
                  textClass = "text-teal-400";
                  bgStyleClass = "bg-teal-500/5";
                }

                return (
                  <div 
                    key={block.id}
                    className={`p-3 rounded-lg border border-[#21262d] border-l-4 ${colorClass} ${bgStyleClass} transition-all hover:translate-x-1 relative ml-7`}
                    id={`schedule-row-${block.id}`}
                  >
                    {/* Timestamp Dot */}
                    <div className="absolute -left-[27px] top-4 w-3.5 h-3.5 rounded-full bg-[#161b22] border-2 border-[#30363d] flex items-center justify-center">
                      <div className={`w-1.5 h-1.5 rounded-full ${block.subject === 'break' ? 'bg-[#30363d]' : 'bg-emerald-400'}`} />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold uppercase tracking-wider ${textClass}`}>{block.name}</span>
                      <span className="text-[10px] bg-[#0d1117] border border-[#21262d] text-[#8b949e] px-2 py-0.5 rounded font-mono font-semibold shrink-0">
                        {block.durationMinutes}  Mins
                      </span>
                    </div>
                    <p className="text-xs text-[#8b949e] mt-1 line-clamp-2 leading-relaxed">{block.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="p-3 bg-[#0d1117] rounded-lg border border-[#21262d] mt-4 flex items-start gap-2.5">
              <span className="text-xs text-amber-400 font-extrabold flex items-center shrink-0">✓ TIP:</span>
              <p className="text-[11px] text-[#8b949e] leading-relaxed">
                Aim for <strong>Active Recall</strong> (closing the book and writing from memory) rather than passive highlighted reading. This is scientifically proven to double retain technical concepts.
              </p>
            </div>
          </div>

          {/* INTERACTIVE COMPREHENSIVE QUIZ ENGINE */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-5 shadow-md" id="academic-quiz-widget">
            <div className="flex items-center justify-between pb-3 border-b border-[#21262d] mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <CheckSquare className="h-4 w-4 text-emerald-400" />
                Dynamic Concept Practise testing
              </h3>
              <span className="text-xs text-emerald-400 font-mono font-medium">Syllabus Evaluation</span>
            </div>

            {/* Quiz Setup Configurations */}
            {activeQuizQuestions.length === 0 ? (
              <div className="flex flex-col gap-3" id="quiz-config-view">
                <p className="text-xs text-[#8b949e] leading-relaxed">
                  Evaluate your retention by requesting a dynamic mock quiz of typical math equations, code complexities, logic circuits, and python problems.
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] text-[#8b949e] uppercase font-bold tracking-wider block mb-1">Subject Area</label>
                    <select
                      value={quizSubject}
                      onChange={(e) => setQuizSubject(e.target.value)}
                      className="w-full bg-[#0d1117] border border-[#21262d] rounded p-2 text-white outline-none focus:border-emerald-500"
                    >
                      <option value="Mathematics & Probability Basics">Math & Prob Foundations</option>
                      <option value="Python Structures & Classes">Python OOP structures</option>
                      <option value="Graphs & Binary Search Trees">BST & Graphs (DSA)</option>
                      <option value="Digital Logic & Propositional gates">Digital Gates (GATE prep)</option>
                      <option value="Database Normalization">DBMS & Normalization</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-[#8b949e] uppercase font-bold tracking-wider block mb-1">Complexity</label>
                    <select
                      value={quizLevel}
                      onChange={(e) => setQuizLevel(e.target.value)}
                      className="w-full bg-[#0d1117] border border-[#21262d] rounded p-2 text-white outline-none"
                    >
                      <option value="Beginner Theory Core">Beginner Basic Code</option>
                      <option value="Intermediate Numerical Matrix">Intermediate Applied Math</option>
                      <option value="Advanced GATE standard CS">Hard GATE CS Question</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleTriggerQuiz}
                  disabled={isQuizGenerating}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-[#0d1117] font-bold py-2 px-4 rounded text-xs transition flex items-center justify-center gap-2 mt-2 disabled:opacity-45 cursor-pointer"
                  id="generate-quiz-btn"
                >
                  {isQuizGenerating ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      Drafting Questions with AI...
                    </>
                  ) : (
                    <>
                      Generate Custom Practice Test
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* ACTIVE QUIZ FORM */
              <div className="flex flex-col gap-4" id="active-quiz-panel">
                
                {quizMessage && (
                  <div className="p-2.5 bg-emerald-950/20 text-emerald-300 border border-emerald-500/20 rounded text-[11px] leading-relaxed">
                    {quizMessage}
                  </div>
                )}

                <div className="max-h-[340px] overflow-y-auto pr-1 flex flex-col gap-4" id="quiz-questions-scroll">
                  {activeQuizQuestions.map((q, qIndex) => {
                    const selectedIdx = selectedAnswers[qIndex];
                    const showCorrectness = quizSubmitted;
                    
                    return (
                      <div key={qIndex} className="bg-[#0d1117] border border-[#21262d] p-3 rounded-lg text-xs flex flex-col gap-2">
                        <div className="font-semibold text-[#e6edf3] flex gap-1.5">
                          <span className="font-mono text-emerald-400">Q{qIndex + 1}.</span>
                          <span>{q.question}</span>
                        </div>

                        <div className="flex flex-col gap-1.5 mt-2">
                          {q.options.map((opt, oIndex) => {
                            const isSelected = selectedIdx === oIndex;
                            const isCorrect = q.correctIndex === oIndex;

                            let optionStyle = "border-[#21262d] bg-[#161b22] text-[#8b949e]";
                            if (isSelected) {
                              optionStyle = "bg-emerald-950/40 border-emerald-500 text-white font-medium";
                            }
                            if (showCorrectness) {
                              if (isCorrect) {
                                optionStyle = "bg-emerald-500/10 border-emerald-400 text-emerald-400 font-bold";
                              } else if (isSelected && !isCorrect) {
                                optionStyle = "bg-rose-500/10 border-rose-500 text-rose-400";
                              }
                            }

                            return (
                              <button
                                key={oIndex}
                                onClick={() => handleSelectQuizOption(qIndex, oIndex)}
                                disabled={quizSubmitted}
                                className={`text-left p-2 rounded border text-[11px] transition ${optionStyle} hover:border-[#30363d]`}
                                id={`q-${qIndex}-opt-${oIndex}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {showCorrectness && (
                          <div className="mt-2 text-[10px] bg-[#161b22] p-2 rounded text-[#8b949e] border border-[#21262d] leading-relaxed">
                            <span className="font-extrabold text-emerald-400 block mb-1">Dr Athena's Explanation:</span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 mt-1">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleSubmitQuiz}
                      disabled={Object.keys(selectedAnswers).length < activeQuizQuestions.length}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-45 text-[#0d1117] py-2 px-4 rounded text-xs font-bold transition cursor-pointer"
                      id="submit-quiz-responses-btn"
                    >
                      Grade My Repetition Response ({Object.keys(selectedAnswers).length}/{activeQuizQuestions.length} Checked)
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveQuizQuestions([]);
                        setSelectedAnswers({});
                        setQuizSubmitted(false);
                        setQuizMessage(null);
                      }}
                      className="flex-1 bg-purple-500 hover:bg-purple-400 text-white-bold py-2 px-4 rounded text-xs font-semibold transition"
                      id="close-quiz-btn"
                    >
                      Setup Next Practice Session
                    </button>
                  )}
                </div>

              </div>
            )}
          </div>

          {/* SUPPORTIVE CHAT WINDOW WITH DR. ATHENA AI ACADEMIC MENTOR */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-5 shadow-md flex flex-col h-[400px]" id="ai-mentor-chat-widget">
            <div className="flex items-center justify-between pb-3 border-b border-[#21262d]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  Dr. Athena
                  <span className="text-[10px] text-[#8b949e] font-normal leading-none">(Personal AI Mentor)</span>
                </h3>
              </div>
              <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                API Live
              </span>
            </div>

            {/* CHAT MESSAGES WINDOW */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3.5 pr-1 text-xs" style={{ minHeight: "220px" }} id="chat-messages-container">
              {chatMessages.map((msg) => {
                const isModel = msg.role === "model";
                return (
                  <div 
                    key={msg.id}
                    className={`flex flex-col ${isModel ? "items-start" : "items-end"}`}
                  >
                    <div className="flex items-center gap-1 text-[9px] text-[#8b949e] mb-0.5 px-1 font-mono">
                      <span>{isModel ? "Dr. Athena" : "Student"}</span>
                      <span>•</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <div className={`p-3 rounded-lg max-w-[85%] leading-relaxed ${
                      isModel 
                        ? "bg-[#0d1117] border border-[#21262d] text-[#c9d1d9]" 
                        : "bg-emerald-950/20 border border-emerald-500/40 text-emerald-200"
                    }`}>
                      {msg.text.split("\n\n").map((para, pIdx) => {
                        // Support high-yield markdown code highlight rendering
                        if (para.startsWith("```")) {
                          const lang = para.split("\n")[0].replace("```", "") || "code";
                          const codeText = para.split("\n").slice(1, -1).join("\n");
                          return (
                            <pre key={pIdx} className="bg-black/40 border border-[#21262d] p-2 rounded my-1.5 font-mono text-[10px] overflow-x-auto text-emerald-400">
                              {codeText}
                            </pre>
                          );
                        }
                        
                        return (
                          <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                            {para}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              
              {isChatLoading && (
                <div className="flex items-center gap-2 text-[#8b949e]">
                  <RefreshCw className="h-3 w-3 animate-spin text-emerald-400" />
                  <span>Dr. Athena is compiling advice...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* QUICK SUGGESTIONS TO HELP USER ASK THE RIGHT EXAM / BALANCE QUERIES */}
            <div className="flex gap-1 overflow-x-auto py-2 border-t border-[#21262d]" id="quick-prompt-chips">
              <button 
                onClick={() => handleSendMessage("Explain how to balance upcoming semester exams next week.")}
                className="bg-[#21262d] hover:bg-[#30363d] text-[#8b949e] hover:text-[#c9d1d9] whitespace-nowrap px-2.5 py-1 rounded text-[10px] font-sans border border-[#30363d]"
              >
                🎓 Semester Buffer
              </button>
              <button 
                onClick={() => handleSendMessage("Provide some concrete tips on active recall and avoiding procrastination.")}
                className="bg-[#21262d] hover:bg-[#30363d] text-[#8b949e] hover:text-[#c9d1d9] whitespace-nowrap px-2.5 py-1 rounded text-[10px] font-sans border border-[#30363d]"
              >
                🧠 Procrastination Hacks
              </button>
              <button 
                onClick={() => handleSendMessage("How is the Laplace Transform or Bayes Theorem evaluated in standard GATE exams?")}
                className="bg-[#21262d] hover:bg-[#30363d] text-[#8b949e] hover:text-[#c9d1d9] whitespace-nowrap px-2.5 py-1 rounded text-[10px] font-sans border border-[#30363d]"
              >
                📖 GATE Math weightage
              </button>
            </div>

            {/* CHAT INPUT AREA */}
            <div className="flex gap-2 mt-2 pt-2 border-t border-[#2d333b]" id="chat-input-controls">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                placeholder="Ask Dr. Athena: explain algorithms, adjust schedules..."
                className="flex-1 bg-[#0d1117] border border-[#21262d] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 text-white placeholder-[#484f58]"
                id="message-input-box"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={isChatLoading || !chatInput.trim()}
                className="bg-emerald-500 hover:bg-emerald-400 text-[#0d1117] p-2 rounded-lg transition disabled:opacity-40 flex items-center justify-center cursor-pointer"
                id="send-message-btn"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

        </section>

      </main>

      {/* CURATED STUDY RESOURCES DIRECTORY */}
      <section className="bg-[#161b22] border-t border-[#21262d] p-6 md:p-8 mt-12" id="resource-directory-section">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase font-bold tracking-widest block">Syllabus-Aligned</span>
              <h2 className="text-lg font-extrabold text-white mt-1">Recommended Free Academic Study Materials & Video Channels</h2>
              <p className="text-xs text-[#8b949e] mt-1">Verified hand-picked playlists, portals, and textbooks with zero hidden costs.</p>
            </div>

            {/* Search Input and Filters */}
            <div className="flex flex-wrap items-center gap-2.5" id="resource-controls">
              <div className="relative" id="resource-search-box">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8b949e]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources, topics..."
                  className="bg-[#0d1117] border border-[#21262d] rounded-lg pl-9 pr-3.5 py-1.5 text-xs text-white placeholder-[#484f58] focus:outline-none focus:border-emerald-500 min-w-[185px]"
                />
              </div>

              {/* Category selector */}
              <div className="flex items-center gap-1 bg-[#0d1117] p-1 rounded-lg border border-[#21262d]" id="resource-category-selector">
                {["All", "Math", "Python", "DSA", "AI/ML", "Aptitude", "GATE Prep"].map((cat) => {
                  const isSelected = selectedCategoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategoryFilter(cat)}
                      className={`text-[11px] px-2.5 py-1 rounded transition ${
                        isSelected 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-white font-bold" 
                          : "text-[#8b949e] hover:text-[#c9d1d9]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="resources-cards-grid">
            {filteredResources.map((res) => {
              
              // Class badge according to category
              let tagStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
              if (res.category === "Math") tagStyle = "bg-blue-500/10 text-blue-400 border-blue-500/20";
              else if (res.category === "DSA") tagStyle = "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
              else if (res.category === "AI/ML") tagStyle = "bg-purple-500/10 text-purple-400 border-purple-500/20";
              else if (res.category === "GATE Prep") tagStyle = "bg-amber-500/10 text-amber-500 border-amber-500/20";

              return (
                <div 
                  key={res.id}
                  className="bg-[#0d1117] border border-[#21262d] rounded-xl p-4 hover:border-[#30363d] transition-all flex flex-col justify-between"
                  id={`resource-card-${res.id}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded border ${tagStyle} font-mono font-bold`}>
                        {res.category}
                      </span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/15 font-mono">
                        Free Access
                      </span>
                    </div>

                    <h4 className="text-sm font-semibold text-white leading-snug">{res.title}</h4>
                    <p className="text-[10px] text-[#8b949e] font-sans mt-0.5">Author/Provider: <strong className="text-[#c9d1d9]">{res.provider}</strong></p>
                    <p className="text-xs text-[#8b949e] mt-2 leading-relaxed">{res.description}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#21262d] flex items-center justify-between">
                    <a 
                      href={res.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                    >
                      Browse Resource Link
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center bg-[#0d1117] border border-[#21262d] rounded-xl p-8 text-[#8b949e]">
              <p className="text-sm">No resources match your search text or category filter selection.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategoryFilter("All"); }}
                className="mt-3 text-xs text-emerald-400 font-bold underline hover:text-emerald-300"
              >
                Clear Search filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* FOOTER ACADEMIC STATEMENTS */}
      <footer className="bg-[#0d1117] border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e] px-4" id="academic-footer">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Academic Mentor & Study Planner Portfolio. Built to support Indian Diploma/Polytechnic students aiming for competitive computer excellence, modern software engineering, and scientific AI model deployment.</p>
          <div className="flex gap-4 font-mono text-[10px] shrink-0 text-[#484f58]">
            <span>UTC TIME: 2026-06-16</span>
            <span>•</span>
            <span>DR. ATHENA ACADEMIC ENGINE v1.2</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
