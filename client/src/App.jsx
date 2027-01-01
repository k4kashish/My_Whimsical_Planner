import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import api from "./api";
import Login from "./Login.jsx";
import Section, { sections } from "./Section.jsx";
import { Dashboard, Calendar } from "./Views.jsx";

const seasons = { spring: "🌸 🌿 🌷", summer: "☀️ 🍋 🌳", autumn: "🍂 🌾 🍁", winter: "❄️ 🔥 ⛄" };

export default function App() {
  const [logged, setLogged] = useState(!!localStorage.getItem("token"));
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [season, setSeason] = useState(localStorage.getItem("season") || "autumn");

  useEffect(() => {
    document.body.dataset.season = season;
    localStorage.setItem("season", season);
  }, [season]);

  const logout = () => {
    localStorage.removeItem("token");
    setItems([]);
    setLogged(false);
  };

  const fail = (e) => {
    if (e.response?.status === 401) return logout();
    setError(e.response?.data?.message || "Cannot reach the server");
  };

  const load = () => api.get("/items").then((r) => { setItems(r.data); setError(""); }).catch(fail);
  useEffect(() => { if (logged) load(); }, [logged]);

  const save = async (item) => {
    try {
      await (item._id ? api.put(`/items/${item._id}`, item) : api.post("/items", item));
      await load();
      return true;
    } catch (e) { fail(e); return false; }
  };
  const remove = (id) => api.delete(`/items/${id}`).then(load).catch(fail);

  if (!logged) return <Login onLogin={() => setLogged(true)} />;

  return (
    <div className="layout">
      <nav>
        <h1>My Whimsical Planner</h1>
        <NavLink to="/">Dashboard</NavLink>
        {Object.entries(sections).map(([key, s]) => <NavLink key={key} to={`/${key}`}>{s.name}</NavLink>)}
        <NavLink to="/calendar">Calendar</NavLink>
        <select value={season} onChange={(e) => setSeason(e.target.value)} aria-label="Season">
          {Object.keys(seasons).map((s) => <option key={s}>{s}</option>)}
        </select>
        <button onClick={logout}>Log out</button>
      </nav>
      <main>
        <header>{seasons[season]}</header>
        {error && <p className="error">{error}</p>}
        <Routes>
          <Route path="/" element={<Dashboard items={items} />} />
          {Object.keys(sections).map((key) => (
            <Route key={key} path={`/${key}`} element={<Section key={key} type={key} items={items} save={save} remove={remove} />} />
          ))}
          <Route path="/calendar" element={<Calendar items={items} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}
