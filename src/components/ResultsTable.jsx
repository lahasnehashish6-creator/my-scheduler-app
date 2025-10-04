// File: src/components/ResultsTable.jsx
import React from 'react';

function ResultsTable({ data }) {
  if (!data || data.length === 0) return <div className="card"><h3>Performance Metrics</h3><p>Run a simulation to see the results.</p></div>;

  return (
    <div className="card">
      <h3>Performance Metrics</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: `1px solid var(--border-color)` }}>
            <th align="left" style={{ padding: '8px' }}>Process ID</th>
            <th align="left" style={{ padding: '8px' }}>Waiting Time</th>
            <th align="left" style={{ padding: '8px' }}>Turnaround Time</th>
          </tr>
        </thead>
        <tbody>
          {data.map(p => (
            <tr key={p.id} style={{ borderBottom: `1px solid var(--border-color)` }}>
              <td style={{ padding: '8px' }}>{p.id}</td>
              <td style={{ padding: '8px' }}>{p.waitingTime}ms</td>
              <td style={{ padding: '8px' }}>{p.turnaroundTime}ms</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ResultsTable;