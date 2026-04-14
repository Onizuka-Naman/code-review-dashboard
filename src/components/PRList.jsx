import React from 'react';
import { GitPullRequestDraft, GitPullRequest } from 'lucide-react';
import { EmptyState } from './EmptyState';


export function PRList({ prs }) {
  if (!prs || prs.length === 0) {
    return (
      <div className="glass-panel h-full flex-column">
        <h2 className="section-title text-cyan" style={{ padding: '1.5rem 1.5rem 0' }}>
          <GitPullRequestDraft size={20} />
          Recent Pull Requests
        </h2>
        <div className="card-content">
          <EmptyState title="No Pull Requests" message="There are no active or recent pull requests for this repository." icon={GitPullRequest} />
        </div>
      </div>
    );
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
    <div className="glass-panel h-full flex-column">
      <h2 className="section-title text-cyan" style={{ padding: '1.5rem 1.5rem 0' }}>
        <GitPullRequestDraft size={20} />
        Recent Pull Requests
      </h2>
      
      <div className="card-content gap-1 flex-column">

        {prs.map((pr, i) => (
          <div key={pr.id} className="animate-fade-in" style={{
            background: 'rgba(16, 23, 42, 0.4)',
            border: '1px solid var(--border-light)',
            borderRadius: '12px',
            padding: '1rem',
            animationDelay: `${i * 0.05}s`
          }}>
            <div className="flex-between mb-1">
              <div className="align-center gap-05">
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
