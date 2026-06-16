import { MonthPlan } from "../types";

export const initialRoadmapData: MonthPlan[] = [
  {
    id: 1,
    name: "Month 1: Programming Roots & Discrete Foundations",
    focus: "Master Python essentials, Discrete Math (Logic/Sets), and Numerical Aptitude.",
    subjectFocus: {
      Math: "Discrete Structures: Set Theory, Relations, Functions, and Propositional Logic (Truth tables, tautologies).",
      PythonAndDsa: "Python Basics: Syntax, variables, data types, standard inputs, control flow (ifs, loops, nested loops).",
      AiMlLg: "Introduction to AI: Understanding what is AI vs. ML, fields of AI, and setting up Jupyter Notebook / Python environment.",
      AptitudeAndGate: "Aptitude: Number Systems, LCM & HCF, Fractions, and Basic Simplify concepts. GATE: Knowing the syllabus and weightage."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Set up local Python environments; learn arithmetic/control loops.", completed: false },
      { weekNumber: 2, goal: "Define Sets, Power Sets, Relations, and Equivalence Relations.", completed: false },
      { weekNumber: 3, goal: "Write custom functions, understand variable scopes, and map recursion in Python.", completed: false },
      { weekNumber: 4, goal: "Explore logic gates, propositional equivalences, and first-order quantifiers.", completed: false }
    ],
    milestone: "Write a terminal-based Student Database System in Python and map basic set functions in Discrete Math.",
    completed: false,
    notes: ""
  },
  {
    id: 2,
    name: "Month 2: Linear Algebra & Object-Oriented Python",
    focus: "Dive into Matrices/Vectors, Object-Oriented Programming (OOP) in Python, and Fractions.",
    subjectFocus: {
      Math: "Linear Algebra I: System of Linear Equations, Matrices, Determinants, Matrix multiplication, Rank of a matrix.",
      PythonAndDsa: "Object-Oriented Python: Classes, Objects, Inheritance, Polymorphism, Encapsulation, and File Handling.",
      AiMlLg: "Data Libraries: Intro to NumPy and Pandas for multi-dimensional operations and loading dataframes.",
      AptitudeAndGate: "Aptitude: Percentages, Profit & Loss, Simple Interest. GATE Core: Digital Logic (Boolean Algebra & Minimization)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Convert code architectures using Classes & inheritance concepts in Python.", completed: false },
      { weekNumber: 2, goal: "Compute Determinants, inverse matrices, and solve homogenous equations manually.", completed: false },
      { weekNumber: 3, goal: "Load, filter, and inspect CSV datasets using Pandas Dataframes.", completed: false },
      { weekNumber: 4, goal: "Reduce digital Boolean expressions using Karnaugh Maps (K-maps) for GATE.", completed: false }
    ],
    milestone: "Construct a local CSV Data File Analyzer program that performs matrix multiplication from user input.",
    completed: false,
    notes: ""
  },
  {
    id: 3,
    name: "Month 3: Probability Foundations & Basic Data Structures",
    focus: "Learn Probability distributions, core Linear Data Structures, and Ratio Aptitudes.",
    subjectFocus: {
      Math: "Probability I: Discrete & Continuous Random Variables, Mean, Variance, Probability Distributions (Binomial, Poisson, Normal).",
      PythonAndDsa: "DSA I: Memory representation of Arrays, Single & Double Linked Lists, Stack, and Queue (using Python lists and collections).",
      AiMlLg: "Data Plotting: Matplotlib and Seaborn for plotting statistics, distributions, and histograms.",
      AptitudeAndGate: "Aptitude: Ratio & Proportion, Averages, Mixtures & Alligation. GATE Core: Combinational Circuits in Digital Logic."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Implement Stack (LIFO) and Queue (FIFO) data structures from scratch in Python.", completed: false },
      { weekNumber: 2, goal: "Calculate mean, variance, and standard deviation for discrete distributions.", completed: false },
      { weekNumber: 3, goal: "Plot frequency histograms and distribution PDFs using Matplotlib.", completed: false },
      { weekNumber: 4, goal: "Build Half/Full Adders, Decoders, Multiplexers, and understand digital propagation delays.", completed: false }
    ],
    milestone: "Implement an interactive, visual Math Distribution Simulator demonstrating the Law of Large Numbers.",
    completed: false,
    notes: ""
  },
  {
    id: 4,
    name: "Month 4: Trees, Complex Algorithms, & Web Foundations",
    focus: "Master Hierarchical DSA, Basic Sorting/Searching, HTML/CSS, and Bayes Theorem.",
    subjectFocus: {
      Math: "Probability II: Conditional Probability, Bayes Theorem, Joint Distributions, and Correlation Coefficient.",
      PythonAndDsa: "DSA II: Binary Trees, Binary Search Trees (BST), Tree traversals (Inorder, Preorder, Postorder), and Sorting (Bubble, Quick, Merge).",
      AiMlLg: "Web Foundations: Learn HTML5, CSS3, Flexbox, and Tailwind CSS to design interfaces for your future AI models.",
      AptitudeAndGate: "Aptitude: Time & Work, Pipe & Cisterns, Speed, Time & Distance. GATE Core: Sequential Circuits (Flip-Flops, Counters)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Program Binary Search Tree insertion, lookups, and recursive traversals.", completed: false },
      { weekNumber: 2, goal: "Apply Bayes Theorem to conditional logic scenarios and practice GATE questions.", completed: false },
      { weekNumber: 3, goal: "Create a fully responsive academic portfolio web page using pure HTML & CSS.", completed: false },
      { weekNumber: 4, goal: "Analyze Time and Space complexities (Big-O, Omega, Theta notation) for sorting algorithms.", completed: false }
    ],
    milestone: "Build a responsive sorting visualizer website displaying step-by-step algorithms animation.",
    completed: false,
    notes: ""
  },
  {
    id: 5,
    name: "Month 5: Graphs, Advanced DSA, Front-End JS, & DBMS",
    focus: "Analyze Graph structures, integrate interactive modern JavaScript, and study Databases.",
    subjectFocus: {
      Math: "Discrete Math II: Graph Theory - Vertex degrees, paths, cycles, trees, Minimum Spanning Trees (Kruskal, Prim).",
      PythonAndDsa: "DSA III: Graphs (BFS & DFS traversals), Hashing, Hash maps, Collisions, and basic Recursion backtracking.",
      AiMlLg: "Web interactivity: Modern JavaScript (ES6+, promises, fetch, async-await) and basic structural DOM APIs.",
      AptitudeAndGate: "Aptitude: Permutations & Combinations, Probability problems. GATE Core: Database Systems (ER model, Relational Algebra)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Code Breadth-First Search (BFS) and Depth-First Search (DFS) algorithms in Python.", completed: false },
      { weekNumber: 2, goal: "Solve Minimum Spanning Trees using Prim's and Kruskal's greedy formulas.", completed: false },
      { weekNumber: 3, goal: "Use Fetch API to pull public web data and dynamically render components in JS.", completed: false },
      { weekNumber: 4, goal: "Write SQL selects, joins, group by, and map ER relationships for DBMS prep.", completed: false }
    ],
    milestone: "Build an interactive, node-based Route Planner using client-side JS and graph traversals.",
    completed: false,
    notes: ""
  },
  {
    id: 6,
    name: "Month 6: Transition to AI/ML & Advanced calculus",
    focus: "Grasp Machine Learning maths (Calculus), basic Regressions, and GATE Databases.",
    subjectFocus: {
      Math: "Multivariable Calculus: Limits, Continuity, Partial Derivatives, Gradients, Jacobian and Hessian matrices, Maxima/Minima.",
      PythonAndDsa: "Data Prep: Data preprocessing, cleaning, handling nulls, scaling (Standardization/MinMax), categorical encoding.",
      AiMlLg: "Supervised ML I: Math and implementation of Linear Regression, Cost Functions (MSE), and Gradient Descent optimization.",
      AptitudeAndGate: "Aptitude: Geometry, Mensuration, Coordinate geometry. GATE Core: Normalization (1NF, 2NF, 3NF, BCNF) & SQL queries."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Calculate partial derivatives and gradient vectors for simple algebraic formulas.", completed: false },
      { weekNumber: 2, goal: "Program gradient descent updates for one-variable linear regression from scratch.", completed: false },
      { weekNumber: 3, goal: "Prepare a chaotic raw dataset by encoding categorical markers and filling empty voids.", completed: false },
      { weekNumber: 4, goal: "Master Functional Dependencies and BCNF normalization questions for GATE Computer Science.", completed: false }
    ],
    milestone: "Construct a Linear Regression Model from Scratch in NumPy and compare it directly to Sci-Kit Learn.",
    completed: false,
    notes: ""
  },
  {
    id: 7,
    name: "Month 7: Core Classifier Algorithms & Operating Systems",
    focus: "Study core classification models, evaluate performance, and learn Operating Systems.",
    subjectFocus: {
      Math: "Linear Algebra II: Vector Spaces, Linear Independence, Basis, Eigenvalues and Eigenvectors, Diagonalization.",
      PythonAndDsa: "Evaluation Metrics: Precision, Recall, F1-Score, ROC-AUC, Confusion Matrix, and cross-validation techniques.",
      AiMlLg: "Supervised ML II: Logistic Regression, Decision Trees (Entropy/Gini Index, information gain), and Naive Bayes Classifiers.",
      AptitudeAndGate: "Aptitude: Clocks, Calendars, Logarithms. GATE Core: Operating Systems (Process synchronization, Semaphores, CPU scheduling)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Compute Eigenvalues and Eigenvectors for 3x3 matrices to prepare for dimensionality reduction.", completed: false },
      { weekNumber: 2, goal: "Implement a Decision Tree classifier using scikit-learn and configure limits.", completed: false },
      { weekNumber: 3, goal: "Draw confusion matrices, calculate sensitivity/recall for imbalanced model datasets.", completed: false },
      { weekNumber: 4, goal: "Calculate CPU scheduling metrics (turnaround, waiting time) for FCFS, SJF, and Round Robin.", completed: false }
    ],
    milestone: "Develop an AI Diabetes Classifier Web Widget showcasing precision/recall adjustments.",
    completed: false,
    notes: ""
  },
  {
    id: 8,
    name: "Month 8: Advanced ML Models, React JS, & Operating Systems",
    focus: "Learn Modern Component Web development (React), Advanced ML ensembling, and OS Memory.",
    subjectFocus: {
      Math: "Optimization: Basic Linear Programming Formulation, Simplex method foundations, and Lagrange Multipliers.",
      PythonAndDsa: "Component Web Dev: Intro to React JS, hooks (useState, useEffect), props, and components structure.",
      AiMlLg: "Supervised ML III: Support Vector Machines (SVM), Random Forests, Decision Boundaries, and Gradient Boosting (XGBoost).",
      AptitudeAndGate: "Aptitude: Blood Relations, Syllogisms, Coding-Decoding. GATE Core: OS Memory Management (Paging, Virtual Memory, LRU)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Compare SVM boundaries with kernels against standard Linear boundaries.", completed: false },
      { weekNumber: 2, goal: "Learn core React patterns: state boundaries, functional components, hooks.", completed: false },
      { weekNumber: 3, goal: "Implement Random Forest on complex classification dataset and measure feature importances.", completed: false },
      { weekNumber: 4, goal: "Compute page fault ratios for FIFO, LRU, and Optimal replacement algorithms for GATE.", completed: false }
    ],
    milestone: "Build a React-based Stock Market Classifier Dashboard powered by an ensemble classifier backend API.",
    completed: false,
    notes: ""
  },
  {
    id: 9,
    name: "Month 9: Neural Networks & Theory of Computation",
    focus: "Master Deep Learning fundamentals, simple Backpropagation, and GATE Automata.",
    subjectFocus: {
      Math: "Discrete Math III: Recurrence Relations (solving using Master Theorem, characteristic equations) and Combinatorics.",
      PythonAndDsa: "Deep Learning I: Multilayer Perceptron (MLP), Activation Functions (Sigmoid, RELU, Tanh), and Backpropagation math.",
      AiMlLg: "DL Libraries: Intro to PyTorch/TensorFlow, constructing simple feed-forward neural networks.",
      AptitudeAndGate: "Aptitude: Venn Diagrams, Seating Arrangement. GATE Core: Theory of Computation (Regular Languages, DFA/NFA minimization)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Draw neural connections, compute forward pass activations manually.", completed: false },
      { weekNumber: 2, goal: "Solve recurrence systems using Master Theorem and verify against bounds.", completed: false },
      { weekNumber: 3, goal: "Implement a 3-layer neural network in PyTorch and train on hand-drawn digits (MNIST).", completed: false },
      { weekNumber: 4, goal: "Construct minimal DFAs, convert NFAs to DFAs, and learn regular expressions.", completed: false }
    ],
    milestone: "Train a handwritten digit recognizer in PyTorch with a React canvas drawing interface.",
    completed: false,
    notes: ""
  },
  {
    id: 10,
    name: "Month 10: Deep Learning Architectures & Networks / Compilers",
    focus: "Analyze Computer Vision (CNNs), Modern Full-Stack (Node/Express), and GATE Compilers.",
    subjectFocus: {
      Math: "Statistics II: Hypothesis testing, t-test, chi-square test, and basic confidence intervals.",
      PythonAndDsa: "Full-Stack Backend: Creating express servers, RESTful endpoints, SQL database connections, and CORS.",
      AiMlLg: "Convolutional Neural Networks (CNN) for image recognition, architectures (AlexNet, ResNet).",
      AptitudeAndGate: "Aptitude: Data Interpretation (Tables, Pie charts, Bar graphs). GATE Core: Computer Networks (layers, TCP/UDP), Compilers."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Program custom Express APIs to handle image uploads and model predictions.", completed: false },
      { weekNumber: 2, goal: "Understand convolutional kernels, pooling layers, and spatial size calculations.", completed: false },
      { weekNumber: 3, goal: "Solve TCP window sizes, routing table lookups, and IP addressing subnet masks.", completed: false },
      { weekNumber: 4, goal: "Parse syntactic grammar, calculate LL(1) FIRST & FOLLOW sets for GATE compilers.", completed: false }
    ],
    milestone: "Design an AI Image Classifier Web App (React Frontend, Express Backend, PyTorch CNN Model).",
    completed: false,
    notes: ""
  },
  {
    id: 11,
    name: "Month 11: NLP, Transformers, & High-Yield GATE Revision",
    focus: "Learn Modern LLMs, solve previous GATE exam papers, and do mock tests.",
    subjectFocus: {
      Math: "Revision: Quick-revision notes of linear algebra, discrete structures, and multivariate equations.",
      PythonAndDsa: "DSA Review: Classic interview problems (binary trees, graphs, sorting, searching, array transformations).",
      AiMlLg: "NLP Basics: Text tokenization, word embeddings (Word2Vec), and Recurrent Neural Networks (RNN) / Transformers.",
      AptitudeAndGate: "Aptitude: Verbal reasoning, synonyms, reading comprehension. GATE Core: Solved 5 Previous Years' Question papers (PYQs)."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Tokenize inputs and feed them into pre-trained transformers like BERT orGPT-2.", completed: false },
      { weekNumber: 2, goal: "Resolve 100 classical DSA interview mock coding challenges on LeetCode.", completed: false },
      { weekNumber: 3, goal: "Review and solve digital logic, automatas, networks in the context of previous Year GATE papers.", completed: false },
      { weekNumber: 4, goal: "Conduct a 3-hour mock test on GATE standard questions and analyze subject weak spots.", completed: false }
    ],
    milestone: "Create a Text Summarizer web interface using OpenAI/Gemini APIs with structured analytical comparisons.",
    completed: false,
    notes: ""
  },
  {
    id: 12,
    name: "Month 12: Advanced Project Deployment, GATE Drills, & Career Ready",
    focus: "Deploy full portfolio, crack extreme GATE mock runs, and compile elite Developer resume.",
    subjectFocus: {
      Math: "Formula Review: Ultimate formula cheatsheet for Engineering Math and Probability distributions.",
      PythonAndDsa: "System Design: Modern web system components, load balancing, caching databases, and Dockerizing components.",
      AiMlLg: "MLOps: Deploying ML models to production environments using Docker, API endpoints, and monitoring metrics.",
      AptitudeAndGate: "Full Mock Exams: Take at least 5 complete 3-hour national-level GATE computer science simulated exams."
    },
    weeklyGoals: [
      { weekNumber: 1, goal: "Package your key python/AI-ML applications into Docker containers.", completed: false },
      { weekNumber: 2, goal: "Optimize model formats using ONNX or quantize models for swift execution.", completed: false },
      { weekNumber: 3, goal: "Complete full-length GATE standard examinations under strict timed parameters.", completed: false },
      { weekNumber: 4, goal: "Design a high-yield professional resume featuring AI products and custom web systems.", completed: false }
    ],
    milestone: "MLOps Deployment: Deploy your modular AI portfolio to Cloud platforms and analyze simulated user loads.",
    completed: false,
    notes: ""
  }
];
