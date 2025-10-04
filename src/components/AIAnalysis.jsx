import React, { useState } from 'react';
import { runAIAnalysis } from '../api/gemini';

function AIAnalysis({ log, results, stats }) {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAskAI = async () => {
    if (!log || !results || !stats) {
      setResponse("Please run a simulation first before asking for analysis.");
      return;
    }

    setIsLoading(true);
    setResponse('');

    const prompt = `
      You are an expert operating systems analyst. 
      A user has run a CPU scheduling simulation and has a question.
      Analyze the following data and provide a clear, concise, and helpful answer.

      **SCHEDULER STATISTICS:**
      - Average Waiting Time: ${stats.averageWaitingTime.toFixed(2)}ms
      - Average Turnaround Time: ${stats.averageTurnaroundTime.toFixed(2)}ms
      - CPU Utilization: ${stats.cpuUtilization.toFixed(2)}%
      - Context Switches: ${stats.contextSwitches}

      **PERFORMANCE METRICS FOR EACH PROCESS:**
      ${JSON.stringify(results, null, 2)}

      **USER'S QUESTION:** "${question || "Provide a general analysis of this simulation. Identify any potential issues like process starvation or high waiting times, and suggest a parameter tweak (like a different time quantum or algorithm) to improve performance."}"

      Please format your response using markdown.
    `;

    const aiResponse = await runAIAnalysis(prompt);
    setResponse(aiResponse);
    setIsLoading(false);
  };

  return (
    <div className="card">
      <h3>AI Analysis 🤖</h3>
      <textarea 
        value={question}
        onChange={e => setQuestion(e.target.value)}
        placeholder="e.g., Why was P4's waiting time so long? or Suggest a better time quantum."
        rows="4"
      />
      <button onClick={handleAskAI} disabled={isLoading}>
        {isLoading ? "Analyzing..." : "Ask AI"}
      </button>

      {isLoading && <p style={{ marginTop: '15px' }}>The AI is thinking...</p>}
      {response && (
        <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap', backgroundColor: '#0d1117', padding: '15px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
          {response}
        </div>
      )}
    </div>
  );
}

export default AIAnalysis;