## File: src\App.css

`$ext

.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}

`


## File: src\App.jsx

`$ext

import React from 'react';
import { Dashboard } from './components/Dashboard';
import './index.css';

function App() {
  return (
    <Dashboard initialRepo="facebook/react" />
  );
}

export default App;

`


## File: src\index.css

`$ext

@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --bg-dark: #0a0e17;
  --bg-card: rgba(16, 23, 42, 0.6);
  --bg-card-hover: rgba(30, 41, 59, 0.8);
  
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  
  --accent-cyan: #00f0ff;
  --accent-violet: #8a2be2;
  --accent-pink: #ff0055;
  --accent-green: #39ff14;
  --accent-yellow: #facc15;
  --accent-red: #f87171;
  
  --border-light: rgba(148, 163, 184, 0.1);
  --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  --neon-glow-cyan: 0 0 10px rgba(0, 240, 255, 0.3), 0 0 20px rgba(0, 240, 255, 0.1);
  --neon-glow-violet: 0 0 10px rgba(138, 43, 226, 0.3), 0 0 20px rgba(138, 43, 226, 0.1);
  
  font-family: 'Outfit', system-ui, -apple-system, sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: dark;
  color: var(--text-main);
  background-color: var(--bg-dark);

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  margin: 0;
  display: flex;
  min-height: 100vh;
  min-width: 100vw;
  background: radial-gradient(circle at top right, #111827, var(--bg-dark));
  overflow-x: hidden;
}

#root {
  width: 100%;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  letter-spacing: -0.02em;
}

code, .code-font {
  font-family: 'JetBrains Mono', monospace;
}

/* Glassmorphism Utilities */
.glass-panel {
  background: var(--bg-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-light);
  border-radius: 16px;
  box-shadow: var(--glass-shadow);
  transition: all 0.3s ease;
}

.glass-panel:hover {
  background: var(--bg-card-hover);
  border-color: rgba(0, 240, 255, 0.2);
  box-shadow: var(--neon-glow-cyan);
}

.glass-panel.violet-hover:hover {
  border-color: rgba(138, 43, 226, 0.2);
  box-shadow: var(--neon-glow-violet);
}

/* Neon Text & Elements */
.text-cyan { color: var(--accent-cyan); text-shadow: 0 0 8px rgba(0, 240, 255, 0.4); }
.text-violet { color: var(--accent-violet); text-shadow: 0 0 8px rgba(138, 43, 226, 0.4); }
.text-pink { color: var(--accent-pink); text-shadow: 0 0 8px rgba(255, 0, 85, 0.4); }
.text-green { color: var(--accent-green); text-shadow: 0 0 8px rgba(57, 255, 20, 0.4); }
.text-muted { color: var(--text-muted); }

.bg-cyan-glow { background-color: var(--accent-cyan); box-shadow: var(--neon-glow-cyan); }
.bg-violet-glow { background-color: var(--accent-violet); box-shadow: var(--neon-glow-violet); }

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 0.5; }
  100% { transform: scale(1.5); opacity: 0; }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease forwards;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-dark);
}

::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.2);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 240, 255, 0.5);
}

/* Layout Utilities */
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
}

.col-span-12 { grid-column: span 12; }
.col-span-8 { grid-column: span 8; }
.col-span-4 { grid-column: span 4; }
.col-span-6 { grid-column: span 6; }
.col-span-3 { grid-column: span 3; }

@media (max-width: 1024px) {
  .col-span-8, .col-span-4 { grid-column: span 12; }
}

@media (max-width: 768px) {
  .col-span-6, .col-span-3 { grid-column: span 12; }
  .app-container { padding: 1rem; }
}

/* Shared Components & Elements */
.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  background: rgba(16, 23, 42, 0.8);
  border: 1px solid var(--border-light);
  color: var(--text-main);
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  width: 300px;
  outline: none;
  transition: all 0.3s ease;
}

.search-input:focus {
  border-color: var(--accent-cyan);
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  color: var(--text-muted);
}

.metric-card {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.metric-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.05);
}

.metric-content h3 {
  font-size: 0.875rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.25rem;
}

.metric-content p {
  font-size: 1.75rem;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
}

.section-title {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Avatar */
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--border-light);
  object-fit: cover;
}

/* Badges */
.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.badge-open {
  background: rgba(57, 255, 20, 0.1);
  color: var(--accent-green);
  border: 1px solid rgba(57, 255, 20, 0.2);
}

.badge-closed {
  background: rgba(248, 113, 113, 0.1);
  color: var(--accent-red);
  border: 1px solid rgba(248, 113, 113, 0.2);
}

.badge-merged {
  background: rgba(138, 43, 226, 0.1);
  color: var(--accent-violet);
  border: 1px solid rgba(138, 43, 226, 0.2);
}

/* Loader */
.loader-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  width: 100%;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 3px solid rgba(0, 240, 255, 0.1);
  border-radius: 50%;
  border-top-color: var(--accent-cyan);
  animation: spin 1s ease-in-out infinite;
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message {
  color: var(--accent-pink);
  background: rgba(255, 0, 85, 0.1);
  border: 1px solid rgba(255, 0, 85, 0.3);
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  text-align: center;
}

`


## File: src\main.jsx

`$ext

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

`


## File: src\components\CommitChart.jsx

`$ext

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export function CommitChart({ commits }) {
  if (!commits || commits.length === 0) {
    return <div className="text-muted">No commit data available.</div>;
  }

  // Aggregate commits by day
  const commitsByDate = commits.reduce((acc, current) => {
    // GitHub API returns ISO string '2023-10-25T10:20:30Z'
    const date = new Date(current.commit.author.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  // For visual appeal, let's reverse them so chronological is left-to-right
  const labels = Object.keys(commitsByDate).reverse();
  const dataPoints = Object.values(commitsByDate).reverse();

  const data = {
    labels,
    datasets: [
      {
        fill: true,
        label: 'Commits',
        data: dataPoints,
        borderColor: '#00f0ff',
        backgroundColor: 'rgba(0, 240, 255, 0.15)',
        tension: 0.4, // Smooth curve
        pointBackgroundColor: '#00f0ff',
        pointBorderColor: 'rgba(16, 23, 42, 1)',
        pointBorderWidth: 2,
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#00f0ff',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(16, 23, 42, 0.9)',
        titleColor: '#94a3b8',
        bodyColor: '#f8fafc',
        borderColor: 'rgba(0, 240, 255, 0.3)',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `${context.parsed.y} Commits`;
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          font: {
            family: "'JetBrains Mono', monospace",
            size: 11
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          stepSize: 1,
          font: {
            family: "'JetBrains Mono', monospace",
            size: 11
          }
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ height: '300px', width: '100%' }}>
      <Line options={options} data={data} />
    </div>
  );
}

`


## File: src\components\ContributorSection.jsx

`$ext

import React from 'react';
import { Award } from 'lucide-react';

export function ContributorSection({ contributors }) {
  if (!contributors || contributors.length === 0) {
    return <div className="text-muted">No contributors found.</div>;
  }

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <h2 className="section-title text-violet">
        <Award size={20} />
        Top Contributors
      </h2>
      
      <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {contributors.map((user, i) => (
          <div key={user.login} className="animate-fade-in" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.75rem',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '12px',
            border: '1px solid var(--border-light)',
            animationDelay: `${i * 0.05}s`
          }}>
            <img src={user.avatar_url} alt={user.login} className="avatar" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.9rem' }}>
                <a href={user.html_url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                   {user.login}
                </a>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {user.contributions} contributions
              </div>
            </div>
            
            {i === 0 && (
              <div title="Top Contributor">
                 <Award size={20} className="text-yellow" style={{ color: 'var(--accent-yellow)', textShadow: '0 0 10px rgba(250, 204, 21, 0.4)' }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

`


## File: src\components\Dashboard.jsx

`$ext

import React, { useState, useEffect } from 'react';
import { Search, GitBranch, Activity, ShieldAlert, Key } from 'lucide-react';
import { fetchRepoInfo, fetchRecentCommits, fetchContributors, fetchRecentPRs, getGithubToken, setGithubToken } from '../services/githubService';
import { StatCards } from './StatCards';
import { PRList } from './PRList';
import { ContributorSection } from './ContributorSection';
import { CommitChart } from './CommitChart';

export function Dashboard({ initialRepo = 'facebook/react' }) {
  const [repoQuery, setRepoQuery] = useState(initialRepo);
  const [searchInputValue, setSearchInputValue] = useState(initialRepo);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [repoInfo, setRepoInfo] = useState(null);
  const [commits, setCommits] = useState([]);
  const [contributors, setContributors] = useState([]);
  const [prs, setPrs] = useState([]);

  const [showTokenInput, setShowTokenInput] = useState(false);
  const [tokenInput, setTokenInput] = useState(getGithubToken() || '');

  useEffect(() => {
    async function loadData() {
      if (!repoQuery) return;
      const [owner, repo] = repoQuery.split('/');
      if (!owner || !repo) {
        setError("Invalid format. Use 'owner/repo'");
        return;
      }

      setLoading(true);
      setError(null);
      
      try {
        const info = await fetchRepoInfo(owner, repo);
        setRepoInfo(info);
        
        // Fetch remaining data in parallel
        const [commitData, contributorData, prData] = await Promise.all([
          fetchRecentCommits(owner, repo).catch(() => []),
          fetchContributors(owner, repo).catch(() => []),
          fetchRecentPRs(owner, repo).catch(() => [])
        ]);
        
        setCommits(commitData);
        setContributors(contributorData);
        setPrs(prData);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load repository data. Check rate limits or repo name.");
      } finally {
        setLoading(false);
      }
    }
    
    loadData();
  }, [repoQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInputValue.trim()) {
      setRepoQuery(searchInputValue.trim());
    }
  };

  const handleSaveToken = () => {
    setGithubToken(tokenInput);
    setShowTokenInput(false);
    // Trigger reload
    setRepoQuery(prev => prev + ' '); // hack to trigger effect
    setTimeout(() => setRepoQuery(searchInputValue.trim()), 0);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header-bar animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="bg-violet-glow" style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity color="white" />
          </div>
          <h1 className="text-main" style={{ fontSize: '1.5rem', margin: 0 }}>
            Code<span className="text-violet">Review</span> Insights
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button 
            onClick={() => setShowTokenInput(!showTokenInput)}
            className="glass-panel"
            style={{ padding: '0.5rem 1rem', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}
          >
            <Key size={16} /> PAT
          </button>
          
          <form onSubmit={handleSearch} className="search-input-wrapper">
             <Search size={18} className="search-icon" />
             <input 
               type="text" 
               className="search-input" 
               placeholder="owner/repo (e.g. facebook/react)" 
               value={searchInputValue}
               onChange={e => setSearchInputValue(e.target.value)}
             />
          </form>
        </div>
      </header>
      
      {showTokenInput && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
           <ShieldAlert size={20} className="text-yellow" />
           <div style={{ flex: 1 }}>
             <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Avoid 60 req/hr rate limits by adding a GitHub Personal Access Token (PAT). Stored locally.</p>
           </div>
           <input 
             type="password" 
             value={tokenInput} 
             onChange={e => setTokenInput(e.target.value)} 
             placeholder="ghp_xxxxxxxxxxx"
             style={{ padding: '0.5rem', borderRadius: '6px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--border-light)', color: 'white' }}
           />
           <button onClick={handleSaveToken} style={{ padding: '0.5rem 1rem', background: 'var(--accent-violet)', border: 'none', borderRadius: '6px', color: 'white', cursor: 'pointer' }}>Save</button>
        </div>
      )}

      {error && (
        <div className="error-message animate-fade-in">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loader-wrapper">
          <div className="spinner"></div>
          <p className="text-cyan" style={{ marginTop: '1rem' }}>Analyzing Repository...</p>
        </div>
      ) : (
        !error && repoInfo && (
          <div className="dashboard-grid">
            {/* Repo Header */}
            <div className="col-span-12 glass-panel animate-fade-in" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
               <img src={repoInfo.owner.avatar_url} alt="owner" style={{ width: '80px', height: '80px', borderRadius: '20px', border: '2px solid rgba(138, 43, 226, 0.4)' }} />
               <div>
                 <h2 style={{ fontSize: '2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <GitBranch size={28} />
                    <a href={repoInfo.html_url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                      {repoInfo.full_name}
                    </a>
                 </h2>
                 <p className="text-muted" style={{ marginTop: '0.5rem', maxWidth: '800px' }}>{repoInfo.description}</p>
               </div>
            </div>

            {/* Metrics Row */}
            <StatCards repoInfo={repoInfo} />

            {/* Main Content Area */}
            <div className="col-span-8">
              <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title text-cyan">Commit Frequency (Recent)</h2>
                <CommitChart commits={commits} />
              </div>
              
              <PRList prs={prs} />
            </div>

            {/* Sidebar */}
            <div className="col-span-4" style={{ height: 'calc(100% - 1.5rem)' }}>
               <ContributorSection contributors={contributors} />
            </div>
            
          </div>
        )
      )}
    </div>
  );
}

`


## File: src\components\PRList.jsx

`$ext

import React from 'react';
import { GitPullRequestDraft } from 'lucide-react';

export function PRList({ prs }) {
  if (!prs || prs.length === 0) {
    return <div className="text-muted">No recent pull requests.</div>;
  }

  const getStatusBadge = (pr) => {
    if (pr.merged_at) {
      return <span className="badge badge-merged">Merged</span>;
    }
    if (pr.state === 'closed') {
      return <span className="badge badge-closed">Closed</span>;
    }
    return <span className="badge badge-open">Open</span>;
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h2 className="section-title text-cyan">
        <GitPullRequestDraft size={20} />
        Recent Pull Requests
      </h2>
      
      <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {prs.map((pr, i) => (
          <div key={pr.id} className="animate-fade-in" style={{
            background: 'rgba(16, 23, 42, 0.4)',
            border: '1px solid var(--border-light)',
            borderRadius: '12px',
            padding: '1rem',
            animationDelay: `${i * 0.05}s`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <img src={pr.user?.avatar_url} alt={pr.user?.login} className="avatar" style={{width: '24px', height: '24px'}} />
                 <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{pr.user?.login}</span>
              </div>
              {getStatusBadge(pr)}
            </div>
            
            <a href={pr.html_url} target="_blank" rel="noreferrer" style={{ 
              color: 'var(--text-main)', 
              textDecoration: 'none', 
              fontWeight: 500,
              display: 'block',
              marginBottom: '0.5rem',
              lineHeight: 1.4,
              fontSize: '0.95rem'
            }}>
              {pr.title}
            </a>
            
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              #{pr.number} created on {new Date(pr.created_at).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

`


## File: src\components\StatCards.jsx

`$ext

import React from 'react';
import { GitPullRequest, Code2, Users, Star } from 'lucide-react';
import { calculateComplexityScore } from '../services/githubService';

export function StatCards({ repoInfo }) {
  if (!repoInfo) return null;

  const score = calculateComplexityScore(repoInfo);
  
  // Decide color based on score (higher = "hotter" color for complexity)
  let scoreColor = 'var(--accent-green)';
  if (score > 60) scoreColor = 'var(--accent-yellow)';
  if (score > 85) scoreColor = 'var(--accent-pink)';

  return (
    <>
      <div className="glass-panel col-span-3 metric-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="metric-icon-wrapper text-cyan">
          <Star size={24} />
        </div>
        <div className="metric-content">
          <h3>Stars</h3>
          <p>{repoInfo.stargazers_count?.toLocaleString()}</p>
        </div>
      </div>

      <div className="glass-panel col-span-3 metric-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="metric-icon-wrapper text-violet">
          <GitPullRequest size={24} />
        </div>
        <div className="metric-content">
          <h3>Forks</h3>
          <p>{repoInfo.forks_count?.toLocaleString()}</p>
        </div>
      </div>

      <div className="glass-panel col-span-3 metric-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div className="metric-icon-wrapper text-pink">
          <Users size={24} />
        </div>
        <div className="metric-content">
          <h3>Issues</h3>
          <p>{repoInfo.open_issues_count?.toLocaleString()}</p>
        </div>
      </div>

      <div className="glass-panel col-span-3 metric-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div className="metric-icon-wrapper" style={{ color: scoreColor }}>
          <Code2 size={24} />
        </div>
        <div className="metric-content">
          <h3>Complexity (Est)</h3>
          <p style={{ color: scoreColor }}>{score}/100</p>
        </div>
      </div>
    </>
  );
}

`


## File: src\services\githubService.js

`$ext

const BASE_URL = 'https://api.github.com';

// Use a Personal Access Token if provided, else rely on public rate limits (60/hr)
let getHeaders = () => {
  const token = localStorage.getItem('gh_token');
  return {
    'Accept': 'application/vnd.github+json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const setGithubToken = (token) => {
  if (token) {
    localStorage.setItem('gh_token', token);
  } else {
    localStorage.removeItem('gh_token');
  }
};

export const getGithubToken = () => {
    return localStorage.getItem('gh_token');
}

/**
 * Validates the response. Throws an error on 4xx/5xx responses.
 */
async function handleResponse(response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    let msg = errorData.message || `API error: ${response.status} ${response.statusText}`;
    
    // Check if it's a rate limit error
    if (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0') {
       msg = 'GitHub API rate limit exceeded. Please add a Personal Access Token or try again later.';
    }
    throw new Error(msg);
  }
  return response.json();
}

/**
 * Fetch basic repository metadata
 */
export async function fetchRepoInfo(owner, repo) {
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}`, {
    headers: getHeaders()
  });
  return handleResponse(res);
}

/**
 * Fetch top contributors
 */
export async function fetchContributors(owner, repo) {
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/contributors?per_page=10`, {
    headers: getHeaders()
  });
  return handleResponse(res);
}

/**
 * Fetch recent commits for the repository
 */
export async function fetchRecentCommits(owner, repo) {
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/commits?per_page=30`, {
    headers: getHeaders()
  });
  return handleResponse(res);
}

/**
 * Fetch recent Pull Requests (Open/Closed/Merged)
 */
export async function fetchRecentPRs(owner, repo) {
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls?state=all&per_page=15`, {
    headers: getHeaders()
  });
  return handleResponse(res);
}

/**
 * Helper to calculate a proxy "Complexity Score"
 * Since GitHub API doesn't provide cyclomatic complexity, we'll derive a normalized
 * score based on size, issues, watchers, and forks. This is just for demonstration.
 */
export function calculateComplexityScore(repoInfo) {
  if (!repoInfo) return 0;
  // Size gives a base.
  // Weight factors purely for aesthetic metric visualization
  const score = (repoInfo.size / 1000) + (repoInfo.open_issues_count / 10) + (repoInfo.forks_count / 100);
  // Cap at 100 and scale
  return Math.min(100, Math.round(score % 100 + 20)); // Return 20-100 range visually
}

`


