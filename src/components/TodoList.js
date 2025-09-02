import React, { useState } from 'react';
import './TodoList.css';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaCalendarAlt,
} from 'react-icons/fa';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [newDateTime, setNewDateTime] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [updatedTask, setUpdatedTask] = useState('');
  const [updatedDateTime, setUpdatedDateTime] = useState('');

  const addTask = () => {
    if (newTask.trim() === '') return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        datetime: newDateTime,
        completed: false,
      },
    ]);
    setNewTask('');
    setNewDateTime('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEditing = (task) => {
    setEditingTask(task.id);
    setUpdatedTask(task.text);
    setUpdatedDateTime(task.datetime);
  };

  const updateTask = (id) => {
    if (updatedTask.trim() === '') return;
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, text: updatedTask, datetime: updatedDateTime };
        }
        return task;
      }),
    );
    setEditingTask(null);
    setUpdatedTask('');
    setUpdatedDateTime('');
  };

  const formatDateTime = (datetime) => {
    if (!datetime) return '';
    const date = new Date(datetime);
    return date.toLocaleString();
  };

  const openDateTimePicker = (inputId) => {
    const input = document.getElementById(inputId);
    if (input) {
      input.showPicker();
    }
  };

  return (
    <div className="todo-container">
      <div className="input-group">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task"
        />
        <div className="datetime-picker">
          <input
            type="datetime-local"
            id="new-datetime-picker"
            value={newDateTime}
            onChange={(e) => setNewDateTime(e.target.value)}
            className="datetime-input"
            aria-label="Select date and time for new task"
          />
          <button
            type="button"
            className={`calendar-icon ${newDateTime ? 'has-value' : ''}`}
            onClick={() => openDateTimePicker('new-datetime-picker')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openDateTimePicker('new-datetime-picker');
              }
            }}
            title={newDateTime ? formatDateTime(newDateTime) : 'Select date and time'}
            aria-label="Open date and time picker"
          >
            <FaCalendarAlt aria-hidden="true" />
          </button>
        </div>
        <button type="button" onClick={addTask}>
          <FaPlus />
        </button>
      </div>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {editingTask === task.id ? (
              <div className="input-group">
                <input
                  type="text"
                  value={updatedTask}
                  onChange={(e) => setUpdatedTask(e.target.value)}
                />
                <div className="datetime-picker">
                  <input
                    type="datetime-local"
                    id={`edit-datetime-picker-${task.id}`}
                    value={updatedDateTime}
                    onChange={(e) => setUpdatedDateTime(e.target.value)}
                    className="datetime-input"
                    aria-label="Select date and time for task"
                  />
                  <button
                    type="button"
                    className={`calendar-icon ${updatedDateTime ? 'has-value' : ''}`}
                    onClick={() => openDateTimePicker(`edit-datetime-picker-${task.id}`)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openDateTimePicker(`edit-datetime-picker-${task.id}`);
                      }
                    }}
                    title={updatedDateTime ? formatDateTime(updatedDateTime) : 'Select date and time'}
                    aria-label="Open date and time picker"
                  >
                    <FaCalendarAlt aria-hidden="true" />
                  </button>
                </div>
                <button type="button" onClick={() => updateTask(task.id)}>Update</button>
              </div>
            ) : (
              <>
                <div>
                  <span>{task.text}</span>
                  <div className="task-datetime">
                    {formatDateTime(task.datetime)}
                  </div>
                </div>
                <div className="button-group">
                  <button type="button" onClick={() => startEditing(task)}>
                    <FaEdit />
                  </button>
                  <button type="button" onClick={() => deleteTask(task.id)}>
                    <FaTrash />
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
