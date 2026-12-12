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

function Welcome({ go, terms, data }) {
  return (<>
    <section className="hero"><div>
      <h1>Kupto tiket e tua, me qetësi dhe privatësi</h1>
      <p>Ditar dhe mjet ndihmës për personat me sindromën Tourette dhe familjet e tyre.</p>
      <button onClick={() => go(data.auth && data.consent ? "login" : "consent")}>{data.auth && data.consent ? "Kyçu në llogari" : "Fillo tani"}</button>
      <button className="alt" onClick={terms}>Kushtet e përdorimit</button>
      </div>
      <Art />
    </section>
    <ul className="points">
      <li><Icon id="privacy" /> Të dhënat mbeten në pajisjen tënde</li>
      <li><Icon id="history" /> Historia e tikeve për vizitën te mjeku</li>
      <li><Icon id="card" /> Kartelë shpjeguese për shkollë ose punë</li>
    </ul>
    <p className="muted">Nuk vendos diagnozë dhe nuk e zëvendëson mjekun.</p>
  </>);
}

function Consent({ save, go, terms, draft, setDraft, data }) {
  const { age, a, b, p } = draft;
  const set = (k) => (v) => setDraft((d) => ({ ...d, [k]: v }));
  const setAge = set("age"), setA = set("a"), setB = set("b"), setP = set("p");
  const minor = age === "nen16";
  const ok = age && a && b && (!minor || p);
  const check = (v, set, text) => (
    <label className="check"><input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} /> <span>{text}</span></label>
  );
  return (<>
    <p className="muted">Hapi 1 nga 2</p>
    <h1>Pëlqimi yt</h1>
    <div className="box">
      <b>Çfarë ruajmë:</b> pseudonimin, hash-in e fjalëkalimit, grupmoshën, shënimet e tikeve dhe ditarin.<br />
      <b>Ku:</b> vetëm në këtë shfletues. Asgjë nuk dërgohet në server.<br />
      <b>Pse:</b> që ta shohësh historinë tënde.
    </div>
    <label>Mosha
      <select value={age} onChange={(e) => setAge(e.target.value)}>
        <option value="">Zgjidh</option>
        <option value="nen16">Nën 16 vjeç</option>
        <option value="mbi16">16 vjeç e lart</option>
      </select>
    </label>
    {check(a, setA, "I pranoj Kushtet e përdorimit.")}
    {check(b, setB, "Pajtohem që të ruhen të dhënat e mia shëndetësore.")}
    {minor && check(p, setP, "Jam prindi/kujdestari dhe jap pëlqimin për fëmijën.")}
    <button className="alt" onClick={terms}>Lexo kushtet</button>
    <button disabled={!ok} onClick={() => { save({ consent: true, age, parent: p }); go(data.auth ? "login" : "register"); }}>Pajtohem dhe vazhdo</button>
    <button className="alt" onClick={() => go("welcome")}>Nuk pajtohem</button>
  </>);
}

function Terms({ go, back }) {
  const t = [
    ["Qëllimi", "BeyondTicks është projekt studentor për vetë-monitorim dhe informim. Nuk është pajisje mjekësore."],
    ["Të dhënat", "Shënimet ruhen vetëm lokalisht në shfletuesin tënd. Kush e përdor të njëjtin shfletues mund t’i shohë."],
    ["Baza ligjore", "Të dhënat shëndetësore janë të ndjeshme. I përpunojmë vetëm me pëlqimin tënd, duke u udhëhequr nga Ligji Nr. 06/L-082 për Mbrojtjen e të Dhënave Personale."],
    ["Të drejtat e tua", "Mund t’i shohësh, shkarkosh dhe fshish të dhënat, dhe ta tërheqësh pëlqimin në çdo kohë te Privatësia."],
    ["Llogaria", "Fjalëkalimi ruhet vetëm si hash, lokalisht. Shënimet dhe ditari nuk janë të enkriptuara."],
    ["Të miturit", "Nën 16 vjeç kërkohet pëlqimi i prindit ose kujdestarit."],
    ["Përgjegjësia", "Për vendime shëndetësore këshillohu me mjek. Në rast urgjence thirr 112."],
  ];
  return (<>
    <h1>Kushtet e përdorimit</h1>
    {t.map(([h, x]) => <div className="box" key={h}><b>{h}</b><br />{x}</div>)}
    <button onClick={() => go(back)}>Kthehu</button>
  </>);
}

const MOODS = [
  ["😌", "Qetë", "Bukur. Mund ta shënosh ditën ose të mësosh ****a të re.", "learn", "Mëso ****a"],
  ["😣", "Në stres", "Merr një pushim të shkurtër. Nuk ke pse të nxitosh.", "breath", "Fillo frymëmarrjen"],
  ["😴", "Lodhur", "Lodhja mund të jetë shkaktar. Shënoje nëse vëren tike.", "log", "Shëno një tik"],
];

function Mood({ go }) {
  const [m, setM] = useState(null);
  return (
    <div className="box mood">
      <b>Si po ndihesh tani?</b>
      <div className="seg">
        {MOODS.map((x) => <button key={x[1]} aria-pressed={m === x} onClick={() => setM(x)}><span>{x[0]}</span>{x[1]}</button>)}
      </div>
      {m && <p>{m[2]} <button onClick={() => go(m[3])}>{m[4]}</button></p>}
    </div>
  );
}

function Home({ data, go, terms }) {
  const week = data.logs.filter((l) => Date.now() - l.id < 7 * 864e5);
  const avg = week.length ? (week.reduce((t, l) => t + l.level, 0) / week.length).toFixed(1) : "–";
  return (<>
    <div className="welcome">
      <div>
        <p>{new Date().toLocaleDateString("sq", { weekday: "long", day: "numeric", month: "long" })}</p>
        <h1>Përshëndetje{data.name && `, ${data.name}`}</h1>
      </div>
      <button onClick={() => go("log")}>Shëno një tik</button>
    </div>
    <Mood go={go} />
    <div className="stats">
      <div><strong>{week.length}</strong>tike të shënuara në 7 ditë</div>
      <div><strong>{avg}</strong>intensiteti mesatar nga 5</div>
    </div>
    <Chart logs={data.logs} />
    <h2>Mjetet</h2>
    <div className="grid">
      {[["log","Shëno një tik","Merr vetëm pak sekonda"],["breath","Frymëmarrje","Një pushim i qetë"],["learn","Mëso për Tourette","Fakte të shkurtra"],["card","Kartela ime","Për shkollë ose punë"]].map(([id, t, d]) => (
        <button className="tile" key={id} onClick={() => go(id)}><Icon id={id} /><b>{t}</b><small>{d}</small></button>
      ))}
    </div>
    <button className="link" onClick={terms}>Kushtet e përdorimit</button>
  </>);
}

function Log({ data, save, go }) {
  const [type, setType] = useState("Motorik");
  const [level, setLevel] = useState(3);
  const [trigger, setTrigger] = useState("Nuk e di");
  const [note, setNote] = useState("");
  const seg = (label, value, set, list) => (
    <fieldset><legend>{label}</legend><div className="seg">
      {list.map((x) => <button type="button" key={x} aria-pressed={value === x} onClick={() => set(x)}>{x}</button>)}
    </div></fieldset>
  );
