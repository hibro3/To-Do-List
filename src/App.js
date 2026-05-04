import { useState, useEffect } from "react";

const themes = {
  light: {
    app: { background: "#f4f4f8", minHeight: "100vh", padding: "40px 16px", fontFamily: "'Segoe UI',sans-serif", transition: "background 0.3s" },
    card: { maxWidth: "520px", margin: "0 auto", background: "#fff", borderRadius: "20px", padding: "28px 28px 20px", boxShadow: "0 8px 32px rgba(0,0,0,0.10)", border: "1px solid #f0f0f0" },
    title: { fontSize: "24px", fontWeight: "700", color: "#f5c518", letterSpacing: "-0.5px" },
    toggle: { background: "#1a1a2e", color: "#f5c518", border: "none", padding: "6px 16px", borderRadius: "30px", cursor: "pointer", fontWeight: "600", fontSize: "13px" },
    barBg: { background: "#f0f0f0", height: "6px", borderRadius: "99px", marginTop: "6px" },
    cntLabel: { fontSize: "12px", fontWeight: "600", color: "#aaa" },
    input: { flex: 1, padding: "11px 16px", borderRadius: "12px", border: "1.5px solid #e8e8e8", background: "#fafafa", color: "#222", fontSize: "14px", outline: "none" },
    dtInput: { width: "100%", padding: "9px 14px", borderRadius: "12px", border: "1.5px solid #e8e8e8", background: "#fafafa", color: "#555", fontSize: "13px", outline: "none", marginBottom: "10px" },
    filterBtn: (active) => ({ padding: "5px 14px", borderRadius: "20px", border: "1.5px solid", borderColor: active ? "#f5c518" : "#e8e8e8", background: active ? "#f5c518" : "#fff", color: active ? "#1a1a1a" : "#888", fontSize: "12px", fontWeight: "600", cursor: "pointer" }),
    li: (over) => ({ display: "flex", alignItems: "flex-start", gap: "10px", padding: "12px 14px", borderRadius: "14px", border: "1.5px solid", borderColor: over ? "#fca5a5" : "#f0f0f0", background: over ? "#fff5f5" : "#fafafa" }),
    taskText: (done) => ({ fontSize: "14px", fontWeight: "500", color: "#222", textDecoration: done ? "line-through" : "none", opacity: done ? 0.4 : 1 }),
    dtLabel: (over) => ({ fontSize: "11px", marginTop: "3px", fontWeight: over ? "700" : "500", color: over ? "#ef4444" : "#aaa" }),
    footer: { borderTop: "1.5px solid #f0f0f0", marginTop: "16px", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" },
    footerTxt: { fontSize: "12px", fontWeight: "600", color: "#aaa" },
  },
  dark: {
    app: { background: "#0d0d1a", minHeight: "100vh", padding: "40px 16px", fontFamily: "'Segoe UI',sans-serif", transition: "background 0.3s" },
    card: { maxWidth: "520px", margin: "0 auto", background: "#1a1a2e", borderRadius: "20px", padding: "28px 28px 20px", boxShadow: "0 8px 40px rgba(0,0,0,0.5)", border: "1px solid #2d2d44" },
    title: { fontSize: "24px", fontWeight: "700", background: "linear-gradient(90deg,#f5c518,#ff7043)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.5px" },
    toggle: { background: "#f5c518", color: "#1a1a2e", border: "none", padding: "6px 16px", borderRadius: "30px", cursor: "pointer", fontWeight: "600", fontSize: "13px" },
    barBg: { background: "#2d2d44", height: "6px", borderRadius: "99px", marginTop: "6px" },
    cntLabel: { fontSize: "12px", fontWeight: "600", color: "#666" },
    input: { flex: 1, padding: "11px 16px", borderRadius: "12px", border: "1.5px solid #2d2d44", background: "#12122a", color: "#f0f0f0", fontSize: "14px", outline: "none" },
    dtInput: { width: "100%", padding: "9px 14px", borderRadius: "12px", border: "1.5px solid #2d2d44", background: "#12122a", color: "#ccc", fontSize: "13px", outline: "none", marginBottom: "10px", colorScheme: "dark" },
    filterBtn: (active) => ({ padding: "5px 14px", borderRadius: "20px", border: "1.5px solid", borderColor: active ? "#f5c518" : "#2d2d44", background: active ? "#f5c518" : "#12122a", color: active ? "#1a1a1a" : "#888", fontSize: "12px", fontWeight: "600", cursor: "pointer" }),
    li: (over) => ({ display: "flex", alignItems: "flex-start", gap: "10px", padding: "12px 14px", borderRadius: "14px", border: "1.5px solid", borderColor: over ? "#7f1d1d" : "#2d2d44", background: over ? "#2a1212" : "#12122a" }),
    taskText: (done) => ({ fontSize: "14px", fontWeight: "500", color: "#f0e0c0", textDecoration: done ? "line-through" : "none", opacity: done ? 0.4 : 1 }),
    dtLabel: (over) => ({ fontSize: "11px", marginTop: "3px", fontWeight: over ? "700" : "500", color: over ? "#ef4444" : "#666" }),
    footer: { borderTop: "1.5px solid #2d2d44", marginTop: "16px", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" },
    footerTxt: { fontSize: "12px", fontWeight: "600", color: "#555" },
  }
};

export default function TodoApp() {
  const [dark, setDark] = useState(() => JSON.parse(localStorage.getItem("todo-dark")) ?? false);
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("todo-tasks")) ?? []);
  useEffect(() => { localStorage.setItem("todo-tasks", JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem("todo-dark", JSON.stringify(dark)); }, [dark]);
  const [input, setInput] = useState("");
  const [datetime, setDatetime] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editDt, setEditDt] = useState("");

  const t = themes[dark ? "dark" : "light"];

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), datetime, done: false }]);
    setInput(""); setDatetime("");
  };
  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const startEdit = (task) => { setEditId(task.id); setEditText(task.text); setEditDt(task.datetime || ""); };
  const saveEdit = (id) => {
    if (!editText.trim()) return;
    setTasks(tasks.map(tk => tk.id === id ? { ...tk, text: editText.trim(), datetime: editDt } : tk));
    setEditId(null);
  };
  const clearCompleted = () => setTasks(tasks.filter(t => !t.done));
  const isOverdue = (dt, done) => !done && dt && new Date(dt) < new Date();
  const fmtDt = (dt) => dt ? new Date(dt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : null;

  const filtered = tasks.filter(tk => filter === "active" ? !tk.done : filter === "completed" ? tk.done : true);
  const done = tasks.filter(tk => tk.done).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const remaining = tasks.filter(tk => !tk.done).length;

  const addBtnStyle = { padding: "11px 20px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg,#f5c518,#ff7043)", color: "#1a1a1a", fontWeight: "700", fontSize: "14px", cursor: "pointer" };
  const barFill = { height: "6px", borderRadius: "99px", background: "linear-gradient(90deg,#f5c518,#ff7043)", width: pct + "%", transition: "width 0.4s" };
  const iconBtn = { background: "none", border: "none", cursor: "pointer", fontSize: "15px", padding: "2px 4px", borderRadius: "6px" };
  const saveBtn = { padding: "5px 14px", borderRadius: "8px", border: "none", background: "#f5c518", color: "#1a1a1a", fontWeight: "700", fontSize: "12px", cursor: "pointer" };
  const cancelBtn = { padding: "5px 14px", borderRadius: "8px", border: `1.5px solid ${dark ? "#444" : "#ccc"}`, background: "transparent", color: "#888", fontSize: "12px", cursor: "pointer" };
  const editInp = { width: "100%", padding: "7px 12px", borderRadius: "10px", border: "1.5px solid #f5c518", background: dark ? "#12122a" : "#fff", color: dark ? "#f0f0f0" : "#222", fontSize: "14px", outline: "none", marginBottom: "6px" };
  const clearBtn = { background: "none", border: "none", fontSize: "12px", fontWeight: "600", color: "#ef4444", cursor: "pointer" };

  return (
    <div style={t.app}>
      <div style={t.card}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
          <div style={t.title}>✓ My Tasks</div>
          <button style={t.toggle} onClick={() => setDark(!dark)}>
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Task counter */}
        <div style={{ marginBottom: "20px" }}>
          <div style={t.cntLabel}>{done} / {tasks.length} completed</div>
          <div style={t.barBg}><div style={barFill} /></div>
        </div>

        {/* Add task */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
          <input style={t.input} placeholder="Add a new task..."
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTask()} />
          <button style={addBtnStyle} onClick={addTask}>+ Add</button>
        </div>
        <input type="datetime-local" style={t.dtInput}
          value={datetime} onChange={e => setDatetime(e.target.value)} />

        {/* Filters */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
          {["all", "active", "completed"].map(f => (
            <button key={f} style={t.filterBtn(filter === f)} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Task list */}
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
          {filtered.length === 0 && (
            <li style={{ textAlign: "center", padding: "24px 0", fontSize: "13px", color: "#aaa" }}>No tasks here.</li>
          )}
          {filtered.map(task => {
            const over = isOverdue(task.datetime, task.done);
            const dtStr = fmtDt(task.datetime);
            return (
              <li key={task.id} style={t.li(over)}>
                <input type="checkbox" checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  style={{ marginTop: "3px", cursor: "pointer", accentColor: "#f5c518", flexShrink: 0 }} />
                {editId === task.id ? (
                  <div style={{ flex: 1 }}>
                    <input style={editInp} value={editText} autoFocus
                      onChange={e => setEditText(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && saveEdit(task.id)} />
                    <input type="datetime-local" style={{ ...t.dtInput, marginBottom: "8px" }}
                      value={editDt} onChange={e => setEditDt(e.target.value)} />
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button style={saveBtn} onClick={() => saveEdit(task.id)}>Save</button>
                      <button style={cancelBtn} onClick={() => setEditId(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ flex: 1 }}>
                    <div style={t.taskText(task.done)}>{task.text}</div>
                    {dtStr && <div style={t.dtLabel(over)}>{over ? "⚠ Overdue · " : "📅 "}{dtStr}</div>}
                  </div>
                )}
                {editId !== task.id && (
                  <>
                    <button style={iconBtn} onClick={() => startEdit(task)}>✏️</button>
                    <button style={{ ...iconBtn, color: "#ef4444" }} onClick={() => deleteTask(task.id)}>✕</button>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        {tasks.length > 0 && (
          <div style={t.footer}>
            <span style={t.footerTxt}>{remaining} task{remaining !== 1 && "s"} left</span>
            <button style={clearBtn} onClick={clearCompleted}>Clear completed</button>
          </div>
        )}
      </div>
    </div>
  );
}