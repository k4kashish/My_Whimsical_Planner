import { useState } from "react";
import { Trash2, Pencil } from "lucide-react";

const labels = {
  title: "Name", description: "Description / project idea", category: "Category", due: "Due date",
  registerBy: "Register by", team: "Team", stack: "Tech stack", link: "Link (GitHub / website)",
  liveLink: "Deployment link", progress: "Progress %",
};

export const sections = {
  task: { name: "Tasks", fields: ["title", "description", "category", "due"] },
  academic: { name: "Academics", fields: ["title", "category", "description", "due"] },
  hackathon: { name: "Hackathons", fields: ["title", "registerBy", "due", "team", "description", "link", "progress"] },
  skill: { name: "Skills", fields: ["title", "description", "due", "progress"] },
  project: { name: "Projects", fields: ["title", "description", "stack", "due", "progress", "link", "liveLink"] },
  little: { name: "Little things", fields: ["title", "due"] },
};

export default function Section({ type, items, save, remove }) {
  const blank = { type, title: "", priority: "medium" };
  const [form, setForm] = useState(blank);
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");

  // Task Manager shows tasks from every module
  const list = items.filter((i) =>
    (type === "task" ? i.type === "task" : i.type === type) &&
    (status === "all" || i.done === (status === "done")) &&
    (priority === "all" || i.priority === priority));

  const submit = async (e) => {
    e.preventDefault();
    if (await save(form)) setForm(blank);
  };

  const addTask = (parent) => {
    const title = window.prompt(`New task for ${parent.title}`);
    if (title) save({ type: "task", title, category: parent.title });
  };

  return (
    <>
      <h2>{sections[type].name}</h2>
      <form className="card grid" onSubmit={submit}>
        {sections[type].fields.map((f) => (
          <label key={f}>{labels[f]}
            <input
              type={["due", "registerBy"].includes(f) ? "date" : f === "progress" ? "number" : "text"}
              min="0" max={f === "progress" ? 100 : undefined}
              value={form[f] ?? ""} required={f === "title"}
              onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
          </label>
        ))}
        <label>Priority
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option>low</option><option>medium</option><option>high</option>
          </select>
        </label>
        <button>{form._id ? "Save changes" : "Add"}</button>
        {form._id && <button type="button" className="plain" onClick={() => setForm(blank)}>Cancel</button>}
      </form>

      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option><option value="open">Pending</option><option value="done">Completed</option>
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="all">All priorities</option><option>low</option><option>medium</option><option>high</option>
        </select>
      </div>

      {list.length === 0 && <p>Nothing here yet. Add your first one above.</p>}
      {list.map((i) => (
        <div key={i._id} className={`card row ${i.done ? "done" : ""}`}>
          <input type="checkbox" checked={i.done} onChange={() => save({ ...i, done: !i.done })} />
          <div className="info">
            <b>{i.title}</b> <span className={`tag ${i.priority}`}>{i.priority}</span>
            <small>{[i.category, i.due && `Due ${i.due}`, i.registerBy && `Register by ${i.registerBy}`, i.team, i.stack].filter(Boolean).join(" | ")}</small>
            {i.description && <p>{i.description}</p>}
            {sections[type].fields.includes("progress") && <><progress value={i.progress || 0} max="100" /> {i.progress || 0}%</>}
            {[i.link, i.liveLink].filter((l) => l?.startsWith("http")).map((l) => <a key={l} href={l} target="_blank" rel="noreferrer">{l}</a>)}
            {["project", "skill", "hackathon"].includes(type) && <button className="plain" onClick={() => addTask(i)}>Add task</button>}
          </div>
          <button className="plain" aria-label="Edit" onClick={() => setForm(i)}><Pencil size={18} /></button>
          <button className="plain" aria-label="Delete" onClick={() => window.confirm("Delete this?") && remove(i._id)}><Trash2 size={18} /></button>
        </div>
      ))}
    </>
  );
}
