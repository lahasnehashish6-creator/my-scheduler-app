// This helper function calculates the final aggregate stats
function calculateStats(completedProcesses, totalExecutionTime) {
  if (!completedProcesses || completedProcesses.length === 0) {
    return { averageWaitingTime: 0, averageTurnaroundTime: 0, cpuUtilization: 0 };
  }

  const totalWaitingTime = completedProcesses.reduce((sum, p) => sum + p.waitingTime, 0);
  const totalTurnaroundTime = completedProcesses.reduce((sum, p) => sum + p.turnaroundTime, 0);
  const totalBurstTime = completedProcesses.reduce((sum, p) => sum + p.burstTime, 0);
  const processCount = completedProcesses.length;

  return {
    averageWaitingTime: totalWaitingTime / processCount,
    averageTurnaroundTime: totalTurnaroundTime / processCount,
    cpuUtilization: (totalBurstTime / totalExecutionTime) * 100 || 0,
  };
}

export function runRoundRobin(processes, timeQuantum) {
    let currentTime = 0;
    const gantt = [];
    const log = [`Round Robin started (Quantum: ${timeQuantum})`];
    let contextSwitches = 0;

    const readyQueue = [];
    const processPool = processes.map(p => ({
        ...p,
        remainingTime: p.burstTime,
    }));
    
    let lastProcessId = null;
    const completedProcesses = [];

    while (processPool.length > 0 || readyQueue.length > 0) {
        let arrivedProcesses = processPool.filter(p => p.arrivalTime <= currentTime);
        if (arrivedProcesses.length > 0) {
            readyQueue.push(...arrivedProcesses);
            arrivedProcesses.forEach(ap => {
                const index = processPool.findIndex(p => p.id === ap.id);
                if (index > -1) processPool.splice(index, 1);
            });
            readyQueue.sort((a,b) => a.arrivalTime - b.arrivalTime);
        }

        if (readyQueue.length === 0) {
            if (processPool.length > 0) {
                currentTime = Math.min(...processPool.map(p => p.arrivalTime));
            } else {
                break; // No more processes to run
            }
            continue;
        }

        const currentProcess = readyQueue.shift();

        if (lastProcessId !== null && lastProcessId !== currentProcess.id) {
            contextSwitches++;
        }
        lastProcessId = currentProcess.id;

        const executionTime = Math.min(currentProcess.remainingTime, timeQuantum);
        
        log.push(`Time ${currentTime}: Process ${currentProcess.id} starts.`);
        gantt.push({ id: currentProcess.id, start: currentTime, end: currentTime + executionTime });
        
        currentTime += executionTime;
        currentProcess.remainingTime -= executionTime;
        
        // Check for new arrivals during execution
        arrivedProcesses = processPool.filter(p => p.arrivalTime <= currentTime);
        if (arrivedProcesses.length > 0) {
            readyQueue.push(...arrivedProcesses);
             arrivedProcesses.forEach(ap => {
                const index = processPool.findIndex(p => p.id === ap.id);
                if (index > -1) processPool.splice(index, 1);
            });
            readyQueue.sort((a,b) => a.arrivalTime - b.arrivalTime);
        }

        if (currentProcess.remainingTime > 0) {
            readyQueue.push(currentProcess);
            log.push(`Time ${currentTime}: Process ${currentProcess.id} preempted.`);
        } else {
            currentProcess.completionTime = currentTime;
            currentProcess.turnaroundTime = currentProcess.completionTime - currentProcess.arrivalTime;
            currentProcess.waitingTime = currentProcess.turnaroundTime - currentProcess.burstTime;
            completedProcesses.push(currentProcess);
            log.push(`Time ${currentTime}: Process ${currentProcess.id} finished.`);
        }
    }

    const finalStats = calculateStats(completedProcesses, currentTime);

    return {
        gantt,
        log,
        results: completedProcesses.sort((a, b) => a.id.localeCompare(b.id)),
        stats: { ...finalStats, contextSwitches }
    };
}

export function runPriorityScheduling(processes) {
  let sortedProcesses = [...processes].sort((a, b) => a.priority - b.priority);
  let gantt = [];
  let log = ["Priority (non-preemptive) simulation started."];
  let currentTime = 0;
  let completedProcesses = [];

  for (const process of sortedProcesses) {
    if (currentTime < process.arrivalTime) {
        currentTime = process.arrivalTime;
    }
      
    log.push(`Time ${currentTime}: Process ${process.id} started (Priority: ${process.priority}).`);
    
    const startTime = currentTime;
    currentTime += process.burstTime;
    
    gantt.push({ id: process.id, start: startTime, end: currentTime });
    
    const finishedProcess = {
        ...process,
        completionTime: currentTime,
        turnaroundTime: currentTime - process.arrivalTime,
        waitingTime: (currentTime - process.arrivalTime) - process.burstTime
    };

    completedProcesses.push(finishedProcess);
    log.push(`Time ${currentTime}: Process ${process.id} finished.`);
  }

  const finalStats = calculateStats(completedProcesses, currentTime);
  const contextSwitches = processes.length > 1 ? processes.length - 1 : 0;

  return { 
    gantt, 
    log, 
    results: completedProcesses.sort((a, b) => a.id.localeCompare(b.id)),
    stats: { ...finalStats, contextSwitches }
  };
}