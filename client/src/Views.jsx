import { useState } from "react";

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

// All dated events, including hackathon registration dates
const events = (items) => items.flatMap((i) => [
  i.due && { id: i._id, date: i.due, title: i.title, done: i.done },
  i.registerBy && { id: i._id + "r", date: i.registerBy, title: `Register: ${i.title}`, done: i.done },
].filter(Boolean)).sort((a, b) => a.date.localeCompare(b.date));

const List = ({ title, rows }) => (
  <div className="card">
    <h3>{title}</h3>
    {rows.length ? rows.map((r) => <p key={r.id}>{r.title} <small>{r.date}</small></p>) : <p>All clear.</p>}
  </div>
);

export function Dashboard({ items }) {
  const open = items.filter((i) => !i.done);
  const upcoming = events(open);
  const count = (type) => open.filter((i) => i.type === type).length;
  const done = items.length - open.length;
  return (
    <>
      <h2>Hello, {localStorage.getItem("name")}</h2>
      <div className="stats">
        {[["Pending assignments", count("academic")], ["Active projects", count("project")],
          ["Learning goals", count("skill")], ["Hackathons", count("hackathon")], ["Completed", done]]
          .map(([label, n]) => <div className="card" key={label}><strong>{n}</strong>{label}</div>)}
      </div>
      <p>Overall progress: <progress value={done} max={items.length || 1} /> {done} of {items.length}</p>
      <div className="stats">
        <List title="Today" rows={upcoming.filter((e) => e.date === today())} />
        <List title="Overdue" rows={upcoming.filter((e) => e.date < today())} />
        <List title="Coming up" rows={upcoming.filter((e) => e.date > today()).slice(0, 6)} />
      </div>
    </>
  );
}

export function Calendar({ items }) {
  const [month, setMonth] = useState(today().slice(0, 7));
  const [y, m] = month.split("-").map(Number);
  const blanks = new Date(y, m - 1, 1).getDay();
  const days = new Date(y, m, 0).getDate();
  const all = events(items);
  return (
    <>
      <h2>Calendar</h2>
      <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
      <div className="calendar">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <b key={d}>{d}</b>)}
        {Array.from({ length: blanks }, (_, i) => <span key={"b" + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const date = `${month}-${String(i + 1).padStart(2, "0")}`;
          return (
            <div key={date} className={date === today() ? "today" : ""}>
              {i + 1}
              {all.filter((e) => e.date === date).map((e) => <small key={e.id} className={e.done ? "done" : ""}>{e.title}</small>)}
            </div>
          );
        })}
      </div>
    </>
  );
}
