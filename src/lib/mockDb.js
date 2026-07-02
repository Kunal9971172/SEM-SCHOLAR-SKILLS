// LocalStorage-based simulated database for SEM SCHOLARS SKILLS
const DB_KEYS = {
  USERS: 'sem_scholars_users',
  MISSIONS: 'sem_scholars_missions',
  POSTS: 'sem_scholars_posts',
  FOLLOWS: 'sem_scholars_follows',
  REPORTS: 'sem_scholars_reports',
  SETTINGS: 'sem_scholars_settings',
  ANNOUNCEMENTS: 'sem_scholars_announcements',
  CURRENT_USER: 'sem_scholars_curr_user'
};

const defaultUsers = [
  {
    id: 'u1',
    name: 'Kunal',
    email: 'kunal@example.com',
    username: 'kunal',
    college: 'ABC Institute of Technology',
    branch: 'Computer Engineering',
    year: 'TE', // Third Year
    role: 'Student',
    xp: 2450,
    level: 7,
    streak: 34,
    communityScore: 850,
    careerGoal: 'Software Engineer Aspirant',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    skills: {
      'DSA': 75,
      'DBMS': 40,
      'Development': 30
    },
    activities: [
      { id: 'a1', date: '2026-06-30', type: 'Completed DSA Mission', points: 50 },
      { id: 'a2', date: '2026-06-28', type: 'Posted DBMS Notes', points: 25 },
      { id: 'a3', date: '2026-06-20', type: 'Achieved 30 Day Streak', points: 100 }
    ],
    settings: {
      profileVisibility: 'Public', // Public, Followers Only, Private
      progressVisibility: 'Public', // Public, Followers Only, Private
      allowFollow: true
    }
  },
  {
    id: 'u2',
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    username: 'rahul_codes',
    college: 'ABC Institute of Technology',
    branch: 'Information Technology',
    year: 'SE', // Second Year
    role: 'Student',
    xp: 1850,
    level: 5,
    streak: 45,
    communityScore: 620,
    careerGoal: 'Fullstack Dev Specialist',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200',
    skills: {
      'DSA': 80,
      'DBMS': 55,
      'Development': 50
    },
    activities: [
      { id: 'ra1', date: '2026-07-01', type: 'Completed Graph Module', points: 100 },
      { id: 'ra2', date: '2026-06-29', type: 'Completed Linked List Challenge', points: 50 }
    ],
    settings: {
      profileVisibility: 'Public',
      progressVisibility: 'Public',
      allowFollow: true
    }
  },
  {
    id: 'u3',
    name: 'Siddharth Sharma',
    email: 'sid@example.com',
    username: 'sid_dev',
    college: 'DEF Engineering College',
    branch: 'Computer Science',
    year: 'BE', // Fourth Year
    role: 'Student',
    xp: 4200,
    level: 12,
    streak: 15,
    communityScore: 910,
    careerGoal: 'AI Research Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    skills: {
      'DSA': 90,
      'DBMS': 70,
      'Development': 85
    },
    activities: [
      { id: 'sa1', date: '2026-06-28', type: 'Built Custom Compiler', points: 150 }
    ],
    settings: {
      profileVisibility: 'Followers Only',
      progressVisibility: 'Followers Only',
      allowFollow: true
    }
  },
  {
    id: 'u4',
    name: 'Dr. Arvinder Singh',
    email: 'arvinder@example.com',
    username: 'arvinder_mentor',
    college: 'ABC Institute of Technology',
    branch: 'Computer Engineering',
    role: 'Instructor',
    xp: 12000,
    level: 25,
    streak: 120,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    isVerifiedMentor: true,
    bio: 'Professor of Computer Science with 15+ years of research and teaching experience.'
  },
  {
    id: 'u5',
    name: 'Admin Control',
    email: 'admin@semscholars.com',
    username: 'admin',
    college: 'System Main',
    branch: 'Root Control',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200'
  }
];

const defaultMissions = [
  {
    id: 'm1',
    title: 'DSA — Arrays Challenge',
    category: 'DSA',
    difficulty: 'Medium',
    xp: 50,
    createdBy: 'arvinder_mentor',
    tasks: [
      { text: 'Learn Two Pointer algorithm', completed: false },
      { text: 'Solve 5 Problems on LeetCode', completed: false },
      { text: 'Complete Arrays concepts quiz', completed: false }
    ],
    completedBy: [] // usernames
  },
  {
    id: 'm2',
    title: 'DBMS — SQL Subqueries',
    category: 'DBMS',
    difficulty: 'Easy',
    xp: 40,
    createdBy: 'arvinder_mentor',
    tasks: [
      { text: 'Understand Correlated Subqueries', completed: true },
      { text: 'Write 3 complex SELECT queries', completed: false }
    ],
    completedBy: ['rahul_codes']
  },
  {
    id: 'm3',
    title: 'Development — React Hooks & Context API',
    category: 'Development',
    difficulty: 'Hard',
    xp: 100,
    createdBy: 'arvinder_mentor',
    tasks: [
      { text: 'Build state machine using useReducer', completed: true },
      { text: 'Implement useContext user session manager', completed: true },
      { text: 'Integrate mock services and handles', completed: false }
    ],
    completedBy: ['sid_dev']
  }
];

const defaultPosts = [
  {
    id: 'p1',
    authorId: 'u2', // Rahul
    title: 'Linked List reversal explained visually!',
    content: 'Reversing a linked list can be confusing, but thinking of it as shifting pointers makes it trivial. Always maintain three pointers: prev, curr, and next. In every step, set curr.next = prev, then slide prev and curr forward. What is your favorite way to visualize pointer updates?',
    category: 'DSA',
    tags: ['#dsa', '#pointers', '#linkedlist'],
    likes: ['u1', 'u3'], // list of user ids
    comments: [
      {
        id: 'c1',
        userId: 'u1', // Kunal
        comment: 'Nice explanation, Rahul! The three-pointer approach is definitely the most intuitive.',
        createdAt: '2026-07-01T10:15:00Z'
      },
      {
        id: 'c2',
        userId: 'u4', // Instructor
        comment: 'Excellent post, Rahul! I recommend drawing it on a whiteboard first. Dynamic visualization is key.',
        createdAt: '2026-07-01T12:00:00Z'
      }
    ],
    visibility: 'Public',
    createdAt: '2026-07-01T09:00:00Z'
  },
  {
    id: 'p2',
    authorId: 'u4', // Dr. Arvinder (Instructor)
    title: 'Top Resources for DBMS & Schema Optimization',
    content: 'For all students preparing for placements next month, I have curated the best normalization and index design resources. Check out these standard design guides. Remember, correct database indexes can speed up system performance by 10x!',
    category: 'DBMS',
    tags: ['#dbms', '#normalization', '#placement'],
    likes: ['u1', 'u2', 'u3'],
    comments: [],
    visibility: 'Public',
    createdAt: '2026-06-29T14:30:00Z'
  },
  {
    id: 'p3',
    authorId: 'u1', // Kunal
    title: 'Completed DSA Arrays Module 🚀',
    content: 'Thrilled to share that I just finished the Arrays Module! Acquired +50 XP and pushed my learning streak to 34 days. Keeping the momentum going!',
    category: 'Achievement',
    tags: ['#achievement', '#dsa', '#consistency'],
    likes: ['u2', 'u3', 'u4'],
    comments: [],
    visibility: 'Public',
    createdAt: '2026-06-30T17:00:00Z',
    isAchievementCard: true,
    achievementData: {
      type: 'Streak & Progress',
      label: '50 Day Streak / Arrays Completed',
      sublabel: 'DSA Progress: 75%'
    }
  }
];

const defaultFollows = [
  { followerId: 'u1', followingId: 'u2', createdAt: '2026-06-01T00:00:00Z' }, // Kunal follows Rahul
  { followerId: 'u1', followingId: 'u4', createdAt: '2026-06-01T00:00:00Z' }, // Kunal follows Instructor
  { followerId: 'u2', followingId: 'u1', createdAt: '2026-06-02T00:00:00Z' }, // Rahul follows Kunal
  { followerId: 'u3', followingId: 'u1', createdAt: '2026-06-03T00:00:00Z' }  // Siddharth follows Kunal
];

const defaultAnnouncements = [
  {
    id: 'an1',
    title: '🚀 New DSA Challenge Released',
    content: 'Solve the Binary Search and sliding window exercises before Sunday evening. Bonus points available!',
    author: 'Dr. Arvinder Singh',
    createdAt: '2026-07-02T08:00:00Z'
  }
];

// Initialize localStorage
const initDb = () => {
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem(DB_KEYS.MISSIONS)) {
    localStorage.setItem(DB_KEYS.MISSIONS, JSON.stringify(defaultMissions));
  }
  if (!localStorage.getItem(DB_KEYS.POSTS)) {
    localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(defaultPosts));
  }
  if (!localStorage.getItem(DB_KEYS.FOLLOWS)) {
    localStorage.setItem(DB_KEYS.FOLLOWS, JSON.stringify(defaultFollows));
  }
  if (!localStorage.getItem(DB_KEYS.REPORTS)) {
    localStorage.setItem(DB_KEYS.REPORTS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(DB_KEYS.ANNOUNCEMENTS, JSON.stringify(defaultAnnouncements));
  }
  if (!localStorage.getItem(DB_KEYS.CURRENT_USER)) {
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(defaultUsers[0])); // Default to Kunal
  }
};

// Trigger database initialization immediately
initDb();

export const mockDb = {
  // Authentication & Current User
  getCurrentUser() {
    return JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_USER)) || defaultUsers[0];
  },
  
  setCurrentUser(user) {
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(user));
    // Also sync back to users array
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    }
  },

  loginUserByUsername(username) {
    const users = this.getUsers();
    const found = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (found) {
      this.setCurrentUser(found);
      return found;
    }
    return null;
  },

  // Users List
  getUsers() {
    return JSON.parse(localStorage.getItem(DB_KEYS.USERS)) || defaultUsers;
  },

  getUserByUsername(username) {
    const users = this.getUsers();
    return users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
  },

  saveUser(updatedUser) {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
      // Sync if current
      const curr = this.getCurrentUser();
      if (curr.id === updatedUser.id) {
        localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
      }
    }
  },

  // Follow System
  getFollows() {
    return JSON.parse(localStorage.getItem(DB_KEYS.FOLLOWS)) || defaultFollows;
  },

  getFollowers(userId) {
    const follows = this.getFollows();
    const followerIds = follows.filter(f => f.followingId === userId).map(f => f.followerId);
    return this.getUsers().filter(u => followerIds.includes(u.id));
  },

  getFollowing(userId) {
    const follows = this.getFollows();
    const followingIds = follows.filter(f => f.followerId === userId).map(f => f.followingId);
    return this.getUsers().filter(u => followingIds.includes(u.id));
  },

  isFollowing(followerId, followingId) {
    const follows = this.getFollows();
    return follows.some(f => f.followerId === followerId && f.followingId === followingId);
  },

  toggleFollow(followerId, followingId) {
    let follows = this.getFollows();
    const index = follows.findIndex(f => f.followerId === followerId && f.followingId === followingId);
    if (index !== -1) {
      // Unfollow
      follows.splice(index, 1);
    } else {
      // Follow
      follows.push({
        followerId,
        followingId,
        createdAt: new Date().toISOString()
      });
    }
    localStorage.setItem(DB_KEYS.FOLLOWS, JSON.stringify(follows));
  },

  // Missions Control
  getMissions() {
    return JSON.parse(localStorage.getItem(DB_KEYS.MISSIONS)) || defaultMissions;
  },

  addMission(mission) {
    const m = {
      id: 'm_' + Date.now(),
      title: mission.title,
      category: mission.category || 'DSA',
      difficulty: mission.difficulty || 'Medium',
      xp: parseInt(mission.xp) || 50,
      createdBy: mission.createdBy,
      tasks: mission.tasks.map(t => ({ text: t, completed: false })),
      completedBy: []
    };
    const missions = this.getMissions();
    missions.unshift(m);
    localStorage.setItem(DB_KEYS.MISSIONS, JSON.stringify(missions));
    return m;
  },

  toggleMissionTask(missionId, taskIndex) {
    const missions = this.getMissions();
    const mIndex = missions.findIndex(m => m.id === missionId);
    if (mIndex !== -1) {
      const mission = missions[mIndex];
      mission.tasks[taskIndex].completed = !mission.tasks[taskIndex].completed;
      
      // Check if all tasks in mission are completed
      const allCompleted = mission.tasks.every(t => t.completed);
      const currUser = this.getCurrentUser();
      
      const hasCompletedBefore = mission.completedBy.includes(currUser.username);
      
      if (allCompleted && !hasCompletedBefore) {
        mission.completedBy.push(currUser.username);
        
        // Award XP and points
        currUser.xp += mission.xp;
        // Level up algorithm (every 500 XP is 1 level)
        currUser.level = Math.floor(currUser.xp / 500) + 1;
        // Increase streak if learning today
        currUser.streak += 1;
        // Add activity
        const todayStr = new Date().toISOString().split('T')[0];
        currUser.activities.unshift({
          id: 'act_' + Date.now(),
          date: todayStr,
          type: `Completed ${mission.title}`,
          points: mission.xp
        });

        // Award some community quality score
        currUser.communityScore = (currUser.communityScore || 0) + 20;

        // Save back
        this.setCurrentUser(currUser);
      } else if (!allCompleted && hasCompletedBefore) {
        // Remove completion
        mission.completedBy = mission.completedBy.filter(username => username !== currUser.username);
        currUser.xp = Math.max(0, currUser.xp - mission.xp);
        currUser.level = Math.floor(currUser.xp / 500) + 1;
        currUser.streak = Math.max(0, currUser.streak - 1);
        currUser.activities = currUser.activities.filter(act => !act.type.includes(mission.title));
        this.setCurrentUser(currUser);
      }
      
      localStorage.setItem(DB_KEYS.MISSIONS, JSON.stringify(missions));
    }
  },

  // Posts Feed
  getPosts() {
    return JSON.parse(localStorage.getItem(DB_KEYS.POSTS)) || defaultPosts;
  },

  addPost(title, content, category, tags = [], visibility = 'Public', isAchievement = false, achievementData = null) {
    const currUser = this.getCurrentUser();
    const newPost = {
      id: 'p_' + Date.now(),
      authorId: currUser.id,
      title,
      content,
      category,
      tags,
      likes: [],
      comments: [],
      visibility,
      isAchievementCard: isAchievement,
      achievementData,
      createdAt: new Date().toISOString()
    };
    
    const posts = this.getPosts();
    posts.unshift(newPost);
    localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));

    // Increase user quality score for publishing content
    currUser.communityScore = (currUser.communityScore || 0) + 10;
    
    // Log user activity
    currUser.activities.unshift({
      id: 'act_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      type: `Shared post: ${title}`,
      points: 10
    });
    this.setCurrentUser(currUser);

    return newPost;
  },

  likePost(postId, userId) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      const index = post.likes.indexOf(userId);
      if (index !== -1) {
        post.likes.splice(index, 1);
      } else {
        post.likes.push(userId);
      }
      localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
    }
  },

  addComment(postId, userId, commentText) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      const newComment = {
        id: 'c_' + Date.now(),
        userId,
        comment: commentText,
        createdAt: new Date().toISOString()
      };
      post.comments.push(newComment);
      localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));

      // Award a tiny score to the commenter
      const users = this.getUsers();
      const commenter = users.find(u => u.id === userId);
      if (commenter) {
        commenter.communityScore = (commenter.communityScore || 0) + 2;
        this.saveUser(commenter);
      }
    }
  },

  deletePost(postId) {
    let posts = this.getPosts();
    posts = posts.filter(p => p.id !== postId);
    localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
  },

  // Reports Moderation
  getReports() {
    return JSON.parse(localStorage.getItem(DB_KEYS.REPORTS)) || [];
  },

  addReport(reportedById, targetId, reason) {
    const reports = this.getReports();
    const newReport = {
      id: 'r_' + Date.now(),
      reportedBy: reportedById,
      targetId, // post ID or comment ID or user ID
      reason,
      status: 'Pending', // Pending, Reviewed, Dismissed
      createdAt: new Date().toISOString()
    };
    reports.unshift(newReport);
    localStorage.setItem(DB_KEYS.REPORTS, JSON.stringify(reports));

    // Deduct quality score of the target if it gets reported
    // Let's see if the targetId is a post
    const posts = this.getPosts();
    const post = posts.find(p => p.id === targetId);
    if (post) {
      const users = this.getUsers();
      const author = users.find(u => u.id === post.authorId);
      if (author) {
        author.communityScore = Math.max(0, (author.communityScore || 0) - 15);
        this.saveUser(author);
      }
    }
  },

  resolveReport(reportId, action) {
    const reports = this.getReports();
    const rep = reports.find(r => r.id === reportId);
    if (rep) {
      rep.status = action; // 'Removed' or 'Dismissed'
      localStorage.setItem(DB_KEYS.REPORTS, JSON.stringify(reports));
    }
  },

  // Announcements
  getAnnouncements() {
    return JSON.parse(localStorage.getItem(DB_KEYS.ANNOUNCEMENTS)) || defaultAnnouncements;
  },

  addAnnouncement(title, content, authorName) {
    const announces = this.getAnnouncements();
    announces.unshift({
      id: 'an_' + Date.now(),
      title,
      content,
      author: authorName,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(DB_KEYS.ANNOUNCEMENTS, JSON.stringify(announces));
  }
};
