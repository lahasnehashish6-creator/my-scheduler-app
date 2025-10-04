// File: src/components/ProcessList.jsx
import React from 'react';

function ProcessList({ processes, onRemoveProcess }) {
  return (
    <div className="card">
      <h3>Process Queue ({processes.length})</h3>
      <ul style={{ listStyle: 'none' }}>
        {processes.map((p, index) => (
          <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: `1px solid var(--border-color)` }}>
            <span>
              <strong>{p.id}</strong> (Burst: {p.burstTime}, Arrival: {p.arrivalTime}, Priority: {p.priority})
            </span>
            <button className="danger-btn" style={{width: 'auto', padding: '5px 10px'}} onClick={() => onRemoveProcess(p.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProcessList;


