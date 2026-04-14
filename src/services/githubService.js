const BASE_URL = 'https://api.github.com';

const API_CONFIG = {
  COMMITS_PER_PAGE: 30,
  PR_PER_PAGE: 15,
  CONTRIBUTORS_PER_PAGE: 10
};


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
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/contributors?per_page=${API_CONFIG.CONTRIBUTORS_PER_PAGE}`, {
    headers: getHeaders()
  });
  return handleResponse(res);
}


/**
 * Fetch recent commits for the repository
 */
export async function fetchRecentCommits(owner, repo) {
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/commits?per_page=${API_CONFIG.COMMITS_PER_PAGE}`, {
    headers: getHeaders()
  });
  return handleResponse(res);
}


/**
 * Fetch recent Pull Requests (Open/Closed/Merged)
 */
export async function fetchRecentPRs(owner, repo) {
  const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls?state=all&per_page=${API_CONFIG.PR_PER_PAGE}`, {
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
