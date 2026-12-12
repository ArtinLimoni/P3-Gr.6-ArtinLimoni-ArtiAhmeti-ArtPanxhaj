import { useEffect, useState } from "react";
import Art from "./Art.jsx";
import { Register, Login, Account } from "./Account.jsx";
import { Report, Journal, Settings, Help, Activity, Tools } from "./Pages.jsx";

const ICONS = {
  account: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-8 15-8 16 0",
  report: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
  journal: "M5 4h14v16H5zM9 4v16",
  settings: "M4 7h16M4 17h16M9 4v6M15 14v6",
  help: "M9 9a3 3 0 114 3c-1 .500-1 1-1 2M12 18h.01",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  log: "M12 5v14M5 12h14",
  history: "M5 20v-8M12 20V4M19 20v-11",
  privacy: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z",
  breath: "M3 8h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 18h6",
  learn: "M4 5h6a2 2 0 012 2v13a3 3 0 00-3-2H4zM20 5h-6a2 2 0 00-2 2v13a3 3 0 013-2h5z",
  card: "M3 6h18v12H3zM7 10h5M7 14h10",
  activity: "M3 12h4l3-8 4 16 3-8h4",
  tools: "M14 7l3-3 3 3-3 3M4 20l9-9M7 4l3 3-3 3-3-3z",
};
const Icon = ({ id }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[id]} /></svg>
);
const KEY = "tikqetesi";
const empty = { consent: false, parent: false, age: "", name: "", logs: [] };
const load = () => {
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY)) }; }
  catch { return empty; }
};

export default function App() {
  const [data, setData] = useState(load);
  const [page, setPage] = useState(() => !data.consent ? "welcome" : !data.auth ? "register" : sessionStorage.getItem("tq-in") ? "home" : "login");
  const [logged, setLogged] = useState(() => !!sessionStorage.getItem("tq-in"));
  const [back, setBack] = useState("welcome");
  const [draft, setDraft] = useState({ age: "", a: false, b: false, p: false });
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  }, [data]);
  const save = (p) => setData((d) => ({ ...d, ...p }));
  const go = (p) => { setPage(p); window.scrollTo(0, 0); };
  const terms = () => { setBack(page); go("terms"); };
  const inside = data.consent && data.auth && logged;
  const navCurrent = ["history","journal","report","help","learn"].includes(page) ? "activity" : ["breath","card","log"].includes(page) ? "tools" : page === "account" ? "settings" : page;
  const open = ["welcome", "consent", "terms", "register", "login"];
  const Screen = screens[inside || open.includes(page) ? page : data.auth ? "login" : "welcome"];
  const enter = () => { sessionStorage.setItem("tq-in", "1"); setLogged(true); go("home"); };
  const logout = () => { sessionStorage.removeItem("tq-in"); setLogged(false); go("login"); };
  return (
    <div data-big={data.big || undefined} data-still={data.still || undefined} className={inside && page !== "terms" ? "app" : "public"}>
      <header><span className="logo"><Icon id="breath" /> BeyondTicks</span>
      {inside && page !== "terms" && (
        <nav aria-label="Menyja">
          {[["home","Ballina"],["activity","Aktiviteti"],["tools","Mjetet"],["settings","Llogaria & siguria"],["privacy","Privatësia"]].map(([id, t]) => (
            <button key={id} aria-current={navCurrent === id ? "page" : undefined} onClick={() => go(id)}><Icon id={id} /><span>{t}</span></button>
          ))}
        </nav>
      )}
      </header>
      <main key={page}>
      <Screen draft={draft} setDraft={setDraft} data={data} save={save} go={go} terms={terms} back={back}
        enter={enter} logout={logout}
        wipe={() => { sessionStorage.removeItem("tq-in"); setLogged(false); setData(empty); setDraft({ age: "", a: false, b: false, p: false }); go("welcome"); }} />
      </main>
    </div>
  );
}
