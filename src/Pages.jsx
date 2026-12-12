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
