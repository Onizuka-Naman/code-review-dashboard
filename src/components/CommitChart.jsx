import React, { useMemo } from 'react';
import { Activity } from 'lucide-react';
import { EmptyState } from './EmptyState';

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
    return <EmptyState title="No Commit Data" message="We couldn't find any recent commits for this branch." icon={Activity} />;
  }

  const { labels, dataPoints } = useMemo(() => {
    // Aggregate commits by day
    const commitsByDate = commits.reduce((acc, current) => {
      const date = new Date(current.commit.author.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

    return {
      labels: Object.keys(commitsByDate).reverse(),
      dataPoints: Object.values(commitsByDate).reverse()
    };
  }, [commits]);

  const themeColors = {
    cyan: '#00f0ff',
    muted: '#94a3b8',
    bgDark: 'rgba(16, 23, 42, 0.9)',
    border: 'rgba(0, 240, 255, 0.3)',
    grid: 'rgba(148, 163, 184, 0.1)'
  };


  const data = {
    labels,
    datasets: [
      {
        fill: true,
        label: 'Commits',
        data: dataPoints,
        borderColor: themeColors.cyan,
        backgroundColor: 'rgba(0, 240, 255, 0.15)',
        tension: 0.4,
        pointBackgroundColor: themeColors.cyan,
        pointBorderColor: 'rgba(16, 23, 42, 1)',
        pointBorderWidth: 2,
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: themeColors.cyan,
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
        backgroundColor: themeColors.bgDark,
        titleColor: themeColors.muted,
        bodyColor: '#f8fafc',
        borderColor: themeColors.border,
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
          color: themeColors.muted,
          font: {
            family: "'JetBrains Mono', monospace",
            size: 11
          }
        }
      },
      y: {
        grid: {
          color: themeColors.grid,
          drawBorder: false,
        },
        ticks: {
          color: themeColors.muted,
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
    <div className="w-full" style={{ height: '300px' }}>
      <Line options={options} data={data} />
    </div>
  );
}

