
import React, { useEffect, useState } from "react";

function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const API = "http://localhost:5000/api/sessions";

  // Fetch study sessions
  const fetchSessions = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Failed to fetch sessions");
      }

      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // Add study session
  const addSession = async (session) => {
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(session),
      });

      if (!response.ok) {
        throw new Error("Failed to add session");
      }

      await fetchSessions();
      setShowForm(false);
    } catch (error) {
      console.error("Error adding session:", error);
      alert("Unable to add session. Please try again.");
    }
  };

  // Delete study session
  const deleteSession = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete session");
      }

      await fetchSessions();
    } catch (error) {
      console.error("Error deleting session:", error);
      alert("Unable to delete session.");
    }
  };

  // Mark session as completed
  const toggleComplete = async (session) => {
    try {
      const response = await fetch(`${API}/${session._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...session,
          completed: !session.completed,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update session");
      }

      await fetchSessions();
    } catch (error) {
      console.error("Error updating session:", error);
      alert("Unable to update session.");
    }
  };

  const today = new Date().toISOString().split("T")[0];

  const todaySessions = sessions.filter(
    (session) => session.date === today
  ).length;

  const completedSessions = sessions.filter(
    (session) => session.completed
  ).length;

  const studyMinutes = sessions.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  );

  return (
    <div className="dashboard">
      <h1>📚 Smart Study Planner</h1>
      <p>Plan your study. Track your progress.</p>

      <h2>Welcome to Your Dashboard!</h2>
      <p>Organize your study sessions and achieve your goals.</p>

      <div className="stats">
        <div className="stat-card">
          <h3>Today's Sessions</h3>
          <h2>{todaySessions}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed Sessions</h3>
          <h2>{completedSessions}</h2>
        </div>

        <div className="stat-card">
          <h3>Study Minutes</h3>
          <h2>{studyMinutes}</h2>
        </div>
      </div>

      <div className="sessions-header">
        <h2>My Study Sessions</h2>

        <button onClick={() => setShowForm(true)}>
          + Add Study Session
        </button>
      </div>

      {showForm && (
        <AddSession
          onSave={addSession}
          onCancel={() => setShowForm(false)}
        />
      )}

      {sessions.length === 0 ? (
        <p>No study sessions added yet.</p>
      ) : (
        <div className="session-list">
          {sessions.map((session) => (
            <div className="session-card" key={session._id}>
              <h3>{session.subject}</h3>
              <p>Topic: {session.topic}</p>
              <p>Date: {session.date}</p>
              <p>Duration: {session.duration} minutes</p>

              <button onClick={() => toggleComplete(session)}>
                {session.completed ? "Completed" : "Mark Complete"}
              </button>

              <button onClick={() => deleteSession(session._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
