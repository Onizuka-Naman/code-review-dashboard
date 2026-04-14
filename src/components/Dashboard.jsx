import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, GitBranch, Activity, ShieldAlert, Key, RefreshCcw } from 'lucide-react';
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
  const [refreshKey, setRefreshKey] = useState(0);
  
  const [repoInfo, setRepoInfo] = useState(null);
  const [commits, setCommits] = useState([]);
  const [contributors, setContributors] = useState([]);
  const [prs, setPrs] = useState([]);

  const [showTokenInput, setShowTokenInput] = useState(false);
  const [tokenInput, setTokenInput] = useState(getGithubToken() || '');

  const triggerRefresh = useCallback(() => {
    setRefreshKey(prev => prev + 1);
  }, []);


  useEffect(() => {
    async function loadData() {
      if (!repoQuery) return;
      
      // Robust owner/repo validation
      const parts = repoQuery.split('/').filter(Boolean);
      if (parts.length !== 2) {
        setError("Invalid format. Use 'owner/repo' (e.g., facebook/react)");
        setLoading(false);
        return;
      }
      
      const [owner, repo] = parts;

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
  }, [repoQuery, refreshKey]);


  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInputValue.trim()) {
      setRepoQuery(searchInputValue.trim());
    }
  };

  const handleSaveToken = () => {
    setGithubToken(tokenInput);
    setShowTokenInput(false);
    triggerRefresh();
  };


  return (
    <div className="app-container">
      {/* Header */}
      <header className="header-bar animate-fade-in">
        <div className="align-center gap-1">
          <div className="bg-violet-glow flex-center" style={{ width: '40px', height: '40px', borderRadius: '12px' }}>
            <Activity color="white" />
          </div>
          <h1 className="text-main m-0" style={{ fontSize: '1.5rem' }}>
            Code<span className="text-violet">Review</span> Insights
          </h1>
        </div>

        <div className="align-center gap-1">
          <button 
            onClick={triggerRefresh}
            className="glass-panel"
            style={{ padding: '0.5rem', background: 'transparent', cursor: 'pointer', display: 'flex', color: 'var(--text-muted)' }}
            title="Refresh Data"
          >
            <RefreshCcw size={16} className={loading ? 'animate-spin' : ''} />
          </button>

          <button 
            onClick={() => setShowTokenInput(!showTokenInput)}
            className="glass-panel align-center gap-1"
            style={{ padding: '0.5rem 1rem', background: 'transparent', cursor: 'pointer', color: 'var(--text-muted)' }}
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
        <div className="glass-panel animate-fade-in align-center gap-1" style={{ padding: '1rem', marginBottom: '2rem' }}>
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
            <div className="col-span-12 glass-panel animate-fade-in repo-header">
               <img src={repoInfo.owner.avatar_url} alt="owner" style={{ width: '80px', height: '80px', borderRadius: '20px', border: '2px solid rgba(138, 43, 226, 0.4)' }} />
               <div>
                 <h2 className="repo-title">
                    <GitBranch size={28} />
                    <a href={repoInfo.html_url} target="_blank" rel="noreferrer">
                      {repoInfo.full_name}
                    </a>
                 </h2>
                 <p className="repo-description">{repoInfo.description}</p>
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
