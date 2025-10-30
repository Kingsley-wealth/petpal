import React, { useState } from "react";

const TrainingLog = () => {
  const [trainingSession, setTrainingSession] = useState({
    behavior: "",
    duration: "",
    notes: "",
    progress: 0,
  });

  return (
    <div className="training-log-container">
      <h2>Training Progress Tracker</h2>

      <div className="training-form">
        <select
          value={trainingSession.behavior}
          onChange={(e) =>
            setTrainingSession({ ...trainingSession, behavior: e.target.value })
          }
        >
          <option value="">Select Behavior</option>
          <option value="sit">Sit</option>
          <option value="stay">Stay</option>
          <option value="fetch">Fetch</option>
          {/* Add more behaviors */}
        </select>

        <input
          type="number"
          placeholder="Duration (minutes)"
          value={trainingSession.duration}
          onChange={(e) =>
            setTrainingSession({ ...trainingSession, duration: e.target.value })
          }
        />

        <textarea
          placeholder="Training Notes"
          value={trainingSession.notes}
          onChange={(e) =>
            setTrainingSession({ ...trainingSession, notes: e.target.value })
          }
        />

        <button>Log Training Session</button>
      </div>

      <div className="training-history">
        <h3>Recent Training Sessions</h3>
        {/* TODO: Add training history display */}
      </div>
    </div>
  );
};

export default TrainingLog;
