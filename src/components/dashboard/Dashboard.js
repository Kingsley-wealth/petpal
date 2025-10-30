import React from "react";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>PetPal Dashboard</h1>
        <div className="user-profile">
          {/* TODO: Add user profile information */}
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Health Records</h3>
          {/* TODO: Add health records summary */}
        </div>

        <div className="dashboard-card">
          <h3>Upcoming Vaccinations</h3>
          {/* TODO: Add vaccination schedule */}
        </div>

        <div className="dashboard-card">
          <h3>Training Progress</h3>
          {/* TODO: Add training metrics */}
        </div>

        <div className="dashboard-card">
          <h3>Feeding Schedule</h3>
          {/* TODO: Add feeding schedule */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
