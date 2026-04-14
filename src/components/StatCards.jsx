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

  const cardClasses = "glass-panel col-span-3 metric-card animate-fade-in";


  return (
    <>
      <div className={cardClasses} style={{ animationDelay: '0.1s' }}>

        <div className="metric-icon-wrapper text-cyan">
          <Star size={24} />
        </div>
        <div className="metric-content">
          <h3>Stars</h3>
          <p>{repoInfo.stargazers_count?.toLocaleString()}</p>
        </div>
      </div>

      <div className={cardClasses} style={{ animationDelay: '0.2s' }}>

        <div className="metric-icon-wrapper text-violet">
          <GitPullRequest size={24} />
        </div>
        <div className="metric-content">
          <h3>Forks</h3>
          <p>{repoInfo.forks_count?.toLocaleString()}</p>
        </div>
      </div>

      <div className={cardClasses} style={{ animationDelay: '0.3s' }}>

        <div className="metric-icon-wrapper text-pink">
          <Users size={24} />
        </div>
        <div className="metric-content">
          <h3>Issues</h3>
          <p>{repoInfo.open_issues_count?.toLocaleString()}</p>
        </div>
      </div>

      <div className={cardClasses} style={{ animationDelay: '0.4s' }}>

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
