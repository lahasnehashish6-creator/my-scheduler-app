import React, { useState } from 'react';

// Import all UI components
import ControlsPanel from './components/ControlsPanel';
import ProcessList from './components/ProcessList';
import GanttChart from './components/GanttChart';
import ResultsTable from './components/ResultsTable';
import AIAnalysis from './components/AIAnalysis';
import SchedulerStats from './components/SchedulerStats';
import ComparisonChart from './components/ComparisonChart';

// Import scheduling logic
import { runRoundRobin, runPriorityScheduling } from './utils/schedulers';

// Import main stylesheet
import './App.css';

function App() {
  // State to hold the list of processes to be scheduled
  const [processes, setProcesses] = useState([
    { id: 'P1', burstTime: 10, arrivalTime: 0, priority: 3 },
    { id: 'P2', burstTime: 5, arrivalTime: 1, priority: 1 },
    { id: 'P3', burstTime: 8, arrivalTime: 2, priority: 2 },
    { id: 'P4', burstTime: 12, arrivalTime: 3, priority: 4 },
  ]);

  // State to hold the results of the latest simulation
  const [simulationData, setSimulationData] = useState(null);

  /**
   * Adds a new process to the list, preventing duplicate IDs.
   * @param {object} newProcess - The new process to add.
   */
  const handleAddProcess = (newProcess) => {
    // Check if a process with the same ID already exists
    if (processes.some(p => p.id === newProcess.id)) {
      alert("Process ID already exists! Please use a unique ID.");
      return;
    }
    setProcesses([...processes, newProcess]);
  };

  /**
   * Removes a process from the list by its ID.
   * @param {string} processId - The ID of the process to remove.
   */
  const handleRemoveProcess = (processId) => {
    setProcesses(processes.filter(p => p.id !== processId));
  };
  
  /**
   * Runs the selected scheduling algorithm on the current list of processes.
   * @param {string} algorithm - The scheduling algorithm to run ('RoundRobin' or 'Priority').
   * @param {number} timeQuantum - The time quantum for Round Robin.
   */
  const handleRunSimulation = (algorithm, timeQuantum) => {
    // CRITICAL: Create a deep copy of the processes array to prevent state mutation.
    // The scheduling functions will modify these copies, not the original state.
    const processesCopy = JSON.parse(JSON.stringify(processes));
    
    let result;
    if (algorithm === 'RoundRobin') {
      result = runRoundRobin(processesCopy, timeQuantum);
    } else if (algorithm === 'Priority') {
      result = runPriorityScheduling(processesCopy);
    }
    
    // Update the state with the simulation results
    setSimulationData(result);
  };

  return (
    <div className="app-container">
      <h1 className="app-header">Advanced AI Scheduler Dashboard</h1>
      
      <div className="main-layout">
        {/* Left Panel: User inputs and process queue */}
        <div className="left-panel">
          <ControlsPanel onAddProcess={handleAddProcess} onRunSimulation={handleRunSimulation} />
          <ProcessList processes={processes} onRemoveProcess={handleRemoveProcess} />
        </div>
        
        {/* Right Panel: All simulation outputs and visualizations */}
        <div className="right-panel">
          <SchedulerStats stats={simulationData?.stats} />
          <GanttChart data={simulationData?.gantt} />
          <ComparisonChart data={simulationData?.results} />
          <ResultsTable data={simulationData?.results} />
          <AIAnalysis 
            log={simulationData?.log} 
            results={simulationData?.results} 
            stats={simulationData?.stats} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;
