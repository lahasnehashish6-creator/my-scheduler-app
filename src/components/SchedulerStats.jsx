import React from 'react';

function SchedulerStats({ stats }) {
  // A simple utility to format numbers to 2 decimal places
  const formatStat = (num) => (num % 1 === 0 ? num : num.toFixed(2));

  if (!stats) {
    return (
      <div className="card">
        <h3>Scheduler Stats</h3>
        <p>Run a simulation to see the scheduler's performance statistics.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Scheduler Stats</h3>
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Avg. Waiting Time</span>
          <span className="stat-value">{formatStat(stats.averageWaitingTime)}ms</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg. Turnaround Time</span>
          <span className="stat-value">{formatStat(stats.averageTurnaroundTime)}ms</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Context Switches</span>
          <span className="stat-value">{stats.contextSwitches}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">CPU Utilization</span>
          <span className="stat-value">{formatStat(stats.cpuUtilization)}%</span>
        </div>
      </div>
    </div>
  );
}

export default SchedulerStats;