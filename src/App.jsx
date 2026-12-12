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
