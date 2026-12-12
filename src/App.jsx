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
  const pick = (label, value, set, list) => (
    <label>{label}
      <select value={value} onChange={(e) => set(e.target.value)}>{list.map((x) => <option key={x}>{x}</option>)}</select>
    </label>
  );
  const add = () => {
    save({ logs: [{ id: Date.now(), type, level, trigger, note: note.trim() }, ...data.logs] });
    go("history");
  };
  return (<>
    <h1>Shëno një tik</h1>
    {seg("Lloji", type, setType, ["Motorik", "Vokal"])}
    {pick("Shkaktari i mundshëm", trigger, setTrigger, ["Nuk e di", "Stres", "Lodhje", "Eksitim", "Zhurmë"])}
    {seg("Intensiteti (1 i lehtë, 5 i fortë)", level, setLevel, [1, 2, 3, 4, 5])}
    <label>Shënim shtesë (opsional)<textarea rows="3" maxLength="500" placeholder="P.sh. ku isha, sa zgjati, si u ndjeva…" value={note} onChange={(e) => setNote(e.target.value)} /></label>
    <p className="muted">{note.length}/500 karaktere</p>
    <button onClick={add}>Ruaj shënimin</button>
  </>);
}

function Chart({ logs }) {
  return (
      <figure className="box">
        <figcaption>Tiket në 7 ditët e fundit</figcaption>
        <div className="chart">
          {[6, 5, 4, 3, 2, 1, 0].map((i) => {
            const day = new Date(); day.setDate(day.getDate() - i);
            const c = logs.filter((l) => new Date(l.id).toDateString() === day.toDateString()).length;
            return <div key={i}><span>{c}</span><i style={{ height: Math.min(c * 12, 96) + 2 }} /><small>{day.getDate()}.{day.getMonth() + 1}</small></div>;
          })}
        </div>
      </figure>
  );
}

function History({ data, save, go }) {
  const n = data.logs.length;
  const avg = n ? (data.logs.reduce((s, l) => s + l.level, 0) / n).toFixed(1) : 0;
  return (<>
    <h1>Historia</h1>
    {!n && <><p>Ende s’ke shënime.</p><button onClick={() => go("log")}>Shëno të parin</button></>}
    {n > 0 && <p>{n} shënime, intensiteti mesatar {avg} nga 5.</p>}
    {n > 0 && (
      <Chart logs={data.logs} />
    )}
    {data.logs.map((l) => (
      <div className="box" key={l.id}>
        <b>{l.type}, {l.level}/5</b><br />{l.trigger}, {new Date(l.id).toLocaleString("sq")}<br />{l.note && <p>{l.note}</p>}
        <button className="alt" onClick={() => save({ logs: data.logs.filter((x) => x.id !== l.id) })}>Fshij</button>
      </div>
    ))}
  </>);
}

function Breath({ go }) {
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  const inhale = t % 10 < 4;
  return (
    <div className="center">
      <h1>Merr frymë ngadalë</h1>
      <p>4 sekonda brenda, 6 sekonda jashtë. Nuk ke pse t’i ndalësh tiket.</p>
      <div className={"circle" + (on && inhale ? " big" : "")} style={{ transitionDuration: inhale ? "4s" : "6s" }}>
        {on ? (inhale ? "Merr frymë" : "Nxirre") : "Gati?"}
      </div>
      <p>Cikle të plota: {Math.floor(t / 10)}</p>
      <button onClick={() => { setOn(!on); setT(0); }}>{on ? "Ndalo" : "Fillo"}</button>
      <button className="alt" onClick={() => go("home")}>Përfundo</button>
    </div>
  );
}

function Learn() {
  const [open, setOpen] = useState([]);
  const cards = [
    ["Çka është Tourette?", "Gjendje neurologjike me disa tike motorike dhe së paku një tik vokal, mbi një vit, që fillojnë para moshës 18."],
    ["Të gjithë thonë fjalë të pahijshme?", "Jo. Kjo ndodh vetëm te një pakicë."],
    ["A bëhen tiket me qëllim?", "Jo. Disa mund t’i mbajnë për pak, por kjo lodh."],
    ["A ka ndihmë?", "Po. Disa persona përfitojnë nga ndërhyrjet e sjelljes, si CBIT. Diskuto mundësitë me profesionist shëndetësor."],
  ];
  return (<>
    <h1>Rreth sindromës Tourette</h1>
    <p>Kliko një kartë për përgjigjen. Hapur: {open.length} nga {cards.length}.</p>
    <div className="flips">
      {cards.map(([q, a], i) => {
        const f = open.includes(i);
        return (
          <button key={q} className={"flip" + (f ? " done" : "")} aria-expanded={f}
            onClick={() => setOpen(f ? open.filter((x) => x !== i) : [...open, i])}>
            {f ? a : q}
          </button>
        );
      })}
    </div>
  </>);
}

function Card({ data }) {
  return (<>
    <h1>Kartela ime</h1>
    <p>Tregoja vetëm kujt të duash.</p>
    <div className="box">
      <b>{data.name || "Unë"} kam sindromën Tourette.</b><br />
      Tiket nuk i bëj me qëllim. Ju lutem mos komentoni dhe më lejoni një pushim të shkurtër nëse më duhet.
    </div>
    <button onClick={() => window.print()}>Printo</button>
  </>);
}

function Privacy({ data, wipe, terms }) {
  const [sure, setSure] = useState(false);
  const totalLogs = (data.logs || []).length;
  const totalNotes = (data.notes || []).length;
  const download = () => {
    const safeData = { ...data, auth: undefined };
    const blob = new Blob([JSON.stringify(safeData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "beyondticks-te-dhenat-e-mia.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <section className="privacy-page">
      <p className="eyebrow">KONTROLLI I TË DHËNAVE</p>
      <h1>Privatësia jote</h1>
      <p className="privacy-intro">Ti vendos çfarë ruhet dhe kur dëshiron ta shkarkosh ose ta fshish. Këtu mund t’i menaxhosh të dhënat e BeyondTicks.</p>

      <div className="privacy-status">
        <div className="privacy-status-icon" aria-hidden="true">✓</div>
        <div>
          <b>Të dhënat ruhen lokalisht</b>
          <p>Në këtë version, informacionet e aplikacionit ruhen në hapësirën lokale të këtij shfletuesi. Nuk ka llogari të sinkronizuar me server.</p>
        </div>
      </div>

      <div className="privacy-summary">
        <div><span className="privacy-number">{totalLogs}</span><span>Regjistrime të tikeve</span></div>
        <div><span className="privacy-number">{totalNotes}</span><span>Shënime në ditar</span></div>
        <div><span className="privacy-number">{data.auth ? "Aktive" : "Jo aktive"}</span><span>Llogaria lokale</span></div>
      </div>

      <div className="privacy-section">
        <div className="privacy-section-heading">
          <span className="privacy-symbol">⇩</span>
          <div><h2>Shkarko të dhënat</h2><p>Krijo një kopje JSON të të dhënave të tua për ruajtje personale.</p></div>
        </div>
        <button onClick={download}>Shkarko kopjen time</button>
      </div>

      <div className="privacy-section">
        <div className="privacy-section-heading">
          <span className="privacy-symbol">ⓘ</span>
          <div><h2>Çfarë duhet të dish</h2><p>Shënimet dhe ditari ruhen në këtë pajisje. Ato nuk janë të enkriptuara dhe mund të jenë të qasshme për këdo që përdor të njëjtin profil të shfletuesit.</p></div>
        </div>
        <button className="alt" onClick={terms}>Lexo kushtet e përdorimit</button>
      </div>

      <div className="privacy-delete">
        <div className="privacy-section-heading">
          <span className="privacy-symbol danger-symbol">!</span>
          <div><h2>F*****ë gjitha të dhënat</h2><p>Ky veprim e fshin llogarinë lokale, regjistrimet dhe shënimet e ditarit nga ky aplikacion në këtë shfletues. Veprimi nuk mund të zhbëhet.</p></div>
        </div>
        {!sure ? (
          <button className="danger" onClick={() => setSure(true)}>Vazhdo te fshirja</button>
        ) : (
          <div className="delete-confirm" role="alert">
            <b>A je i sigurt që dëshiron t’i fshish të gjitha?</b>
            <p>Rekomandohet ta shkarkosh kopjen para se të vazhdosh.</p>
            <div className="delete-actions">
              <button className="danger" onClick={wipe}>Po, fshiji të gjitha</button>
              <button className="alt" onClick={() => setSure(false)}>Anulo</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const screens = { activity: Activity, tools: Tools, welcome: Welcome, consent: Consent, terms: Terms, register: Register, login: Login, account: Account, report: Report, journal: Journal, settings: Settings, help: Help, home: Home,
  log: Log, history: History, breath: Breath, learn: Learn, card: Card, privacy: Privacy };
