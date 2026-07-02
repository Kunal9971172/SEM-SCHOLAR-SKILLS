import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  Target, 
  Users, 
  Cpu, 
  UserCircle, 
  ShieldAlert, 
  Megaphone,
  BookOpen,
  ArrowRightLeft,
  Award
} from 'lucide-react';
import { mockDb } from '../lib/mockDb';

export function Sidebar({ currentTab, setCurrentTab, user, onRoleChange }) {
  const allUsers = mockDb.getUsers();

  const handleRoleSwitch = (e) => {
    const username = e.target.value;
    const switchedUser = mockDb.loginUserByUsername(username);
    if (switchedUser) {
      onRoleChange(switchedUser);
      // Reset tab based on new role
      if (switchedUser.role === 'Student') {
        setCurrentTab('dashboard');
      } else if (switchedUser.role === 'Instructor') {
        setCurrentTab('instructor-dashboard');
      } else if (switchedUser.role === 'Admin') {
        setCurrentTab('admin-dashboard');
      }
    }
  };

  const renderNavLinks = () => {
    if (user.role === 'Student') {
      return (
        <>
          <button 
            onClick={() => setCurrentTab('dashboard')} 
            className={`sidebar-link ${currentTab === 'dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            <span className="nav-label">Dashboard</span>
          </button>
          <button 
            onClick={() => setCurrentTab('community')} 
            className={`sidebar-link ${currentTab === 'community' ? 'active' : ''}`}
          >
            <Users size={18} />
            <span className="nav-label">Community</span>
          </button>
          <button 
            onClick={() => setCurrentTab('ai-mentor')} 
            className={`sidebar-link ${currentTab === 'ai-mentor' ? 'active' : ''}`}
          >
            <Cpu size={18} />
            <span className="nav-label">AI Mentor & JD</span>
          </button>
          <button 
            onClick={() => setCurrentTab('profile')} 
            className={`sidebar-link ${currentTab === 'profile' ? 'active' : ''}`}
          >
            <UserCircle size={18} />
            <span className="nav-label">My Profile</span>
          </button>
        </>
      );
    } else if (user.role === 'Instructor') {
      return (
        <>
          <button 
            onClick={() => setCurrentTab('instructor-dashboard')} 
            className={`sidebar-link ${currentTab === 'instructor-dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            <span className="nav-label">Instructor Hub</span>
          </button>
          <button 
            onClick={() => setCurrentTab('community')} 
            className={`sidebar-link ${currentTab === 'community' ? 'active' : ''}`}
          >
            <Users size={18} />
            <span className="nav-label">Community Guidance</span>
          </button>
          <button 
            onClick={() => setCurrentTab('profile')} 
            className={`sidebar-link ${currentTab === 'profile' ? 'active' : ''}`}
          >
            <UserCircle size={18} />
            <span className="nav-label">Profile</span>
          </button>
        </>
      );
    } else if (user.role === 'Admin') {
      return (
        <>
          <button 
            onClick={() => setCurrentTab('admin-dashboard')} 
            className={`sidebar-link ${currentTab === 'admin-dashboard' ? 'active' : ''}`}
          >
            <ShieldAlert size={18} />
            <span className="nav-label">Admin Control</span>
          </button>
          <button 
            onClick={() => setCurrentTab('community')} 
            className={`sidebar-link ${currentTab === 'community' ? 'active' : ''}`}
          >
            <Users size={18} />
            <span className="nav-label">Mod Feed</span>
          </button>
        </>
      );
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Award size={24} />
        <span>SEM SCHOLARS</span>
      </div>

      <nav className="sidebar-nav">
        {renderNavLinks()}
      </nav>

      <div className="role-selector-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <ArrowRightLeft size={14} className="text-muted" />
          <span className="role-selector-text" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Switch Sandbox Role
          </span>
        </div>
        <select 
          value={user.username} 
          onChange={handleRoleSwitch}
          style={{ 
            fontSize: '0.85rem', 
            padding: '0.5rem', 
            background: 'rgba(255,255,255,0.03)', 
            borderColor: 'var(--border-color)' 
          }}
        >
          {allUsers.map(u => (
            <option key={u.id} value={u.username}>
              {u.name} ({u.role})
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
