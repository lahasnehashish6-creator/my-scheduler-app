import React, { useState } from 'react';

function ControlsPanel({ onAddProcess, onRunSimulation }) {
  const [processId, setProcessId] = useState('');
  const [burstTime, setBurstTime] = useState('');
  const [arrivalTime, setArrivalTime] = useState('0');
  const [priority, setPriority] = useState('1');
  const [algorithm, setAlgorithm] = useState('RoundRobin');
  const [timeQuantum, setTimeQuantum] = useState(4);

  // THIS IS THE UPDATED FUNCTION
  const handleAdd = () => {
    // Use || 0 to default to zero if the input is empty or invalid
    const burst = parseInt(burstTime) || 0; 
    const arrival = parseInt(arrivalTime) || 0;
    const prio = parseInt(priority) || 1;

    if (processId && burst > 0) {
      onAddProcess({ 
        id: processId, 
        burstTime: burst, 
        arrivalTime: arrival, 
        priority: prio 
      });
      // Reset fields after adding
      setProcessId('');
      setBurstTime('');
      setArrivalTime('0');
      setPriority('1');
    } else {
      alert("Please provide a Process ID and a Burst Time greater than 0.");
    }
  };
  
  const handleRun = () => {
    onRunSimulation(algorithm, parseInt(timeQuantum) || 1); // Also ensure quantum is at least 1
  };

  return (
    <div className="card">
      <h3>Controls</h3>
      <input type="text" placeholder="Process ID (e.g., P4)" value={processId} onChange={e => setProcessId(e.target.value)} />
      <div className="form-grid">
        <input type="number" placeholder="Burst Time" value={burstTime} onChange={e => setBurstTime(e.target.value)} min="1" />
        <input type="number" placeholder="Arrival Time" value={arrivalTime} onChange={e => setArrivalTime(e.target.value)} min="0" />
      </div>
      <input type="number" placeholder="Priority" value={priority} onChange={e => setPriority(e.target.value)} min="1" />
      <button onClick={handleAdd}>Add Process</button>
      
      <hr style={{border: `1px solid var(--border-color)`, margin: '20px 0'}}/>

      <select value={algorithm} onChange={e => setAlgorithm(e.target.value)}>
        <option value="RoundRobin">Round Robin</option>
        <option value="Priority">Priority (Non-Preemptive)</option>
      </select>
      {algorithm === 'RoundRobin' && (
        <input type="number" value={timeQuantum} onChange={e => setTimeQuantum(e.target.value)} placeholder="Time Quantum" min="1"/>
      )}
      <button onClick={handleRun}>Run Simulation</button>
    </div>
  );
}
export default ControlsPanel;
