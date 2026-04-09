export const mockUser = {
  name: "Alex Rivera",
  email: "alex@university.edu",
  college: "State Tech University",
  department: "Computer Science",
  year: "3rd Year",
  skills: ["React", "TypeScript", "Node.js", "SQL", "System Design"],
  dreamCompanies: ["Stripe", "Linear", "Vercel", "Notion"],
  readinessScore: 78,
  resumeScore: 84,
  tasksCompleted: 42,
  streak: 12,
};

export const mockRoadmapWeeks = [
  {
    week: 1,
    title: "Foundation & DSA basics",
    progress: 100,
    topics: ["Arrays & Hashing", "Two pointers", "Sliding window"],
    tasks: [
      { title: "Complete 15 LeetCode easy", done: true },
      { title: "Big-O cheat sheet", done: true },
    ],
  },
  {
    week: 2,
    title: "Trees & graphs",
    progress: 65,
    topics: ["BST traversal", "BFS/DFS", "Topological sort"],
    tasks: [
      { title: "10 medium tree problems", done: false },
      { title: "Revise graph templates", done: true },
    ],
  },
  {
    week: 3,
    title: "System design intro",
    progress: 20,
    topics: ["Load balancers", "Caching", "CAP theorem"],
    tasks: [
      { title: "Design URL shortener (draft)", done: false },
      { title: "Watch system design primer", done: false },
    ],
  },
  {
    week: 4,
    title: "Interview sprint",
    progress: 0,
    topics: ["Behavioral STAR", "Mock interviews", "Resume polish"],
    tasks: [
      { title: "5 mock interviews", done: false },
      { title: "Update portfolio site", done: false },
    ],
  },
];

export const mockTasks = [
  {
    id: "1",
    title: "Solve 3 medium DP problems",
    difficulty: "Hard" as const,
    estimateMin: 90,
    completed: false,
  },
  {
    id: "2",
    title: "Read chapter on REST vs GraphQL",
    difficulty: "Easy" as const,
    estimateMin: 25,
    completed: true,
  },
  {
    id: "3",
    title: "Refine project README with metrics",
    difficulty: "Medium" as const,
    estimateMin: 40,
    completed: false,
  },
  {
    id: "4",
    title: "Cold email 2 alumni for referrals",
    difficulty: "Medium" as const,
    estimateMin: 30,
    completed: false,
  },
  {
    id: "5",
    title: "Practice 10 SQL joins on LeetCode",
    difficulty: "Easy" as const,
    estimateMin: 45,
    completed: true,
  },
];

export const mockLeaderboard = [
  {
    rank: 1,
    name: "Jordan Kim",
    college: "State Tech University",
    department: "CS",
    year: "4th Year",
    readiness: 94,
    tasksDone: 128,
    streak: 21,
    badges: ["🚀 Top Performer", "🔥 Consistent"],
  },
  {
    rank: 2,
    name: "Sam Patel",
    college: "State Tech University",
    department: "IT",
    year: "3rd Year",
    readiness: 91,
    tasksDone: 115,
    streak: 18,
    badges: ["🧠 Fast Learner"],
  },
  {
    rank: 3,
    name: "Taylor Brooks",
    college: "Metro College",
    department: "CS",
    year: "2nd Year",
    readiness: 88,
    tasksDone: 102,
    streak: 14,
    badges: ["🔥 Consistent"],
  },
  {
    rank: 4,
    name: "Alex Rivera",
    college: "State Tech University",
    department: "CS",
    year: "3rd Year",
    readiness: 78,
    tasksDone: 42,
    streak: 12,
    badges: ["🧠 Fast Learner"],
    isCurrentUser: true,
  },
  {
    rank: 5,
    name: "Morgan Lee",
    college: "State Tech University",
    department: "ECE",
    year: "3rd Year",
    readiness: 76,
    tasksDone: 38,
    streak: 9,
    badges: [],
  },
  {
    rank: 6,
    name: "Casey Nguyen",
    college: "Metro College",
    department: "CS",
    year: "4th Year",
    readiness: 72,
    tasksDone: 55,
    streak: 7,
    badges: [],
  },
];

export const mentorSuggestions = [
  "How to improve DSA?",
  "Best companies for me?",
  "Behavioral interview tips",
  "How to stand out as a fresher?",
];

export const skillGaps = [
  { skill: "Advanced DSA", priority: "high" as const, note: "Focus on graphs & DP" },
  { skill: "System design", priority: "medium" as const, note: "Start with scalable basics" },
  { skill: "Behavioral stories", priority: "low" as const, note: "Draft 5 STAR stories" },
];
