import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/student/Dashboard';
import { Profile } from './components/student/Profile';
import { Community } from './components/student/Community';
import { AIMentor } from './components/student/AIMentor';
import { InstructorDashboard } from './components/instructor/InstructorDashboard';
import { AdminPanel } from './components/admin/AdminPanel';
import { mockDb } from './lib/mockDb';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [viewedUsername, setViewedUsername] = useState(null);

  useEffect(() => {
    // Initialise current user
    setCurrentUser(mockDb.getCurrentUser());
  }, []);

  const handleRoleChange = (newUser) => {
    setCurrentUser(newUser);
    setViewedUsername(newUser.username);
  };

  const handleNavigateToProfile = (username) => {
    setViewedUsername(username);
    setCurrentTab('profile');
  };

  const renderContent = () => {
    if (!currentUser) return <div style={{ padding: '2rem' }}>Initializing application data...</div>;

    switch (currentTab) {
      case 'dashboard':
        return (
          <Dashboard 
            user={currentUser} 
            onUserUpdate={setCurrentUser} 
            onNavigate={(tab) => setCurrentTab(tab)} 
          />
        );
      case 'profile':
        return (
          <Profile 
            loggedInUser={currentUser} 
            viewedUsername={viewedUsername} 
            onNavigateToProfile={handleNavigateToProfile}
            onUserUpdate={setCurrentUser}
          />
        );
      case 'community':
        return (
          <Community 
            user={currentUser} 
            onNavigateToProfile={handleNavigateToProfile}
          />
        );
      case 'ai-mentor':
        return (
          <AIMentor 
            user={currentUser} 
          />
        );
      case 'instructor-dashboard':
        return (
          <InstructorDashboard 
            instructor={currentUser} 
            onUserUpdate={setCurrentUser}
          />
        );
      case 'admin-dashboard':
        return (
          <AdminPanel 
            adminUser={currentUser} 
            onUserUpdate={setCurrentUser}
          />
        );
      default:
        return (
          <Dashboard 
            user={currentUser} 
            onUserUpdate={setCurrentUser} 
            onNavigate={(tab) => setCurrentTab(tab)} 
          />
        );
    }
  };

  if (!currentUser) return null;

  return (
    <div className="app-container">
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          if (tab === 'profile') {
            setViewedUsername(currentUser.username); // Reset profile to self
          }
        }} 
        user={currentUser} 
        onRoleChange={handleRoleChange} 
      />
      
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
