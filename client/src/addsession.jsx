
import React, { useState } from "react";

function AddSession({ onSave, onCancel }) {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject || !topic || !date || !duration) {
      alert("Please fill all fields");
      return;
    }

    const session = {
      subject,
      topic,
      date,
      duration: Number(duration),
      completed: false,
    };

    onSave(session);
  };

  return (
    <div className="add-session-form">
      <h2>Add Study Session</h2>

      <form onSubmit={handleSubmit}>
        <label>Subject</label>
        <input
          type="text"
          placeholder="Enter subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <label>Topic</label>
        <input
          type="text"
          placeholder="Enter topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Duration (Minutes)</label>
        <input
          type="number"
          placeholder="Enter duration"
          min="1"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />

        <div className="form-buttons">
          <button type="submit">Save Session</button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddSession;
