import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Initialize tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handle input change for adding a new task
  const handleInputChange = (event) => {
    setNewTask(event.target.value);
  };

  // Add a new task
  const addTask = () => {
    if (newTask.trim() !== '') {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask('');
    }
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editingTaskId === id) {
      setEditingTaskId(null);
      setEditingText('');
    }
  };

  // Toggle task completion
  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Clear all tasks
  const clearAllTasks = () => {
    setTasks([]);
    setEditingTaskId(null);
    setEditingText('');
  };

  // Start editing a task
  const startEditing = (id, text) => {
    setEditingTaskId(id);
    setEditingText(text);
  };

  // Handle edit input change
  const handleEditInputChange = (event) => {
    setEditingText(event.target.value);
  };

  // Save edited task
  const saveEdit = (id) => {
    if (editingText.trim() !== '') {
      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, text: editingText } : task
        )
      );
      setEditingTaskId(null);
      setEditingText('');
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTaskId(null);
    setEditingText('');
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>
      <div className="input-container">
        <input
          type="text"
          value={newTask}
          onChange={handleInputChange}
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add Task</button>
      </div>
      {tasks.length > 0 && (
        <button className="clear-all" onClick={clearAllTasks}>
          Clear All
        </button>
      )}
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            {editingTaskId === task.id ? (
              <div className="edit-container">
                <input
                  type="text"
                  value={editingText}
                  onChange={handleEditInputChange}
                  placeholder="Edit task"
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </div>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTaskCompletion(task.id)}
                />
                <span>{task.text}</span>
                <button onClick={() => startEditing(task.id, task.text)}>
                  Edit
                </button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;