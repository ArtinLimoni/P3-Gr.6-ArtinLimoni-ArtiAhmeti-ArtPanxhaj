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
