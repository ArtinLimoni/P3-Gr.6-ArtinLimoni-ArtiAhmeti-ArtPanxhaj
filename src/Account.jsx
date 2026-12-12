// Llogari lokale (demo): fjalëkalimi ruhet vetëm si hash PBKDF2 me salt
import { useState } from "react";

async function hash(pass, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, key, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}
const makeAuth = async (user, pass) => {
  const salt = crypto.randomUUID();
  return { user, salt, hash: await hash(pass, salt) };
};
const Field = ({ label, value, set, type = "password" }) => (
  <label>{label}<input type={type} value={value} onChange={(e) => set(e.target.value)} autoComplete={type === "password" ? (label.toLowerCase().includes("përsërite") || label.toLowerCase().includes("ri") ? "new-password" : "current-password") : "username"} required /></label>
);

export function Register({ save, enter }) {
  const [u, setU] = useState(""), [p, setP] = useState(""), [r, setR] = useState(""), [msg, setMsg] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!u.trim()) return setMsg("Shkruaj një pseudonim.");
    if (p.length < 8) return setMsg("Fjalëkalimi duhet të ketë së paku 8 shenja.");
    if (p !== r) return setMsg("Fjalëkalimet nuk përputhen.");
    save({ name: u.trim(), auth: await makeAuth(u.trim(), p) });
    enter();
  };
  return (
    <form className="box" onSubmit={submit}>
      <h1>Krijo llogarinë</h1>
      <p className="muted">Përdor një pseudonim. Kjo llogari ruhet vetëm në këtë shfletues.</p>
      <Field label="Pseudonimi" type="text" value={u} set={setU} />
      <Field label="Fjalëkalimi" value={p} set={setP} />
      <Field label="Përsërite fjalëkalimin" value={r} set={setR} />
      <p role="alert">{msg}</p>
      <button disabled={!u.trim() || p.length < 8 || p !== r}>Regjistrohu</button>
    </form>
  );
}

export function Login({ data, enter, wipe }) {
  const [u, setU] = useState(""), [p, setP] = useState(""), [msg, setMsg] = useState(""), [sure, setSure] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const ok = !!data.auth && u.trim().toLowerCase() === data.auth.user.toLowerCase() && (await hash(p, data.auth.salt)) === data.auth.hash;
    ok ? enter() : setMsg("Pseudonimi ose fjalëkalimi është gabim.");
  };
  return (
    <form className="box" onSubmit={submit}>
      <h1>Mirë se u ktheve</h1>
      <p className="muted">Kyçu me të dhënat e llogarisë që ke krijuar në këtë pajisje dhe shfletues.</p>
      <Field label="Pseudonimi" type="text" value={u} set={setU} />
      <Field label="Fjalëkalimi" value={p} set={setP} />
      <p role="alert">{msg}</p>
      <button disabled={!u.trim() || !p}>Kyçu</button>
      <p className="muted">Nuk ka rikuperim me email në këtë version, sepse llogaria ruhet vetëm në këtë pajisje.</p>
      <button type="button" className="link" onClick={() => (sure ? wipe() : setSure(true))}>
        {sure ? "Konfirmo: fshij llogarinë dhe të dhënat" : "Rivendos llogarinë duke fshirë të dhënat"}
      </button>
    </form>
  );
}

export function Account({ data, save, logout, mode = "all" }) {
  const [name, setName] = useState(data.name || "");
  const [old, setOld] = useState(""), [p, setP] = useState(""), [r, setR] = useState("");
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const strength = p.length >= 12 && /[A-Z]/.test(p) && /[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p) ? 3 : p.length >= 8 && (/[A-Z]/.test(p) || /[0-9]/.test(p)) ? 2 : p.length ? 1 : 0;
  const change = async (e) => {
    e.preventDefault();
    if (!data.auth) return setMsg("Nuk u gjet llogaria.");
    if ((await hash(old, data.auth.salt)) !== data.auth.hash) return setMsg("Fjalëkalimi aktual është gabim.");
    if (p.length < 8) return setMsg("Fjalëkalimi i ri duhet të ketë së paku 8 shenja.");
    if (p !== r) return setMsg("Fjalëkalimet e reja nuk përputhen.");
    if (p === old) return setMsg("Zgjidh një fjalëkalim të ndryshëm nga ai aktual.");
    save({ auth: await makeAuth(data.auth.user, p), securityEvents: [{ id: Date.now(), action: "Fjalëkalimi u ndryshua" }, ...(data.securityEvents || [])].slice(0, 20) });
    setOld(""); setP(""); setR(""); setMsg("Fjalëkalimi u ndryshua me sukses.");
  };
  return <>
    {(mode === "all" || mode === "profile") && <div className="box account-card">
      <div className="account-avatar">{(data.name || data.auth?.user || "T").slice(0,1).toUpperCase()}</div>
      <div><b>{data.name || data.auth?.user}</b><p className="muted">Profili yt në BeyondTicks</p></div>
      <label>Emri që shfaqet<input type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
      <button disabled={!name.trim() || name.trim() === data.name} onClick={() => { save({ name: name.trim() }); setMsg("Profili u përditësua."); }}>Ruaj ndryshimet</button>
      <p className="muted">Emri i përdoruesit: <b>{data.auth?.user}</b></p>
      <p role="status">{msg}</p>
      <button className="alt" onClick={logout}>Dil nga llogaria</button>
    </div>}
    {(mode === "all" || mode === "security") && <>
      <form className="box" onSubmit={change}>
        <h3>Ndrysho fjalëkalimin</h3>
        <p className="muted">Për siguri, duhet të shkruash fjalëkalimin aktual para se ta ndryshosh.</p>
        <Field label="Fjalëkalimi aktual" value={old} set={setOld} />
        <label>Fjalëkalimi i ri<input type={show ? "text" : "password"} autoComplete="new-password" value={p} onChange={(e) => setP(e.target.value)} required /></label>
        {p && <div className="strength"><div><i style={{width: `${strength*33.33}%`}} /></div><small>{["","I dobët","Mesatar","I fortë"][strength]}</small></div>}
        <label>Përsërite fjalëkalimin e ri<input type={show ? "text" : "password"} autoComplete="new-password" value={r} onChange={(e) => setR(e.target.value)} required /></label>
        <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /><span>Shfaq fjalëkalimet</span></label>
        <p className="muted">Përdor të paktën 8 shenja. Një kombinim me shkronja të mëdha, numra dhe simbole është më i fortë.</p>
        <button disabled={!old || p.length < 8 || p !== r}>Përditëso fjalëkalimin</button>
        <p role="status">{msg}</p>
      </form>
      <div className="box">
        <h3>Aktiviteti i sigurisë</h3>
        <p className="muted">Veprimet e fundit të regjistruara në këtë pajisje.</p>
        <p className="security-event"><b>Kyçja aktuale</b><small>Ky shfletues · aktive</small></p>
        {(data.securityEvents || []).length ? data.securityEvents.map((x) => <p className="security-event" key={x.id}><b>{x.action}</b><small>{new Date(x.id).toLocaleString("sq")}</small></p>) : <p className="muted">Nuk ka ende veprime të tjera të regjistruara.</p>}
        <button className="alt" onClick={logout}>Dil nga kjo pajisje</button>
      </div>
    </>}
  </>;
}
