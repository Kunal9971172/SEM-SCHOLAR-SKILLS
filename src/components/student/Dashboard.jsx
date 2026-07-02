import React, { useState, useEffect } from 'react';
import { mockDb } from '../../lib/mockDb';
import { 
  Flame, 
  Award, 
  CheckSquare, 
  Square, 
  Lock, 
  PlayCircle, 
  CheckCircle2, 
  HelpCircle,
  Share2,
  TrendingUp
} from 'lucide-react';

export function Dashboard({ user, onUserUpdate, onNavigate }) {
  const [missions, setMissions] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [currentShareCard, setCurrentShareCard] = useState(null);

  useEffect(() => {
    setMissions(mockDb.getMissions());
    // Load leaderboard sorted by XP
    const users = mockDb.getUsers().filter(u => u.role === 'Student');
    users.sort((a, b) => b.xp - a.xp);
    setLeaderboard(users);
    setAnnouncements(mockDb.getAnnouncements());
  }, [user]);

  // Today's Mission is usually the first incomplete or active mission
  const activeMission = missions.find(m => !m.completedBy.includes(user.username)) || missions[0];

  const handleTaskToggle = (missionId, taskIdx) => {
    mockDb.toggleMissionTask(missionId, taskIdx);
    // Reload database state
    setMissions(mockDb.getMissions());
    const updatedUser = mockDb.getCurrentUser();
    onUserUpdate(updatedUser);
  };

  // Generate share achievement card
  const handleShareAchievement = () => {
    const cardData = {
      title: 'SEM SCHOLARS SKILLS',
      achievement: 'Achievement Unlocked',
      streak: `${user.streak} Day Streak`,
      dsaProgress: `${user.skills.DSA}%`,
      tag: '#consistency #learning'
    };
    setCurrentShareCard(cardData);
    setShowShareModal(true);
  };

  const publishShareToCommunity = () => {
    if (currentShareCard) {
      mockDb.addPost(
        `Achieved a ${user.streak} Day Coding Streak! 🔥`,
        `Proud to share my learning progress on SEM SCHOLARS. DSA is currently at ${user.skills.DSA}%. Ready for interview challenges!`,
        'Achievement',
        ['#achievement', '#coding', '#growth'],
        'Public',
        true,
        {
          type: 'Streak & Progress',
          label: `${user.streak} Day Learning Streak`,
          sublabel: `DSA Progress: ${user.skills.DSA}%`
        }
      );
      setShowShareModal(false);
      alert('Achievement successfully shared to Community Feed!');
    }
  };

  // Generate contribution cells (simulating 53 weeks x 7 days)
  const renderContributionHeatmap = () => {
    const cells = [];
    const seed = user.username === 'kunal' ? 42 : 15;
    
    // Total 120 cells for simple UI containment
    for (let i = 0; i < 120; i++) {
      let level = 'level-0';
      // Render some patterns representing consistent learning days
      if (i % 7 === 1 || i % 11 === 3) level = 'level-1';
      if (i % 13 === 0 || i % 8 === 4) level = 'level-2';
      if (i % 19 === 0 || i % 25 === 0) level = 'level-3';
      if (i % 30 === 0) level = 'level-4';
      
      // Highlight today's completion if the user did something recently
      if (i === 119 && user.xp > 2450) {
        level = 'level-4';
      }

      cells.push(
        <div 
          key={i} 
          className={`heatmap-cell ${level}`} 
          title={`Activity Day ${i + 1}`}
        />
      );
    }
    return cells;
  };

  // Define skill bars
  const skillItems = [
    { name: 'DSA', progress: user.skills.DSA || 0, color: 'var(--accent-blue)' },
    { name: 'DBMS', progress: user.skills.DBMS || 0, color: 'var(--accent-purple)' },
    { name: 'Development', progress: user.skills.Development || 0, color: 'var(--accent-green)' }
  ];

  return (
    <div className="animate-fade-in">
      {/* Header section */}
      <header className="header" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img src={user.avatar} alt={user.name} className="avatar lg" />
            <div>
              <h1 style={{ marginBottom: '0.2rem' }}>{user.name}</h1>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="badge badge-blue">Level {user.level} Engineer</span>
                <span className="badge badge-amber" style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Flame size={12} fill="var(--accent-amber)" /> {user.streak} Day Streak
                </span>
                <span className="badge badge-green">Rep: {user.communityScore} CQS</span>
              </p>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="glass-card" style={{ padding: '0.75rem 1.25rem', textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>TOTAL EXPERIENCE</span>
            <h2 style={{ color: 'var(--accent-blue)', margin: 0 }}>{user.xp} XP</h2>
          </div>
          <button className="btn btn-primary" onClick={handleShareAchievement} style={{ alignSelf: 'center' }}>
            <Share2 size={16} /> Share Card
          </button>
        </div>
      </header>

      {/* Announcements */}
      {announcements.length > 0 && (
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-amber)', marginBottom: '2rem', padding: '1rem' }}>
          <h4 style={{ color: 'var(--accent-amber)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={16} /> Announcement: {announcements[0].title}
          </h4>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem' }}>{announcements[0].content} — <i>{announcements[0].author}</i></p>
        </div>
      )}

      <div className="grid-cols-3" style={{ gridTemplateColumns: '2fr 1fr 1fr', alignItems: 'start' }}>
        
        {/* Left main: Today's Mission & Roadmap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Section 1: Today's Mission */}
          {activeMission && (
            <section className="glass-card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <span className="badge badge-blue">{activeMission.category} Challenge</span>
                  <h3 style={{ marginTop: '0.5rem', marginBottom: '0.2rem' }}>{activeMission.title}</h3>
                  <p style={{ fontSize: '0.85rem' }}>Created by instructor: @{activeMission.createdBy}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="badge badge-green">+{activeMission.xp} XP Reward</span>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Difficulty: {activeMission.difficulty}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1.5rem 0' }}>
                {activeMission.tasks.map((task, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => handleTaskToggle(activeMission.id, idx)}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      cursor: 'pointer',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.02)',
                      transition: 'background var(--transition-fast)'
                    }}
                    className="task-item"
                  >
                    {task.completed ? (
                      <CheckSquare size={20} className="text-green" style={{ color: 'var(--accent-green)' }} />
                    ) : (
                      <Square size={20} className="text-muted" />
                    )}
                    <span style={{ 
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)' 
                    }}>
                      {task.text}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {activeMission.tasks.filter(t => t.completed).length} of {activeMission.tasks.length} tasks complete
                </span>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    // Complete remaining tasks
                    activeMission.tasks.forEach((t, i) => {
                      if (!t.completed) handleTaskToggle(activeMission.id, i);
                    });
                  }}
                  disabled={activeMission.completedBy.includes(user.username)}
                >
                  {activeMission.completedBy.includes(user.username) ? 'Mission Completed' : 'Complete Mission'}
                </button>
              </div>
            </section>
          )}

          {/* Section 4: Roadmap Progress Tree */}
          <section className="glass-card">
            <h3>Learning Roadmap</h3>
            <p style={{ marginBottom: '1.5rem' }}>Track your curriculum path and unlock next topics by completing skills.</p>
            
            <div className="roadmap-tree">
              <div className="roadmap-node">
                <div className="roadmap-node-card completed">
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-green)', marginRight: '6px', verticalAlign: 'middle' }} />
                  Programming Essentials (Completed)
                </div>
              </div>

              <div className="roadmap-node">
                <div className="roadmap-node-card completed">
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-green)', marginRight: '6px', verticalAlign: 'middle' }} />
                  OOP Principles (Completed)
                </div>
              </div>

              <div className="roadmap-node">
                <div className="roadmap-node-card current" onClick={() => onNavigate('ai-mentor')}>
                  <PlayCircle size={16} style={{ color: 'var(--accent-blue)', marginRight: '6px', verticalAlign: 'middle', animation: 'pulse 2s infinite' }} />
                  Data Structures & Algorithms (Current Active)
                </div>
              </div>

              <div className="roadmap-node">
                <div className="roadmap-node-card locked">
                  <Lock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Database Management Systems (DBMS) - Locked
                </div>
              </div>

              <div className="roadmap-node">
                <div className="roadmap-node-card locked">
                  <Lock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Operating Systems (OS) - Locked
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Contribution Heatmap */}
          <section className="glass-card">
            <h3 style={{ marginBottom: '0.2rem' }}>Developer Journey Activity</h3>
            <p style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>Based on missions finished, code uploads, and chat guidance.</p>
            <div className="heatmap-container">
              <div className="heatmap-grid">
                {renderContributionHeatmap()}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>Less</span>
                <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                  <div className="heatmap-cell" />
                  <div className="heatmap-cell level-1" />
                  <div className="heatmap-cell level-2" />
                  <div className="heatmap-cell level-3" />
                  <div className="heatmap-cell level-4" />
                </div>
                <span>More</span>
              </div>
            </div>
          </section>

        </div>

        {/* Right Columns: Skill progress & Leaderboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Section 2: Skill progress */}
          <section className="glass-card">
            <h3 style={{ marginBottom: '1rem' }}>Skill Matrix</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {skillItems.map((s, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 500 }}>
                    <span>{s.name}</span>
                    <span style={{ color: s.color }}>{s.progress}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${s.progress}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Placement Eligibility Mock Card */}
          <section className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)' }}>
            <h4 style={{ color: 'var(--accent-green)' }}>Placement Eligibility</h4>
            <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
              Keep your average skill level above 60% and Community Quality Score above 700 to unlock Premium Placement Drives.
            </p>
            <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Average Skill:</span>
                <strong>{Math.round((user.skills.DSA + user.skills.DBMS + user.skills.Development)/3)}%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                <span>Reputation CQS:</span>
                <strong>{user.communityScore}</strong>
              </div>
            </div>
          </section>
        </div>

        {/* Section 5: Leaderboard */}
        <section className="glass-card" style={{ height: '100%' }}>
          <h3>Weekly Leaderboard</h3>
          <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Top engineering minds in ABC College</p>
          
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>Rank</th>
                <th>Student</th>
                <th style={{ textAlign: 'right' }}>XP</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((student, idx) => (
                <tr key={student.id} className="leaderboard-row" style={{ 
                  background: student.username === user.username ? 'rgba(59,130,246,0.08)' : 'transparent',
                  borderLeft: student.username === user.username ? '2px solid var(--accent-blue)' : 'none'
                }}>
                  <td style={{ fontWeight: idx < 3 ? 'bold' : 'normal', color: idx === 0 ? 'var(--accent-amber)' : idx === 1 ? 'silver' : idx === 2 ? '#cd7f32' : 'var(--text-secondary)' }}>
                    {idx + 1}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <img src={student.avatar} alt="" className="avatar sm" />
                      <div>
                        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500 }}>{student.name}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{student.username}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '0.85rem' }}>
                    {student.xp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

      </div>

      {/* Share Modal Dialog */}
      {showShareModal && currentShareCard && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div className="glass-card" style={{ maxWidth: '450px', width: '100%', margin: '1rem' }}>
            <h3>Share Achievement Card</h3>
            <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Preview your auto-generated developer growth card to post on the community network.
            </p>

            <div className="share-preview-card">
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.8 }}>
                {currentShareCard.title}
              </div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-amber)', margin: '1rem 0' }}>
                🏆 {currentShareCard.achievement}
              </h2>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0', textShadow: '0 0 15px rgba(245, 158, 11, 0.4)' }}>
                {currentShareCard.streak}
              </div>
              <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)', margin: '1rem 0' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>DSA Learning Progress</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>{currentShareCard.dsaProgress}</div>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                Keep Growing 🚀
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-secondary" onClick={() => setShowShareModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={publishShareToCommunity}>
                Share to Community
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
