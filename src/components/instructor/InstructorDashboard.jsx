import React, { useState, useEffect } from 'react';
import { mockDb } from '../../lib/mockDb';
import { 
  Users, 
  PlusCircle, 
  Map, 
  FileVideo, 
  Filter, 
  Megaphone,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Share2
} from 'lucide-react';

export function InstructorDashboard({ instructor, onUserUpdate }) {
  const [students, setStudents] = useState([]);
  const [missions, setMissions] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  
  // Filtering states
  const [collegeFilter, setCollegeFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');

  // Mission Builder State
  const [mTitle, setMTitle] = useState('');
  const [mCategory, setMCategory] = useState('DSA');
  const [mDifficulty, setMDifficulty] = useState('Medium');
  const [mXp, setMXp] = useState('100');
  const [mTasks, setMTasks] = useState(''); // comma-separated tasks
  const [mDescription, setMDescription] = useState('');

  // Roadmap Builder State
  const [roadmapModules, setRoadmapModules] = useState([
    { id: 'mod1', title: 'Arrays & Two Pointer', topics: ['Linear Search', 'Two Pointer Shifting'] },
    { id: 'mod2', title: 'Trees & Graph Theory', topics: ['Binary Trees', 'BFS Traversal', 'DFS Traversal'] }
  ]);
  const [newModTitle, setNewModTitle] = useState('');
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [selectedModId, setSelectedModId] = useState('mod1');

  // Resource Management State
  const [resources, setResources] = useState([
    { id: 'r1', title: 'Subqueries & Joins Mastery PDF', type: 'PDF', link: '#' },
    { id: 'r2', title: 'Visualising Binary Search Tree Rotations', type: 'Video', link: '#' }
  ]);
  const [resTitle, setResTitle] = useState('');
  const [resType, setResType] = useState('PDF');

  // Broadcast Alert State
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  const reloadData = () => {
    // Load student role accounts
    const allUsers = mockDb.getUsers();
    setStudents(allUsers.filter(u => u.role === 'Student'));
    setMissions(mockDb.getMissions());
    setAnnouncements(mockDb.getAnnouncements());
  };

  useEffect(() => {
    reloadData();
  }, []);

  const handleCreateMission = (e) => {
    e.preventDefault();
    if (!mTitle || !mTasks) return;

    const taskList = mTasks.split(',').map(t => t.trim()).filter(t => t !== '');
    mockDb.addMission({
      title: mTitle,
      category: mCategory,
      difficulty: mDifficulty,
      xp: parseInt(mXp),
      createdBy: instructor.username,
      tasks: taskList
    });

    alert(`Mission "${mTitle}" published successfully! Students can access it immediately.`);
    setMTitle('');
    setMTasks('');
    setMDescription('');
    reloadData();
  };

  const handleAddModule = (e) => {
    e.preventDefault();
    if (!newModTitle) return;
    const newMod = {
      id: 'mod_' + Date.now(),
      title: newModTitle,
      topics: []
    };
    setRoadmapModules([...roadmapModules, newMod]);
    setNewModTitle('');
  };

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (!newTopicTitle) return;
    const updated = roadmapModules.map(mod => {
      if (mod.id === selectedModId) {
        return {
          ...mod,
          topics: [...mod.topics, newTopicTitle]
        };
      }
      return mod;
    });
    setRoadmapModules(updated);
    setNewTopicTitle('');
  };

  const handleAddResource = (e) => {
    e.preventDefault();
    if (!resTitle) return;
    setResources([...resources, { id: 'res_' + Date.now(), title: resTitle, type: resType, link: '#' }]);
    setResTitle('');
    alert('Resource uploaded successfully!');
  };

  const handlePostAnnouncement = (e) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;
    
    mockDb.addAnnouncement(annTitle, annContent, instructor.name);
    setAnnTitle('');
    setAnnContent('');
    alert('Announcement broadcasted to student portals!');
    reloadData();
  };

  // Filtered Students Calculation
  const filteredStudents = students.filter(student => {
    const matchCollege = collegeFilter === 'All' || student.college === collegeFilter;
    const matchBranch = branchFilter === 'All' || student.branch === branchFilter;
    const matchYear = yearFilter === 'All' || student.year === yearFilter;
    return matchCollege && matchBranch && matchYear;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Page Header */}
      <header className="header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Instructor Workspace</h1>
          <p>Guide computer engineering students, author course challenges, and oversee streaks.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <img src={instructor.avatar} alt="" className="avatar sm" />
          <span className="badge badge-blue">{instructor.name} (Mentor)</span>
        </div>
      </header>

      {/* Metrics Strip */}
      <section className="grid-cols-4">
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>TOTAL STUDENTS</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>5,400</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-blue)' }}>Under guidance</span>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-green)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>DAILY ACTIVE</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>3,200</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-green)' }}>+5% growth rate</span>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-purple)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>COMPLETION RATE</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>78%</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-purple)' }}>Missions target</span>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-amber)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AVERAGE STREAK</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>45 Days</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-amber)' }}>High consistency</span>
        </div>
      </section>

      {/* Split section: Mission Creator & Announcements */}
      <div className="grid-cols-2">
        
        {/* LeetCode-Style Mission Builder */}
        <section className="glass-card">
          <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PlusCircle size={20} className="text-blue" style={{ color: 'var(--accent-blue)' }} />
            Create Daily Challenge (LeetCode-style)
          </h3>
          <form onSubmit={handleCreateMission}>
            <div className="grid-cols-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Challenge Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Binary Search On Matrices" 
                  value={mTitle}
                  onChange={(e) => setMTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <label>Category</label>
                <select value={mCategory} onChange={(e) => setMCategory(e.target.value)}>
                  <option value="DSA">DSA</option>
                  <option value="DBMS">DBMS</option>
                  <option value="Development">Development</option>
                  <option value="OS">OS</option>
                </select>
              </div>
            </div>

            <div className="grid-cols-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Difficulty</label>
                <select value={mDifficulty} onChange={(e) => setMDifficulty(e.target.value)}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div>
                <label>XP Reward</label>
                <input 
                  type="number" 
                  value={mXp}
                  onChange={(e) => setMXp(e.target.value)}
                  required
                />
              </div>
              <div>
                <label>Deadline (days)</label>
                <input type="text" defaultValue="3 Days" style={{ color: 'var(--text-muted)' }} disabled />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea 
                placeholder="Write the challenge context and constraints..."
                value={mDescription}
                onChange={(e) => setMDescription(e.target.value)}
                style={{ minHeight: '60px' }}
              />
            </div>

            <div className="form-group">
              <label>Sub-tasks Checklist (comma separated)</label>
              <input 
                type="text" 
                placeholder="e.g. Read concept PDF, Solve 3 problems, Submit execution code" 
                value={mTasks}
                onChange={(e) => setMTasks(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Publish Challenge
            </button>
          </form>
        </section>

        {/* Announcement System & Resource Locker */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Broadcaster */}
          <section className="glass-card" style={{ borderLeft: '4px solid var(--accent-amber)' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Megaphone size={18} style={{ color: 'var(--accent-amber)' }} />
              Broadcast Student Announcement
            </h3>
            <form onSubmit={handlePostAnnouncement}>
              <div className="form-group">
                <input 
                  type="text" 
                  placeholder="Announcement Title (e.g. Placement Prep Drive)" 
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <textarea 
                  placeholder="Write the announcement description..." 
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  style={{ minHeight: '60px' }}
                  required
                />
              </div>
              <button type="submit" className="btn btn-secondary" style={{ width: '100%', borderColor: 'rgba(245,158,11,0.2)' }}>
                Broadcast Alert
              </button>
            </form>
          </section>

          {/* Resources locker */}
          <section className="glass-card">
            <h3>Resource Management</h3>
            <form onSubmit={handleAddResource} style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0' }}>
              <input 
                type="text" 
                placeholder="Upload guide title (e.g. Normalisation rules)" 
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                style={{ flex: 1 }}
                required
              />
              <select value={resType} onChange={(e) => setResType(e.target.value)} style={{ width: '100px' }}>
                <option value="PDF">PDF</option>
                <option value="Video">Video</option>
                <option value="Link">Link</option>
              </select>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                Add
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {resources.map(res => (
                <div key={res.id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  padding: '0.5rem', 
                  borderRadius: '6px', 
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.85rem'
                }}>
                  <span>📄 {res.title}</span>
                  <span className="badge badge-blue">{res.type}</span>
                </div>
              ))}
            </div>
          </section>

        </div>

      </div>

      {/* Curriculum Roadmap Builder */}
      <section className="glass-card">
        <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Map size={20} className="text-purple" style={{ color: 'var(--accent-purple)' }} />
          Curriculum Roadmap Tree Builder
        </h3>

        <div className="grid-cols-2" style={{ gap: '2rem' }}>
          {/* Module Creator */}
          <div>
            <form onSubmit={handleAddModule} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <input 
                type="text" 
                placeholder="New Roadmap Module (e.g. DBMS Normalisation)" 
                value={newModTitle}
                onChange={(e) => setNewModTitle(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-secondary">Add Module</button>
            </form>

            <label>Select Module to edit topics:</label>
            <select value={selectedModId} onChange={(e) => setSelectedModId(e.target.value)}>
              {roadmapModules.map(mod => (
                <option key={mod.id} value={mod.id}>{mod.title}</option>
              ))}
            </select>

            <form onSubmit={handleAddTopic} style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <input 
                type="text" 
                placeholder="Add sub-topic to selected module" 
                value={newTopicTitle}
                onChange={(e) => setNewTopicTitle(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">Add Topic</button>
            </form>
          </div>

          {/* Module View */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ color: 'var(--accent-purple)', marginBottom: '1rem' }}>Current Curriculum Hierarchy</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {roadmapModules.map(mod => (
                <div key={mod.id}>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>📦 Module: {mod.title}</strong>
                  <div style={{ paddingLeft: '1.5rem', marginTop: '0.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {mod.topics.length > 0 ? (
                      mod.topics.map((top, index) => (
                        <span key={index}>🔹 Topic: {top}</span>
                      ))
                    ) : (
                      <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>No sub-topics added.</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student Analytics with Filters */}
      <section className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h3>Student Performance Analytics</h3>
          
          {/* Filters Bar */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.03)', padding: '0.25rem 0.5rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <Filter size={12} className="text-muted" />
              <select 
                value={branchFilter} 
                onChange={(e) => setBranchFilter(e.target.value)}
                style={{ background: 'transparent', border: 'none', padding: '2px', fontSize: '0.8rem', width: '130px' }}
              >
                <option value="All">All Branches</option>
                <option value="Computer Engineering">Computer Eng</option>
                <option value="Information Technology">Information Tech</option>
                <option value="Computer Science">Computer Science</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.03)', padding: '0.25rem 0.5rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <Filter size={12} className="text-muted" />
              <select 
                value={yearFilter} 
                onChange={(e) => setYearFilter(e.target.value)}
                style={{ background: 'transparent', border: 'none', padding: '2px', fontSize: '0.8rem', width: '100px' }}
              >
                <option value="All">All Years</option>
                <option value="FE">First Year</option>
                <option value="SE">Second Year</option>
                <option value="TE">Third Year</option>
                <option value="BE">Fourth Year</option>
              </select>
            </div>
          </div>
        </div>

        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Branch</th>
              <th>Year</th>
              <th>Level</th>
              <th>Experience</th>
              <th>Streak</th>
              <th>Reputation</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id} className="leaderboard-row">
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <img src={student.avatar} alt="" className="avatar sm" />
                    <div>
                      <strong>{student.name}</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{student.username}</span>
                    </div>
                  </div>
                </td>
                <td>{student.branch}</td>
                <td>{student.year}</td>
                <td>{student.level}</td>
                <td style={{ fontWeight: 'bold' }}>{student.xp} XP</td>
                <td style={{ color: 'var(--accent-amber)' }}>🔥 {student.streak} Days</td>
                <td style={{ color: 'var(--accent-green)', fontWeight: 600 }}>{student.communityScore} CQS</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

    </div>
  );
}
