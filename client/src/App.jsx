
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() =>
    JSON.parse(localStorage.getItem("studyTasks") || "[]")
  );
  const [taskName, setTaskName] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds === 0) return;
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [running, seconds]);

  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem("studyTasks", JSON.stringify(updated));
  };

  const addTask = () => {
    if (!taskName.trim() || !subject || !date) {
      alert("Please fill all fields");
      return;
    }

    saveTasks([
      ...tasks,
      {
        id: Date.now(),
        name: taskName,
        subject,
        date,
        completed: false
      }
    ]);

    setTaskName("");
    setSubject("");
    setDate("");
  };

  const completed = tasks.filter((task) => task.completed).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const toggleTask = (id) => {
    saveTasks(tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (id) => {
    saveTasks(tasks.filter((task) => task.id !== id));
  };

  const formatTime = (value) => {
    const min = Math.floor(value / 60);
    const sec = value % 60;
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>📚 Study Planner</h2>
        <nav>
          <a href="#dashboard">🏠 Dashboard</a>
          <a href="#tasks">📝 My Tasks</a>
          <a href="#timer">⏱ Study Timer</a>
          <a href="#timetable">📅 Timetable</a>
          <a href="#progress">📊 Progress</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Keep learning and growing.</p>
          </div>
          <span className="profile">👩‍🎓 Student</span>
        </header>

        <section id="dashboard" className="stats">
          <div className="stat-card purple">
            <span>📚</span>
            <p>Total Subjects</p>
            <h2>5</h2>
          </div>
          <div className="stat-card blue">
            <span>⏰</span>
            <p>Study Sessions</p>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card green">
            <span>✅</span>
            <p>Completed Tasks</p>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="panel" id="tasks">
          <h2>➕ Add Study Task</h2>
          <div className="task-form">
            <input
              placeholder="Enter task name"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="">Select Subject</option>
              <option>Mathematics</option>
              <option>Computer Science</option>
              <option>English</option>
              <option>Physics</option>
              <option>Chemistry</option>
            </select>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <button onClick={addTask}>Add Task</button>
          </div>

          <h2 className="section-title">My Study Tasks</h2>
          {tasks.length === 0 ? (
            <p>No tasks added yet.</p>
          ) : (
            tasks.map((task) => (
              <div className="task-row" key={task.id}>
                <div>
                  <h3 className={task.completed ? "completed" : ""}>
                    {task.name}
                  </h3>
                  <p>{task.subject} · {task.date}</p>
                </div>
                <div>
                  <button onClick={() => toggleTask(task.id)}>
                    {task.completed ? "Undo" : "Complete"}
                  </button>
                  <button className="delete" onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="two-columns">
          <div className="panel timer-panel" id="timer">
            <h2>⏱ Study Timer</h2>
            <div className="timer">{formatTime(seconds)}</div>
            <button onClick={() => seconds > 0 && setRunning(true)}>Start</button>
            <button onClick={() => setRunning(false)}>Pause</button>
            <button className="delete" onClick={() => {
              setRunning(false);
              setSeconds(1500);
            }}>Reset</button>
            {seconds === 0 && <p>Study session completed!</p>}
          </div>

          <div className="panel" id="progress">
            <h2>📊 Study Progress</h2>
            <h1 className="percentage">{progress}%</h1>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p>{completed} of {tasks.length} tasks completed</p>
          </div>
        </section>

        <section className="panel" id="timetable">
          <h2>📅 My Study Timetable</h2>
          <table>
            <thead>
              <tr><th>Day</th><th>Time</th><th>Subject</th></tr>
            </thead>
            <tbody>
              <tr><td>Monday</td><td>9:00 - 10:00 AM</td><td>Mathematics</td></tr>
              <tr><td>Tuesday</td><td>10:00 - 11:00 AM</td><td>Computer Science</td></tr>
              <tr><td>Wednesday</td><td>9:00 - 10:00 AM</td><td>English</td></tr>
              <tr><td>Thursday</td><td>11:00 AM - 12:00 PM</td><td>Physics</td></tr>
              <tr><td>Friday</td><td>10:00 - 11:00 AM</td><td>Chemistry</td></tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
