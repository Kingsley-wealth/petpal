import React, { useState } from "react";

const HealthTracker = () => {
  const [healthRecord, setHealthRecord] = useState({
    vaccinations: [],
    medications: [],
    vetVisits: [],
  });

  return (
    <div className="health-tracker-container">
      <h2>Pet Health Tracker</h2>

      <section className="vaccinations-section">
        <h3>Vaccination Records</h3>
        {/* TODO: Add vaccination record management */}
      </section>

      <section className="medications-section">
        <h3>Medications</h3>
        {/* TODO: Add medication tracking */}
      </section>

      <section className="vet-visits-section">
        <h3>Veterinary Visits</h3>
        {/* TODO: Add vet visit logging */}
      </section>

      <button className="add-record-btn">Add New Health Record</button>
    </div>
  );
};

export default HealthTracker;
