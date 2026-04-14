import React from 'react';
import { Award, Users } from 'lucide-react';
import { EmptyState } from './EmptyState';


export function ContributorSection({ contributors }) {
  if (!contributors || contributors.length === 0) {
    return (
      <div className="glass-panel h-full flex-column">
        <h2 className="section-title text-violet" style={{ padding: '1.5rem 1.5rem 0' }}>
          <Award size={20} />
          Top Contributors
        </h2>
        <div className="card-content">
          <EmptyState title="No Contributors" message="No contribution data available for this repository." icon={Users} />
        </div>
      </div>
    );
  }


  return (
    <div className="glass-panel w-full flex-column h-full" style={{ overflow: 'hidden' }}>
      <h2 className="section-title text-violet" style={{ padding: '1.5rem 1.5rem 0' }}>
        <Award size={20} />
        Top Contributors
      </h2>
      
      <div className="card-content gap-1 flex-column" style={{ paddingRight: '0.5rem' }}>

        {contributors.map((user, i) => (
          <div key={user.login} className="animate-fade-in align-center gap-1" style={{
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
