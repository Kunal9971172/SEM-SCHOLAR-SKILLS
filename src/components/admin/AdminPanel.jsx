import React, { useState, useEffect } from 'react';
import { mockDb } from '../../lib/mockDb';
import { 
  Users, 
  ShieldAlert, 
  Trash2, 
  Search, 
  Shield, 
  Home, 
  Building2, 
  AlertTriangle, 
  Check, 
  TrendingUp 
} from 'lucide-react';

export function AdminPanel({ adminUser, onUserUpdate }) {
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [posts, setPosts] = useState([]);
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');

  // College Creation state
  const [colleges, setColleges] = useState([
    { id: 'c1', name: 'ABC Institute of Technology', dept: 'Computer Science', count: 450 },
    { id: 'c2', name: 'DEF Engineering College', dept: 'Information Technology', count: 320 }
  ]);
  const [newColName, setNewColName] = useState('');
  const [newColDept, setNewColDept] = useState('');
  const [newColCount, setNewColCount] = useState('200');

  const reloadData = () => {
    setUsers(mockDb.getUsers());
    setReports(mockDb.getReports());
    setPosts(mockDb.getPosts());
  };

  useEffect(() => {
    reloadData();
  }, []);

  const handleRoleChange = (userId, newRole) => {
    const allUsers = mockDb.getUsers();
    const userToUpdate = allUsers.find(u => u.id === userId);
    if (userToUpdate) {
      userToUpdate.role = newRole;
      
      // If student is upgraded to Instructor, set verified badge
      if (newRole === 'Instructor') {
        userToUpdate.isVerifiedMentor = true;
      }

      mockDb.saveUser(userToUpdate);
      alert(`User @${userToUpdate.username}'s role was updated to ${newRole}`);
      reloadData();
      
      // Sync if currently active
      const curr = mockDb.getCurrentUser();
      if (curr.id === userId) {
        onUserUpdate(userToUpdate);
      }
    }
  };

  const handleDeletePost = (postId) => {
    if (window.confirm('Are you sure you want to permanently delete this post?')) {
      mockDb.deletePost(postId);
      alert('Post deleted.');
      reloadData();
    }
  };

  const handleResolveReport = (reportId, action, targetId) => {
    mockDb.resolveReport(reportId, action);
    
    if (action === 'Removed') {
      mockDb.deletePost(targetId);
      alert('Report resolved: Content removed.');
    } else {
      alert('Report resolved: Flag dismissed.');
    }
    reloadData();
  };

  const handleCreateCollege = (e) => {
    e.preventDefault();
    if (!newColName || !newColDept) return;

    const newCol = {
      id: 'col_' + Date.now(),
      name: newColName,
      dept: newColDept,
      count: parseInt(newColCount) || 100
    };

    setColleges([...colleges, newCol]);
    setNewColName('');
    setNewColDept('');
    setNewColCount('200');
    alert(`College community registered: ${newColName}`);
  };

  // Filtered users search calculation
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header */}
      <header className="header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Admin Control Panel</h1>
          <p>Assign student roles, resolve safety reports, track metrics, and register colleges.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <img src={adminUser.avatar} alt="" className="avatar sm" />
          <span className="badge badge-rose">Root Control</span>
        </div>
      </header>

      {/* Admin stats */}
      <section className="grid-cols-4">
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-rose)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>PLATFORM USERS</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>25,000</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-rose)' }}>Students + Instructors</span>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>DAILY ACTIVE</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>8,500</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-blue)' }}>34% engagement ratio</span>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-green)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>RETENTION RATE</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>92%</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-green)' }}>Weekly cohort sync</span>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-purple)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>REPORTS ACTIVE</span>
          <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>{reports.filter(r => r.status === 'Pending').length}</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent-purple)' }}>Safety queue</span>
        </div>
      </section>

      {/* Split sections */}
      <div className="grid-cols-2" style={{ gridTemplateColumns: '1.25fr 0.75fr', alignItems: 'start' }}>
        
        {/* User Role Management */}
        <section className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3>System User Management</h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.03)', padding: '0.4rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', width: '220px' }}>
              <Search size={14} className="text-muted" />
              <input 
                type="text" 
                placeholder="Search name, username..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ background: 'transparent', border: 'none', padding: 0, fontSize: '0.85rem' }}
              />
            </div>
          </div>

          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Current Role</th>
                <th style={{ textAlign: 'right' }}>Modify Role</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id} className="leaderboard-row">
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <img src={u.avatar} alt="" className="avatar sm" />
                      <div>
                        <strong>{u.name}</strong>
                        <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{u.username}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${u.role === 'Admin' ? 'badge-rose' : u.role === 'Instructor' ? 'badge-blue' : 'badge-purple'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <select 
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      style={{ padding: '0.35rem', fontSize: '0.8rem', width: '120px' }}
                    >
                      <option value="Student">Student</option>
                      <option value="Instructor">Instructor</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Moderation & Report Center */}
        <section className="glass-card" style={{ borderLeft: '4px solid var(--accent-rose)' }}>
          <h3>Smart AI Moderation Inbox</h3>
          <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Flagged user contributions or safety reports.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {reports.filter(r => r.status === 'Pending').length > 0 ? (
              reports.filter(r => r.status === 'Pending').map(rep => {
                const reporterName = rep.reportedBy === 'AI Moderation System' ? 'AI Moderation' : `@${mockDb.getUsers().find(u => u.id === rep.reportedBy)?.username || 'user'}`;
                
                return (
                  <div key={rep.id} style={{ 
                    background: 'rgba(244, 63, 94, 0.04)', 
                    border: '1px solid rgba(244, 63, 94, 0.2)', 
                    borderRadius: '8px', 
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge badge-rose" style={{ fontSize: '0.7rem' }}>Report Active</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>By: {reporterName}</span>
                    </div>

                    <p style={{ fontSize: '0.85rem', margin: 0 }}>
                      Reason: <strong>{rep.reason}</strong>
                    </p>

                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.5rem' }}>
                      <button 
                        className="btn btn-secondary" 
                        onClick={() => handleResolveReport(rep.id, 'Dismissed', rep.targetId)}
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                      >
                        Ignore
                      </button>
                      <button 
                        className="btn btn-danger" 
                        onClick={() => handleResolveReport(rep.id, 'Removed', rep.targetId)}
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                      >
                        Delete Post
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div style={{ padding: '3rem 0', textSelf: 'center', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Check size={32} style={{ color: 'var(--accent-green)', marginBottom: '1rem', opacity: 0.5 }} />
                <p style={{ fontSize: '0.85rem' }}>Safety queue is empty. Good job!</p>
              </div>
            )}
          </div>
        </section>

      </div>

      {/* College Communities Section */}
      <section className="glass-card">
        <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Building2 size={20} className="text-green" style={{ color: 'var(--accent-green)' }} />
          College Communities Manager
        </h3>

        <div className="grid-cols-2" style={{ gap: '2rem' }}>
          
          {/* Create College Form */}
          <form onSubmit={handleCreateCollege}>
            <div className="form-group">
              <label>College Name</label>
              <input 
                type="text" 
                placeholder="e.g. G.H. Patel College of Engineering" 
                value={newColName}
                onChange={(e) => setNewColName(e.target.value)}
                required
              />
            </div>
            <div className="grid-cols-2" style={{ gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label>Branch / Department</label>
                <input 
                  type="text" 
                  placeholder="e.g. Computer Engineering" 
                  value={newColDept}
                  onChange={(e) => setNewColDept(e.target.value)}
                  required
                />
              </div>
              <div>
                <label>Student Count</label>
                <input 
                  type="number" 
                  value={newColCount}
                  onChange={(e) => setNewColCount(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Create Department Community
            </button>
          </form>

          {/* College Grid List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {colleges.map(col => (
              <div key={col.id} style={{ 
                padding: '1rem', 
                background: 'rgba(255,255,255,0.02)', 
                borderRadius: '8px', 
                border: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-primary)' }}>{col.name}</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Dept: {col.dept}</span>
                </div>
                <span className="badge badge-green">{col.count} Students</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Content Management Control (Missions & Posts delete list) */}
      <section className="glass-card">
        <h3>Content Management (Active Community Contributions)</h3>
        <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Moderators can directly delete user discussions or duplicate topics.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {posts.map(p => (
            <div key={p.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '0.85rem', 
              background: 'rgba(255,255,255,0.02)', 
              borderRadius: '8px', 
              border: '1px solid var(--border-color)' 
            }}>
              <div>
                <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{p.title}</strong>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Category: {p.category} | Likes: {p.likes.length}</span>
              </div>
              <button 
                className="btn btn-danger" 
                style={{ padding: '0.45rem', width: '32px', height: '32px' }}
                onClick={() => handleDeletePost(p.id)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
