import React, { useState, useEffect } from 'react';
import { mockDb } from '../../lib/mockDb';
import { aiEngine } from '../../lib/aiEngine';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  AlertTriangle, 
  PlusCircle, 
  Hash, 
  Trophy, 
  Send,
  ExternalLink,
  BookMarked
} from 'lucide-react';

export function Community({ user, onNavigateToProfile }) {
  const [posts, setPosts] = useState([]);
  const [activeChannel, setActiveChannel] = useState('All');
  const [topContributors, setTopContributors] = useState([]);
  const [upcomingChallenges, setUpcomingChallenges] = useState([]);
  
  // Post Creator State
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postCategory, setPostCategory] = useState('DSA');
  const [postTags, setPostTags] = useState('');
  
  // Comment Section State (tracks active post comments text)
  const [commentInputs, setCommentInputs] = useState({}); // { postId: text }
  const [showComments, setShowComments] = useState({}); // { postId: boolean }

  // Report Modal State
  const [reportingPostId, setReportingPostId] = useState(null);
  const [reportReason, setReportReason] = useState('Spam');

  const channels = ['All', 'DSA', 'Development', 'AI', 'DBMS', 'Placement', 'Aptitude'];

  const reloadData = () => {
    let allPosts = mockDb.getPosts();
    // Filter posts by channel if not 'All'
    if (activeChannel !== 'All') {
      allPosts = allPosts.filter(p => p.category === activeChannel);
    }
    setPosts(allPosts);

    // Load top contributors (Students sorted by Quality Score)
    const contributors = mockDb.getUsers()
      .filter(u => u.role === 'Student')
      .sort((a, b) => (b.communityScore || 0) - (a.communityScore || 0))
      .slice(0, 5);
    setTopContributors(contributors);

    // Load upcoming challenges
    const activeMissions = mockDb.getMissions().slice(0, 3);
    setUpcomingChallenges(activeMissions);
  };

  useEffect(() => {
    reloadData();
  }, [activeChannel, user]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postTitle || !postContent) return;

    // Check content toxicity / spam via AI Engine
    const check = aiEngine.checkContent(postTitle + ' ' + postContent);
    const parsedTags = postTags
      .split(' ')
      .filter(t => t.trim() !== '')
      .map(t => t.startsWith('#') ? t.toLowerCase() : `#${t.toLowerCase()}`);

    // Create post in local db
    const createdPost = mockDb.addPost(
      postTitle, 
      postContent, 
      postCategory, 
      parsedTags, 
      'Public'
    );

    // If AI engine flagged toxic words, auto-report it to Admin Panel
    if (!check.isSafe) {
      mockDb.addReport('AI Moderation System', createdPost.id, `Toxic Content Flagged: [${check.flaggedWords.join(', ')}]`);
      alert('⚠️ Post contains content currently flagged by AI and is sent for review.');
    } else {
      alert('Post published successfully!');
    }

    // Reset Form
    setPostTitle('');
    setPostContent('');
    setPostCategory('DSA');
    setPostTags('');

    reloadData();
  };

  const handleLike = (postId) => {
    mockDb.likePost(postId, user.id);
    reloadData();
  };

  const handleCommentSubmit = (postId) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    mockDb.addComment(postId, user.id, text);
    setCommentInputs({ ...commentInputs, [postId]: '' });
    reloadData();
  };

  const handleReportSubmit = () => {
    if (!reportingPostId) return;
    mockDb.addReport(user.id, reportingPostId, reportReason);
    setReportingPostId(null);
    setReportReason('Spam');
    alert('Report submitted successfully. Admins will review this content.');
    reloadData();
  };

  const toggleComments = (postId) => {
    setShowComments({
      ...showComments,
      [postId]: !showComments[postId]
    });
  };

  const getUserDetails = (userId) => {
    const all = mockDb.getUsers();
    return all.find(u => u.id === userId) || { name: 'Unknown User', avatar: '', username: 'unknown' };
  };

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '240px 1fr 280px', gap: '2rem', alignItems: 'start' }}>
      
      {/* LEFT COLUMN: Profile snippet and Channels */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* User Card */}
        <div className="glass-card" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="avatar sm" 
            style={{ width: '60px', height: '60px', border: '2px solid var(--accent-blue)', cursor: 'pointer' }}
            onClick={() => onNavigateToProfile(user.username)}
          />
          <h4 style={{ marginTop: '0.75rem', marginBottom: '0.1rem', cursor: 'pointer' }} onClick={() => onNavigateToProfile(user.username)}>
            {user.name}
          </h4>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{user.username}</span>
          
          {user.role === 'Student' && (
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-around', fontSize: '0.8rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)' }}>Level</span>
                <strong>{user.level}</strong>
              </div>
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)' }}>XP</span>
                <strong>{user.xp}</strong>
              </div>
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)' }}>Rep</span>
                <strong>{user.communityScore}</strong>
              </div>
            </div>
          )}
        </div>

        {/* Channels */}
        <div className="glass-card" style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            Topic Channels
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {channels.map(channel => (
              <button 
                key={channel}
                className={`sidebar-link ${activeChannel === channel ? 'active' : ''}`}
                onClick={() => setActiveChannel(channel)}
                style={{ width: '100%', textTransform: 'none', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer' }}
              >
                <Hash size={14} className="text-muted" />
                <span>{channel}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* MIDDLE COLUMN: Feed, Create Post and Posts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Post Creator */}
        {user.role !== 'Admin' && (
          <section className="glass-card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
              <PlusCircle size={18} className="text-blue" style={{ color: 'var(--accent-blue)' }} />
              Publish a Technical Post
            </h3>
            
            <form onSubmit={handleCreatePost}>
              <div className="grid-cols-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label>Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Explaining Dynamic Programming" 
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label>Topic Category</label>
                  <select value={postCategory} onChange={(e) => setPostCategory(e.target.value)}>
                    <option value="DSA">DSA</option>
                    <option value="Development">Development</option>
                    <option value="AI">AI</option>
                    <option value="DBMS">DBMS</option>
                    <option value="Placement">Placement</option>
                    <option value="Aptitude">Aptitude</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Content Description</label>
                <textarea 
                  placeholder="Share details, coding explanations, queries, or placement links..."
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  style={{ minHeight: '100px', resize: 'vertical' }}
                  required
                />
              </div>

              <div className="grid-cols-2" style={{ gap: '1rem', alignItems: 'end' }}>
                <div>
                  <label>Tags (space separated)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. #dsa #arrays" 
                    value={postTags}
                    onChange={(e) => setPostTags(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ height: '42px', width: '100%' }}>
                  Post to Channel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Feed List */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {posts.length > 0 ? (
            posts.map(post => {
              const author = getUserDetails(post.authorId);
              const isLikedByMe = post.likes.includes(user.id);
              
              return (
                <div key={post.id} className="glass-card animate-fade-in" style={{ 
                  borderLeft: post.isAchievementCard ? '4px solid var(--accent-amber)' : '1px solid var(--border-color)' 
                }}>
                  {/* Header: Author details */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div 
                      style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
                      onClick={() => onNavigateToProfile(author.username)}
                    >
                      <img src={author.avatar} alt="" className="avatar sm" />
                      <div>
                        <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          {author.name}
                          {author.isVerifiedMentor && (
                            <span className="badge badge-blue" style={{ fontSize: '0.65rem', padding: '1px 4px', textTransform: 'none' }}>
                              ✓ Mentor
                            </span>
                          )}
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{author.username}</span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span className="badge badge-purple">{post.category}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  {/* Body Title & Content */}
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{post.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.75rem', whiteSpace: 'pre-wrap' }}>
                    {post.content}
                  </p>

                  {/* Rendering Achievement Share Card */}
                  {post.isAchievementCard && post.achievementData && (
                    <div className="share-preview-card" style={{ margin: '1rem 0' }}>
                      <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.8 }}>
                        SEM SCHOLARS SKILLS
                      </div>
                      <h4 style={{ color: 'var(--accent-amber)', margin: '0.5rem 0', fontSize: '1.1rem' }}>
                        🏆 {post.achievementData.type}
                      </h4>
                      <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0.5rem 0' }}>
                        {post.achievementData.label}
                      </h2>
                      <div style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                        {post.achievementData.sublabel}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                      {post.tags.map(t => (
                        <span key={t} style={{ fontSize: '0.8rem', color: 'var(--accent-blue)' }}>{t}</span>
                      ))}
                    </div>
                  )}

                  {/* Buttons Strip */}
                  <div style={{ 
                    display: 'flex', 
                    gap: '1.5rem', 
                    borderTop: '1px solid rgba(255,255,255,0.03)', 
                    paddingTop: '0.75rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)'
                  }}>
                    <button 
                      onClick={() => handleLike(post.id)}
                      style={{ background: 'transparent', border: 'none', color: isLikedByMe ? 'var(--accent-rose)' : 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Heart size={16} fill={isLikedByMe ? 'var(--accent-rose)' : 'transparent'} />
                      <span>{post.likes.length} Likes</span>
                    </button>
                    
                    <button 
                      onClick={() => toggleComments(post.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <MessageSquare size={16} />
                      <span>{post.comments.length} Comments</span>
                    </button>
                    
                    <button 
                      onClick={() => setReportingPostId(post.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', marginLeft: 'auto' }}
                    >
                      <AlertTriangle size={14} />
                      <span>Report</span>
                    </button>
                  </div>

                  {/* Comments Section */}
                  {showComments[post.id] && (
                    <div style={{ 
                      marginTop: '1rem', 
                      padding: '1rem', 
                      background: 'rgba(0,0,0,0.2)', 
                      borderRadius: '8px', 
                      border: '1px solid rgba(255,255,255,0.03)' 
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                        {post.comments.length > 0 ? (
                          post.comments.map(c => {
                            const cAuthor = getUserDetails(c.userId);
                            return (
                              <div key={c.id} style={{ fontSize: '0.85rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.2rem' }}>
                                  <img src={cAuthor.avatar} alt="" className="avatar sm" style={{ width: '20px', height: '20px' }} />
                                  <strong 
                                    style={{ color: 'var(--text-primary)', cursor: 'pointer' }}
                                    onClick={() => onNavigateToProfile(cAuthor.username)}
                                  >
                                    {cAuthor.name}
                                  </strong>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{cAuthor.username}</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', marginLeft: '1.6rem' }}>{c.comment}</p>
                              </div>
                            );
                          })
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            No comments yet. Write the first response.
                          </span>
                        )}
                      </div>

                      {user.role !== 'Admin' && (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <input 
                            type="text" 
                            placeholder="Add your input..."
                            value={commentInputs[post.id] || ''}
                            onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                            style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCommentSubmit(post.id);
                            }}
                          />
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.5rem', width: '38px', height: '38px' }}
                            onClick={() => handleCommentSubmit(post.id)}
                          >
                            <Send size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              );
            })
          ) : (
            <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No discussions in this channel. Try publishing a question.
            </div>
          )}
        </section>

      </div>

      {/* RIGHT COLUMN: Trending list, contributors, upcoming tasks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Trending tags */}
        <div className="glass-card" style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Hash size={16} className="text-blue" style={{ color: 'var(--accent-blue)' }} />
            Trending Topics
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
            <div>
              <span style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600 }}>#two_pointer</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>45 students solved today</span>
            </div>
            <div>
              <span style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600 }}>#react_context</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>12 discussions</span>
            </div>
            <div>
              <span style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600 }}>#sql_optimization</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>8 resources shared</span>
            </div>
          </div>
        </div>

        {/* Top Contributors */}
        <div className="glass-card" style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Trophy size={16} className="text-amber" style={{ color: 'var(--accent-amber)' }} />
            Top Contributors
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {topContributors.map((c, idx) => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => onNavigateToProfile(c.username)}>
                  <img src={c.avatar} alt="" className="avatar sm" style={{ width: '28px', height: '28px' }} />
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600 }}>{c.name}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>@{c.username}</span>
                  </div>
                </div>
                <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>{c.communityScore} CQS</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Challenges */}
        <div className="glass-card" style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookMarked size={16} className="text-purple" style={{ color: 'var(--accent-purple)' }} />
            Upcoming Missions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem' }}>
            {upcomingChallenges.map(m => (
              <div key={m.id} style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{m.title}</strong>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                  <span>Reward: +{m.xp} XP</span>
                  <span style={{ color: 'var(--accent-blue)' }}>{m.difficulty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Report Modal */}
      {reportingPostId && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div className="glass-card" style={{ maxWidth: '400px', width: '100%', margin: '1rem' }}>
            <h3>Report Community Post</h3>
            <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Select a reason to flag this post. Admins will review and moderate it within 24 hours.
            </p>

            <div className="form-group">
              <label>Reason for Flagging</label>
              <select value={reportReason} onChange={(e) => setReportReason(e.target.value)}>
                <option value="Spam">Spam / Advertising</option>
                <option value="Harassment">Harassment / Toxicity</option>
                <option value="Wrong Information">Wrong Information / Fake news</option>
                <option value="Unrelated Content">Unrelated to Computer Engineering</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-secondary" onClick={() => setReportingPostId(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleReportSubmit}>
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
