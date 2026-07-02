import React, { useState } from 'react';
import { aiEngine } from '../../lib/aiEngine';
import { 
  Bot, 
  User, 
  Send, 
  Briefcase, 
  FileText, 
  Calendar, 
  CheckCircle, 
  XCircle,
  HelpCircle,
  Clock,
  ChevronRight
} from 'lucide-react';

export function AIMentor({ user }) {
  // AI Chat Mentor State
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'mentor',
      message: `Hello @${user.username}! I am your AI Career Mentor. I've analyzed your skill profile (DSA: ${user.skills.DSA}%, DBMS: ${user.skills.DBMS}%, Development: ${user.skills.Development}%). How can I assist you in your preparation today?`
    }
  ]);

  // JD & Resume Matcher State
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [daysRemaining, setDaysRemaining] = useState('7');
  const [matchResult, setMatchResult] = useState(null);
  const [isMatching, setIsMatching] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const newHistory = [...chatHistory, { sender: 'user', message: userMsg }];
    setChatHistory(newHistory);
    setChatInput('');

    // Query simulated AI
    setTimeout(() => {
      const response = aiEngine.askMentor(userMsg, user.skills);
      setChatHistory(prev => [...prev, { sender: 'mentor', message: response }]);
    }, 600);
  };

  const handleStartMatching = () => {
    if (!resumeText || !jdText) {
      alert('Please fill out both your resume details and the target Job Description.');
      return;
    }

    setIsMatching(true);
    setTimeout(() => {
      const results = aiEngine.matchResumeAndJd(resumeText, jdText, daysRemaining);
      setMatchResult(results);
      setIsMatching(false);
    }, 1200);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', height: 'calc(100vh - 180px)', minHeight: '600px' }}>
      
      {/* LEFT PANEL: AI Chat Mentor */}
      <section className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--accent-blue-glow)', color: 'var(--accent-blue)' }}>
            <Bot size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0 }}>AI Mentor Chat</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Personalized guidance based on your skill levels</p>
          </div>
        </div>

        {/* Message logs */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem', marginBottom: '1rem' }}>
          {chatHistory.map((chat, idx) => (
            <div key={idx} style={{ 
              alignSelf: chat.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '85%',
              display: 'flex',
              gap: '0.5rem',
              flexDirection: chat.sender === 'user' ? 'row-reverse' : 'row'
            }}>
              <div style={{ 
                width: '28px', 
                height: '28px', 
                borderRadius: '50%', 
                background: chat.sender === 'user' ? 'var(--accent-purple-glow)' : 'var(--accent-blue-glow)',
                color: chat.sender === 'user' ? 'var(--accent-purple)' : 'var(--accent-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: '0.8rem'
              }}>
                {chat.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div style={{ 
                padding: '0.85rem 1rem', 
                borderRadius: '12px', 
                background: chat.sender === 'user' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                border: chat.sender === 'user' ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid var(--border-color)',
                fontSize: '0.9rem',
                lineHeight: 1.5
              }}>
                {chat.message}
              </div>
            </div>
          ))}
        </div>

        {/* Form input */}
        <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <input 
            type="text" 
            placeholder="Ask me: 'How should I prepare DSA?' or 'Analyze my DBMS stats'"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 1.25rem' }}>
            <Send size={16} />
          </button>
        </form>
      </section>

      {/* RIGHT PANEL: JD & Resume Matcher */}
      <section className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--accent-amber-glow)', color: 'var(--accent-amber)' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0 }}>JD & Resume Matcher</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Parse matching skills and get a personalized study sprint schedule</p>
          </div>
        </div>

        {!matchResult ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FileText size={14} /> Paste Resume (Text Format)
              </label>
              <textarea 
                placeholder="Paste your resume summary, projects, and skills listed..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                style={{ minHeight: '120px', fontSize: '0.85rem' }}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Briefcase size={14} /> Paste Target Job Description (JD)
              </label>
              <textarea 
                placeholder="Paste the job requirements, coding languages, and frameworks requested..."
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                style={{ minHeight: '120px', fontSize: '0.85rem' }}
              />
            </div>

            <div className="form-group" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} /> Days Remaining for Interview
                </label>
                <input 
                  type="number" 
                  min="1" 
                  max="30"
                  value={daysRemaining}
                  onChange={(e) => setDaysRemaining(e.target.value)}
                  style={{ padding: '0.5rem' }}
                />
              </div>
              <button 
                className="btn btn-primary" 
                style={{ height: '42px', marginTop: '1.5rem', flex: 1 }}
                onClick={handleStartMatching}
                disabled={isMatching}
              >
                {isMatching ? 'Analyzing Skills...' : 'Match Skills & Schedule'}
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* MATCH SCORE */}
            <div style={{ 
              padding: '1.25rem', 
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(59, 130, 246, 0.08) 100%)', 
              border: '1px solid var(--border-color)', 
              borderRadius: '8px', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}>
              <div>
                <h4 style={{ margin: 0, color: 'var(--accent-green)' }}>Skills Matching Complete</h4>
                <p style={{ fontSize: '0.8rem', margin: 0 }}>Review the missing blocks below to plan your study schedule.</p>
              </div>
              <button className="btn btn-secondary" onClick={() => setMatchResult(null)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                Reset Analysis
              </button>
            </div>

            {/* SKILLS CHIPS */}
            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={14} style={{ color: 'var(--accent-green)' }} /> Matched Skills ({matchResult.matchedSkills.length})
              </h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {matchResult.matchedSkills.length > 0 ? (
                  matchResult.matchedSkills.map(s => (
                    <span key={s} className="badge badge-green">{s}</span>
                  ))
                ) : (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>No common skills matched.</span>
                )}
              </div>

              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <XCircle size={14} style={{ color: 'var(--accent-rose)' }} /> Unmatched / Missing Skills ({matchResult.unmatchedSkills.length})
              </h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {matchResult.unmatchedSkills.length > 0 ? (
                  matchResult.unmatchedSkills.map(s => (
                    <span key={s} className="badge badge-rose">{s}</span>
                  ))
                ) : (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Excellent! You match 100% of skills.</span>
                )}
              </div>
            </div>

            {/* TIMELINE ROADMAP */}
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={14} style={{ color: 'var(--accent-blue)' }} /> Customized {daysRemaining} Day Sprint Schedule
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {matchResult.roadmap.map((dayPlan) => (
                  <div key={dayPlan.day} style={{ 
                    background: 'rgba(255,255,255,0.02)', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: '8px', 
                    padding: '0.85rem' 
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <strong style={{ fontSize: '0.85rem', color: 'var(--accent-blue)' }}>{dayPlan.title}</strong>
                      <span className="badge badge-amber" style={{ fontSize: '0.65rem' }}>Prepare</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', margin: 0 }}>
                      {dayPlan.task}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

    </div>
  );
}
