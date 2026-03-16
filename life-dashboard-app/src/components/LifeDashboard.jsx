import React, { useState, useEffect } from 'react';
import { ChevronDown, Plus, X, Check, Flame, Star, TrendingUp, Trophy, Clock } from 'lucide-react';

export default function LifeDashboard() {
  const [activeTab, setActiveTab] = useState('main');
  const [customTabs, setCustomTabs] = useState([]);
  const [deletedTabs, setDeletedTabs] = useState([]);
  const [showTabManager, setShowTabManager] = useState(false);
  const [showGoalsDropdown, setShowGoalsDropdown] = useState(false);
  const [selectedGoalType, setSelectedGoalType] = useState('youtube');
  const [showTemplates, setShowTemplates] = useState({});
  const [newTabTitle, setNewTabTitle] = useState('');
  const [newTabIcon, setNewTabIcon] = useState('📝');
  
  // ✨ FEATURE 1: Streak Tracking
  const [streaks, setStreaks] = useState({
    youtube: 0,
    music: 0,
    physique: 0,
    book: 0,
    finance: 0
  });
  const [lastActivityDate, setLastActivityDate] = useState({});

  // Goals with NEW fields: priority, dueDate, completed, completedDate
  const [tabGoals, setTabGoals] = useState({
    youtube: [],
    music: [],
    physique: [],
    book: [],
    finance: []
  });

  const [newGoalTitle, setNewGoalTitle] = useState({});
  const [newGoalDescription, setNewGoalDescription] = useState({});
  const [newGoalPriority, setNewGoalPriority] = useState({});
  const [newGoalDueDate, setNewGoalDueDate] = useState({});
  const [expandedGoals, setExpandedGoals] = useState({});
  const [newStepText, setNewStepText] = useState({});
  const [completedGoals, setCompletedGoals] = useState([]);

  // ✨ UNDO FEATURE
  const [undoState, setUndoState] = useState(null);
  const [showUndoNotification, setShowUndoNotification] = useState(false);

  // ✨ PROGRESS FEEDBACK
  const [progressNotifications, setProgressNotifications] = useState([]);
  const [prevCategoryProgress, setPrevCategoryProgress] = useState({});

  // ✨ FEATURE 5: DAILY TASKS FOR GOALS
  const [dailyTasks, setDailyTasks] = useState({}); // keyed by goalId
  const [showDailyTaskForm, setShowDailyTaskForm] = useState({}); // keyed by goalId
  const [newDailyTaskTitle, setNewDailyTaskTitle] = useState({}); // keyed by goalId
  const [newDailyTaskRequirement, setNewDailyTaskRequirement] = useState({}); // keyed by goalId
  const [newDailyTaskTarget, setNewDailyTaskTarget] = useState({}); // keyed by goalId
  const [expandedDailyTasks, setExpandedDailyTasks] = useState({});

  // Quests data
  const [quests, setQuests] = useState([
    {
      id: 1,
      title: "Levi Ackerman Body",
      description: "Sculpted physique & strength",
      steps: [
        { id: 1, text: "Morning workout (30 min)", completed: false },
        { id: 2, text: "Strength training 3x/week", completed: false },
        { id: 3, text: "Protein meal prep", completed: false },
        { id: 4, text: "Sleep 8 hours", completed: false },
        { id: 5, text: "Evening stretching", completed: false }
      ]
    },
    {
      id: 2,
      title: "100k Invested + 10k/month",
      description: "Financial freedom & wealth",
      steps: [
        { id: 1, text: "Learn investment basics", completed: false },
        { id: 2, text: "Set up brokerage account", completed: false },
        { id: 3, text: "Save $500/month", completed: false },
        { id: 4, text: "Build income streams", completed: false },
        { id: 5, text: "Track portfolio daily", completed: false }
      ]
    },
    {
      id: 3,
      title: "10k Steps Daily",
      description: "Active lifestyle",
      steps: [
        { id: 1, text: "Morning walk", completed: false },
        { id: 2, text: "Midday activity", completed: false },
        { id: 3, text: "Evening stroll", completed: false }
      ]
    }
  ]);

  // Other tab data
  const [youtubeVideos, setYoutubeVideos] = useState([
    { id: 1, title: "Levi Analysis", published: false },
    { id: 2, title: "Philosophy Deep Dive", published: true }
  ]);
  const [musicGoals, setMusicGoals] = useState([]);
  const [practiceLog, setPracticeLog] = useState([]);
  const [physiqueLogs, setPhysiqueLogs] = useState([]);
  const [bookProject, setBookProject] = useState({ title: "Romance Novel", progress: 35, chapters: 7 });
  const [finances, setFinances] = useState([
    { id: 1, type: 'income', amount: 2500, date: '2024-03-10', description: 'Freelance work' },
    { id: 2, type: 'expense', amount: 150, date: '2024-03-09', description: 'Books' }
  ]);
  const [financeGoals, setFinanceGoals] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState(0);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('lifeDashboard');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.tabGoals) {
          // Migrate goals to ensure they all have priority field
          const migratedGoals = {};
          Object.keys(data.tabGoals).forEach(key => {
            migratedGoals[key] = data.tabGoals[key].map(goal => ({
              ...goal,
              priority: goal.priority || 'medium'
            }));
          });
          setTabGoals(migratedGoals);
        }
        if (data.quests) setQuests(data.quests);
        if (data.youtubeVideos) setYoutubeVideos(data.youtubeVideos);
        if (data.streaks) setStreaks(data.streaks);
        if (data.completedGoals) {
          // Migrate completed goals too
          setCompletedGoals(data.completedGoals.map(goal => ({
            ...goal,
            priority: goal.priority || 'medium'
          })));
        }
        if (data.dailyTasks) setDailyTasks(data.dailyTasks);
      } catch (e) {
        console.log('Load error');
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('lifeDashboard', JSON.stringify({
      tabGoals, quests, youtubeVideos, streaks, completedGoals, selectedGoalType, dailyTasks
    }));
  }, [tabGoals, quests, youtubeVideos, streaks, completedGoals, selectedGoalType, dailyTasks]);

  // ✨ FEATURE 4: EXPANDED TEMPLATE POOLS
  const templatePool = {
    youtube: [
      // Existing templates
      { title: "Film Script Outline", description: "Plan next video", priority: 'high' },
      { title: "Record & Edit", description: "Complete video production", priority: 'high' },
      { title: "Write Video Description", description: "SEO optimized copy", priority: 'medium' },
      { title: "Schedule Publishing", description: "Plan upload time", priority: 'low' },
      // New templates
      { title: "Research Topic Ideas", description: "Find trending topics in niche", priority: 'high' },
      { title: "Storyboard Visuals", description: "Plan shots and transitions", priority: 'high' },
      { title: "Create Thumbnail", description: "Design eye-catching thumbnail", priority: 'high' },
      { title: "Edit Audio/Voiceover", description: "Clean up sound quality", priority: 'medium' },
      { title: "Add Graphics & Text", description: "Enhance video with overlays", priority: 'medium' },
      { title: "Optimize Tags & Keywords", description: "Improve SEO", priority: 'low' },
      { title: "Film B-Roll", description: "Capture supplementary footage", priority: 'high' },
      { title: "Create Video Intro", description: "Hook viewers in first 3 sec", priority: 'high' },
      { title: "Film Outro & CTA", description: "Call to action & subscribe", priority: 'medium' },
      { title: "Upload & Schedule", description: "Set premiere/publish time", priority: 'low' },
      { title: "Promote on Socials", description: "Share clips on Twitter/TikTok", priority: 'medium' }
    ],
    music: [
      // Existing
      { title: "Daily Practice Session", description: "2 hours focused practice", priority: 'high' },
      { title: "Learn New Song", description: "Add to repertoire", priority: 'high' },
      { title: "Perform with Others", description: "Collaborate and share", priority: 'medium' },
      { title: "Record Yourself", description: "Track progress", priority: 'medium' },
      // New
      { title: "Scales & Technique", description: "Work on fundamentals", priority: 'high' },
      { title: "Jam Session", description: "Free improvisation", priority: 'medium' },
      { title: "Learn Music Theory", description: "Study chord progressions", priority: 'medium' },
      { title: "Acoustic Practice", description: "Unplugged session", priority: 'medium' },
      { title: "Record Demo Track", description: "Capture a full performance", priority: 'high' },
      { title: "Get Feedback", description: "Send recording to mentor", priority: 'low' },
      { title: "Transposition Drills", description: "Play in different keys", priority: 'medium' },
      { title: "Sight Reading", description: "Read new sheet music", priority: 'medium' },
      { title: "Perform Live", description: "Open mic or gig", priority: 'high' },
      { title: "Collaborate with Ado", description: "Plan performance together", priority: 'high' },
      { title: "Write Original Song", description: "Compose new material", priority: 'high' }
    ],
    physique: [
      // Existing
      { title: "Strength Training", description: "Upper/Lower/Full Body", priority: 'high' },
      { title: "Cardio Session", description: "30-60 min", priority: 'high' },
      { title: "Meal Prep", description: "Prepare meals for week", priority: 'high' },
      { title: "Recovery Work", description: "Stretching, foam roll", priority: 'medium' },
      // New
      { title: "Progressive Overload", description: "Increase weight/reps", priority: 'high' },
      { title: "HIIT Training", description: "High intensity intervals", priority: 'high' },
      { title: "Morning Walk", description: "10k steps target", priority: 'medium' },
      { title: "Protein Intake Track", description: "Log daily protein", priority: 'medium' },
      { title: "Body Measurements", description: "Track progress (chest/waist/arms)", priority: 'low' },
      { title: "Gym Session - Levi Focus", description: "Sculpted physique work", priority: 'high' },
      { title: "Sleep Optimization", description: "Ensure 8 hours", priority: 'high' },
      { title: "Cold Plunge", description: "Recovery & conditioning", priority: 'medium' },
      { title: "Nutrition Research", description: "Learn optimal diet", priority: 'low' },
      { title: "Flexibility Work", description: "Yoga or stretching", priority: 'medium' },
      { title: "Track Calories", description: "Log all meals", priority: 'medium' }
    ],
    book: [
      // Existing
      { title: "Write 1000 Words", description: "Daily writing target", priority: 'high' },
      { title: "Character Development", description: "Flesh out personalities", priority: 'high' },
      { title: "Scene Planning", description: "Outline next chapter", priority: 'medium' },
      { title: "Read for Inspiration", description: "Study similar books", priority: 'medium' },
      // New
      { title: "Dialogue Writing", description: "Practice character conversations", priority: 'high' },
      { title: "World Building", description: "Define story setting details", priority: 'medium' },
      { title: "Plot Outline", description: "Map out story arc", priority: 'high' },
      { title: "Edit Previous Chapter", description: "Revise & refine", priority: 'medium' },
      { title: "Write Romance Scene", description: "Emotional/tension build", priority: 'high' },
      { title: "Character Backstory", description: "Define motivations & past", priority: 'medium' },
      { title: "Conflict Resolution", description: "Plan story tension points", priority: 'high' },
      { title: "Description Practice", description: "Improve atmospheric writing", priority: 'medium' },
      { title: "Beta Reader Feedback", description: "Get critique from readers", priority: 'low' },
      { title: "Polish Manuscript", description: "Final proofreading", priority: 'medium' },
      { title: "Write Epilogue", description: "Plan story conclusion", priority: 'high' }
    ],
    finance: [
      // Existing
      { title: "Review Investments", description: "Check portfolio", priority: 'high' },
      { title: "Save $500", description: "Monthly savings target", priority: 'high' },
      { title: "Log Transactions", description: "Track spending", priority: 'medium' },
      { title: "Learn Finance Concept", description: "Educational reading", priority: 'low' },
      // New
      { title: "Rebalance Portfolio", description: "Adjust asset allocation", priority: 'high' },
      { title: "Research Stock", description: "Fundamental analysis", priority: 'medium' },
      { title: "Budget Review", description: "Monthly expense tracking", priority: 'high' },
      { title: "Income Optimization", description: "Plan income streams", priority: 'high' },
      { title: "Tax Planning", description: "Optimize tax efficiency", priority: 'medium' },
      { title: "Dividend Tracking", description: "Log dividend payments", priority: 'low' },
      { title: "Expense Audit", description: "Cut unnecessary spending", priority: 'high' },
      { title: "Net Worth Calculation", description: "Track financial progress", priority: 'low' },
      { title: "Investment Research", description: "Learn new investment strategies", priority: 'medium' },
      { title: "Emergency Fund Build", description: "Save 6 months expenses", priority: 'high' },
      { title: "Financial Goal Check", description: "Review 100k target progress", priority: 'high' }
    ]
  };

  // State for currently displayed templates
  const [currentTemplates, setCurrentTemplates] = useState({
    youtube: [],
    music: [],
    physique: [],
    book: [],
    finance: []
  });

  // Get random templates from pool - define BEFORE useEffect
  const getRandomTemplates = (goalType, count) => {
    const pool = templatePool[goalType] || [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  };

  // Initialize templates on mount
  useEffect(() => {
    const initialized = {};
    Object.keys(templatePool).forEach(key => {
      initialized[key] = getRandomTemplates(key, 4);
    });
    setCurrentTemplates(initialized);
  }, []);

  // ✨ STREAK UPDATE FUNCTION
  const updateStreak = (goalType) => {
    const today = new Date().toDateString();
    const lastDate = lastActivityDate[goalType];
    
    if (lastDate === today) return; // Already updated today
    
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    if (lastDate === yesterday) {
      // Continue streak
      setStreaks(prev => ({
        ...prev,
        [goalType]: prev[goalType] + 1
      }));
    } else {
      // Start new streak
      setStreaks(prev => ({
        ...prev,
        [goalType]: 1
      }));
    }
    
    setLastActivityDate(prev => ({
      ...prev,
      [goalType]: today
    }));
  };

  // Goal management functions
  const addGoal = (tabId) => {
    const title = newGoalTitle[tabId] || '';
    if (!title.trim()) return;

    const goal = {
      id: Date.now(),
      title,
      description: newGoalDescription[tabId] || '',
      priority: newGoalPriority[tabId] || 'medium',
      dueDate: newGoalDueDate[tabId] || null,
      steps: [],
      createdDate: new Date().toDateString()
    };

    setTabGoals(prev => ({
      ...prev,
      [tabId]: [...(prev[tabId] || []), goal]
    }));

    setNewGoalTitle(prev => ({ ...prev, [tabId]: '' }));
    setNewGoalDescription(prev => ({ ...prev, [tabId]: '' }));
    setNewGoalPriority(prev => ({ ...prev, [tabId]: 'medium' }));
    setNewGoalDueDate(prev => ({ ...prev, [tabId]: null }));
    updateStreak(tabId);
  };

  const deleteGoal = (tabId, goalId) => {
    setTabGoals(prev => ({
      ...prev,
      [tabId]: prev[tabId].filter(g => g.id !== goalId)
    }));
  };

  const completeGoal = (tabId, goalId) => {
    const goal = tabGoals[tabId].find(g => g.id === goalId);
    if (goal) {
      const completedGoal = {
        ...goal,
        completedDate: new Date().toDateString(),
        tabId
      };

      // Save undo state
      setUndoState({ goal, tabId });
      setShowUndoNotification(true);

      // Add to completed goals and remove from active
      setCompletedGoals(prev => [...prev, completedGoal]);
      deleteGoal(tabId, goalId);
      updateStreak(tabId);

      // Auto-hide undo notification after 5 seconds
      setTimeout(() => {
        setShowUndoNotification(false);
      }, 5000);
    }
  };

  const undoCompleteGoal = () => {
    if (undoState) {
      const { goal, tabId } = undoState;

      // Restore goal to active list
      setTabGoals(prev => ({
        ...prev,
        [tabId]: [...(prev[tabId] || []), goal]
      }));

      // Remove from completed goals
      setCompletedGoals(prev => prev.filter(g => g.id !== goal.id));

      // Clear undo state and notification
      setUndoState(null);
      setShowUndoNotification(false);
    }
  };

  // ✨ PROGRESS NOTIFICATION SYSTEM
  const showProgressNotification = (category, newProgress) => {
    const notificationId = Date.now();
    const notification = {
      id: notificationId,
      category,
      progress: newProgress
    };

    setProgressNotifications(prev => [...prev, notification]);

    // Auto-remove after 3 seconds
    setTimeout(() => {
      setProgressNotifications(prev => prev.filter(n => n.id !== notificationId));
    }, 3000);
  };

  const checkProgressUpdate = (category, newProgress) => {
    const prevProgress = prevCategoryProgress[category] || 0;
    
    if (newProgress !== prevProgress && newProgress > prevProgress) {
      const increase = newProgress - prevProgress;
      showProgressNotification(category, increase);
      setPrevCategoryProgress(prev => ({ ...prev, [category]: newProgress }));
    }
  };

  const addGoalStep = (tabId, goalId, stepText) => {
    if (!stepText.trim()) return;

    setTabGoals(prev => ({
      ...prev,
      [tabId]: prev[tabId].map(goal =>
        goal.id === goalId
          ? { ...goal, steps: [...goal.steps, { id: Date.now(), text: stepText, completed: false }] }
          : goal
      )
    }));
  };

  const toggleGoalStep = (tabId, goalId, stepId) => {
    setTabGoals(prev => ({
      ...prev,
      [tabId]: prev[tabId].map(goal =>
        goal.id === goalId
          ? {
              ...goal,
              steps: goal.steps.map(s =>
                s.id === stepId ? { ...s, completed: !s.completed } : s
              )
            }
          : goal
      )
    }));
  };

  const deleteGoalStep = (tabId, goalId, stepId) => {
    setTabGoals(prev => ({
      ...prev,
      [tabId]: prev[tabId].map(goal =>
        goal.id === goalId
          ? { ...goal, steps: goal.steps.filter(s => s.id !== stepId) }
          : goal
      )
    }));
  };

  const toggleGoalExpanded = (tabId, goalId) => {
    setExpandedGoals(prev => ({
      ...prev,
      [`${tabId}-${goalId}`]: !prev[`${tabId}-${goalId}`]
    }));
  };

  // ✨ DAILY TASK FUNCTIONS
  const addDailyTask = (goalId) => {
    const title = newDailyTaskTitle[goalId] || '';
    const requirement = newDailyTaskRequirement[goalId] || '';
    const target = parseInt(newDailyTaskTarget[goalId]) || 1;

    if (!title.trim() || !requirement.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      requirement,
      targetSessions: target,
      completedSessions: 0,
      lastCompletedDate: null,
      createdDate: new Date().toDateString()
    };

    setDailyTasks(prev => ({
      ...prev,
      [goalId]: [...(prev[goalId] || []), newTask]
    }));

    setNewDailyTaskTitle(prev => ({ ...prev, [goalId]: '' }));
    setNewDailyTaskRequirement(prev => ({ ...prev, [goalId]: '' }));
    setNewDailyTaskTarget(prev => ({ ...prev, [goalId]: '' }));
  };

  const deleteDailyTask = (goalId, taskId) => {
    setDailyTasks(prev => ({
      ...prev,
      [goalId]: prev[goalId].filter(t => t.id !== taskId)
    }));
  };

  const completeDailyTask = (goalId, taskId) => {
    const today = new Date().toDateString();
    
    setDailyTasks(prev => ({
      ...prev,
      [goalId]: prev[goalId].map(task => {
        if (task.id === taskId) {
          // Check if already completed today
          if (task.lastCompletedDate === today) {
            return task; // Already completed today, don't increment
          }
          // Not completed today, increment counter
          return {
            ...task,
            completedSessions: task.completedSessions + 1,
            lastCompletedDate: today
          };
        }
        return task;
      })
    }));

    updateStreak(selectedGoalType);
  };

  const canCompleteTodayTask = (task) => {
    const today = new Date().toDateString();
    return task.lastCompletedDate !== today;
  };

  // Priority color mapping
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'from-red-600 to-red-700 shadow-lg shadow-red-600/30';
      case 'medium': return 'from-orange-600 to-orange-700';
      case 'low': return 'from-yellow-600 to-yellow-700';
      default: return 'from-red-600 to-red-700';
    }
  };

  const getPriorityBadgeColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-600/30 text-red-300 border border-red-500/50';
      case 'medium': return 'bg-orange-600/30 text-orange-300 border border-orange-500/50';
      case 'low': return 'bg-yellow-600/30 text-yellow-300 border border-yellow-500/50';
      default: return 'bg-red-600/30 text-red-300';
    }
  };

  // ✨ DAILY TASKS RENDERING COMPONENT
  const renderDailyTasksForGoal = (goalId) => {
    const tasks = dailyTasks[goalId] || [];

    return (
      <div className="border-t border-red-600/20 bg-gradient-to-b from-red-950/20 to-transparent p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h5 className="text-white font-bold flex items-center gap-2">
            📅 Daily Tasks
          </h5>
          <button
            onClick={() => setShowDailyTaskForm(prev => ({ ...prev, [goalId]: !prev[goalId] }))}
            className="text-red-400 hover:text-red-300 transition-colors"
            title="Add daily task"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add Daily Task Form */}
        {showDailyTaskForm[goalId] && (
          <div className="p-3 bg-black/50 border border-red-600/30 rounded space-y-2">
            <input
              type="text"
              placeholder="Task name (e.g., Practice)"
              value={newDailyTaskTitle[goalId] || ''}
              onChange={(e) => setNewDailyTaskTitle(prev => ({ ...prev, [goalId]: e.target.value }))}
              className="w-full px-2 py-1 text-sm bg-black/50 border border-red-600/30 rounded text-white placeholder-red-400/50 focus:outline-none focus:border-red-500"
            />
            <input
              type="text"
              placeholder="Daily requirement (e.g., 5 min)"
              value={newDailyTaskRequirement[goalId] || ''}
              onChange={(e) => setNewDailyTaskRequirement(prev => ({ ...prev, [goalId]: e.target.value }))}
              className="w-full px-2 py-1 text-sm bg-black/50 border border-red-600/30 rounded text-white placeholder-red-400/50 focus:outline-none focus:border-red-500"
            />
            <input
              type="number"
              placeholder="Total sessions to complete (e.g., 100)"
              min="1"
              value={newDailyTaskTarget[goalId] || ''}
              onChange={(e) => setNewDailyTaskTarget(prev => ({ ...prev, [goalId]: e.target.value }))}
              className="w-full px-2 py-1 text-sm bg-black/50 border border-red-600/30 rounded text-white placeholder-red-400/50 focus:outline-none focus:border-red-500"
            />
            <button
              onClick={() => addDailyTask(goalId)}
              className="w-full px-2 py-1 text-sm bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded font-semibold flex items-center justify-center gap-2"
            >
              <Plus className="w-3 h-3" />
              Add
            </button>
          </div>
        )}

        {/* Display Daily Tasks */}
        {tasks.length === 0 ? (
          <p className="text-red-300/70 text-xs">No daily tasks for this goal</p>
        ) : (
          <div className="space-y-2">
            {tasks.map(task => {
              const isCompletedToday = !canCompleteTodayTask(task);
              const progressPercent = Math.round((task.completedSessions / task.targetSessions) * 100);
              const isGoalComplete = task.completedSessions >= task.targetSessions;

              return (
                <div
                  key={task.id}
                  className={`p-2 rounded border transition-all ${
                    isGoalComplete
                      ? 'bg-green-950/30 border-green-500'
                      : isCompletedToday
                      ? 'bg-red-950/20 border-red-600/30'
                      : 'bg-black/30 border-red-600/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-bold truncate">{task.title}</p>
                      <p className="text-red-300/60 text-xs">{task.requirement}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-red-400 text-xs">{task.completedSessions}/{task.targetSessions}</span>
                        <span className="text-red-400 text-xs">{progressPercent}%</span>
                      </div>
                      <div className="w-full bg-black/40 rounded-full h-1 border border-red-600/20 overflow-hidden mt-1">
                        <div
                          className={`h-full transition-all ${
                            isGoalComplete
                              ? 'bg-green-600'
                              : 'bg-red-600'
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => completeDailyTask(goalId, task.id)}
                        disabled={isCompletedToday || isGoalComplete}
                        className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                          isGoalComplete
                            ? 'bg-green-600/50 text-green-300 cursor-default'
                            : isCompletedToday
                            ? 'bg-red-600/20 text-red-300 cursor-default opacity-50'
                            : 'bg-red-600 hover:bg-red-500 text-white'
                        }`}
                      >
                        {isGoalComplete ? '✓' : isCompletedToday ? '✓' : 'Do'}
                      </button>
                      <button
                        onClick={() => deleteDailyTask(goalId, task.id)}
                        className="px-2 py-1 hover:bg-red-900/50 rounded text-red-400/70 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // ✨ FEATURE 2: RENDER GOALS VIEW WITH PRIORITIES & DUE DATES
  const renderGoalsView = () => {
    const goalTypeConfig = {
      youtube: { name: 'YouTube Goals', icon: '🎥' },
      music: { name: 'Music Goals', icon: '🎸' },
      physique: { name: 'Physique Goals', icon: '💪' },
      book: { name: 'Book Goals', icon: '📖' },
      finance: { name: 'Finance Goals', icon: '💰' }
    };

    const current = goalTypeConfig[selectedGoalType];
    const goals = tabGoals[selectedGoalType] || [];
    const streak = streaks[selectedGoalType] || 0;

    // ✨ CALCULATE CATEGORY-SPECIFIC PROGRESS
    const calculateCategoryProgress = () => {
      if (goals.length === 0) return 0;

      const goalProgresses = goals.map(goal => {
        const completedSteps = goal.steps.filter(s => s.completed).length;
        const totalSteps = goal.steps.length;
        
        // Get daily tasks progress for this goal
        const goalDailyTasks = dailyTasks[goal.id] || [];
        let dailyTaskProgress = 0;
        if (goalDailyTasks.length > 0) {
          const avgDailyProgress = goalDailyTasks.reduce((acc, task) => {
            return acc + (task.completedSessions / task.targetSessions);
          }, 0) / goalDailyTasks.length;
          dailyTaskProgress = avgDailyProgress * 100;
        }

        // Combine: 60% from mini-goals, 40% from daily tasks
        const stepsProgress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
        const combinedProgress = (stepsProgress * 0.6) + (dailyTaskProgress * 0.4);
        
        return combinedProgress;
      });

      return Math.round(goalProgresses.reduce((a, b) => a + b, 0) / goalProgresses.length);
    };

    const categoryProgress = calculateCategoryProgress();
    
    // Check if progress has increased and show notification
    useEffect(() => {
      checkProgressUpdate(selectedGoalType, categoryProgress);
    }, [categoryProgress, selectedGoalType]);

    return (
      <div className="space-y-6">
        {/* Header with Streak */}
        <div className="p-8 bg-gradient-to-br from-black/80 to-red-950/40 border-2 border-red-600/50 rounded-xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-black text-white mb-2">{current.icon} {current.name}</h2>
              <p className="text-red-300/70 text-lg">Manage and track your goals</p>
            </div>
            {/* ✨ STREAK DISPLAY */}
            {streak > 0 && (
              <div className="flex flex-col items-center justify-center bg-gradient-to-br from-red-600 to-orange-600 rounded-xl p-4 shadow-lg shadow-red-600/50">
                <div className="flex items-center gap-2">
                  <Flame className="w-8 h-8 text-white" />
                  <span className="text-4xl font-black text-white">{streak}</span>
                </div>
                <span className="text-red-100 text-sm font-bold mt-1">Day Streak!</span>
              </div>
            )}
          </div>
        </div>

        {/* ✨ CATEGORY PROGRESS BAR */}
        <div className="p-6 bg-gradient-to-br from-black/80 to-red-950/40 border-2 border-red-600/50 rounded-xl">
          <style>{`
            @keyframes progressPulse {
              0%, 100% { box-shadow: 0 0 10px rgba(239, 68, 68, 0.3); }
              50% { box-shadow: 0 0 20px rgba(239, 68, 68, 0.6); }
            }
            .progress-animate {
              animation: progressPulse 0.6s ease-in-out;
            }
          `}</style>
          
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-white">Category Completion</h3>
            <span className="text-3xl font-black bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              {categoryProgress}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-full bg-black/60 rounded-full h-4 border-2 border-red-600/30 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  categoryProgress >= 75
                    ? 'bg-gradient-to-r from-green-600 to-green-700'
                    : categoryProgress >= 50
                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-700'
                    : 'bg-gradient-to-r from-red-600 to-red-700'
                } ${progressNotifications.some(n => n.category === selectedGoalType) ? 'progress-animate' : ''}`}
                style={{ width: `${categoryProgress}%` }}
              />
            </div>

            {/* Progress Markers */}
            <div className="flex justify-between text-xs text-red-300/50">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-red-600/20">
            <div>
              <p className="text-red-300/70 text-sm">Goals in Category</p>
              <p className="text-white font-bold text-lg">{goals.length}</p>
            </div>
            <div>
              <p className="text-red-300/70 text-sm">Completed</p>
              <p className="text-white font-bold text-lg">{completedGoals.filter(g => g.tabId === selectedGoalType).length}</p>
            </div>
            <div>
              <p className="text-red-300/70 text-sm">Active</p>
              <p className="text-white font-bold text-lg">{goals.length - completedGoals.filter(g => g.tabId === selectedGoalType).length}</p>
            </div>
            <div>
              <p className="text-red-300/70 text-sm">Status</p>
              <p className={`font-bold text-lg ${
                categoryProgress === 100
                  ? 'text-green-400'
                  : categoryProgress >= 50
                  ? 'text-yellow-400'
                  : 'text-red-400'
              }`}>
                {categoryProgress === 100 ? '✓ Done!' : categoryProgress >= 50 ? '⚡ Going' : '🔥 Start'}
              </p>
            </div>
          </div>
        </div>

        {/* Template Quick Add */}
        <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl">
          <button
            onClick={() => setShowTemplates(prev => ({ ...prev, [selectedGoalType]: !prev[selectedGoalType] }))}
            className="w-full flex items-center justify-between text-white font-bold hover:text-red-300 transition-colors group"
          >
            <span>⚡ Quick Templates</span>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const newTemplates = getRandomTemplates(selectedGoalType, 4);
                  setCurrentTemplates(prev => ({ ...prev, [selectedGoalType]: newTemplates }));
                }}
                className="p-2 hover:bg-red-600/30 rounded-lg transition-all duration-500 hover:rotate-180"
                title="Refresh templates"
              >
                🔄
              </button>
              <ChevronDown className={`w-5 h-5 transition-transform ${showTemplates[selectedGoalType] ? 'rotate-180' : ''}`} />
            </div>
          </button>
          {showTemplates[selectedGoalType] && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
              {(currentTemplates[selectedGoalType] || []).map((template, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setNewGoalTitle(prev => ({ ...prev, [selectedGoalType]: template.title }));
                    setNewGoalDescription(prev => ({ ...prev, [selectedGoalType]: template.description }));
                    setNewGoalPriority(prev => ({ ...prev, [selectedGoalType]: template.priority }));
                    setShowTemplates(prev => ({ ...prev, [selectedGoalType]: false }));
                  }}
                  className="p-3 bg-gradient-to-r from-red-600/20 to-red-700/20 hover:from-red-600/40 hover:to-red-700/40 border border-red-500/30 rounded-lg text-left transition-all hover:border-red-400"
                >
                  <p className="text-white font-semibold text-sm">{template.title}</p>
                  <p className="text-red-300/70 text-xs">{template.description}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Add Goal Form */}
        <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl space-y-4">
          <h3 className="text-xl font-bold text-white">📌 Create New Goal</h3>
          <input
            type="text"
            placeholder="Goal title..."
            value={newGoalTitle[selectedGoalType] || ''}
            onChange={(e) => setNewGoalTitle(prev => ({ ...prev, [selectedGoalType]: e.target.value }))}
            className="w-full px-4 py-2 bg-black/50 border border-red-600/30 rounded-lg text-white placeholder-red-400/50 focus:outline-none focus:border-red-500"
          />
          <input
            type="text"
            placeholder="Goal description (optional)..."
            value={newGoalDescription[selectedGoalType] || ''}
            onChange={(e) => setNewGoalDescription(prev => ({ ...prev, [selectedGoalType]: e.target.value }))}
            className="w-full px-4 py-2 bg-black/50 border border-red-600/30 rounded-lg text-white placeholder-red-400/50 focus:outline-none focus:border-red-500"
          />
          
          <div className="grid grid-cols-2 gap-4">
            {/* Priority */}
            <div>
              <label className="text-red-300/70 text-sm font-bold block mb-2">Priority</label>
              <select
                value={newGoalPriority[selectedGoalType] || 'medium'}
                onChange={(e) => setNewGoalPriority(prev => ({ ...prev, [selectedGoalType]: e.target.value }))}
                className="w-full px-3 py-2 bg-black/50 border border-red-600/30 rounded-lg text-white focus:outline-none focus:border-red-500"
              >
                <option value="high">🔴 High</option>
                <option value="medium">🟠 Medium</option>
                <option value="low">🟡 Low</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="text-red-300/70 text-sm font-bold block mb-2">Due Date</label>
              <input
                type="date"
                value={newGoalDueDate[selectedGoalType] || ''}
                onChange={(e) => setNewGoalDueDate(prev => ({ ...prev, [selectedGoalType]: e.target.value }))}
                className="w-full px-3 py-2 bg-black/50 border border-red-600/30 rounded-lg text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <button
            onClick={() => addGoal(selectedGoalType)}
            className="w-full px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Goal
          </button>
        </div>

        {/* Goals Display */}
        {goals.length === 0 ? (
          <div className="p-8 text-center bg-black/50 border border-red-600/30 rounded-xl">
            <p className="text-red-300/70">No goals yet. Create your first goal! 🚀</p>
          </div>
        ) : (
          <div className="space-y-4">
            {goals.map(goal => {
              const completedSteps = goal.steps.filter(s => s.completed).length;
              const progress = goal.steps.length > 0 ? Math.round((completedSteps / goal.steps.length) * 100) : 0;
              const isExpanded = expandedGoals[`${selectedGoalType}-${goal.id}`];
              const isOverdue = goal.dueDate && new Date(goal.dueDate) < new Date();

              return (
                <div key={goal.id} className={`bg-black/50 border-2 rounded-xl overflow-hidden transition-all ${isOverdue ? 'border-red-400' : 'border-red-600/30'}`}>
                  <button
                    onClick={() => toggleGoalExpanded(selectedGoalType, goal.id)}
                    className="w-full p-4 flex items-center justify-between hover:bg-red-950/20 transition-colors"
                  >
                    <div className="text-left flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="text-lg font-bold text-white">{goal.title}</h4>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getPriorityBadgeColor(goal.priority || 'medium')}`}>
                          {(goal.priority || 'medium').toUpperCase()}
                        </span>
                        {isOverdue && <Clock className="w-4 h-4 text-red-400" />}
                      </div>
                      {goal.description && <p className="text-red-300/70 text-sm mt-1">{goal.description}</p>}
                      {goal.dueDate && (
                        <p className={`text-xs mt-2 ${isOverdue ? 'text-red-400 font-bold' : 'text-red-300/70'}`}>
                          📅 Due: {new Date(goal.dueDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          completeGoal(selectedGoalType, goal.id);
                        }}
                        className="px-3 py-1 bg-green-600/50 hover:bg-green-600 text-green-300 rounded-lg font-semibold text-sm transition-colors flex items-center gap-1"
                      >
                        <Check className="w-4 h-4" />
                        Complete
                      </button>
                      {goal.steps.length > 0 && (
                        <span className="text-red-400 text-sm font-bold">{completedSteps}/{goal.steps.length}</span>
                      )}
                      <ChevronDown className={`w-5 h-5 text-red-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {goal.steps.length > 0 && (
                    <div className="px-4 py-2 bg-black/30">
                      <div className="w-full bg-black/60 rounded-full h-2 overflow-hidden border border-red-600/30">
                        <div
                          className="h-full bg-gradient-to-r from-red-600 to-red-700 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {isExpanded && (
                    <div className="border-t border-red-600/20 bg-gradient-to-b from-red-950/20 to-transparent p-4 space-y-3">
                      {goal.steps.map(step => (
                        <div
                          key={step.id}
                          className="flex items-center gap-3 p-3 rounded-lg bg-black/30 border border-red-600/20 hover:border-red-500/50 hover:bg-red-950/20 transition-all group"
                        >
                          <button
                            onClick={() => toggleGoalStep(selectedGoalType, goal.id, step.id)}
                            className={`flex-shrink-0 w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                              step.completed
                                ? 'border-red-500 bg-gradient-to-br from-red-600 to-red-700'
                                : 'border-red-600/50 hover:border-red-500'
                            }`}
                          >
                            {step.completed && <Check className="w-3 h-3 text-white" />}
                          </button>
                          <span
                            className={`flex-1 font-medium ${
                              step.completed ? 'text-red-400/50 line-through' : 'text-white'
                            }`}
                          >
                            {step.text}
                          </span>
                          <button
                            onClick={() => deleteGoalStep(selectedGoalType, goal.id, step.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-900/50 rounded text-red-400/70"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <div className="flex gap-2 mt-3">
                        <input
                          type="text"
                          placeholder="Add mini-goal..."
                          value={newStepText[`${selectedGoalType}-${goal.id}`] || ''}
                          onChange={(e) => setNewStepText(prev => ({ ...prev, [`${selectedGoalType}-${goal.id}`]: e.target.value }))}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              addGoalStep(selectedGoalType, goal.id, newStepText[`${selectedGoalType}-${goal.id}`] || '');
                              setNewStepText(prev => ({ ...prev, [`${selectedGoalType}-${goal.id}`]: '' }));
                            }
                          }}
                          className="flex-1 px-3 py-2 bg-black/50 border border-red-600/30 rounded-lg text-white placeholder-red-400/50 focus:outline-none focus:border-red-500"
                        />
                        <button
                          onClick={() => {
                            addGoalStep(selectedGoalType, goal.id, newStepText[`${selectedGoalType}-${goal.id}`] || '');
                            setNewStepText(prev => ({ ...prev, [`${selectedGoalType}-${goal.id}`]: '' }));
                          }}
                          className="px-3 py-2 bg-red-600/50 hover:bg-red-600 text-white rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Daily Tasks Section */}
                      {renderDailyTasksForGoal(goal.id)}
                    </div>
                  )}

                  <div className="border-t border-red-600/20 px-4 py-2 flex justify-end">
                    <button
                      onClick={() => deleteGoal(selectedGoalType, goal.id)}
                      className="p-2 hover:bg-red-900/50 rounded text-red-400/70 hover:text-red-400 flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      <span className="text-sm">Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // ✨ FEATURE 3: ENHANCED ANALYTICS DASHBOARD
  const renderMain = () => {
    const getGoalStats = (tabId) => {
      const goals = tabGoals[tabId] || [];
      const total = goals.length;
      const completed = completedGoals.filter(g => g.tabId === tabId).length;
      return { total, completed, rate: total > 0 ? Math.round((completed / (total + completed)) * 100) : 0 };
    };

    const stats = {
      youtube: getGoalStats('youtube'),
      music: getGoalStats('music'),
      physique: getGoalStats('physique'),
      book: getGoalStats('book'),
      finance: getGoalStats('finance')
    };

    const questStats = quests.reduce((acc, q) => {
      const completed = q.steps.filter(s => s.completed).length;
      return { total: acc.total + q.steps.length, completed: acc.completed + completed };
    }, { total: 0, completed: 0 });

    // ✨ CALCULATE OVERALL PROGRESS ACROSS ALL GOALS
    const calculateOverallProgress = () => {
      const allGoals = Object.values(tabGoals).flat();
      
      if (allGoals.length === 0) return 0;

      const goalProgresses = allGoals.map(goal => {
        const completedSteps = goal.steps.filter(s => s.completed).length;
        const totalSteps = goal.steps.length;
        
        // Get daily tasks progress for this goal
        const goalDailyTasks = dailyTasks[goal.id] || [];
        let dailyTaskProgress = 0;
        if (goalDailyTasks.length > 0) {
          const avgDailyProgress = goalDailyTasks.reduce((acc, task) => {
            return acc + (task.completedSessions / task.targetSessions);
          }, 0) / goalDailyTasks.length;
          dailyTaskProgress = avgDailyProgress * 100;
        }

        // Combine: 60% from mini-goals, 40% from daily tasks
        const stepsProgress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
        const combinedProgress = (stepsProgress * 0.6) + (dailyTaskProgress * 0.4);
        
        return combinedProgress;
      });

      return Math.round(goalProgresses.reduce((a, b) => a + b, 0) / goalProgresses.length);
    };

    const overallProgress = calculateOverallProgress();

    // Check if overall progress has increased and show notification
    useEffect(() => {
      const prevOverall = prevCategoryProgress['__overall__'] || 0;
      if (overallProgress !== prevOverall && overallProgress > prevOverall) {
        const increase = overallProgress - prevOverall;
        showProgressNotification('overall', increase);
        setPrevCategoryProgress(prev => ({ ...prev, '__overall__': overallProgress }));
      }
    }, [overallProgress]);

    const allStreaks = Object.entries(streaks).map(([type, streak]) => ({ type, streak }));
    const maxStreak = Math.max(...allStreaks.map(s => s.streak), 0);
    const avgCompletion = Math.round(Object.values(stats).reduce((a, s) => a + s.rate, 0) / 5);

    return (
      <div className="space-y-6">
        {/* ✨ OVERALL LIFE DOMINION PROGRESS */}
        <div className="p-8 bg-gradient-to-r from-black/90 via-red-950/50 to-black/90 border-2 border-red-600/50 rounded-xl overflow-hidden relative">
          <style>{`
            @keyframes progressPulse {
              0%, 100% { box-shadow: 0 0 10px rgba(239, 68, 68, 0.3); }
              50% { box-shadow: 0 0 20px rgba(239, 68, 68, 0.6); }
            }
            .overall-progress-animate {
              animation: progressPulse 0.6s ease-in-out;
            }
          `}</style>
          
          <div className="absolute top-0 right-0 text-6xl opacity-10">⚔️</div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-black text-white mb-2">Your Dominion Progress</h2>
            <p className="text-red-300/70 text-sm mb-4">Overall completion across all goals</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="text-5xl font-black bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                    {overallProgress}%
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold">Overall Dominion</p>
                    <p className="text-red-300/60 text-xs">All goals combined</p>
                  </div>
                </div>
                {overallProgress === 100 && (
                  <div className="text-right">
                    <Trophy className="w-12 h-12 text-yellow-400 animate-bounce" />
                  </div>
                )}
              </div>

              {/* Main Progress Bar */}
              <div className="w-full bg-black/60 rounded-full h-4 border-2 border-red-600/30 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    overallProgress >= 75
                      ? 'bg-gradient-to-r from-green-600 to-green-700'
                      : overallProgress >= 50
                      ? 'bg-gradient-to-r from-yellow-600 to-yellow-700'
                      : 'bg-gradient-to-r from-red-600 to-red-700'
                  } ${progressNotifications.length > 0 ? 'overall-progress-animate' : ''}`}
                  style={{ width: `${overallProgress}%` }}
                />
              </div>

              {/* Progress Markers */}
              <div className="flex justify-between text-xs text-red-300/50 mt-2">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Motivational Message */}
            {overallProgress < 100 && (
              <p className="text-red-300/70 text-sm mt-4">
                {overallProgress === 0
                  ? '🔥 Begin your conquest! Create your first goal.'
                  : overallProgress < 25
                  ? '💪 You\'ve started! Keep the momentum going.'
                  : overallProgress < 50
                  ? '⚡ Halfway there! The grind is paying off.'
                  : overallProgress < 75
                  ? '🔥 Almost there! Victory is within reach.'
                  : '🏆 Final stretch! Complete dominion awaits.'}
              </p>
            )}
            {overallProgress === 100 && (
              <p className="text-green-300 text-sm mt-4 font-bold">
                ✨ COMPLETE DOMINION ACHIEVED! You have conquered all your goals! ✨
              </p>
            )}
          </div>
        </div>

        {/* Streaks Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { type: 'youtube', icon: '🎥', name: 'YouTube' },
            { type: 'music', icon: '🎸', name: 'Music' },
            { type: 'physique', icon: '💪', name: 'Physique' },
            { type: 'book', icon: '📖', name: 'Book' },
            { type: 'finance', icon: '💰', name: 'Finance' }
          ].map(cat => {
            const streak = streaks[cat.type] || 0;
            return (
              <div key={cat.type} className={`p-4 rounded-lg border-2 text-center ${streak > 0 ? 'bg-gradient-to-br from-red-600/30 to-red-700/20 border-red-500' : 'bg-black/50 border-red-600/30'}`}>
                <div className="text-2xl mb-1">{cat.icon}</div>
                {streak > 0 ? (
                  <>
                    <div className="text-2xl font-black text-red-400 flex items-center justify-center gap-1">
                      {streak} <Flame className="w-5 h-5" />
                    </div>
                    <div className="text-xs text-red-300 mt-1">{cat.name}</div>
                  </>
                ) : (
                  <>
                    <div className="text-sm text-red-300/70">{cat.name}</div>
                    <div className="text-xs text-red-400/50 mt-1">Start a streak!</div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Quest Progress */}
          <div className="p-6 bg-gradient-to-br from-black/80 to-red-950/40 border-2 border-red-600/50 rounded-xl">
            <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              Quests
            </h3>
            <div className="space-y-2">
              {quests.map(q => {
                const completed = q.steps.filter(s => s.completed).length;
                const pct = Math.round((completed / q.steps.length) * 100);
                return (
                  <div key={q.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white font-semibold">{q.title}</span>
                      <span className="text-red-400">{pct}%</span>
                    </div>
                    <div className="w-full bg-black/60 rounded-full h-2 border border-red-600/30">
                      <div className="h-full bg-gradient-to-r from-red-600 to-red-700 rounded-full" style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Overall Metrics */}
          <div className="p-6 bg-gradient-to-br from-black/80 to-red-950/40 border-2 border-red-600/50 rounded-xl">
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Metrics
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-red-300">Avg Completion</span>
                  <span className="text-red-400 font-bold">{avgCompletion}%</span>
                </div>
                <div className="w-full bg-black/60 rounded-full h-2 border border-red-600/30">
                  <div className="h-full bg-gradient-to-r from-green-600 to-green-700" style={{ width: `${avgCompletion}%` }}></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-black/50 border border-red-600/30 rounded-lg">
                  <div className="text-2xl font-black text-red-400">{maxStreak}</div>
                  <div className="text-xs text-red-300/70">Max Streak</div>
                </div>
                <div className="p-3 bg-black/50 border border-red-600/30 rounded-lg">
                  <div className="text-2xl font-black text-red-400">{completedGoals.length}</div>
                  <div className="text-xs text-red-300/70">Completed Goals</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Goal Type Performance */}
        <div className="p-6 bg-gradient-to-br from-black/80 to-red-950/40 border-2 border-red-600/50 rounded-xl">
          <h3 className="text-white font-bold text-lg mb-4">📊 Goal Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {Object.entries(stats).map(([type, stat]) => (
              <div key={type} className="text-center p-4 bg-black/50 border border-red-600/30 rounded-lg">
                <div className="text-3xl mb-2">
                  {type === 'youtube' && '🎥'}
                  {type === 'music' && '🎸'}
                  {type === 'physique' && '💪'}
                  {type === 'book' && '📖'}
                  {type === 'finance' && '💰'}
                </div>
                <div className="text-white font-bold text-lg">{stat.rate}%</div>
                <div className="text-red-300/70 text-xs mt-1">{stat.completed}/{stat.total + stat.completed}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Achievements */}
        {completedGoals.length > 0 && (
          <div className="p-6 bg-gradient-to-br from-black/80 to-red-950/40 border-2 border-red-600/50 rounded-xl">
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Recent Wins
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {completedGoals.slice(-5).reverse().map((goal, idx) => (
                <div key={idx} className="p-3 bg-black/50 border border-green-600/30 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-white font-semibold">✅ {goal.title}</p>
                      <p className="text-green-300/70 text-xs mt-1">{goal.completedDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderYoutube = () => <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl"><p className="text-red-300">YouTube content management (use Goals dropdown)</p></div>;
  const renderMusic = () => <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl"><p className="text-red-300">Music practice tracking (use Goals dropdown)</p></div>;
  const renderPhysique = () => <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl"><p className="text-red-300">Fitness tracking (use Goals dropdown)</p></div>;
  const renderBook = () => <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl"><p className="text-red-300">Writing project (use Goals dropdown)</p></div>;
  const renderFinance = () => <div className="p-6 bg-black/50 border border-red-600/30 rounded-xl"><p className="text-red-300">Finance management (use Goals dropdown)</p></div>;

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-black via-red-950/30 to-black border-b border-red-600/30 px-8 py-6">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">⚔️ THE KNAVE'S DOMINION v2</h1>
        <p className="text-red-400/70 mt-1">Evolved with Streaks, Priorities & Achievements</p>
      </div>

      {/* ✨ UNDO NOTIFICATION */}
      {showUndoNotification && undoState && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top">
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 border-2 border-yellow-500 rounded-xl p-4 shadow-2xl shadow-yellow-600/50 flex items-center gap-4">
            <div className="flex-1">
              <p className="text-white font-bold">Goal Completed! 🎉</p>
              <p className="text-yellow-100 text-sm">{undoState.goal.title}</p>
            </div>
            <button
              onClick={undoCompleteGoal}
              className="px-4 py-2 bg-white text-yellow-600 font-bold rounded-lg hover:bg-yellow-50 transition-all"
            >
              UNDO
            </button>
          </div>
        </div>
      )}

      {/* ✨ PROGRESS NOTIFICATIONS */}
      <div className="fixed top-40 right-6 space-y-2 z-40">
        {progressNotifications.map(notif => {
          const categoryNames = {
            youtube: '🎥 YouTube',
            music: '🎸 Music',
            physique: '💪 Physique',
            book: '📖 Book',
            finance: '💰 Finance',
            overall: '⚔️ Overall Dominion'
          };

          return (
            <div
              key={notif.id}
              className={`animate-in slide-in-from-right border-2 rounded-lg p-3 shadow-lg ${
                notif.category === 'overall'
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-500 shadow-purple-600/50'
                  : 'bg-gradient-to-r from-green-600 to-green-700 border-green-500 shadow-green-600/50'
              }`}
            >
              <p className="text-white font-bold text-sm">+{notif.progress}% Progress! 📈</p>
              <p className={`text-xs ${notif.category === 'overall' ? 'text-purple-100' : 'text-green-100'}`}>
                {categoryNames[notif.category]}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-black/80 border-r border-red-600/30 flex flex-col overflow-y-auto">
          <div className="p-4 space-y-2">
            {/* Main Tab */}
            <button onClick={() => setActiveTab('main')} className={`w-full px-4 py-4 text-left font-bold uppercase tracking-wider transition-all border-l-4 ${activeTab === 'main' ? 'bg-gradient-to-r from-red-600/50 to-red-700/30 text-white border-red-500 shadow-lg shadow-red-600/30' : 'text-red-300/70 hover:text-red-300 border-transparent hover:bg-red-950/20'}`}>
              🏰 MAIN
            </button>

            {/* Goals Dropdown */}
            <button onClick={() => setShowGoalsDropdown(!showGoalsDropdown)} className={`w-full px-4 py-4 text-left font-bold uppercase tracking-wider transition-all border-l-4 flex items-center justify-between ${showGoalsDropdown ? 'bg-gradient-to-r from-red-600/50 to-red-700/30 text-white border-red-500' : 'text-red-300/70 hover:text-red-300 border-transparent hover:bg-red-950/20'}`}>
              <span>🎯 GOALS</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showGoalsDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Goals Dropdown Menu */}
            {showGoalsDropdown && (
              <div className="bg-red-950/30 border-t border-b border-red-600/20 py-2">
                <button onClick={() => { setSelectedGoalType('youtube'); setActiveTab('goals'); }} className={`w-full px-8 py-3 text-left transition-colors ${selectedGoalType === 'youtube' ? 'bg-red-600/50 text-white font-semibold border-l-4 border-red-500' : 'text-red-300/70 hover:text-red-300 hover:bg-red-950/20'}`}>🎥 YouTube</button>
                <button onClick={() => { setSelectedGoalType('music'); setActiveTab('goals'); }} className={`w-full px-8 py-3 text-left transition-colors ${selectedGoalType === 'music' ? 'bg-red-600/50 text-white font-semibold border-l-4 border-red-500' : 'text-red-300/70 hover:text-red-300 hover:bg-red-950/20'}`}>🎸 Music</button>
                <button onClick={() => { setSelectedGoalType('physique'); setActiveTab('goals'); }} className={`w-full px-8 py-3 text-left transition-colors ${selectedGoalType === 'physique' ? 'bg-red-600/50 text-white font-semibold border-l-4 border-red-500' : 'text-red-300/70 hover:text-red-300 hover:bg-red-950/20'}`}>💪 Physique</button>
                <button onClick={() => { setSelectedGoalType('book'); setActiveTab('goals'); }} className={`w-full px-8 py-3 text-left transition-colors ${selectedGoalType === 'book' ? 'bg-red-600/50 text-white font-semibold border-l-4 border-red-500' : 'text-red-300/70 hover:text-red-300 hover:bg-red-950/20'}`}>📖 Book</button>
                <button onClick={() => { setSelectedGoalType('finance'); setActiveTab('goals'); }} className={`w-full px-8 py-3 text-left transition-colors ${selectedGoalType === 'finance' ? 'bg-red-600/50 text-white font-semibold border-l-4 border-red-500' : 'text-red-300/70 hover:text-red-300 hover:bg-red-950/20'}`}>💰 Finance</button>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'main' && renderMain()}
          {activeTab === 'goals' && renderGoalsView()}
          {activeTab === 'youtube' && renderYoutube()}
          {activeTab === 'music' && renderMusic()}
          {activeTab === 'physique' && renderPhysique()}
          {activeTab === 'book' && renderBook()}
          {activeTab === 'finance' && renderFinance()}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 text-red-400/50 text-sm border-t border-red-600/20 bg-black/40">
        <p>Your dominion is saved automatically • Stay disciplined, stay focused • v2 Enhanced</p>
      </div>
    </div>
  );
}
