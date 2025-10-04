import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function ComparisonChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <h3>Performance Comparison Chart</h3>
        <p>Run a simulation to see the comparison chart.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Performance Comparison Chart</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
            <XAxis dataKey="id" stroke="#8b949e" />
            <YAxis stroke="#8b949e" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0d1117',
                borderColor: '#30363d',
              }}
              labelStyle={{ color: '#c9d1d9' }}
            />
            <Legend wrapperStyle={{ color: '#8b949e' }} />
            <Bar dataKey="waitingTime" name="Waiting Time (ms)" fill="#f85149" />
            <Bar dataKey="turnaroundTime" name="Turnaround Time (ms)" fill="#58a6ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ComparisonChart;
