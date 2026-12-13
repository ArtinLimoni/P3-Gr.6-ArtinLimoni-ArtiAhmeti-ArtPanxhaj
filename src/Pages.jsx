import { useState } from "react";
import { Account } from "./Account.jsx";

export function Report({ data }) {
  const count = (k) => Object.entries(data.logs.reduce((o, l) => ({ ...o, [l[k]]: (o[l[k]] || 0) + 1 }), {}));
  return (<>
    <h1>Raporti për mjekun</h1>
    <p>Gjithsej {data.logs.length} shënime.</p>
    {[["type", "Sipas llojit"], ["trigger", "Sipas shkaktarit"]].map(([k, t]) => (
      <div className="box" key={k}>
        <h2>{t}</h2>
{count(k).map(([n, c]) => <label key={n}>{n}: {c}<meter min="0" max={data.logs.length} value={c} /></label>)}
        {!data.logs.length && "Shëno një tik që të shfaqen të dhënat."}
      </div>
    ))}
    <button onClick={() => window.print()}>Printo ose ruaj si PDF</button>
  </>);
}
export function Journal({ data, save }) {
  const [text, setText] = useState("");
  const notes = data.notes || [];
  return (<>
    <h1>Ditari</h1>
    <label>Si shkoi dita?<textarea rows="4" value={text} onChange={(e) => setText(e.target.value)} /></label>
    <button disabled={!text.trim()} onClick={() => { save({ notes: [{ id: Date.now(), text }, ...notes] }); setText(""); }}>Ruaj</button>
    {notes.map((n) => (
      <div className="box" key={n.id}>
        <small>{new Date(n.id).toLocaleString("sq")}</small><p>{n.text}</p>
        <button className="alt" onClick={() => save({ notes: notes.filter((x) => x.id !== n.id) })}>Fshij</button>
      </div>
    ))}
  </>);
}
export function Activity({ go, data }) {
  const items = [
    ["history", "Historia e tikeve", `${data.logs.length} shënime të ruajtura`, "Shiko regjistrimet sipas datës dhe intensitetit"],
    ["journal", "Ditari personal", `${(data.notes || []).length} shënime`, "Shkruaj si je ndier dhe çfarë ke vërejtur"],
    ["report", "Raporti për mjekun", "Përmbledhje e regjistrimeve", "Përgatit një raport për konsultën"],
    ["help", "Pyetje të shpeshta", "Përgjigje të shkurtra", "Gjej përgjigje për përdorimin e aplikacionit"],
    ["learn", "Qendra e informimit", "Mëso për Tourette", "Informacione dhe keqkuptime të zakonshme"],
  ];
  return <>
    <p className="eyebrow">HAPËSIRA JOTE</p><h1>Aktiviteti dhe informimi</h1>
    <p className="muted">Të gjitha shënimet, raportet dhe përgjigjet në një vend.</p>
    <div className="hub-grid">
      {items.map(([id, title, meta, desc]) => <button className="hub-card" key={id} onClick={() => go(id)}>
        <span className="hub-icon">{id === "history" ? "◷" : id === "journal" ? "▤" : id === "report" ? "▥" : id === "help" ? "?" : "✳"}</span>
        <span className="hub-title">{title}</span><span className="hub-meta">{meta}</span><span className="hub-desc">{desc}</span><span className="hub-arrow">Hap <b>→</b></span>
      </button>)}
    </div>
  </>;
}
export function Tools({ go }) {
  const items = [
    ["breath", "Frymëmarrje e qetë", "Ushtrim i shkurtër frymëmarrjeje"],
    ["card", "Kartela ime", "Shpjego Tourette në shkollë ose punë"],
    ["log", "Shëno një tik", "Regjistro një përvojë të re"],
  ];
  return <>
    <p className="eyebrow">MJETET</p><h1>Çfarë të duhet tani?</h1>
    <p className="muted">Mjete të thjeshta që mund t’i përdorësh kur të duash.</p>
    <div className="hub-grid">
      {items.map(([id, title, desc]) => <button className="hub-card" key={id} onClick={() => go(id)}>
        <span className="hub-icon">{id === "breath" ? "〰" : id === "card" ? "▣" : "+"}</span>
        <span className="hub-title">{title}</span><span className="hub-desc">{desc}</span><span className="hub-arrow">Hap <b>→</b></span>
      </button>)}
    </div>
  </>;
}
export function Settings({ data, save, logout }) {
  const [tab, setTab] = useState("profile");
  const tabs = [["profile","Profili"],["security","Fjalëkalimi dhe siguria"],["preferences","Preferencat"]];
  return <>
    <p className="eyebrow">KONTROLLO LLOGARINË</p><h1>Llogaria dhe cilësimet</h1>
    <div className="settings-layout">
      <nav className="settings-tabs" aria-label="Cilësimet e llogarisë">
        {tabs.map(([id,label]) => <button key={id} aria-current={tab === id ? "page" : undefined} onClick={() => setTab(id)}>{label}</button>)}
      </nav>
      <section className="settings-content">
        {tab === "profile" && <>
          <h2>Profili</h2><p className="muted">Menaxho informacionin bazë të profilit.</p>
          <Account data={data} save={save} logout={logout} mode="profile" />
        </>}
        {tab === "security" && <>
          <h2>Fjalëkalimi dhe siguria</h2><p className="muted">Përditëso fjalëkalimin dhe kontrollo mënyrën e kyçjes.</p>
          <Account data={data} save={save} logout={logout} mode="security" />
          <div className="box security-note"><b>Gjendja e sigurisë</b><p>Ky version ruan llogarinë lokalisht në këtë shfletues. Nuk ka ende hyrje nga pajisje të tjera, verifikim me email ose autentikim me dy hapa.</p></div>
        </>}
        {tab === "preferences" && <>
          <h2>Preferencat e aplikacionit</h2><p className="muted">Përshtate pamjen sipas nevojave të tua.</p>
          {[["big", "Tekst më i madh", "Rrit madhësinë e tekstit në aplikacion."], ["still", "Redukto animacionet", "Çaktivizo animacionet dhe lëvizjet dekorative."]].map(([k,t,d]) => (
            <label className="preference-row" key={k}><span><b>{t}</b><small>{d}</small></span><input type="checkbox" checked={!!data[k]} onChange={(e) => save({ [k]: e.target.checked })} /></label>
          ))}
        </>}
      </section>
    </div>
  </>;
}

export function Help() {
  const q = [
    ["Ku ruhen të dhënat?", "Vetëm në këtë shfletues."],
    ["A është e sigurt llogaria?", "Është mbrojtje lokale demonstruese. Shënimet nuk janë të enkriptuara."],
    ["Si e ndryshoj fjalëkalimin?", "Hape faqen Llogaria,aty gjenë vendin se ku mund ta ndryshosh fjalëkalimin."],
    ["E harrova fjalëkalimin?", "Nuk mund të rikthehet, meqë të dhënat ruhen vetëm në shfletues. Mund t’i fshish të dhënat dhe të fillosh nga e para."],
  ];
  return (<>
    <h1>Ndihmë</h1>
    {q.map(([a, b]) => <details className="box" key={a}><summary>{a}</summary><p>{b}</p></details>)}
    <p>Në rast urgjence thirr 112.</p>
  </>);
}
