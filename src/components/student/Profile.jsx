import React, { useState, useEffect } from 'react';
import { mockDb } from '../../lib/mockDb';
import { 
  Flame, 
  Award, 
  MapPin, 
  GraduationCap, 
  Target, 
  UserPlus, 
  UserCheck, 
  Eye, 
  EyeOff, 
  Lock, 
  Calendar,
  Code
} from 'lucide-react';

export function Profile({ loggedInUser, viewedUsername, onNavigateToProfile, onUserUpdate }) {
  const [viewedUser, setViewedUser] = useState(null);
  const [isSelf, setIsSelf] = useState(true);
  const [followingList, setFollowingList] = useState([]);
  const [followersList, setFollowersList] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'Public',
    progressVisibility: 'Public',
    allowFollow: true
  });
  
  // Friends list for comparison
  const [friendsData, setFriendsData] = useState([]);

  useEffect(() => {
    const username = viewedUsername || loggedInUser.username;
    const targetUser = mockDb.getUserByUsername(username);
    
    if (targetUser) {
      setViewedUser(targetUser);
      const self = targetUser.id === loggedInUser.id;
      setIsSelf(self);
      
      // Load followers and following
      const followers = mockDb.getFollowers(targetUser.id);
      const following = mockDb.getFollowing(targetUser.id);
      setFollowersList(followers);
      setFollowingList(following);

      if (!self) {
        setIsFollowing(mockDb.isFollowing(loggedInUser.id, targetUser.id));
      }

      // Load settings
      if (targetUser.settings) {
        setPrivacySettings(targetUser.settings);
      }

      // Load followed friends comparison for own profile
      if (self) {
        const myFollowing = mockDb.getFollowing(loggedInUser.id);
        setFriendsData(myFollowing);
      }
    }
  }, [viewedUsername, loggedInUser]);

  const handleFollowToggle = () => {
    if (!viewedUser) return;
    mockDb.toggleFollow(loggedInUser.id, viewedUser.id);
    
    // Reload state
    setIsFollowing(mockDb.isFollowing(loggedInUser.id, viewedUser.id));
    setFollowersList(mockDb.getFollowers(viewedUser.id));
    
    // Increment stats/reputation
    if (!isFollowing) {
      viewedUser.communityScore = (viewedUser.communityScore || 0) + 15;
    } else {
      viewedUser.communityScore = Math.max(0, (viewedUser.communityScore || 0) - 15);
    }
    mockDb.saveUser(viewedUser);
  };

  const handlePrivacyChange = (key, value) => {
    const updatedSettings = { ...privacySettings, [key]: value };
    setPrivacySettings(updatedSettings);

    const updatedUser = {
      ...loggedInUser,
      settings: updatedSettings
    };
    mockDb.saveUser(updatedUser);
    onUserUpdate(updatedUser);
  };

  if (!viewedUser) {
    return <div className="glass-card">User not found</div>;
  }

  // Calculate accessibility based on privacy rules
  const hasAccessToProgress = () => {
    if (isSelf) return true;
    const progressVis = viewedUser.settings?.progressVisibility || 'Public';
    if (progressVis === 'Public') return true;
    if (progressVis === 'Followers Only') {
      return mockDb.isFollowing(loggedInUser.id, viewedUser.id);
    }
    return false; // Private
  };

  const canSeeProfile = () => {
    if (isSelf) return true;
    const profileVis = viewedUser.settings?.profileVisibility || 'Public';
    if (profileVis === 'Public') return true;
    if (profileVis === 'Followers Only') {
      return mockDb.isFollowing(loggedInUser.id, viewedUser.id);
    }
    return false; // Private
  };

  if (!canSeeProfile()) {
    return (
      <div className="glass-card animate-fade-in" style={{ textAlign: 'center', padding: '3rem' }}>
        <Lock size={48} className="text-muted" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
        <h2>Private Profile</h2>
        <p style={{ marginTop: '0.5rem' }}>@{viewedUser.username}'s profile visibility is set to Private.</p>
        {!isFollowing && viewedUser.settings?.allowFollow && (
          <button className="btn btn-primary" onClick={handleFollowToggle} style={{ marginTop: '1.5rem' }}>
            <UserPlus size={16} /> Follow to Request Access
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Profile Identity Card */}
      <section className="glass-card" style={{ 
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.6) 0%, rgba(30, 41, 59, 0.4) 100%)',
        position: 'relative' 
      }}>
        {isSelf && (
          <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', display: 'flex', gap: '0.5rem' }}>
            <span className="badge badge-purple" style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              <Eye size={12} /> My Profile
            </span>
          </div>
        )}

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <img src={viewedUser.avatar} alt={viewedUser.name} className="avatar lg" style={{ border: '4px solid var(--accent-blue)', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }} />
          
          <div style={{ flex: 1 }}>
            <h1 style={{ marginBottom: '0.25rem' }}>
              {viewedUser.name}
              {viewedUser.isVerifiedMentor && (
                <span className="badge badge-blue" style={{ marginLeft: '0.75rem', fontSize: '0.8rem', textTransform: 'none' }}>
                  ✓ Mentor
                </span>
              )}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '0.75rem' }}>
              @{viewedUser.username}
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <GraduationCap size={16} /> {viewedUser.college}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={16} /> {viewedUser.branch} {viewedUser.year ? `— ${viewedUser.year}` : ''}
              </span>
              {viewedUser.careerGoal && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-amber)' }}>
                  <Target size={16} /> {viewedUser.careerGoal}
                </span>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center', display: 'flex', gap: '1rem' }}>
            {!isSelf && viewedUser.role === 'Student' && (
              <button 
                className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
                onClick={handleFollowToggle}
              >
                {isFollowing ? (
                  <>
                    <UserCheck size={16} /> Following
                  </>
                ) : (
                  <>
                    <UserPlus size={16} /> Follow
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Stats strip */}
        {viewedUser.role === 'Student' && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(5, 1fr)', 
            gap: '1rem', 
            marginTop: '2rem', 
            paddingTop: '1.5rem', 
            borderTop: '1px solid var(--border-color)',
            textAlign: 'center'
          }}>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Followers</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{followersList.length}</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Following</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{followingList.length}</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Streak</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
                <Flame size={16} fill="var(--accent-amber)" /> {viewedUser.streak} Days
              </strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Experience</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--accent-blue)' }}>{viewedUser.xp} XP</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quality Score</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--accent-green)' }}>{viewedUser.communityScore || 0}</strong>
            </div>
          </div>
        )}
      </section>

      {/* Main split sections */}
      <div className="grid-cols-2" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
        
        {/* Left Side: Progress & Privacy settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Progress Section */}
          <article className="glass-card">
            <h3>Skills & Achievements</h3>
            {hasAccessToProgress() ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
                {viewedUser.skills ? (
                  Object.entries(viewedUser.skills).map(([skillName, pct]) => (
                    <div key={skillName}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                        <span>{skillName}</span>
                        <strong>{pct}%</strong>
                      </div>
                      <div className="progress-bar-container" style={{ height: '6px' }}>
                        <div 
                          className="progress-bar-fill" 
                          style={{ 
                            width: `${pct}%`, 
                            backgroundColor: skillName === 'DSA' ? 'var(--accent-blue)' : skillName === 'DBMS' ? 'var(--accent-purple)' : 'var(--accent-green)' 
                          }}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No skill data registered.</p>
                )}

                <div style={{ marginTop: '1rem' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>Unlocked Badges</h4>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {viewedUser.xp >= 500 && <span className="badge badge-blue">Beginner Coder</span>}
                    {viewedUser.xp >= 1500 && <span className="badge badge-purple">Problem Solver</span>}
                    {viewedUser.xp >= 2500 && <span className="badge badge-amber">Consistent Learner</span>}
                    {viewedUser.level >= 10 && <span className="badge badge-rose">Elite Engineer</span>}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>
                <EyeOff size={32} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Growth statistics are hidden by @{viewedUser.username}'s privacy settings.</p>
              </div>
            )}
          </article>

          {/* Privacy controls (Only for self profile) */}
          {isSelf && (
            <article className="glass-card">
              <h3>Profile Settings</h3>
              <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Manage who can review your skills portfolio and journey.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <label style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600 }}>Profile Visibility</label>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Who can see your basic profile tags</span>
                  </div>
                  <select 
                    style={{ width: '150px', padding: '0.4rem 0.75rem' }} 
                    value={privacySettings.profileVisibility || 'Public'}
                    onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                  >
                    <option value="Public">Public</option>
                    <option value="Followers Only">Followers Only</option>
                    <option value="Private">Private</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <label style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600 }}>Progress Visibility</label>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Who can view your skill bars and badges</span>
                  </div>
                  <select 
                    style={{ width: '150px', padding: '0.4rem 0.75rem' }} 
                    value={privacySettings.progressVisibility || 'Public'}
                    onChange={(e) => handlePrivacyChange('progressVisibility', e.target.value)}
                  >
                    <option value="Public">Public</option>
                    <option value="Followers Only">Followers Only</option>
                    <option value="Private">Private</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <label style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600 }}>Allow Follows</label>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Allow students to send follow networking links</span>
                  </div>
                  <input 
                    type="checkbox" 
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                    checked={privacySettings.allowFollow ?? true}
                    onChange={(e) => handlePrivacyChange('allowFollow', e.target.checked)}
                  />
                </div>
              </div>
            </article>
          )}

          {/* Peer Growth motivational comparison (Only on own profile) */}
          {isSelf && friendsData.length > 0 && (
            <article className="glass-card" style={{ borderLeft: '4px solid var(--accent-purple)' }}>
              <h3>Friend Growth Sync</h3>
              <p style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>Observe how your peers are executing their study schedules.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {friendsData.map(friend => (
                  <div key={friend.id} style={{ 
                    background: 'rgba(255,255,255,0.02)', 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => onNavigateToProfile(friend.username)}>
                        <img src={friend.avatar} alt="" className="avatar sm" />
                        <div>
                          <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{friend.name}</strong>
                          <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{friend.username}</span>
                        </div>
                      </div>
                      <span className="badge badge-amber" style={{ fontSize: '0.7rem' }}>🔥 {friend.streak} Streak</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                      <span>DSA: <strong>{friend.skills?.DSA || 0}%</strong></span>
                      <span>DBMS: <strong>{friend.skills?.DBMS || 0}%</strong></span>
                      <span>Dev: <strong>{friend.skills?.Development || 0}%</strong></span>
                    </div>

                    {friend.activities && friend.activities.length > 0 && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                        💡 Recent Activity: <strong>{friend.activities[0].type}</strong>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          )}

        </div>

        {/* Right Side: Timeline of Activities */}
        <div>
          <article className="glass-card" style={{ minHeight: '400px' }}>
            <h3>Learning Activity Timeline</h3>
            <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Chronological roadmap updates, certificates, and achievements.</p>
            
            <div style={{ marginTop: '1.5rem', paddingLeft: '0.5rem' }}>
              {viewedUser.activities && viewedUser.activities.length > 0 ? (
                viewedUser.activities.map((act) => {
                  // Format Date nicely
                  const dateObj = new Date(act.date);
                  const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                  
                  return (
                    <div key={act.id} className="timeline-item animate-fade-in">
                      <div className="timeline-dot" />
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)', display: 'block' }}>{act.type}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Earned +{act.points} points</span>
                        </div>
                        <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>{formattedDate}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '200px', color: 'var(--text-muted)' }}>
                  <Calendar size={32} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                  <p>No registered learning actions yet.</p>
                </div>
              )}
            </div>
          </article>
        </div>

      </div>

    </div>
  );
}
