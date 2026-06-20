import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useState, useEffect } from 'react';
import './App.css';

const initialTasks = [
  { id: 1, text: "Design login page", status: "To Do", priority: "High", date: "May 25, 2025" },
  { id: 2, text: "Setup project repository", status: "To Do", priority: "Medium", date: "May 26, 2025" },
  { id: 3, text: "Create UI components", status: "To Do", priority: "Low", date: "May 27, 2025" },
  { id: 5, text: "Implement authentication", status: "In Progress", priority: "High", date: "May 24, 2025" },
  { id: 7, text: "Project setup with Vite", status: "Done", priority: "Low", date: "May 20, 2025" }
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("kanban-tasks");
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  const [bgTheme, setBgTheme] = useState(() => {
    return localStorage.getItem("kanban-bg") || "light";
  });
  
  const [themeColor, setThemeColor] = useState(() => {
    return localStorage.getItem("kanban-color") || "purple"; 
  });

  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [searchQuery, setSearchQuery] = useState("");
  
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editText, setEditText] = useState("");

  const boardColumns = [
    { name: "To Do", colorClass: "col-todo", id: "To Do" },
    { name: "In Progress", colorClass: "col-progress", id: "In Progress" },
    { name: "Done", colorClass: "col-done", id: "Done" }
  ];

  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    document.body.classList.remove("dark-theme", "light-theme");
    localStorage.setItem("kanban-bg", bgTheme);
    document.body.setAttribute("data-bg", bgTheme);
  }, [bgTheme]);

  useEffect(() => {
    localStorage.setItem("kanban-color", themeColor);
    document.body.setAttribute("data-theme", themeColor);
  }, [themeColor]);

  const getFormattedDate = () => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  const addTask = () => {
    if (input.trim() === "") return; 
    const newTask = { 
      id: Date.now(), 
      text: input, 
      status: "To Do", 
      priority: priority,
      date: getFormattedDate()
    };
    setTasks([newTask, ...tasks]);
    setInput("");
    setPriority("Medium"); 
  };

  const clearAll = () => {
    if(window.confirm("Are you sure you want to clear all tasks?")) {
      setTasks([]);
    }
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editText } : t));
    setEditingTaskId(null); 
  };

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const draggedTask = tasks.find(t => t.id.toString() === draggableId);
    const newTasks = tasks.filter(t => t.id.toString() !== draggableId);
    draggedTask.status = destination.droppableId;
    
    setTasks([...newTasks, draggedTask]);
  };

  const filteredTasks = tasks.filter(task => 
    task.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="app-container">
        <header className="top-header">
          <div className="logo-area">
            <div className="logo-icon"></div>
            <h1>Kanban Task Board</h1>
          </div>
          
          <div className="header-actions">
            <div className="theme-switcher">
              <div className="color-picker">
                <button className={`color-dot purple ${themeColor === 'purple' ? 'active' : ''}`} onClick={() => setThemeColor('purple')} title="Purple Accent"></button>
                <button className={`color-dot blue ${themeColor === 'blue' ? 'active' : ''}`} onClick={() => setThemeColor('blue')} title="Blue Accent"></button>
                <button className={`color-dot green ${themeColor === 'green' ? 'active' : ''}`} onClick={() => setThemeColor('green')} title="Green Accent"></button>
                <button className={`color-dot orange ${themeColor === 'orange' ? 'active' : ''}`} onClick={() => setThemeColor('orange')} title="Orange Accent"></button>
              </div>
              
              <div className="divider"></div>
              
              <select 
                className="bg-theme-picker" 
                value={bgTheme} 
                onChange={(e) => setBgTheme(e.target.value)}
                title="Change Background Mode"
              >
                <option value="light">☀️ Pure Light</option>
                <option value="soft">☁️ Soft Light</option>
                <option value="dim">🌙 Dim Dark</option>
                <option value="dark">🌑 Midnight Dark</option>
              </select>
            </div>
            <button className="btn-clear" onClick={clearAll}>🗑️ Clear All</button>
          </div>
        </header>

        <div className="toolbar">
          <div className="toolbar-left">
            <input 
              className="input-task"
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Enter a new task..." 
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
            />
            <select 
              className="select-priority" 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button onClick={addTask} className="btn-add">Add Task +</button>
          </div>
          <div className="toolbar-right">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input 
                type="text"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks..."
              />
            </div>
          </div>
        </div>

        <main className="board">
          {boardColumns.map(col => {
            const columnTasks = filteredTasks.filter(t => t.status === col.name);
            return (
              <Droppable droppableId={col.id} key={col.id}>
                {(provided) => (
                  <div 
                    className={`column ${col.colorClass}`}
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    <div className="column-header">
                      <div className="col-title-wrap">
                        <div className="col-indicator"></div>
                        <h2>{col.name}</h2>
                      </div>
                      <span className="task-count">{columnTasks.length}</span>
                    </div>
                    
                    <div className="task-list">
                      {columnTasks.map((t, index) => (
                        <Draggable key={t.id.toString()} draggableId={t.id.toString()} index={index}>
                          {(provided) => (
                            <div 
                              className={`task-card prio-${t.priority}`}
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                            >
                              {editingTaskId === t.id ? (
                                <div className="edit-mode">
                                  <input value={editText} onChange={(e) => setEditText(e.target.value)} autoFocus/>
                                  <button onClick={() => saveEdit(t.id)}>Save</button>
                                </div>
                              ) : (
                                <>
                                  <div className="card-top">
                                    <p className="task-title">{t.text}</p>
                                    <div className="card-actions">
                                      <button className="action-btn" onClick={() => startEditing(t)}>✏️</button>
                                      <button className="action-btn delete-btn" onClick={() => deleteTask(t.id)}>🗑️</button>
                                    </div>
                                  </div>
                                  
                                  <div className="card-meta">
                                    <div className="date-wrap">📅 {t.date}</div>
                                    <span className={`badge badge-${t.priority}`}>{t.priority}</span>
                                  </div>
                                </>
                              )}
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                    <div className="add-task-trigger" onClick={() => document.querySelector('.input-task').focus()}>+ Add Task</div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </main>

        <footer className="footer-legend">
          <span>Priority:</span>
          <div className="legend-item"><div className="dot red"></div> High</div>
          <div className="legend-item"><div className="dot yellow"></div> Medium</div>
          <div className="legend-item"><div className="dot green"></div> Low</div>
        </footer>
      </div>
    </DragDropContext>
  );
}

export default App;