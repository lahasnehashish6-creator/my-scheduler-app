import React from 'react';

// This helper function generates a consistent color for each process ID
const generateColor = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (let i = 0; i < 3; i++) {
    let value = (hash >> (i * 8)) & 0xFF;
    color += ('00' + value.toString(16)).substr(-2);
  }
  return color;
};

function GanttChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <h3>Gantt Chart</h3>
        <p>Run a simulation to see the chart.</p>
      </div>
    );
  }

  const totalDuration = data.length > 0 ? data[data.length - 1].end : 0;
  if (totalDuration === 0) {
    return (
      <div className="card">
        <h3>Gantt Chart</h3>
        <p>Simulation resulted in zero duration.</p>
      </div>
    );
  }

  // --- NEW: Logic to create timeline ticks ---
  const generateTicks = () => {
    const ticks = [];
    // Aim for about 10 ticks for readability
    const interval = Math.max(1, Math.ceil(totalDuration / 10)); 
    for (let i = 0; i <= totalDuration; i += interval) {
      ticks.push(i);
    }
    // Ensure the last tick is always the total duration
    if (!ticks.includes(totalDuration)) {
        ticks.push(totalDuration);
    }
    return ticks;
  };

  const timelineTicks = generateTicks();
  // --- END NEW ---

  return (
    <div className="card">
      <h3>Gantt Chart</h3>
      <div className="gantt-chart-container">
        {/* Process Bars */}
        <div className="gantt-bars">
          {data.map((item, index) => (
            <div 
              key={`${item.id}-${index}`}
              className="gantt-bar"
              style={{
                width: `${((item.end - item.start) / totalDuration) * 100}%`,
                backgroundColor: generateColor(item.id),
              }}
              title={`Process ${item.id} (${item.start}ms - ${item.end}ms)`}
            >
              {item.id}
            </div>
          ))}
        </div>
        {/* NEW: Timeline Ruler with Numbered Ticks */}
        <div className="timeline-ruler">
          {timelineTicks.map((tickValue, index) => (
            <div
              key={index}
              className="timeline-tick"
              style={{ left: `${(tickValue / totalDuration) * 100}%` }}
            >
              <span className="tick-label">{tickValue}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GanttChart;

