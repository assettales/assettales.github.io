const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} = React;
const __THEME = {
  kind: "dark",
  bg: {
    base: "#121212",
    subtle: "#1c1c1c",
    elevated: "#1e1e1e"
  },
  text: {
    primary: "#f2f2f2",
    secondary: "rgba(242,242,242,0.6)",
    tertiary: "rgba(242,242,242,0.4)",
    onColor: "#fff",
    onPrimary: "#121212",
    accent: "#6ea8ff",
    success: "#4cc38a",
    warning: "#f2b33d",
    danger: "#ff6b6b",
    accentDeep: "#9cc2ff",
    successDeep: "#7fd8ab",
    warningDeep: "#f6c870",
    dangerDeep: "#ff9a9a"
  },
  fill: {
    primary: "#f2f2f2",
    primaryHover: "#ddd",
    secondary: "rgba(255,255,255,0.12)",
    secondaryHover: "rgba(255,255,255,0.2)",
    hover: "rgba(255,255,255,0.08)",
    pressed: "rgba(255,255,255,0.12)"
  },
  border: {
    subtle: "rgba(255,255,255,0.05)",
    weak: "rgba(255,255,255,0.1)",
    default: "rgba(255,255,255,0.15)",
    strong: "rgba(255,255,255,0.3)",
    focus: "rgba(255,255,255,0.4)"
  },
  font: {
    family: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    mono: "ui-monospace, monospace"
  }
};
function useGrokTheme() {
  return __THEME;
}
const AMZ = "https://www.amazon.com/dp/";
const TAG = "?tag=assettales-20";
const DATA = {
  asOf: "latest site data",
  posted: [{
    slug: "nikon",
    company: "Nikon",
    title: "Nikon D850: The Camera That Did Both",
    yt: "bM1a6jeoJI0",
    summary: "Nikon built the D850 to capture fine detail without giving up speed.",
    books: []
  }, {
    slug: "blackberry",
    company: "BlackBerry",
    title: "BlackBerry: The Keyboard That Lost the World",
    yt: "xzJjlfXL1u4",
    summary: "In January 2010, 43% of American smartphones were BlackBerry.",
    books: [{
      t: "Losing the Signal",
      u: AMZ + "1250060176" + TAG
    }]
  }, {
    slug: "dyson",
    company: "Dyson",
    title: "Dyson: 5,127 Prototypes Before the Bagless Vacuum",
    yt: "VfD_JB_z5OY",
    summary: "It took 5,127 prototypes before the bagless vacuum worked.",
    books: [{
      t: "Against the Odds",
      u: AMZ + "0752813838" + TAG
    }]
  }, {
    slug: "michelin",
    company: "Michelin",
    title: "Michelin\u2019s Flytrap: The Tyre That Changed the Road",
    yt: "6m5s0mDoUd8",
    summary: "In the late 1930s, tyres wore out fast: their sidewalls heated up until they gave out.",
    books: []
  }, {
    slug: "bic",
    company: "BIC",
    title: "BIC: Every Pen in This Jar Writes for 2 Kilometres",
    yt: "VL0wAVhyMJI",
    summary: "Every BIC Cristal can write for about 2 km before it runs dry.",
    books: []
  }, {
    slug: "mcdonalds",
    company: "McDonald\u2019s",
    title: "McDonald\u2019s Fired Its Own Carhops (1948)",
    yt: "ebztJ9vj7bI",
    summary: "In 1948 the McDonald brothers let go all 20 carhops and turned the kitchen into an assembly line.",
    books: [{
      t: "Grinding It Out",
      u: AMZ + "0312929870" + TAG
    }, {
      t: "McDonald\u2019s: Behind the Arches",
      u: AMZ + "0553347594" + TAG
    }]
  }, {
    slug: "band-aid",
    company: "Band-Aid",
    title: "Band-Aid Was Invented Because His Wife Kept Cutting Herself",
    yt: "wPSUDOYARf0",
    summary: "In 1920 Earl Dickson made a bandage his wife could put on with one hand.",
    books: []
  }, {
    slug: "gillette",
    company: "Gillette",
    title: "Gillette Sold Just 51 Razors in Its First Year",
    yt: "07PBo7_RLX0",
    summary: "Gillette sold 51 razors and 168 blades in 1903.",
    books: [{
      t: "King C. Gillette, the Man and His Wonderful Shaving Device",
      u: AMZ + "0316009377" + TAG
    }]
  }, {
    slug: "hershey",
    company: "Hershey",
    title: "Hershey Sold His Caramel Empire for $1 Million, Then Bet on Chocolate",
    yt: "_CKtZf74-GE",
    summary: "In 1900 Milton Hershey sold his caramel company for $1 million and bet everything on milk chocolate.",
    books: [{
      t: "Hershey",
      u: AMZ + "074326410X" + TAG
    }]
  }, {
    slug: "tupperware",
    company: "Tupperware",
    title: "Tupperware Bowls Sat Unsold Until a Woman Started Throwing Parties",
    yt: "yfFvt1fCou8",
    summary: "Shoppers didn\u2019t get the airtight seal until Brownie Wise showed it off at home parties.",
    books: [{
      t: "Life of the Party",
      u: AMZ + "1101903651" + TAG
    }]
  }, {
    slug: "nike",
    company: "Nike",
    title: "Nike Started With a Waffle Iron That Got Ruined",
    yt: "eLrLBEJl2j0",
    summary: "Bill Bowerman poured urethane into his wife\u2019s waffle iron and created Nike\u2019s waffle sole.",
    books: [{
      t: "Shoe Dog",
      u: AMZ + "1501150111" + TAG
    }]
  }, {
    slug: "otis",
    company: "Otis",
    title: "Otis Cut His Own Elevator Rope in Front of a Crowd",
    yt: "G31iMjCrBak",
    summary: "In 1854 Elisha Otis rode his lift above a crowd at the Crystal Palace and had the rope cut.",
    books: []
  }, {
    slug: "snapple",
    company: "Snapple",
    title: "Snapple Sold for $1.7 Billion, Then for $300 Million",
    yt: "u-toR_B-G-o",
    summary: "Quaker Oats paid $1.7 billion for Snapple in 1994 and sold it for $300 million under three years later.",
    books: []
  }, {
    slug: "carrier",
    company: "Carrier",
    title: "Carrier Invented Modern Air Conditioning to Fix a Printing Problem",
    yt: "B4ZIwL6cRG8",
    summary: "In 1902 humid air made paper swell, so Willis Carrier built a machine to control it.",
    books: []
  }, {
    slug: "hyundai",
    company: "Hyundai",
    title: "Hyundai Sales Crashed, Then a 10-Year Warranty Brought Buyers Back",
    yt: "5ENZTB77tcg",
    summary: "Hyundai\u2019s US sales fell from 264,000 cars to 90,000.",
    books: []
  }, {
    slug: "kodak",
    company: "Kodak",
    title: "Kodak Built the First Digital Camera in 1975, Then Went Bankrupt",
    yt: "4AjD3-Q32Q8",
    summary: "Kodak engineer Steve Sasson built the first portable digital camera in 1975.",
    books: [{
      t: "Changing Focus",
      u: AMZ + "0812924630" + TAG
    }]
  }, {
    slug: "toys-r-us",
    company: "Toys \u201CR\u201D Us",
    title: "Toys \u201CR\u201D Us Paid $400M a Year in Debt Interest, Then Closed",
    yt: "mk_YWF6iQPQ",
    summary: "Toys \u201CR\u201D Us began in 1948 as a baby furniture shop.",
    books: []
  }],
  waiting: [],
  approvals: [],
  completedToday: [],
  bots: [{
    id: "ceo",
    name: "Asset Tales CEO",
    short: "Asset Tales CEO",
    room: "CEO Corner Office",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [196, 150, 62],
    eye: [255, 200, 110],
    dx: 8.5,
    dz: -4.2,
    hx: 1.2,
    mons: [[7.9, 0.8]],
    screen: "ceo",
    lamp: true
  }, {
    id: "research",
    name: "1 Research, Trends & Script",
    short: "1 Research & Script",
    room: "Research Room",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [64, 120, 180],
    eye: [120, 230, 255],
    dx: -8.5,
    dz: -4.2,
    hx: 1.1,
    mons: [[-9.05, 0.8]],
    screen: "research",
    lamp: true
  }, {
    id: "video",
    name: "2a Video Maker",
    short: "2a Video Maker",
    room: "Video Team Studio",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [200, 82, 70],
    eye: [120, 230, 255],
    dx: -9.6,
    dz: 3.0,
    hx: 1.4,
    mons: [[-10.55, 0.62], [-9.88, 0.62]],
    screen: "timeline",
    lamp: false
  }, {
    id: "motion",
    name: "2b Motion Video Editor",
    short: "2b Motion Editor",
    room: "Video Team Studio",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [150, 92, 170],
    eye: [190, 170, 255],
    dx: -8.2,
    dz: 6.6,
    hx: 1.1,
    mons: [[-8.75, 0.8]],
    screen: "standby",
    lamp: false
  }, {
    id: "poster",
    name: "3 Poster & Captions",
    short: "3 Poster & Captions",
    room: "Publishing & Web Suite",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [52, 160, 140],
    eye: [140, 255, 220],
    dx: -2.4,
    dz: 5.4,
    hx: 1.1,
    mons: [[-2.95, 0.8]],
    screen: "schedule",
    lamp: false
  }, {
    id: "web",
    name: "4 Website & SEO",
    short: "4 Website & SEO",
    room: "Publishing & Web Suite",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [90, 110, 200],
    eye: [120, 230, 255],
    dx: 2.4,
    dz: 5.4,
    hx: 1.1,
    mons: [[1.85, 0.8]],
    screen: "web",
    lamp: false
  }, {
    id: "ext",
    name: "externel maneger",
    short: "externel maneger",
    room: "External & Revenue Office",
    role: "AssetTales team member.",
    focus: "See the Control Room for live status.",
    col: [104, 160, 70],
    eye: [200, 255, 140],
    dx: 8.5,
    dz: 4.4,
    hx: 1.1,
    mons: [[7.95, 0.8]],
    screen: "external",
    lamp: true
  }]
};
const ROOMS = [{
  id: "research",
  name: "Research Room",
  x0: -12,
  x1: -5,
  z0: -9,
  z1: -1,
  floor: [92, 58, 38],
  marble: false,
  step: 0.32
}, {
  id: "studio",
  name: "Video Team Studio",
  x0: -12,
  x1: -5,
  z0: -1,
  z1: 9,
  floor: [46, 44, 50],
  marble: false,
  step: 1
}, {
  id: "library",
  name: "Library & Editorial Hall",
  x0: -5,
  x1: 5,
  z0: -9,
  z1: 3,
  floor: [214, 206, 194],
  marble: true,
  step: 1.25
}, {
  id: "publishing",
  name: "Publishing & Web Suite",
  x0: -5,
  x1: 5,
  z0: 3,
  z1: 9,
  floor: [100, 66, 42],
  marble: false,
  step: 0.32
}, {
  id: "ceo",
  name: "CEO Corner Office",
  x0: 5,
  x1: 12,
  z0: -9,
  z1: -1,
  floor: [74, 44, 30],
  marble: false,
  step: 0.32
}, {
  id: "external",
  name: "External & Revenue Office",
  x0: 5,
  x1: 12,
  z0: -1,
  z1: 9,
  floor: [102, 70, 46],
  marble: false,
  step: 0.32
}, {
  id: "lobby",
  name: "Grand Entrance",
  x0: -5,
  x1: 5,
  z0: 9,
  z1: 14,
  floor: [226, 220, 212],
  marble: true,
  step: 1.25
}, {
  id: "bay",
  name: "Dispatch & Loading Bay",
  x0: 5,
  x1: 12,
  z0: 9,
  z1: 14,
  floor: [118, 116, 112],
  marble: false,
  step: 1.5
}];
const PRESETS = {
  "Full HQ": {
    yaw: 0.42,
    pitch: 0.8,
    dist: 60,
    tx: 2,
    ty: 0,
    tz: 5
  },
  "Entrance": {
    yaw: 0.05,
    pitch: 0.3,
    dist: 14,
    tx: 0,
    ty: 1.8,
    tz: 10.5
  },
  "Shelf Close-Up": {
    yaw: 0,
    pitch: 0.1,
    dist: 9,
    tx: 0,
    ty: 2.0,
    tz: -8.4
  },
  "Table Close-Up": {
    yaw: 0,
    pitch: 0.95,
    dist: 8.5,
    tx: 0,
    ty: 0.9,
    tz: -3.4
  },
  "Library & Table": {
    yaw: 0.1,
    pitch: 0.42,
    dist: 18,
    tx: 0,
    ty: 1.6,
    tz: -5
  },
  "CEO Office": {
    yaw: -0.45,
    pitch: 0.55,
    dist: 11,
    tx: 8.5,
    ty: 0.9,
    tz: -4.8
  },
  "Research": {
    yaw: 0.45,
    pitch: 0.55,
    dist: 11,
    tx: -8.5,
    ty: 0.8,
    tz: -5
  },
  "Video Studio": {
    yaw: 0.5,
    pitch: 0.6,
    dist: 12,
    tx: -8.6,
    ty: 0.8,
    tz: 3.6
  },
  "Publishing & Revenue": {
    yaw: 0.15,
    pitch: 0.65,
    dist: 19,
    tx: 3.2,
    ty: 0.6,
    tz: 4.0
  },
  "Dispatch Bay": {
    yaw: 0.2,
    pitch: 0.5,
    dist: 34,
    tx: 10,
    ty: 1,
    tz: 16
  }
};
const TOUR = ["Entrance", "Library & Table", "Shelf Close-Up", "Table Close-Up", "CEO Office", "Research", "Video Studio", "Publishing & Revenue", "Dispatch Bay"];
const MOODS = ["Warm Study", "Daylight", "Cinema Night"];
const STAGE_COL = {
  "Scheduled": [46, 140, 96],
  "In production": [206, 140, 44],
  "Script buffer": [70, 130, 196]
};
const SPINES = [[128, 34, 42], [24, 64, 104], [34, 92, 64], [120, 74, 28], [78, 46, 104], [150, 96, 30], [30, 98, 106], [104, 30, 66], [58, 62, 74], [146, 58, 36]];
const MAHOG = [92, 38, 26];
const WALNUT = [74, 46, 30];
const MARBLE = [232, 226, 218];
const DARKMARBLE = [36, 34, 38];
const PAGES = [232, 220, 192];
const BRASS = [200, 158, 74];
const WH = 1.2; // low outer cutaway walls
const PH = 0.7; // low interior glass dividers
const BRANDS = [{
  name: "YouTube",
  col: [196, 22, 28]
}, {
  name: "TikTok",
  col: [20, 20, 24]
}, {
  name: "Instagram",
  col: [193, 53, 132]
}, {
  name: "Facebook",
  col: [28, 92, 204]
}, {
  name: "X",
  col: [26, 26, 30]
}];
let FONT = "system-ui, sans-serif";
let NEXT_TXT = "";
const NEAR = 0.3;
const LIGHT = [0.42, 0.79, 0.45];
function rnd(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function rot(x, z, a) {
  const c = Math.cos(a),
    s = Math.sin(a);
  return [x * c + z * s, -x * s + z * c];
}
function mul(col, k) {
  return [col[0] * k, col[1] * k, col[2] * k];
}
function rgba(col, a) {
  return "rgba(" + Math.round(Math.min(255, col[0])) + "," + Math.round(Math.min(255, col[1])) + "," + Math.round(Math.min(255, col[2])) + "," + a + ")";
}
function rr(c, x, y, w, h, r) {
  const q = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath();
  c.moveTo(x + q, y);
  c.arcTo(x + w, y, x + w, y + h, q);
  c.arcTo(x + w, y + h, x, y + h, q);
  c.arcTo(x, y + h, x, y, q);
  c.arcTo(x, y, x + w, y, q);
  c.closePath();
}
function fit(c, text, maxW, size, weight) {
  let s = Math.max(6, Math.floor(size));
  c.font = weight + " " + s + "px " + FONT;
  while (s > 6 && c.measureText(text).width > maxW) {
    s -= 1;
    c.font = weight + " " + s + "px " + FONT;
  }
  return s;
}
function wrap(c, text, maxW) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (c.measureText(t).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
function pill(c, x, y, text, maxW, sel, size = 13) {
  fit(c, text, Math.max(40, maxW - 16), size, 650);
  const tw = c.measureText(text).width;
  const pw = tw + 16;
  const px = x - pw / 2;
  c.fillStyle = sel ? "rgba(243,201,105,0.97)" : "rgba(20,15,10,0.84)";
  rr(c, px, y - 11, pw, 22, 11);
  c.fill();
  c.strokeStyle = "rgba(226,186,110,0.9)";
  c.lineWidth = 1;
  c.stroke();
  c.fillStyle = sel ? "#1b140c" : "#fff3dc";
  c.textBaseline = "middle";
  c.fillText(text, px + 8, y + 0.5);
  return [px, y - 11, pw, 22];
}
function P(pts, col, n, a = 1, bias = 0, emi = false, id = null) {
  return {
    k: 0,
    pts,
    col,
    n,
    a,
    bias,
    id,
    emi
  };
}
function box(out, b) {
  const a = b.ang ?? 0;
  const hx = b.s[0],
    h = b.s[1],
    hz = b.s[2];
  const Q = (x, y, z) => {
    const r = rot(x, z, a);
    return [b.c[0] + r[0], b.c[1] + y, b.c[2] + r[1]];
  };
  const N = (x, y, z) => {
    const r = rot(x, z, a);
    return [r[0], y, r[1]];
  };
  const id = b.id ?? null;
  const bias = b.bias ?? 0;
  out.push(P([Q(-hx, h, -hz), Q(hx, h, -hz), Q(hx, h, hz), Q(-hx, h, hz)], b.top ?? b.col, N(0, 1, 0), 1, bias + (b.topBias ?? 0), false, id));
  out.push(P([Q(-hx, 0, hz), Q(hx, 0, hz), Q(hx, h, hz), Q(-hx, h, hz)], b.pz ?? b.col, N(0, 0, 1), 1, bias, b.emiPz ?? false, id));
  out.push(P([Q(-hx, 0, -hz), Q(-hx, h, -hz), Q(hx, h, -hz), Q(hx, 0, -hz)], b.nz ?? b.col, N(0, 0, -1), 1, bias, false, id));
  out.push(P([Q(hx, 0, -hz), Q(hx, h, -hz), Q(hx, h, hz), Q(hx, 0, hz)], b.px ?? b.col, N(1, 0, 0), 1, bias, false, id));
  out.push(P([Q(-hx, 0, -hz), Q(-hx, 0, hz), Q(-hx, h, hz), Q(-hx, h, -hz)], b.nx ?? b.col, N(-1, 0, 0), 1, bias, false, id));
}

// ---------- book layout ----------

const CASES = [[-4.85, -0.15], [0.15, 4.85]];
const LEVELS = [0.12, 1.12, 2.12, 3.12];
const PLAN = [[2, 0, 7], [2, 1, 7], [1, 0, 7], [1, 1, 7], [3, 0, 7], [3, 1, 7], [0, 0, 7], [0, 1, 7]];
const SHELF = [];
const DECOR = [];
function layoutShelf() {
  SHELF.length = 0;
  DECOR.length = 0;
  let idx = 0;
  let seed = 1;
  const endX = {};
  for (const pl of PLAN) {
    const L = pl[0],
      ci = pl[1];
    let x = CASES[ci][0] + 0.14;
    const y = LEVELS[L] + 0.06;
    for (let k = 0; k < pl[2] && idx < DATA.posted.length; k++, idx++) {
      const p = DATA.posted[idx];
      SHELF.push({
        id: "p:" + p.slug,
        x0: x,
        w: 0.52,
        y,
        h: 0.78 + rnd(idx + 3) * 0.1,
        col: SPINES[idx % SPINES.length],
        label: p.company,
        k: idx
      });
      x += 0.6;
    }
    endX[L * 2 + ci] = x + 0.05;
  }
  for (let L = 0; L < 4; L++) for (let ci = 0; ci < 2; ci++) {
    let x = endX[L * 2 + ci] ?? CASES[ci][0] + 0.14;
    const x1 = CASES[ci][1] - 0.14 - (L === 0 || L === 3 ? 1.6 : 0);
    const y = LEVELS[L] + 0.06;
    while (x < x1 - 0.12) {
      const w = 0.16 + rnd(seed++) * 0.12;
      if (x + w > x1) break;
      DECOR.push({
        x0: x,
        w,
        y,
        h: 0.5 + rnd(seed++) * 0.32,
        col: mul(SPINES[Math.floor(rnd(seed++) * SPINES.length)], 0.6)
      });
      x += w + 0.02;
    }
  }
}
layoutShelf();
const TB = [];
function layoutTable() {
  const out = TB;
  out.length = 0;
  let ti = 0,
    si = 0;
  for (const w of DATA.waiting) {
    if (w.place === "table") {
      out.push({
        id: "w:" + w.id,
        x: [-2.2, 0, 2.2][ti],
        y: 0.88,
        z: -3.4,
        ang: [0.1, -0.07, 0.14][ti],
        k: 1,
        col: STAGE_COL[w.stage],
        w,
        stack: true
      });
      ti++;
    } else if (w.place === "studio") {
      out.push({
        id: "w:" + w.id,
        x: [-10.55, -9.75][si],
        y: 0.75,
        z: 3.22,
        ang: [0.08, -0.1][si],
        k: 0.5,
        col: STAGE_COL[w.stage],
        w,
        stack: false
      });
      si++;
    } else if (w.place === "poster") {
      out.push({
        id: "w:" + w.id,
        x: -3.75,
        y: 0.75,
        z: 5.62,
        ang: 0.06,
        k: 0.5,
        col: STAGE_COL[w.stage],
        w,
        stack: false
      });
    } else out.push({
      id: "w:" + w.id,
      x: -8.6,
      y: 0.75,
      z: -3.98,
      ang: 0.1,
      k: 0.55,
      col: STAGE_COL[w.stage],
      w,
      stack: false
    });
  }
}
layoutTable();
const FOCUS = {
  approvals: [7.9, 1.0, -4.0]
};
for (const b of SHELF) FOCUS[b.id] = [b.x0 + b.w / 2, b.y + 0.4, -8.5];
for (const b of TB) FOCUS[b.id] = [b.x, b.y + 0.1, b.z];
function layoutBooks() {
  layoutShelf();
  layoutTable();
  for (const k in FOCUS) delete FOCUS[k];
  FOCUS.approvals = [7.9, 1.0, -4.0];
  for (const b of SHELF) FOCUS[b.id] = [b.x0 + b.w / 2, b.y + 0.4, -8.5];
  for (const b of TB) FOCUS[b.id] = [b.x, b.y + 0.1, b.z];
  for (const b of DATA.bots) FOCUS["b:" + b.id] = [RUN[b.id].home[0], 1.0, RUN[b.id].home[2]];
}

// ---------- simulation: walking bots, dispatch, ticker ----------

const RUN = {};
DATA.bots.forEach((b, i) => {
  const h = [b.dx + b.hx * 0.45, 0.5, b.dz - 0.85];
  RUN[b.id] = {
    bot: b,
    home: h,
    pos: [h[0], h[1], h[2]],
    mode: 0,
    path: [],
    seg: 0,
    wait: 0,
    say: "",
    sayFrom: 0,
    sayUntil: 0,
    prop: null,
    phase: i,
    reply: null,
    tick: ""
  };
});
for (const b of DATA.bots) FOCUS["b:" + b.id] = [RUN[b.id].home[0], 1.0, RUN[b.id].home[2]];
const DOORS = [["library", "research", [-5, -1.7]], ["library", "ceo", [5, -1.7]], ["library", "publishing", [4.0, 3]], ["publishing", "studio", [-5, 5.4]], ["publishing", "external", [5, 5.4]], ["publishing", "lobby", [3.2, 9]], ["lobby", "bay", [5, 11.2]]];
const LIB_HUB = [4.1, -0.8];
function roomAt(x, z) {
  for (const r of ROOMS) if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return r.id;
  return "lobby";
}
function route(a, b) {
  if (a === b) return [];
  const prev = {};
  const q = [a];
  const seen = {
    [a]: true
  };
  while (q.length) {
    const r = q.shift();
    for (const d of DOORS) {
      const o = d[0] === r ? d[1] : d[1] === r ? d[0] : "";
      if (o && !seen[o]) {
        seen[o] = true;
        prev[o] = r;
        q.push(o);
      }
    }
  }
  const seq = [b];
  while (seq[0] !== a && prev[seq[0]]) seq.unshift(prev[seq[0]]);
  const pts = [];
  for (let i = 0; i < seq.length - 1; i++) {
    if (seq[i] === "library" && i > 0) pts.push(LIB_HUB);
    const d = DOORS.find(x => x[0] === seq[i] && x[1] === seq[i + 1] || x[1] === seq[i] && x[0] === seq[i + 1]);
    if (d) pts.push(d[2]);
  }
  if (seq[seq.length - 1] === "library") pts.push(LIB_HUB);
  return pts;
}
const TABLE_PT = [1.15, 0.5, -0.85];
const SHELF_PT = [4.2, 0.5, -7.7];
const TRAY_PT = [7.9, 0.5, -3.1];
const COFFEE_PT = [-3.55, 0.5, 1.95];
const DOCK_PT = [7.4, 0.75, 12.4];
function deskFront(id) {
  const b = DATA.bots.find(x => x.id === id);
  return [b.dx + 0.2, 0.5, b.dz + 1.05];
}
const SCRIPT = [90, 170, 255],
  REEL = [255, 96, 80],
  GOLD = [255, 206, 100],
  CUP = [240, 236, 226];
const ACTS = [{
  bot: "research",
  to: deskFront("video"),
  say: "Script ready for review!",
  reply: ["video", "Got it!"],
  prop: SCRIPT,
  tick: "1 Research & Script checked a script with 2a Video Maker"
}, {
  bot: "ceo",
  to: TRAY_PT,
  say: "Checking the tray.",
  reply: null,
  prop: null,
  tick: "Asset Tales CEO checked the Approval Tray"
}, {
  bot: "video",
  to: TABLE_PT,
  say: "Cut rendered \u2014 zero AI!",
  reply: null,
  prop: REEL,
  tick: "2a Video Maker brought a cut to the Editorial Table"
}, {
  bot: "poster",
  to: deskFront("web"),
  say: "Next post is scheduled!",
  reply: ["web", "Story page and book go up once it posts."],
  prop: SCRIPT,
  tick: "3 Poster & Captions briefed 4 Website & SEO"
}, {
  bot: "motion",
  to: COFFEE_PT,
  say: "Espresso break.",
  reply: null,
  prop: CUP,
  tick: "2b Motion Editor grabbed an espresso"
}, {
  bot: "research",
  to: deskFront("video"),
  say: "Facts verified!",
  reply: ["video", "Thanks!"],
  prop: SCRIPT,
  tick: "1 Research & Script confirmed the facts with 2a Video Maker"
}, {
  bot: "ceo",
  to: deskFront("ext"),
  say: "How is it going?",
  reply: ["ext", "All good!"],
  prop: null,
  tick: "Asset Tales CEO checked in with externel maneger"
}, {
  bot: "web",
  to: SHELF_PT,
  say: "Checking the archive shelf.",
  reply: null,
  prop: GOLD,
  tick: "4 Website & SEO visited the Library bookcase"
}, {
  bot: "video",
  to: deskFront("poster"),
  say: "Ready for the next slot!",
  reply: ["poster", "Queued!"],
  prop: REEL,
  tick: "2a Video Maker handed a reel to 3 Poster & Captions"
}, {
  bot: "ext",
  to: COFFEE_PT,
  say: "Coffee break.",
  reply: null,
  prop: CUP,
  tick: "externel maneger stopped at the espresso bar"
}, {
  bot: "ceo",
  to: TABLE_PT,
  say: "Checking tonight\u2019s slot.",
  reply: null,
  prop: null,
  tick: "Asset Tales CEO checked the Editorial Table"
}];
const TICKS = [];
function tick(s) {
  TICKS.unshift({
    at: Date.now(),
    s
  });
  if (TICKS.length > 14) TICKS.length = 14;
}
function startWalk(r, to, say, reply, prop, tk) {
  if (r.mode !== 0) return false;
  const b = r.bot;
  const a1 = [b.dx + b.hx + 0.55, 0.5, r.home[2]];
  const a2 = [b.dx + b.hx + 0.55, 0.5, b.dz + 1.0];
  const mid = route(roomAt(b.dx, b.dz), roomAt(to[0], to[2])).map(p => [p[0], 0.5, p[1]]);
  const via = to === SHELF_PT ? [[4.2, 0.5, -0.9]] : [];
  r.path = [[r.home[0], 0.5, r.home[2]], a1, a2, ...mid, ...via, to];
  r.seg = 0;
  r.mode = 1;
  r.say = say;
  r.reply = reply;
  r.prop = prop;
  r.tick = tk;
  return true;
}
const DISP = {
  on: false,
  t0: 0,
  story: "",
  loaded: [false, false, false, false, false],
  delivered: [false, false, false, false, false],
  archived: false
};
let NEXT_TITLE = "Next video";
let launchReq = false;
let actNext = 2.5,
  actIdx = 0;
// garage bays (parked all day), lanes, platform tower drop-offs
const BAY_X = [13.4, 15.2, 17.0, 18.8, 20.6];
const TOWER_X = [6.4, 10.0, 13.6, 17.2, 20.8];
const PARK_Z = 11.5,
  OUT_Z = 15.6,
  RET_Z = 17.2,
  DROP_Z = 18.2,
  DOCK_X = 8.5;
const TRIP = 30; // seconds per truck; trucks run strictly one after another

// time, x, z, heading (0 = +x, PI/2 = +z)
function truckPose(i, t) {
  const park = {
    x: BAY_X[i],
    z: PARK_Z,
    h: Math.PI / 2,
    busy: false,
    load: false
  };
  if (!DISP.on) return park;
  const tau = t - DISP.t0 - 1 - i * TRIP;
  if (tau <= 0 || tau >= TRIP) return park;
  const bx = BAY_X[i],
    tx = TOWER_X[i];
  const wps = [[0, bx, PARK_Z, Math.PI / 2], [3, bx, OUT_Z, Math.PI / 2], [3.6, bx, OUT_Z, Math.PI], [7.5, DOCK_X, OUT_Z, Math.PI], [9.5, DOCK_X, OUT_Z, Math.PI], [13.5, tx, OUT_Z, 0], [14.1, tx, OUT_Z, Math.PI / 2], [15.5, tx, DROP_Z, Math.PI / 2], [17.5, tx, DROP_Z, Math.PI / 2], [18.9, tx, RET_Z, -Math.PI / 2], [19.5, tx, RET_Z, 0], [23, bx, RET_Z, 0], [23.6, bx, RET_Z, -Math.PI / 2], [28.5, bx, PARK_Z, -Math.PI / 2], [TRIP, bx, PARK_Z, Math.PI / 2]];
  for (let k = 0; k < wps.length - 1; k++) {
    const a = wps[k],
      b = wps[k + 1];
    if (tau >= a[0] && tau <= b[0]) {
      const u = b[0] > a[0] ? (tau - a[0]) / (b[0] - a[0]) : 1;
      const s = u * u * (3 - 2 * u);
      let h = a[3];
      if (Math.abs(b[1] - a[1]) > 0.01) h = b[1] > a[1] ? 0 : Math.PI;
      return {
        x: a[1] + (b[1] - a[1]) * s,
        z: a[2] + (b[2] - a[2]) * s,
        h,
        busy: true,
        load: tau >= 7.5 && tau <= 9.5
      };
    }
  }
  return park;
}
function startDispatch(t, why) {
  if (DISP.on) return;
  DISP.on = true;
  DISP.t0 = t;
  DISP.story = NEXT_TITLE;
  DISP.loaded = [false, false, false, false, false];
  DISP.delivered = [false, false, false, false, false];
  DISP.archived = false;
  tick("Dispatch started (" + why + "): 3 Poster & Captions boxes " + DISP.story + " for the 5 platform trucks");
  startWalk(RUN["poster"], DOCK_PT, "Boxing " + DISP.story + "!", null, GOLD, "");
}
function sim(dt, t) {
  if (t >= actNext) {
    for (let tries = 0; tries < ACTS.length; tries++) {
      const a = ACTS[actIdx % ACTS.length];
      actIdx++;
      if (startWalk(RUN[a.bot], a.to, a.say, a.reply, a.prop, a.tick)) break;
    }
    actNext = t + 4.2;
  }
  if (launchReq) {
    launchReq = false;
    if (!DISP.on) startDispatch(t, "Launch Post");
  }
  if (DISP.on) {
    const el = t - DISP.t0;
    for (let i = 0; i < 5; i++) {
      const tau = el - 1 - i * TRIP;
      if (!DISP.loaded[i] && tau >= 7.5) {
        DISP.loaded[i] = true;
        tick(BRANDS[i].name + " truck picked up " + DISP.story + " at the loading dock");
      }
      if (!DISP.delivered[i] && tau >= 15.5) {
        DISP.delivered[i] = true;
        tick(BRANDS[i].name + " truck delivered " + DISP.story + " to the " + BRANDS[i].name + " tower");
      }
    }
    const end = 1 + 5 * TRIP;
    if (!DISP.archived && el > end + 0.5) {
      DISP.archived = true;
      tick("Archive copy of " + DISP.story + " slid onto the Library bookcase");
    }
    if (el > end + 3.5) DISP.on = false;
  }
  for (const id in RUN) {
    const r = RUN[id];
    if (r.mode === 1 || r.mode === 3) {
      r.phase += dt * 9;
      let step = dt * 1.9;
      while (step > 0 && r.seg < r.path.length - 1) {
        const tg = r.path[r.seg + 1];
        const dx = tg[0] - r.pos[0],
          dy = tg[1] - r.pos[1],
          dz = tg[2] - r.pos[2];
        const d = Math.hypot(dx, dy, dz);
        if (d <= step) {
          r.pos = [tg[0], tg[1], tg[2]];
          r.seg++;
          step -= d;
        } else {
          r.pos = [r.pos[0] + dx / d * step, r.pos[1] + dy / d * step, r.pos[2] + dz / d * step];
          step = 0;
        }
      }
      if (r.seg >= r.path.length - 1) {
        if (r.mode === 1) {
          r.mode = 2;
          r.wait = 3.4;
          r.sayFrom = t;
          r.sayUntil = t + 3.2;
          if (r.tick) tick(r.tick);
          if (r.reply) {
            const o = RUN[r.reply[0]];
            if (o && o.mode === 0) {
              o.say = r.reply[1];
              o.sayFrom = t + 1.3;
              o.sayUntil = t + 4.2;
            }
          }
        } else {
          r.mode = 0;
          r.pos = [r.home[0], r.home[1], r.home[2]];
          r.prop = null;
        }
      }
    } else if (r.mode === 2) {
      r.wait -= dt;
      if (r.wait <= 0) {
        r.mode = 3;
        r.path = r.path.slice().reverse();
        r.seg = 0;
        if (r.prop === SCRIPT || r.prop === REEL) r.prop = null;
      }
    }
  }
}

// ---------- drawing helpers ----------
function screen(kind) {
  return (c, e) => {
    const g = c.createLinearGradient(0, 0, 0, 84);
    g.addColorStop(0, e.mood === 2 ? "#16345c" : "#10223a");
    g.addColorStop(1, "#0a1424");
    c.fillStyle = g;
    c.fillRect(0, 0, 144, 84);
    c.textBaseline = "top";
    const head = (t, col) => {
      c.fillStyle = col;
      c.font = "700 11px " + FONT;
      c.fillText(t, 8, 7);
    };
    const line = (t, y) => {
      c.fillStyle = "#cfe3ff";
      fit(c, t, 128, 10, 500);
      c.fillText(t, 8, y);
    };
    if (kind === "timeline" || kind === "standby") {
      head(kind === "timeline" ? "TIMELINE" : "STANDBY", kind === "timeline" ? "#ffd27a" : "#b9a6ff");
      const cols = ["#e0644f", "#4fa3e0", "#6fd0a0"];
      for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
        c.fillStyle = cols[r];
        c.globalAlpha = kind === "timeline" ? 0.85 : 0.3;
        c.fillRect(8 + k * 26 + r * 7 % 13, 28 + r * 16, 20 - (k + r) % 3 * 4, 11);
      }
      c.globalAlpha = 1;
      if (kind === "timeline") {
        c.fillStyle = "#ffffff";
        c.fillRect(8 + e.t * 22 % 128, 24, 1.5, 54);
      }
      return;
    }
    if (kind === "ceo") {
      head("HQ STATUS", "#ffd27a");
      line(DATA.posted.length + " posted \u00B7 " + DATA.waiting.length + " waiting", 26);
      line(DATA.approvals.length + " need Shloime\u2019s OK", 42);
      line(NEXT_TXT.slice(0, 30), 58);
      return;
    }
    if (kind === "research") {
      head("SCRIPTS READY", "#9fd8ff");
      line("Researching stories", 26);
      line("Checking sources", 42);
      line("Writing scripts", 58);
      return;
    }
    if (kind === "schedule") {
      head("SCHEDULE \u00B7 ISRAEL TIME", "#8ff0cf");
      line("Posts go out on schedule", 26);
      line("Captions checked", 42);
      line("Ready to publish", 58);
      return;
    }
    if (kind === "web") {
      head("assettales.github.io", "#9fb4ff");
      line(DATA.posted.length + " stories live", 28);
      line("9 books \u00B7 assettales-20", 46);
      return;
    }
    head("EXTERNAL", "#c8ff8c");
    line("Partnerships", 28);
    line("Side projects", 46);
  };
}
function drawBot(r) {
  return (c, x, y, s, e) => {
    const b = r.bot;
    const t = e.t;
    const ph = r.phase;
    const id = "b:" + b.id;
    const standing = r.mode !== 0;
    const walking = r.mode === 1 || r.mode === 3;
    const bob = walking ? -Math.abs(Math.sin(ph)) * 0.06 * s : Math.sin(t * 2.2 + r.bot.dx) * 0.03 * s;
    const bw = 0.62 * s,
      bh = 0.52 * s,
      by = y - bh + (walking ? bob : 0);
    if (standing) {
      const sw = walking ? Math.sin(ph) * 0.1 * s : 0;
      c.fillStyle = rgba(mul(b.col, 0.55), 1);
      rr(c, x - 0.17 * s + sw, y - 0.04 * s, 0.13 * s, 0.5 * s, 0.05 * s);
      c.fill();
      rr(c, x + 0.04 * s - sw, y - 0.04 * s, 0.13 * s, 0.5 * s, 0.05 * s);
      c.fill();
    }
    const typ = r.mode === 0 ? Math.sin(t * 13 + b.dx) * 0.03 * s : walking ? Math.sin(ph) * 0.05 * s : 0;
    c.fillStyle = rgba(mul(b.col, 0.72), 1);
    rr(c, x - bw / 2 - 0.12 * s, by + 0.16 * s + typ, 0.14 * s, 0.32 * s, 0.07 * s);
    c.fill();
    rr(c, x + bw / 2 - 0.02 * s, by + 0.16 * s - typ, 0.14 * s, 0.32 * s, 0.07 * s);
    c.fill();
    const gr = c.createLinearGradient(x - bw / 2, by, x + bw / 2, by + bh);
    gr.addColorStop(0, rgba(mul(b.col, 1.25), 1));
    gr.addColorStop(1, rgba(mul(b.col, 0.78), 1));
    c.fillStyle = gr;
    rr(c, x - bw / 2, by, bw, bh, 0.2 * s);
    c.fill();
    if (b.id === "ceo") {
      c.fillStyle = "#7a1f24";
      c.beginPath();
      c.moveTo(x - 0.05 * s, by + 0.04 * s);
      c.lineTo(x + 0.05 * s, by + 0.04 * s);
      c.lineTo(x + 0.035 * s, by + 0.34 * s);
      c.lineTo(x, by + 0.4 * s);
      c.lineTo(x - 0.035 * s, by + 0.34 * s);
      c.closePath();
      c.fill();
    } else {
      c.fillStyle = rgba(b.eye, 0.45 + 0.4 * Math.sin(t * 3 + b.dx));
      c.beginPath();
      c.arc(x, by + 0.24 * s, 0.05 * s, 0, 6.283);
      c.fill();
    }
    if (r.prop && standing) {
      const px = x + bw / 2 + 0.02 * s,
        py = by + 0.36 * s - typ;
      c.fillStyle = rgba(r.prop, 0.3);
      c.beginPath();
      c.arc(px + 0.07 * s, py + 0.05 * s, 0.16 * s, 0, 6.283);
      c.fill();
      c.fillStyle = rgba(r.prop, 1);
      if (r.prop === REEL) {
        c.beginPath();
        c.arc(px + 0.07 * s, py + 0.05 * s, 0.08 * s, 0, 6.283);
        c.fill();
      } else rr(c, px, py - 0.04 * s, 0.16 * s, 0.18 * s, 0.02 * s), c.fill();
    }
    const hw = 0.6 * s,
      hh = 0.44 * s,
      hx = x - hw / 2,
      hy = by - hh - 0.03 * s + (walking ? 0 : bob);
    c.strokeStyle = "#cfc6b6";
    c.lineWidth = Math.max(1, 0.02 * s);
    c.beginPath();
    c.moveTo(x, hy);
    c.lineTo(x, hy - 0.14 * s);
    c.stroke();
    c.fillStyle = rgba(b.eye, 0.6 + 0.4 * Math.sin(t * 4 + b.dx));
    c.beginPath();
    c.arc(x, hy - 0.15 * s, 0.045 * s, 0, 6.283);
    c.fill();
    c.fillStyle = "#ece7de";
    rr(c, hx, hy, hw, hh, 0.16 * s);
    c.fill();
    c.fillStyle = "#18202e";
    rr(c, hx + 0.06 * s, hy + 0.06 * s, hw - 0.12 * s, hh - 0.12 * s, 0.1 * s);
    c.fill();
    const blink = (t + b.dx * 1.7 + 20) % 4.3 < 0.14 ? 0.12 : 1;
    for (const ex of [-1, 1]) {
      const cx = x + ex * 0.12 * s,
        cy = hy + hh * 0.46;
      c.fillStyle = rgba(b.eye, 0.22);
      c.beginPath();
      c.arc(cx, cy, 0.1 * s, 0, 6.283);
      c.fill();
      c.fillStyle = rgba(b.eye, 1);
      c.beginPath();
      c.ellipse(cx, cy, 0.05 * s, Math.max(0.6, 0.065 * s * blink), 0, 0, 6.283);
      c.fill();
    }
    c.strokeStyle = rgba(b.eye, 0.85);
    c.lineWidth = Math.max(1, 0.018 * s);
    c.beginPath();
    c.arc(x, hy + hh * 0.62, 0.06 * s, 0.4, 2.74);
    c.stroke();
    const sel = e.sel === id;
    const nr = pill(c, x, hy - 0.2 * s - 15, b.short, 200, sel, 12);
    let top = nr[1];
    if (t >= r.sayFrom && t <= r.sayUntil && r.say) {
      c.font = "600 12px " + FONT;
      const tw = Math.min(220, c.measureText(r.say).width);
      const bwid = tw + 18;
      const bx = x - bwid / 2,
        byy = top - 32;
      const a = Math.min(1, (t - r.sayFrom) * 4, (r.sayUntil - t) * 4);
      c.globalAlpha = Math.max(0, a);
      c.fillStyle = "#fffaf0";
      rr(c, bx, byy, bwid, 24, 9);
      c.fill();
      c.strokeStyle = "#d9b467";
      c.lineWidth = 1.5;
      c.stroke();
      c.beginPath();
      c.moveTo(x - 5, byy + 24);
      c.lineTo(x, byy + 31);
      c.lineTo(x + 5, byy + 24);
      c.closePath();
      c.fillStyle = "#fffaf0";
      c.fill();
      c.fillStyle = "#1d140b";
      fit(c, r.say, 220, 12, 600);
      c.textBaseline = "middle";
      c.fillText(r.say, bx + 9, byy + 12.5);
      c.globalAlpha = 1;
      top = byy;
    }
    const left = Math.min(nr[0], hx - 0.15 * s),
      right = Math.max(nr[0] + nr[2], hx + hw + 0.15 * s);
    return [left, nr[1], right - left, y + 0.1 * s - nr[1] + (standing ? 0.45 * s : 0)];
  };
}
function plant(ph) {
  return (c, x, y, s, e) => {
    c.fillStyle = "#2b2622";
    c.beginPath();
    c.moveTo(x - 0.24 * s, y - 0.5 * s);
    c.lineTo(x + 0.24 * s, y - 0.5 * s);
    c.lineTo(x + 0.17 * s, y);
    c.lineTo(x - 0.17 * s, y);
    c.closePath();
    c.fill();
    c.fillStyle = "#c9a04e";
    c.fillRect(x - 0.24 * s, y - 0.5 * s, 0.48 * s, Math.max(1, 0.03 * s));
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI / 2 + (i - 5) * 0.27 + Math.sin(e.t * 0.8 + ph + i) * 0.04;
      const L = (0.65 + rnd(i + ph * 10) * 0.5) * s;
      c.fillStyle = i % 2 ? "#3f7d46" : "#2f6638";
      c.beginPath();
      c.ellipse(x + Math.cos(a) * L * 0.55, y - 0.5 * s + Math.sin(a) * L * 0.55, L * 0.5, 0.09 * s, a, 0, 6.283);
      c.fill();
    }
    return null;
  };
}
function glow(r, col) {
  return (c, x, y, s, e) => {
    const R = r * s * (e.mood === 1 ? 0.6 : 1);
    const g = c.createRadialGradient(x, y, 0, x, y, R);
    const a = [0.5, 0.16, 0.72][e.mood];
    g.addColorStop(0, "rgba(" + col + "," + a + ")");
    g.addColorStop(1, "rgba(" + col + ",0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, R, 0, 6.283);
    c.fill();
    c.fillStyle = e.mood === 1 ? "#f4e8cf" : "#ffe9b8";
    c.beginPath();
    c.arc(x, y, Math.max(1.5, 0.06 * s), 0, 6.283);
    c.fill();
    return null;
  };
}
function steam(c, x, y, s, e) {
  for (let i = 0; i < 4; i++) {
    const ph = (e.t * 0.45 + i / 4) % 1;
    const yy = y - ph * 0.55 * s;
    const xx = x + Math.sin(e.t * 2 + i * 1.7 + ph * 5) * 0.05 * s;
    c.fillStyle = "rgba(255,255,255," + (0.32 * (1 - ph)).toFixed(3) + ")";
    c.beginPath();
    c.arc(xx, yy, (0.035 + ph * 0.06) * s, 0, 6.283);
    c.fill();
  }
  return null;
}
const SKY = {};
function skyCanvas(seed, len, mood, empire) {
  const key = seed + ":" + mood;
  const got = SKY[key];
  if (got) return got;
  const W = Math.round(len * 80),
    H = 400;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  SKY[key] = cv;
  const c = cv.getContext("2d");
  if (!c) return cv;
  const g = c.createLinearGradient(0, 0, 0, H);
  if (mood === 1) {
    g.addColorStop(0, "#5f9fd8");
    g.addColorStop(0.65, "#b9d6ee");
    g.addColorStop(1, "#f1dfb3");
  } else if (mood === 0) {
    g.addColorStop(0, "#1d1b45");
    g.addColorStop(0.55, "#6a3f66");
    g.addColorStop(1, "#f09a5c");
  } else {
    g.addColorStop(0, "#03050d");
    g.addColorStop(0.6, "#0d1330");
    g.addColorStop(1, "#2a1d3c");
  }
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  if (mood !== 1) for (let i = 0; i < 50; i++) {
    c.fillStyle = "rgba(255,255,255," + (0.3 + 0.6 * rnd(i + seed)) + ")";
    c.fillRect(rnd(i * 3 + seed) * W, rnd(i * 7 + seed) * 120, 1.6, 1.6);
  }
  let x = 0,
    i = 0;
  while (x < W) {
    const bw = 18 + rnd(seed * 31 + i) * 34;
    const bh = 70 + rnd(seed * 17 + i) * 150;
    c.fillStyle = mood === 1 ? "#9fb2c6" : "#1d1b31";
    c.fillRect(x, H - bh, bw, bh);
    x += bw + 2;
    i++;
  }
  const near = mood === 1 ? "#55697f" : "#0c0b17";
  x = 0;
  i = 0;
  while (x < W) {
    const bw = 28 + rnd(seed * 13 + i + 5) * 46;
    const bh = 120 + rnd(seed * 7 + i + 9) * 190;
    c.fillStyle = near;
    c.fillRect(x, H - bh, bw, bh);
    for (let wy = H - bh + 8; wy < H - 6; wy += 11) for (let wx = x + 4; wx < x + bw - 4; wx += 8) {
      const q = rnd(wx * 0.37 + wy * 1.3 + seed);
      if (mood === 1) {
        if (q > 0.62) {
          c.fillStyle = "rgba(255,236,190,0.35)";
          c.fillRect(wx, wy, 4, 5);
        }
      } else if (q > (mood === 2 ? 0.42 : 0.58)) {
        c.fillStyle = q > 0.93 ? "rgba(255,250,235,0.95)" : "rgba(255,204,118,0.85)";
        c.fillRect(wx, wy, 4, 5);
      }
    }
    x += bw + 4;
    i++;
  }
  if (empire) {
    const ex = W * 0.55;
    c.fillStyle = near;
    c.fillRect(ex - 40, H - 230, 80, 230);
    c.fillRect(ex - 28, H - 290, 56, 60);
    c.fillRect(ex - 17, H - 330, 34, 40);
    c.fillRect(ex - 9, H - 352, 18, 22);
    c.beginPath();
    c.moveTo(ex - 3, H - 352);
    c.lineTo(ex, H - 398);
    c.lineTo(ex + 3, H - 352);
    c.closePath();
    c.fill();
    if (mood !== 1) {
      c.fillStyle = "rgba(255,214,120,0.95)";
      c.fillRect(ex - 15, H - 326, 30, 6);
      c.fillRect(ex - 8, H - 348, 16, 5);
      c.fillStyle = "rgba(255,80,80,0.9)";
      c.fillRect(ex - 1.5, H - 398, 3, 4);
    }
    for (let wy = H - 225; wy < H - 6; wy += 10) for (let wx = ex - 36; wx < ex + 36; wx += 7) if (rnd(wx + wy * 3) > (mood === 1 ? 0.8 : 0.5)) {
      c.fillStyle = mood === 1 ? "rgba(255,236,190,0.3)" : "rgba(255,210,130,0.85)";
      c.fillRect(wx, wy, 3, 4);
    }
  }
  const sh = c.createLinearGradient(0, 0, W, H);
  sh.addColorStop(0, "rgba(255,255,255,0.10)");
  sh.addColorStop(0.5, "rgba(255,255,255,0)");
  sh.addColorStop(1, "rgba(255,255,255,0.05)");
  c.fillStyle = sh;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(204,162,86,0.95)";
  for (let mx = 0; mx <= W; mx += 80) c.fillRect(mx - 2, 0, 4, H);
  c.fillRect(0, 0, W, 6);
  c.fillRect(0, H - 8, W, 8);
  return cv;
}

// ---------- static scene ----------
function buildScene() {
  const bg = [];
  const st = [];
  bg.push(P([[-34, -0.02, 14], [36, -0.02, 14], [36, -0.02, 14.8], [-34, -0.02, 14.8]], [150, 146, 140], [0, 1, 0]));
  bg.push(P([[-34, -0.03, 14.8], [36, -0.03, 14.8], [36, -0.03, 18], [-34, -0.03, 18]], [46, 46, 50], [0, 1, 0]));
  bg.push(P([[-34, -0.02, 18], [36, -0.02, 18], [36, -0.02, 24], [-34, -0.02, 24]], [150, 146, 140], [0, 1, 0]));
  bg.push({
    k: 3,
    a: [-34, -0.01, 16.4],
    b: [36, -0.01, 16.4],
    col: "rgba(240,210,120,0.8)",
    w: 2,
    bias: 0
  });
  for (const r of ROOMS) {
    bg.push(P([[r.x0, 0, r.z0], [r.x1, 0, r.z0], [r.x1, 0, r.z1], [r.x0, 0, r.z1]], r.floor, [0, 1, 0]));
    const lc = r.marble ? "rgba(0,0,0,0.07)" : "rgba(0,0,0,0.2)";
    for (let x = r.x0 + r.step; x < r.x1 - 0.01; x += r.step) bg.push({
      k: 3,
      a: [x, 0.002, r.z0],
      b: [x, 0.002, r.z1],
      col: lc,
      w: 1,
      bias: 0
    });
    if (r.marble || r.id === "studio" || r.id === "bay") for (let z = r.z0 + r.step; z < r.z1; z += r.step) bg.push({
      k: 3,
      a: [r.x0, 0.002, z],
      b: [r.x1, 0.002, z],
      col: lc,
      w: 1,
      bias: 0
    });else for (let x = r.x0 + r.step; x < r.x1 - 0.01; x += r.step) for (let z = r.z0 + 0.6 + rnd(x * 7) * 1.2; z < r.z1; z += 1.8) bg.push({
      k: 3,
      a: [x - r.step, 0.002, z],
      b: [x, 0.002, z],
      col: lc,
      w: 1,
      bias: 0
    });
    if (r.id !== "bay") {
      const i = 0.35;
      const pts = [[r.x0 + i, 0.004, r.z0 + i], [r.x1 - i, 0.004, r.z0 + i], [r.x1 - i, 0.004, r.z1 - i], [r.x0 + i, 0.004, r.z1 - i]];
      for (let k = 0; k < 4; k++) bg.push({
        k: 3,
        a: pts[k],
        b: pts[(k + 1) % 4],
        col: "rgba(214,176,98,0.75)",
        w: 2,
        bias: 0
      });
    }
  }
  const rug = (x0, x1, z0, z1, col, inner) => {
    bg.push(P([[x0, 0.005, z0], [x1, 0.005, z0], [x1, 0.005, z1], [x0, 0.005, z1]], col, [0, 1, 0]));
    bg.push(P([[x0 + 0.25, 0.007, z0 + 0.25], [x1 - 0.25, 0.007, z0 + 0.25], [x1 - 0.25, 0.007, z1 - 0.25], [x0 + 0.25, 0.007, z1 - 0.25]], inner, [0, 1, 0]));
  };
  rug(-4.4, 4.4, -6.2, -0.6, [110, 30, 34], [142, 52, 46]);
  rug(6.4, 10.6, -6.6, -2.2, [32, 50, 84], [50, 74, 110]);
  rug(9.6, 11.8, -8.4, -4.0, [120, 92, 60], [150, 118, 80]);
  rug(6.8, 10.2, 2.4, 6.4, [96, 86, 60], [124, 112, 80]);
  rug(-1.3, 1.3, 12.1, 12.8, [40, 32, 28], [52, 42, 36]);
  bg.push({
    k: 2,
    o: [-1.1, 0.01, 12.2],
    u: [2.2, 0, 0],
    v: [0, 0, 0.5],
    W: 440,
    H: 100,
    n: [0, 1, 0],
    bias: 0,
    minPx: 30,
    render: c => {
      c.fillStyle = "#d9b467";
      c.textAlign = "center";
      c.textBaseline = "middle";
      fit(c, "WELCOME", 400, 60, 800);
      c.fillText("WELCOME", 220, 52);
      c.textAlign = "left";
    }
  });
  bg.push(P([[5.02, 0.008, 13.5], [12, 0.008, 13.5], [12, 0.008, 14], [5.02, 0.008, 14]], [226, 178, 40], [0, 1, 0]));
  for (const r of ROOMS) {
    const L = Math.min(r.x1 - r.x0 - 0.7, r.id === "lobby" ? 3.4 : 5.6);
    const Hh = 0.6;
    const H = 600 * Hh / L;
    const name = r.name.toUpperCase();
    bg.push({
      k: 2,
      o: [r.x0 + 0.45, 0.01, r.z1 - (r.id === "bay" ? 2.2 : 0.95)],
      u: [L, 0, 0],
      v: [0, 0, Hh],
      W: 600,
      H,
      n: [0, 1, 0],
      bias: 0,
      minPx: 50,
      render: (c, e) => {
        const sz = fit(c, name, 560, Math.min(64, H * 0.55), 800);
        const tw = c.measureText(name).width;
        c.fillStyle = "rgba(14,10,8,0.55)";
        rr(c, 0, H * 0.1, tw + 40, H * 0.8, H * 0.2);
        c.fill();
        c.fillStyle = "rgba(255,232,196,0.95)";
        c.textBaseline = "middle";
        c.font = "800 " + sz + "px " + FONT;
        c.fillText(name, 20, H / 2 + 1);
      }
    });
  }
  const pools = [[-2.2, -4.3, 1.6], [2.2, -4.3, 1.6], [0, -3.4, 2.6], [-2.4, -7.3, 2.2], [2.4, -7.3, 2.2], [-9.4, -4.4, 1.6], [9.5, -4.4, 1.6], [9.5, 4.2, 1.5], [-6.6, 1.6, 2.4], [0, 11, 2.4], [-3.8, 1.95, 1.2]];
  for (const pl of pools) bg.push({
    k: 2,
    o: [pl[0] - pl[2], 0.012, pl[1] - pl[2]],
    u: [pl[2] * 2, 0, 0],
    v: [0, 0, pl[2] * 2],
    W: 100,
    H: 100,
    n: [0, 1, 0],
    bias: 0,
    minPx: 4,
    render: (c, e) => {
      const g = c.createRadialGradient(50, 50, 0, 50, 50, 50);
      g.addColorStop(0, ["rgba(255,196,120,0.34)", "rgba(255,240,210,0.08)", "rgba(255,186,100,0.45)"][e.mood]);
      g.addColorStop(1, "rgba(255,196,120,0)");
      c.globalCompositeOperation = e.mood === 1 ? "source-over" : "lighter";
      c.fillStyle = g;
      c.fillRect(0, 0, 100, 100);
      c.globalCompositeOperation = "source-over";
    }
  });
  const sky = (o, u, n, len, seed, empire) => {
    const cols = Math.max(1, Math.round(len));
    const W = Math.round(len * 80);
    bg.push({
      k: 2,
      o: [o[0], o[1], o[2]],
      u: [u[0], 0, u[2]],
      v: [0, -7, 0],
      W,
      H: 400,
      n,
      bias: 0,
      minPx: 2,
      render: (c, e) => {
        const img = skyCanvas(seed, len, e.mood, empire);
        c.drawImage(img, 0, 0, img.width, img.height, 0, 0, W, 400);
        const cw = W / cols;
        for (let q = 0; q < cols; q++) if (e.mood !== 1) for (let k = 0; k < 3; k++) {
          const on = Math.sin(e.t * (0.7 + rnd(k + q + seed) * 1.3) + k * 2) > 0.55;
          if (on) {
            c.fillStyle = "rgba(255,246,220,0.95)";
            c.fillRect(q * cw + rnd(k * 5 + q + seed) * cw, 200 + rnd(k * 9 + q + seed) * 180, 2, 5);
          }
        }
      }
    });
  };
  sky([-27, 7, -17], [54, 0, 0], [0, 0, 1], 54, 1, true);
  sky([-27, 7, 3], [0, 0, -20], [1, 0, 0], 20, 3, false);
  sky([27, 7, -17], [0, 0, 20], [-1, 0, 0], 20, 5, true);
  // low outer cutaway walls with skyline glass band and brass rail
  const outer = (a, b, n, seed) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const cols = Math.max(1, Math.round(len));
    for (let q = 0; q < cols; q++) {
      const f0 = q / cols,
        f1 = (q + 1) / cols;
      const p0 = [a[0] + (b[0] - a[0]) * f0, a[1] + (b[1] - a[1]) * f0],
        p1 = [a[0] + (b[0] - a[0]) * f1, a[1] + (b[1] - a[1]) * f1];
      bg.push(P([[p0[0], 0, p0[1]], [p1[0], 0, p1[1]], [p1[0], WH, p1[1]], [p0[0], WH, p0[1]]], [196, 214, 224], n, 0.55));
      if (q === 0) bg.push({
        k: 2,
        o: [a[0], WH, a[1]],
        u: [b[0] - a[0], 0, b[1] - a[1]],
        v: [0, -WH, 0],
        W: Math.round(len * 80),
        H: 100,
        n,
        bias: -0.01,
        minPx: 2,
        render: (c, e) => {
          const img = skyCanvas(seed, len, e.mood, false);
          c.globalAlpha = 0.85;
          c.drawImage(img, 0, img.height * 0.45, img.width, img.height * 0.55, 0, 0, Math.round(len * 80), 100);
          c.globalAlpha = 1;
        }
      });
    }
    bg.push({
      k: 3,
      a: [a[0], WH, a[1]],
      b: [b[0], WH, b[1]],
      col: "rgba(214,176,98,0.95)",
      w: 2.5,
      bias: -0.02
    });
    bg.push({
      k: 3,
      a: [a[0], 0.01, a[1]],
      b: [b[0], 0.01, b[1]],
      col: "rgba(60,44,28,0.8)",
      w: 2,
      bias: -0.02
    });
  };
  outer([-12, -9], [-5, -9], [0, 0, 1], 1);
  outer([5, -9], [12, -9], [0, 0, 1], 2);
  outer([-12, -9], [-12, -1], [1, 0, 0], 3);
  outer([12, -9], [12, 9], [-1, 0, 0], 5);
  outer([-12, 9], [-5, 9], [0, 0, -1], 8);
  outer([5, 9], [12, 9], [0, 0, -1], 9);
  outer([-5, 9], [-5, 14], [1, 0, 0], 7);
  outer([-5, 14], [-1.3, 14], [0, 0, -1], 7);
  outer([1.3, 14], [5, 14], [0, 0, -1], 7);
  bg.push(P([[-5, 0, -9], [5, 0, -9], [5, WH, -9], [-5, WH, -9]], WALNUT, [0, 0, 1]));
  bg.push({
    k: 3,
    a: [-5, WH, -9],
    b: [5, WH, -9],
    col: "rgba(214,176,98,0.95)",
    w: 2.5,
    bias: -0.02
  });
  for (let x = -4.5; x < 5; x += 1) bg.push({
    k: 3,
    a: [x, 0, -8.995],
    b: [x, WH, -8.995],
    col: "rgba(0,0,0,0.25)",
    w: 1,
    bias: 0
  });
  bg.push({
    k: 2,
    o: [-4.8, 2.05, -8.985],
    u: [9.6, 0, 0],
    v: [0, -0.6, 0],
    W: 960,
    H: 60,
    n: [0, 0, 1],
    bias: -0.3,
    minPx: 30,
    render: (c, e) => {
      c.fillStyle = "#0b0906";
      rr(c, 0, 0, 960, 60, 10);
      c.fill();
      c.strokeStyle = "#c9a04e";
      c.lineWidth = 3;
      c.stroke();
      c.save();
      c.beginPath();
      c.rect(150, 0, 800, 60);
      c.clip();
      const txt = "NEXT SLOT  \u00B7  " + NEXT_TXT + "  \u00B7  " + DATA.posted.length + " STORIES ON THE SHELVES  \u00B7  " + DATA.approvals.length + " ITEMS WAIT FOR SHLOIME";
      c.font = "700 30px " + FONT;
      const tw = c.measureText(txt).width;
      const xx = 950 - e.t * 70 % (tw + 800);
      c.fillStyle = "#ffb43c";
      c.textBaseline = "middle";
      c.fillText(txt, xx, 31);
      c.restore();
      c.fillStyle = "#c9a04e";
      c.font = "800 26px " + FONT;
      c.fillText("NEXT SLOT", 16, 31);
    }
  });
  bg.push(P([[-12, 0, -1], [-12, 0, 9], [-12, WH, 9], [-12, WH, -1]], [40, 44, 56], [1, 0, 0]));
  bg.push({
    k: 3,
    a: [-12, WH, -1],
    b: [-12, WH, 9],
    col: "rgba(214,176,98,0.95)",
    w: 2.5,
    bias: -0.02
  });
  bg.push({
    k: 2,
    o: [-11.98, 1.15, -0.8],
    u: [0, 0, 9.6],
    v: [0, -1.05, 0],
    W: 960,
    H: 110,
    n: [1, 0, 0],
    bias: -0.02,
    minPx: 30,
    render: (c, e) => {
      for (let i = 0; i < 32; i++) {
        c.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.25)";
        c.fillRect(i * 30, 0, 26, 440);
      }
      c.fillStyle = "rgba(255,80,80," + (0.6 + 0.4 * Math.sin(e.t * 3)).toFixed(2) + ")";
      c.beginPath();
      c.arc(60, 40, 12, 0, 6.283);
      c.fill();
      c.fillStyle = "rgba(255,240,230,0.92)";
      c.font = "800 30px " + FONT;
      c.textBaseline = "middle";
      c.fillText("ON AIR", 84, 41);
    }
  });

  // mahogany bookcases + brass picture lights
  for (const cs of CASES) {
    const mid = (cs[0] + cs[1]) / 2,
      half = (cs[1] - cs[0]) / 2;
    box(st, {
      c: [mid, 0, -8.97],
      s: [half, 4.1, 0.02],
      col: mul(MAHOG, 0.6),
      bias: 4
    });
    box(st, {
      c: [cs[0] + 0.06, 0, -8.7],
      s: [0.06, 4.1, 0.3],
      col: MAHOG
    });
    box(st, {
      c: [cs[1] - 0.06, 0, -8.7],
      s: [0.06, 4.1, 0.3],
      col: MAHOG
    });
    box(st, {
      c: [mid, 0, -8.7],
      s: [half - 0.12, 0.12, 0.3],
      col: mul(MAHOG, 0.85)
    });
    for (const y of LEVELS.slice(1)) {
      box(st, {
        c: [mid, y, -8.7],
        s: [half - 0.12, 0.06, 0.3],
        col: MAHOG,
        topBias: 1.5
      });
      st.push({
        k: 3,
        a: [cs[0] + 0.12, y + 0.03, -8.395],
        b: [cs[1] - 0.12, y + 0.03, -8.395],
        col: "rgba(214,176,98,0.9)",
        w: 1.5,
        bias: -0.3
      });
    }
    box(st, {
      c: [mid, 4.08, -8.68],
      s: [half + 0.06, 0.14, 0.34],
      col: mul(MAHOG, 1.15)
    });
    box(st, {
      c: [mid, 3.98, -8.3],
      s: [half - 0.4, 0.04, 0.05],
      col: BRASS,
      bias: -0.4
    });
    for (const fx of [-0.33, 0, 0.33]) st.push({
      k: 1,
      p: [mid + fx * half * 1.6, 3.9, -8.25],
      bias: -0.5,
      id: null,
      draw: glow(1.3, "255,214,150")
    });
  }
  for (const d of DECOR) box(st, {
    c: [d.x0 + d.w / 2, d.y, -8.74],
    s: [d.w / 2, d.h, 0.2],
    col: d.col,
    top: PAGES
  });
  // marble table with brass legs
  box(st, {
    c: [0, 0.7, -3.4],
    s: [3.4, 0.08, 1.6],
    col: mul(MARBLE, 0.85),
    top: MARBLE,
    topBias: 0.9
  });
  st.push({
    k: 3,
    a: [-3.4, 0.7, -1.8],
    b: [3.4, 0.7, -1.8],
    col: "rgba(214,176,98,0.95)",
    w: 2,
    bias: -0.2
  });
  for (const lx of [-3.1, 3.1]) for (const lz of [-4.7, -2.1]) box(st, {
    c: [lx, 0, lz],
    s: [0.06, 0.7, 0.06],
    col: BRASS
  });
  for (const cx of [-2.3, 0, 2.3]) for (const sd of [-1, 1]) {
    const cz = -3.4 + sd * 2.15;
    box(st, {
      c: [cx, 0, cz],
      s: [0.3, 0.47, 0.28],
      col: [96, 34, 34]
    });
    box(st, {
      c: [cx, 0.47, cz + sd * 0.25],
      s: [0.3, 0.6, 0.05],
      col: [96, 34, 34]
    });
  }
  const lamp = (x, y, z, h, r) => {
    box(st, {
      c: [x, y, z],
      s: [0.12, 0.03, 0.12],
      col: BRASS
    });
    box(st, {
      c: [x, y, z],
      s: [0.025, h, 0.025],
      col: BRASS
    });
    st.push({
      k: 1,
      p: [x, y + h + 0.05, z],
      bias: -0.05,
      id: null,
      draw: glow(r, "255,214,150")
    });
  };
  lamp(-3.15, 0.78, -4.75, 0.45, 0.9);
  lamp(3.15, 0.78, -4.75, 0.45, 0.9);
  lamp(-6.6, 0, 1.4, 2.0, 1.6);
  const pendant = (x, z, y) => {
    st.push({
      k: 3,
      a: [x, y, z],
      b: [x, y + 0.6, z],
      col: "rgba(40,30,20,0.8)",
      w: 1,
      bias: 0
    });
    st.push({
      k: 1,
      p: [x, y, z],
      bias: -0.05,
      id: null,
      draw: glow(1.1, "255,206,140")
    });
  };
  for (const px of [-1.8, 0, 1.8]) {
    pendant(px, -3.4, 3.3);
    pendant(px, 11, 3.6);
  }
  pendant(8.5, -5.2, 3.4);
  // desks, monitors, chairs
  DATA.bots.forEach(b => {
    const deskCol = b.id === "ceo" ? [58, 32, 20] : b.id === "video" || b.id === "motion" ? [40, 40, 46] : [96, 62, 40];
    box(st, {
      c: [b.dx, 0.68, b.dz],
      s: [b.hx, 0.07, 0.45],
      col: mul(deskCol, 0.85),
      top: b.id === "ceo" ? MARBLE : deskCol,
      topBias: 0.5
    });
    for (const sd of [-1, 1]) box(st, {
      c: [b.dx + sd * (b.hx - 0.08), 0, b.dz],
      s: [0.07, 0.68, 0.4],
      col: mul(deskCol, 0.75)
    });
    box(st, {
      c: [b.dx, 0.15, b.dz + 0.36],
      s: [b.hx - 0.12, 0.5, 0.02],
      col: mul(deskCol, 0.7)
    });
    st.push({
      k: 3,
      a: [b.dx - b.hx, 0.75, b.dz + 0.451],
      b: [b.dx + b.hx, 0.75, b.dz + 0.451],
      col: "rgba(214,176,98,0.9)",
      w: 1.5,
      bias: -0.1
    });
    for (const m of b.mons) {
      const mx = m[0],
        w = m[1];
      box(st, {
        c: [mx, 0.75, b.dz - 0.15],
        s: [0.035, 0.12, 0.035],
        col: [40, 40, 44]
      });
      box(st, {
        c: [mx, 0.86, b.dz - 0.15],
        s: [w / 2, 0.46, 0.03],
        col: [22, 24, 30],
        pz: [40, 70, 110],
        emiPz: true
      });
      st.push({
        k: 2,
        o: [mx - w / 2 + 0.03, 1.29, b.dz - 0.115],
        u: [w - 0.06, 0, 0],
        v: [0, -0.4, 0],
        W: 144,
        H: 84,
        n: [0, 0, 1],
        bias: -0.03,
        minPx: 8,
        render: screen(b.screen)
      });
    }
    const h = RUN[b.id].home;
    const chair = b.id === "ceo" ? [120, 28, 36] : [42, 42, 48];
    box(st, {
      c: [h[0], 0, h[2]],
      s: [0.32, 0.45, 0.3],
      col: chair
    });
    box(st, {
      c: [h[0], 0.45, h[2] - 0.3],
      s: [0.32, b.id === "ceo" ? 0.95 : 0.7, 0.05],
      col: chair
    });
    if (b.lamp) lamp(b.dx + b.hx - 0.2, 0.75, b.dz - 0.2, 0.42, 0.8);
  });
  // CEO plush corner: sofa + coffee table + mug
  box(st, {
    c: [11.2, 0, -6.2],
    s: [0.45, 0.45, 1.3],
    col: [110, 28, 34]
  });
  box(st, {
    c: [11.55, 0.45, -6.2],
    s: [0.1, 0.5, 1.3],
    col: [110, 28, 34]
  });
  box(st, {
    c: [10.1, 0, -6.2],
    s: [0.35, 0.38, 0.6],
    col: BRASS,
    top: MARBLE
  });
  box(st, {
    c: [9.1, 0.75, -3.98],
    s: [0.07, 0.13, 0.07],
    col: [236, 232, 224]
  });
  st.push({
    k: 1,
    p: [9.1, 0.95, -3.98],
    bias: -0.1,
    id: null,
    draw: steam
  });
  // approval tray
  box(st, {
    c: [7.9, 0.75, -3.98],
    s: [0.38, 0.05, 0.2],
    col: BRASS,
    id: "approvals",
    bias: -0.2
  });
  [[255, 186, 60], [240, 170, 50], [255, 204, 96], [230, 156, 40]].forEach((fc, i) => box(st, {
    c: [7.9 + i % 2 * 0.03, 0.8 + i * 0.035, -3.98],
    s: [0.33, 0.03, 0.18],
    col: [fc[0], fc[1], fc[2]],
    ang: (i - 1.5) * 0.06,
    id: "approvals",
    bias: -0.25 - i * 0.01
  }));
  st.push({
    k: 1,
    p: [7.9, 1.75, -3.98],
    bias: -0.6,
    id: "approvals",
    draw: (c, x, y, s, e) => {
      const pulse = 0.5 + 0.5 * Math.sin(e.t * 3.2);
      const R = (0.22 + 0.05 * pulse) * s;
      const g = c.createRadialGradient(x, y, 0, x, y, R * 2.4);
      g.addColorStop(0, "rgba(255,196,70," + (0.55 + 0.3 * pulse).toFixed(2) + ")");
      g.addColorStop(1, "rgba(255,196,70,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, R * 2.4, 0, 6.283);
      c.fill();
      c.fillStyle = "#ffb627";
      c.beginPath();
      c.arc(x, y, Math.max(9, R), 0, 6.283);
      c.fill();
      c.strokeStyle = "#fff1c9";
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "#2b1d05";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "800 " + Math.max(11, Math.round(R * 1.1)) + "px " + FONT;
      c.fillText(String(DATA.approvals.length), x, y + 1);
      c.textAlign = "left";
      const pr = pill(c, x, y - Math.max(9, R) - 16, "Waiting for You", 200, e.sel === "approvals", 12);
      return [Math.min(pr[0], x - R), pr[1], Math.max(pr[2], 2 * R), y + R - pr[1]];
    }
  });
  // espresso bar
  box(st, {
    c: [-4.45, 0, 1.95],
    s: [0.4, 1.0, 0.75],
    col: WALNUT,
    top: MARBLE
  });
  box(st, {
    c: [-4.5, 1.0, 1.7],
    s: [0.2, 0.38, 0.18],
    col: [190, 190, 196]
  });
  box(st, {
    c: [-4.45, 1.0, 2.3],
    s: [0.05, 0.09, 0.05],
    col: [245, 240, 232]
  });
  box(st, {
    c: [-4.45, 1.0, 2.45],
    s: [0.05, 0.09, 0.05],
    col: [245, 240, 232]
  });
  st.push({
    k: 1,
    p: [-4.4, 1.45, 1.7],
    bias: -0.1,
    id: null,
    draw: steam
  });
  st.push({
    k: 2,
    o: [-4.84, 1.85, 1.4],
    u: [0, 0, 1.1],
    v: [0, -0.32, 0],
    W: 220,
    H: 64,
    n: [1, 0, 0],
    bias: 0,
    minPx: 16,
    render: c => {
      c.fillStyle = "#1a120c";
      rr(c, 0, 0, 220, 64, 10);
      c.fill();
      c.fillStyle = "#e6c27a";
      c.textAlign = "center";
      c.textBaseline = "middle";
      fit(c, "ESPRESSO BAR", 196, 28, 800);
      c.fillText("ESPRESSO BAR", 110, 33);
      c.textAlign = "left";
    }
  });
  // grand entrance: feature wall, logo, reception, doors
  box(st, {
    c: [0, 0, 8.95],
    s: [2.8, 1.3, 0.08],
    col: WALNUT,
    pz: DARKMARBLE
  });
  st.push({
    k: 3,
    a: [-2.8, 1.3, 9.04],
    b: [2.8, 1.3, 9.04],
    col: "rgba(214,176,98,0.95)",
    w: 2.5,
    bias: -0.05
  });
  st.push({
    k: 2,
    o: [-2.6, 1.22, 9.04],
    u: [5.2, 0, 0],
    v: [0, -1.1, 0],
    W: 520,
    H: 280,
    n: [0, 0, 1],
    bias: -0.06,
    minPx: 30,
    render: (c, e) => {
      if (e.mood !== 1) {
        const g = c.createRadialGradient(260, 130, 10, 260, 130, 260);
        g.addColorStop(0, "rgba(255,200,110,0.28)");
        g.addColorStop(1, "rgba(255,200,110,0)");
        c.fillStyle = g;
        c.fillRect(0, 0, 520, 280);
      }
      const gold = c.createLinearGradient(0, 40, 0, 220);
      gold.addColorStop(0, "#f7dc95");
      gold.addColorStop(0.5, "#d4a449");
      gold.addColorStop(1, "#a87a2a");
      c.strokeStyle = gold;
      c.lineWidth = 6;
      c.beginPath();
      c.arc(92, 132, 66, 0, 6.283);
      c.stroke();
      c.lineWidth = 2;
      c.beginPath();
      c.arc(92, 132, 56, 0, 6.283);
      c.stroke();
      c.fillStyle = gold;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "800 46px Georgia, serif";
      c.fillText("AT", 92, 118);
      for (let i = 0; i < 5; i++) c.fillRect(64 + i * 12, 150 - i % 2 * 6, 8, 22 + i % 2 * 6);
      c.textAlign = "left";
      fit(c, "ASSETTALES", 320, 58, 800);
      c.fillText("ASSETTALES", 180, 116);
      c.fillRect(182, 150, 310, 3);
      c.fillStyle = "#efe2c4";
      fit(c, "EVERY FORTUNE HAS A STORY", 310, 20, 600);
      c.fillText("EVERY FORTUNE HAS A STORY", 182, 178);
    }
  });
  box(st, {
    c: [0, 0, 11],
    s: [1.8, 1.05, 0.42],
    col: WALNUT,
    top: MARBLE,
    pz: DARKMARBLE
  });
  st.push({
    k: 3,
    a: [-1.8, 0.85, 11.425],
    b: [1.8, 0.85, 11.425],
    col: "rgba(214,176,98,0.95)",
    w: 2,
    bias: -0.1
  });
  st.push({
    k: 3,
    a: [-1.8, 1.05, 11.425],
    b: [1.8, 1.05, 11.425],
    col: "rgba(214,176,98,0.95)",
    w: 2,
    bias: -0.1
  });
  for (let x = -4.6; x <= 4.6; x += 9.2) for (let z = 9.6; z < 14; z += 1) st.push({
    k: 1,
    p: [x, 0.02, z],
    bias: 0,
    id: null,
    draw: glow(0.5, "255,210,140")
  });
  for (const dx of [-1.3, 0]) st.push(P([[dx, 0, 14], [dx, WH, 14], [dx + 1.3, WH, 14], [dx + 1.3, 0, 14]], [200, 226, 240], null, 0.2));
  for (const lx of [-1.3, 0, 1.3]) st.push({
    k: 3,
    a: [lx, 0, 14],
    b: [lx, WH, 14],
    col: "rgba(214,176,98,0.95)",
    w: 2.5,
    bias: -0.05
  });
  st.push({
    k: 3,
    a: [-1.3, WH, 14],
    b: [1.3, WH, 14],
    col: "rgba(214,176,98,0.95)",
    w: 2.5,
    bias: -0.05
  });
  for (const hx of [-0.15, 0.15]) box(st, {
    c: [hx, 0.9, 14.05],
    s: [0.02, 0.7, 0.03],
    col: BRASS
  });
  // plants
  const plants = [[-11.4, -8.4], [11.4, -8.4], [-4.5, 2.5], [4.5, 2.5], [11.4, 8.4], [-5.6, 8.4], [-4.4, 13.4], [4.4, 13.4], [-3.4, 9.6], [3.0, -1.0]];
  plants.forEach((p, i) => st.push({
    k: 1,
    p: [p[0], 0, p[1]],
    bias: 0,
    id: null,
    draw: plant(i)
  }));
  // dispatch dock + crates base
  box(st, {
    c: [8.5, 0, 12.9],
    s: [3.45, 0.25, 1.05],
    col: [130, 128, 122],
    pz: [150, 120, 40]
  });
  st.push({
    k: 2,
    o: [5.6, 2.0, 9.05],
    u: [5.8, 0, 0],
    v: [0, -0.7, 0],
    W: 580,
    H: 70,
    n: [0, 0, 1],
    bias: -0.05,
    minPx: 20,
    render: c => {
      c.fillStyle = "#14100c";
      rr(c, 0, 0, 580, 70, 10);
      c.fill();
      c.fillStyle = "#ffb43c";
      c.textAlign = "center";
      c.textBaseline = "middle";
      fit(c, "5-PLATFORM DISPATCH", 540, 38, 800);
      c.fillText("5-PLATFORM DISPATCH", 290, 37);
      c.textAlign = "left";
    }
  });
  // 5-bay HQ garage beside the Dispatch Bay
  bg.push(P([[12, 0.004, 9], [22.4, 0.004, 9], [22.4, 0.004, 14], [12, 0.004, 14]], [92, 92, 96], [0, 1, 0]));
  box(st, {
    c: [17.2, 0, 9.2],
    s: [5.2, 2.6, 0.2],
    col: [58, 52, 50],
    pz: [70, 62, 58]
  });
  box(st, {
    c: [12.15, 0, 11.6],
    s: [0.15, 2.6, 2.6],
    col: [58, 52, 50]
  });
  box(st, {
    c: [22.25, 0, 11.6],
    s: [0.15, 2.6, 2.6],
    col: [58, 52, 50]
  });
  for (let k = 0; k <= 5; k++) {
    const x = 12.5 + k * 1.8;
    bg.push({
      k: 3,
      a: [x, 0.01, 9.6],
      b: [x, 0.01, 13.9],
      col: "rgba(240,210,120,0.85)",
      w: 2,
      bias: 0
    });
  }
  BAY_X.forEach((bx, i) => bg.push({
    k: 2,
    o: [bx - 0.8, 0.012, 13.75],
    u: [1.6, 0, 0],
    v: [0, 0, -0.5],
    W: 160,
    H: 50,
    n: [0, 1, 0],
    bias: 0,
    minPx: 12,
    render: c => {
      c.fillStyle = rgba(BRANDS[i].col[0] + BRANDS[i].col[1] + BRANDS[i].col[2] < 120 ? [230, 230, 230] : BRANDS[i].col, 0.95);
      c.textAlign = "center";
      c.textBaseline = "middle";
      fit(c, BRANDS[i].name, 150, 34, 800);
      c.fillText(BRANDS[i].name, 80, 26);
      c.textAlign = "left";
    }
  }));
  box(st, {
    c: [17.2, 2.75, 14.2],
    s: [2.6, 0.6, 0.08],
    col: [20, 16, 12]
  });
  st.push({
    k: 2,
    o: [14.7, 3.3, 14.29],
    u: [5.0, 0, 0],
    v: [0, -0.5, 0],
    W: 500,
    H: 50,
    n: [0, 0, 1],
    bias: -0.05,
    minPx: 20,
    render: c => {
      c.fillStyle = "#14100c";
      c.fillRect(0, 0, 500, 50);
      c.fillStyle = "#ffcf6a";
      c.textAlign = "center";
      c.textBaseline = "middle";
      fit(c, "HQ GARAGE \u00B7 5 BAYS", 470, 32, 800);
      c.fillText("HQ GARAGE \u00B7 5 BAYS", 250, 26);
      c.textAlign = "left";
    }
  });
  // Manhattan platform towers across the street
  TOWER_X.forEach((tx, i) => {
    const hgt = 5.2 + i % 3 * 0.9;
    const col = BRANDS[i].col;
    box(st, {
      c: [tx, 0, 21.2],
      s: [1.45, hgt, 1.6],
      col: [52, 58, 72],
      pz: [64, 70, 86]
    });
    for (let wy = 0.6; wy < hgt - 0.8; wy += 0.7) st.push({
      k: 3,
      a: [tx - 1.3, wy, 19.59],
      b: [tx + 1.3, wy, 19.59],
      col: "rgba(255,214,140,0.35)",
      w: 2,
      bias: -0.02
    });
    box(st, {
      c: [tx, hgt, 19.75],
      s: [1.35, 0.9, 0.08],
      col: [14, 12, 10],
      pz: [14, 12, 10],
      bias: -0.05
    });
    const nm = BRANDS[i].name;
    st.push({
      k: 2,
      o: [tx - 1.3, hgt + 0.86, 19.66],
      u: [2.6, 0, 0],
      v: [0, -0.82, 0],
      W: 260,
      H: 82,
      n: [0, 0, -1],
      bias: -0.08,
      minPx: 12,
      render: (c, e) => {
        const lit = DISP.on && DISP.delivered[i];
        c.fillStyle = "#0c0a08";
        c.fillRect(0, 0, 260, 82);
        const glowC = i === 1 || i === 4 ? "#7fe9ff" : i === 2 ? "#ff7ad0" : i === 3 ? "#6aa8ff" : "#ff5a5a";
        c.shadowColor = glowC;
        c.shadowBlur = lit ? 30 : 14;
        c.strokeStyle = glowC;
        c.lineWidth = 4;
        rr(c, 6, 6, 248, 70, 10);
        c.stroke();
        c.fillStyle = glowC;
        c.textAlign = "center";
        c.textBaseline = "middle";
        fit(c, nm, 220, 46, 800);
        c.fillText(nm, 130, 43);
        c.textAlign = "left";
        c.shadowBlur = 0;
        if (lit) {
          c.fillStyle = "rgba(255,240,180," + (0.25 + 0.2 * Math.sin(e.t * 6)).toFixed(2) + ")";
          c.fillRect(0, 0, 260, 82);
        }
      }
    });
  });
  // brass-framed glass partitions, floor to ceiling
  const glassX = (x, z0, z1) => {
    for (let z = z0; z < z1 - 0.001; z += 1) {
      const ze = Math.min(z + 1, z1);
      st.push(P([[x, 0, z], [x, PH, z], [x, PH, ze], [x, 0, ze]], [200, 226, 240], null, 0.08));
    }
    for (const y of [0.01, PH]) st.push({
      k: 3,
      a: [x, y, z0],
      b: [x, y, z1],
      col: "rgba(214,176,98,0.9)",
      w: 2,
      bias: -0.01
    });
    for (let z = z0; z <= z1 + 0.001; z += Math.max(0.5, (z1 - z0) / Math.max(1, Math.round((z1 - z0) / 2)))) st.push({
      k: 3,
      a: [x, 0, z],
      b: [x, PH, z],
      col: "rgba(214,176,98,0.75)",
      w: 1.5,
      bias: -0.01
    });
  };
  const glassZ = (z, x0, x1) => {
    for (let x = x0; x < x1 - 0.001; x += 1) {
      const xe = Math.min(x + 1, x1);
      st.push(P([[x, 0, z], [x, PH, z], [xe, PH, z], [xe, 0, z]], [200, 226, 240], null, 0.08));
    }
    for (const y of [0.01, PH]) st.push({
      k: 3,
      a: [x0, y, z],
      b: [x1, y, z],
      col: "rgba(214,176,98,0.9)",
      w: 2,
      bias: -0.01
    });
    for (let x = x0; x <= x1 + 0.001; x += Math.max(0.5, (x1 - x0) / Math.max(1, Math.round((x1 - x0) / 2)))) st.push({
      k: 3,
      a: [x, 0, z],
      b: [x, PH, z],
      col: "rgba(214,176,98,0.75)",
      w: 1.5,
      bias: -0.01
    });
  };
  for (const x of [-5, 5]) {
    glassX(x, -9, -2.4);
    glassX(x, -1, 4.8);
    glassX(x, 6, 9);
  }
  glassX(5, 9, 10.5);
  glassX(5, 12, 14);
  glassZ(-1, -12, -9.4);
  glassZ(-1, -8.2, -5);
  glassZ(-1, 5, 8.2);
  glassZ(-1, 9.4, 12);
  glassZ(3, -5, -1.2);
  glassZ(3, 1.2, 3.6);
  glassZ(3, 4.4, 5);
  glassZ(9, -5, -3.6);
  glassZ(9, 3.6, 5);
  glassZ(9, 5, 12);
  glassZ(14, -5, -1.3);
  glassZ(14, 1.3, 5);
  // pipeline path on floor
  for (let i = 0; i < PIPE.length - 1; i++) bg.push({
    k: 3,
    a: [PIPE[i][0], 0.02, PIPE[i][2]],
    b: [PIPE[i + 1][0], 0.02, PIPE[i + 1][2]],
    col: "rgba(255,206,110,0.55)",
    w: 2,
    bias: 0,
    flowOnly: true
  });
  return {
    bg,
    st
  };
}
const PIPE = [[-8.5, 1.3, -2.6], [-8.6, 1.3, 1.6], [-1.6, 1.3, -1.3], [0, 1.3, 4.4], [4.0, 1.3, 3.0], [4.2, 1.3, -6.4], [2.4, 2.0, -8.1]];
const PIPE_COL = [[90, 170, 255], [255, 96, 80], [255, 190, 90], [110, 224, 170], [255, 215, 106], [255, 215, 106]];
const SCENE = buildScene();
const ANIM = {};
function dynamic(e) {
  const out = [];
  for (const b of SHELF) {
    const target = e.sel === b.id ? 0.6 : e.hov === b.id ? 0.12 : 0;
    const cur = ANIM[b.id] ?? 0;
    const v = cur + (target - cur) * 0.12;
    ANIM[b.id] = v;
    const zc = -8.74 + v;
    const zf = zc + 0.22;
    box(out, {
      c: [b.x0 + b.w / 2, b.y, zc],
      s: [b.w / 2, b.h, 0.22],
      col: mul(b.col, 0.8),
      top: PAGES,
      pz: b.col,
      id: b.id,
      bias: -0.05
    });
    const W = 240,
      H = 240 * b.w / b.h;
    const label = b.label;
    out.push({
      k: 2,
      o: [b.x0 + b.w, b.y + b.h, zf + 0.004],
      u: [0, -b.h, 0],
      v: [-b.w, 0, 0],
      W,
      H,
      n: [0, 0, 1],
      bias: -0.08,
      minPx: 18,
      render: c => {
        c.fillStyle = "#e2bd6c";
        c.fillRect(10, 0, 6, H);
        c.fillRect(22, 0, 3, H);
        c.fillRect(224, 0, 6, H);
        c.fillRect(215, 0, 3, H);
        c.fillStyle = "#fff6e0";
        c.textBaseline = "middle";
        c.textAlign = "center";
        fit(c, label, 180, Math.min(H * 0.62, 64), 800);
        c.fillText(label, 120, H / 2 + 2);
        c.textAlign = "left";
      }
    });
    const lift = b.k % 2 * 26;
    out.push({
      k: 1,
      p: [b.x0 + b.w / 2, b.y + b.h + 0.04, zf],
      bias: -0.4,
      id: b.id,
      draw: (c, x, y, s, en) => {
        const on = en.sel === b.id || en.hov === b.id;
        if (!on && s < 70) return null;
        return pill(c, x, y - 14 - (on ? 0 : lift), label, on ? 260 : 1.15 * s, en.sel === b.id, 13);
      }
    });
  }
  for (const b of TB) {
    const target = e.sel === b.id ? 0.3 : e.hov === b.id ? 0.08 : 0;
    const cur = ANIM[b.id] ?? 0;
    const v = cur + (target - cur) * 0.12;
    ANIM[b.id] = v;
    const k = b.k;
    const hx = 0.72 * k,
      hz = 0.5 * k,
      h = 0.15 * k;
    if (b.stack) box(out, {
      c: [b.x + 0.05, 0.78, b.z + 0.03],
      s: [hx + 0.03, 0.1, hz + 0.03],
      col: [86, 60, 40],
      top: [104, 74, 50],
      ang: b.ang + 0.12,
      bias: -0.25
    });
    const y0 = b.y + v;
    box(out, {
      c: [b.x, y0, b.z],
      s: [hx, h, hz],
      col: PAGES,
      top: b.col,
      nx: mul(b.col, 0.85),
      ang: b.ang,
      id: b.id,
      bias: -0.35
    });
    const r0 = rot(-hx, -hz, b.ang),
      ru = rot(2 * hx, 0, b.ang),
      rv = rot(0, 2 * hz, b.ang);
    const w = b.w;
    out.push({
      k: 2,
      o: [b.x + r0[0], y0 + h + 0.004, b.z + r0[1]],
      u: [ru[0], 0, ru[1]],
      v: [rv[0], 0, rv[1]],
      W: 288,
      H: 200,
      n: [0, 1, 0],
      bias: -0.4,
      minPx: 14,
      render: (c, e2) => {
        c.strokeStyle = "rgba(255,240,210,0.6)";
        c.lineWidth = 3;
        c.strokeRect(12, 10, 264, 180);
        c.fillStyle = "#e3b955";
        c.fillRect(232, 0, 18, 200);
        c.beginPath();
        c.moveTo(232, 200);
        c.lineTo(241, 188);
        c.lineTo(250, 200);
        c.closePath();
        c.fillStyle = rgba(b.col, 1);
        c.fill();
        const pulse = 0.5 + 0.5 * Math.sin(e2.t * 3 + b.x);
        c.fillStyle = "rgba(255,226,150," + (0.3 + 0.4 * pulse).toFixed(3) + ")";
        c.fillRect(226, 0, 30, 6);
        c.fillStyle = "#ffffff";
        c.textBaseline = "top";
        const sz = fit(c, w.title, 200, 44, 800);
        const lines = wrap(c, w.title, 200);
        lines.slice(0, 2).forEach((l, i) => c.fillText(l, 26, 30 + i * (sz + 6)));
        c.fillStyle = "rgba(255,248,232,0.92)";
        fit(c, w.stage.toUpperCase(), 196, 20, 700);
        c.fillText(w.stage.toUpperCase(), 26, 156);
      }
    });
    out.push({
      k: 1,
      p: [b.x, y0 + h + 0.25, b.z],
      bias: -0.6,
      id: b.id,
      draw: (c, x, y, s, en) => {
        const on = en.sel === b.id || en.hov === b.id;
        if (!on && s * k < 55) return null;
        return pill(c, x, y - 10, w.title + " \u00B7 " + w.stage, 240, en.sel === b.id, 12);
      }
    });
  }
  for (const id in RUN) {
    const r = RUN[id];
    out.push({
      k: 1,
      p: [r.pos[0], r.pos[1], r.pos[2]],
      bias: -0.12,
      id: "b:" + id,
      draw: drawBot(r)
    });
  }
  // crates on the dock + trucks (parked in the garage unless a dispatch is running)
  for (let i = 0; i < 5; i++) {
    if (DISP.on && DISP.loaded[i]) continue;
    const cx = 6.0 + i * 1.0,
      cz = 13.25;
    const bc = BRANDS[i].col;
    box(out, {
      c: [cx, 0.25, cz],
      s: [0.36, 0.6, 0.36],
      col: [176, 132, 82],
      top: [196, 152, 98],
      bias: -0.1
    });
    out.push(P([[cx - 0.36, 0.62, cz + 0.362], [cx + 0.36, 0.62, cz + 0.362], [cx + 0.36, 0.72, cz + 0.362], [cx - 0.36, 0.72, cz + 0.362]], bc, [0, 0, 1], 1, -0.15, true));
  }
  for (let i = 0; i < 5; i++) {
    const p = truckPose(i, e.t);
    const br = BRANDS[i];
    const ang = -p.h;
    const cx = p.x,
      z = p.z;
    const L = (lx, lz) => {
      const r = rot(lx, lz, ang);
      return [cx + r[0], z + r[1]];
    };
    box(out, {
      c: [cx, 0.35, z],
      s: [1.2, 1.5, 0.58],
      col: mul(br.col, 0.85),
      pz: br.col,
      ang,
      bias: -0.05
    });
    const cab = L(1.62, 0);
    box(out, {
      c: [cab[0], 0.35, cab[1]],
      s: [0.42, 1.05, 0.58],
      col: mul(br.col, 0.75),
      px: [150, 190, 220],
      ang,
      bias: -0.05
    });
    const s0 = L(-1.12, 0.585),
      su = rot(2.24, 0, ang);
    out.push({
      k: 2,
      o: [s0[0], 1.75, s0[1]],
      u: [su[0], 0, su[1]],
      v: [0, -1.3, 0],
      W: 240,
      H: 130,
      n: [rot(0, 1, ang)[0], 0, rot(0, 1, ang)[1]],
      bias: -0.08,
      minPx: 20,
      render: c => {
        c.textBaseline = "middle";
        c.textAlign = "center";
        if (i === 2) {
          const g = c.createLinearGradient(0, 0, 240, 130);
          g.addColorStop(0, "#c13584");
          g.addColorStop(1, "#f5a623");
          c.fillStyle = g;
          c.fillRect(0, 0, 240, 130);
        }
        if (i === 1) {
          c.fillStyle = "#25f4ee";
          c.fillRect(0, 112, 240, 6);
          c.fillStyle = "#fe2c55";
          c.fillRect(0, 120, 240, 6);
        }
        if (i === 0) {
          c.fillStyle = "#ffffff";
          rr(c, 92, 18, 56, 40, 12);
          c.fill();
          c.fillStyle = "#c4161c";
          c.beginPath();
          c.moveTo(112, 28);
          c.lineTo(112, 48);
          c.lineTo(130, 38);
          c.closePath();
          c.fill();
        }
        if (i === 4) {
          c.fillStyle = "#ffffff";
          c.font = "800 64px " + FONT;
          c.fillText("X", 120, 44);
        }
        if (i === 3) {
          c.fillStyle = "#ffffff";
          c.beginPath();
          c.arc(120, 38, 22, 0, 6.283);
          c.fill();
          c.fillStyle = "#1c5ccc";
          c.font = "800 34px " + FONT;
          c.fillText("f", 121, 41);
        }
        if (i === 2) {
          c.strokeStyle = "#ffffff";
          c.lineWidth = 5;
          rr(c, 98, 16, 44, 44, 12);
          c.stroke();
          c.beginPath();
          c.arc(120, 38, 10, 0, 6.283);
          c.stroke();
        }
        if (i === 1) {
          c.fillStyle = "#ffffff";
          c.font = "800 40px " + FONT;
          c.fillText("\u266A", 120, 40);
        }
        c.fillStyle = "#ffffff";
        fit(c, br.name + " \u00B7 AssetTales", 220, 24, 800);
        c.fillText(br.name + " \u00B7 AssetTales", 120, 90);
        c.textAlign = "left";
      }
    });
    for (const wl of [[-0.8, 0.6], [0.65, 0.6], [1.62, 0.6]]) {
      const w = L(wl[0], wl[1]);
      out.push({
        k: 1,
        p: [w[0], 0.3, w[1]],
        bias: -0.2,
        id: null,
        draw: (c, sx, sy, s) => {
          c.fillStyle = "#151515";
          c.beginPath();
          c.arc(sx, sy, 0.3 * s, 0, 6.283);
          c.fill();
          c.fillStyle = "#9a9a9a";
          c.beginPath();
          c.arc(sx, sy, 0.12 * s, 0, 6.283);
          c.fill();
          return null;
        }
      });
    }
    const front = L(2.08, 0.3);
    out.push({
      k: 1,
      p: [front[0], 0.75, front[1]],
      bias: -0.3,
      id: null,
      draw: glow(p.busy ? 0.8 : 0.35, "255,250,220")
    });
    if (p.load && Math.sin(e.t * 14) > 0) {
      const bk = L(-1.22, 0.4);
      out.push({
        k: 1,
        p: [bk[0], 0.7, bk[1]],
        bias: -0.3,
        id: null,
        draw: glow(0.7, "255,170,40")
      });
    }
  }
  if (DISP.on) {
    const el = e.t - DISP.t0;
    const aEnd = 1 + 5 * TRIP;
    if (el > aEnd + 0.5 && el < aEnd + 3.5) {
      const u = (el - aEnd - 0.5) / 3;
      const a = [7.4, 1.4, 12.4],
        b = [2.4, 2.6, -8.3];
      const p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * 3.5, a[2] + (b[2] - a[2]) * u];
      const story = DISP.story;
      out.push({
        k: 1,
        p,
        bias: -1,
        id: null,
        draw: (c, x, y, s) => {
          const g = c.createRadialGradient(x, y, 0, x, y, 0.9 * s);
          g.addColorStop(0, "rgba(255,210,110,0.6)");
          g.addColorStop(1, "rgba(255,210,110,0)");
          c.fillStyle = g;
          c.beginPath();
          c.arc(x, y, 0.9 * s, 0, 6.283);
          c.fill();
          c.fillStyle = "#b8862e";
          rr(c, x - 0.18 * s, y - 0.32 * s, 0.36 * s, 0.64 * s, 0.04 * s);
          c.fill();
          c.fillStyle = "#f2d48a";
          c.fillRect(x - 0.18 * s, y - 0.2 * s, 0.36 * s, 0.03 * s);
          pill(c, x, y - 0.32 * s - 16, "Archiving " + story, 220, false, 12);
          return null;
        }
      });
    }
  }
  if (e.flow) {
    const lens = [];
    let tot = 0;
    for (let i = 0; i < PIPE.length - 1; i++) {
      const a = PIPE[i],
        b = PIPE[i + 1];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      lens.push(l);
      tot += l;
    }
    for (let j = 0; j < 12; j++) {
      let d = (e.t * 0.05 + j / 12) % 1 * tot;
      let si = 0;
      while (si < lens.length - 1 && d > lens[si]) {
        d -= lens[si];
        si++;
      }
      const a = PIPE[si],
        b = PIPE[si + 1],
        u = Math.min(1, d / lens[si]);
      const col = PIPE_COL[si];
      const p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + Math.sin(e.t * 3 + j) * 0.08, a[2] + (b[2] - a[2]) * u];
      out.push({
        k: 1,
        p,
        bias: -0.5,
        id: null,
        draw: (c, x, y, s) => {
          const R = 0.28 * s;
          const g = c.createRadialGradient(x, y, 0, x, y, R);
          g.addColorStop(0, rgba(col, 0.95));
          g.addColorStop(1, rgba(col, 0));
          c.fillStyle = g;
          c.beginPath();
          c.arc(x, y, R, 0, 6.283);
          c.fill();
          c.fillStyle = "#ffffff";
          c.beginPath();
          c.arc(x, y, Math.max(1.2, 0.05 * s), 0, 6.283);
          c.fill();
          return null;
        }
      });
    }
  }
  return out;
}
function view(F, p) {
  const dx = p[0] - F.cam.tx,
    dy = p[1] - F.cam.ty,
    dz = p[2] - F.cam.tz;
  const x1 = dx * F.cY - dz * F.sY;
  const z1 = dx * F.sY + dz * F.cY;
  return [x1, dy * F.cP - z1 * F.sP, F.cam.dist - (dy * F.sP + z1 * F.cP)];
}
function scr(F, v) {
  return [F.cx + F.f * v[0] / v[2], F.cy - F.f * v[1] / v[2]];
}
function persp(p0, p1, p3, pc, u, v) {
  const sx = p0[0] - p1[0] + pc[0] - p3[0],
    sy = p0[1] - p1[1] + pc[1] - p3[1];
  const dx1 = p1[0] - pc[0],
    dx2 = p3[0] - pc[0],
    dy1 = p1[1] - pc[1],
    dy2 = p3[1] - pc[1];
  const den = dx1 * dy2 - dx2 * dy1;
  let g = 0,
    h = 0;
  if (Math.abs(den) > 1e-9) {
    g = (sx * dy2 - dx2 * sy) / den;
    h = (dx1 * sy - sx * dy1) / den;
  }
  const a = p1[0] - p0[0] + g * p1[0],
    b = p3[0] - p0[0] + h * p3[0],
    d = p1[1] - p0[1] + g * p1[1],
    e2 = p3[1] - p0[1] + h * p3[1];
  const w = g * u + h * v + 1;
  return [(a * u + b * v + p0[0]) / w, (d * u + e2 * v + p0[1]) / w];
}
function clipPoly(vs) {
  const out = [];
  for (let i = 0; i < vs.length; i++) {
    const a = vs[i],
      b = vs[(i + 1) % vs.length];
    const ain = a[2] >= NEAR,
      bin = b[2] >= NEAR;
    if (ain) out.push(a);
    if (ain !== bin) {
      const t = (NEAR - a[2]) / (b[2] - a[2]);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]);
    }
  }
  return out;
}
function facing(F, n, p) {
  if (!n) return true;
  return n[0] * (F.eye[0] - p[0]) + n[1] * (F.eye[1] - p[1]) + n[2] * (F.eye[2] - p[2]) > 0;
}
function centroid(pts) {
  let x = 0,
    y = 0,
    z = 0;
  for (const p of pts) {
    x += p[0];
    y += p[1];
    z += p[2];
  }
  return [x / pts.length, y / pts.length, z / pts.length];
}
function shade(col, n, mood, emi, a) {
  if (emi) {
    const k = mood === 2 ? 1.7 : 1;
    return rgba([col[0] * k, col[1] * k, col[2] * k], a);
  }
  let k = 1;
  if (n) {
    const d = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    k = [0.52, 0.72, 0.34][mood] + [0.42, 0.36, 0.3][mood] * d;
  }
  const t = mood === 0 ? [1.07, 0.93, 0.78] : mood === 1 ? [1.03, 1.03, 1.05] : [0.9, 0.9, 1.1];
  return rgba([col[0] * k * t[0], col[1] * k * t[1], col[2] * k * t[2]], a);
}
function depthOf(F, it) {
  if (it.k === 0) {
    const c = centroid(it.pts);
    if (!facing(F, it.n, c)) return null;
    let d = 0;
    let mx = -1e9;
    for (const p of it.pts) {
      const v = view(F, p);
      d += v[2];
      mx = Math.max(mx, v[2]);
    }
    if (mx < NEAR) return null;
    return d / it.pts.length + it.bias;
  }
  if (it.k === 1) {
    const v = view(F, it.p);
    return v[2] < NEAR ? null : v[2] + it.bias;
  }
  if (it.k === 2) {
    const c = [it.o[0] + it.u[0] / 2 + it.v[0] / 2, it.o[1] + it.u[1] / 2 + it.v[1] / 2, it.o[2] + it.u[2] / 2 + it.v[2] / 2];
    if (!facing(F, it.n, c)) return null;
    const v = view(F, c);
    return v[2] < NEAR ? null : v[2] + it.bias;
  }
  const a = view(F, it.a),
    b = view(F, it.b);
  return (a[2] + b[2]) / 2 + it.bias;
}
const DEC_TEX = new WeakMap();
const TEX_SCALE = 1;
function decalTex(it, e) {
  let t = DEC_TEX.get(it);
  if (!t) {
    const cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.ceil(it.W * TEX_SCALE));
    cv.height = Math.max(1, Math.ceil(it.H * TEX_SCALE));
    t = {
      cv,
      sx: cv.width / it.W,
      sy: cv.height / it.H,
      mood: -1,
      at: -1e9,
      dyn: null
    };
    DEC_TEX.set(it, t);
  }
  // Animated decals (ticker, blinking windows, pulsing lights) refresh at most ~12 times a second; static ones only when the mood changes.
  const stale = t.mood !== e.mood || t.dyn !== false && e.t - t.at >= 0.08;
  if (stale) {
    const x = t.cv.getContext("2d");
    if (x) {
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.globalCompositeOperation = "source-over";
      x.clearRect(0, 0, t.cv.width, t.cv.height);
      x.setTransform(t.sx, 0, 0, t.sy, 0, 0);
      it.render(x, e);
      if (t.dyn === null && t.mood === e.mood && t.at > -1e8) {
        // second render at a different time: if pixels differ the decal is animated
        try {
          const a = x.getImageData(0, 0, t.cv.width, t.cv.height).data;
          x.setTransform(1, 0, 0, 1, 0, 0);
          x.clearRect(0, 0, t.cv.width, t.cv.height);
          x.setTransform(t.sx, 0, 0, t.sy, 0, 0);
          it.render(x, {
            ...e,
            t: e.t + 0.37
          });
          const b = x.getImageData(0, 0, t.cv.width, t.cv.height).data;
          let diff = false;
          for (let i = 0; i < a.length; i += 4) {
            if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) {
              diff = true;
              break;
            }
          }
          t.dyn = diff;
          if (diff) {
            x.setTransform(1, 0, 0, 1, 0, 0);
            x.clearRect(0, 0, t.cv.width, t.cv.height);
            x.setTransform(t.sx, 0, 0, t.sy, 0, 0);
            it.render(x, e);
          }
        } catch (err) {
          t.dyn = true;
        }
      } else if (t.dyn === null) {
        t.dyn = null;
      }
    }
    t.mood = e.mood;
    t.at = e.t;
  }
  return t;
}
function drawItem(c, F, it, e, hits) {
  if (it.k === 0) {
    if (!facing(F, it.n, centroid(it.pts))) return;
    const vs = clipPoly(it.pts.map(p => view(F, p)));
    if (vs.length < 3) return;
    const sp = vs.map(v => scr(F, v));
    c.beginPath();
    c.moveTo(sp[0][0], sp[0][1]);
    for (let i = 1; i < sp.length; i++) c.lineTo(sp[i][0], sp[i][1]);
    c.closePath();
    c.fillStyle = shade(it.col, it.n, e.mood, it.emi, it.a);
    c.fill();
    if (it.id) {
      hits.push({
        id: it.id,
        poly: sp,
        rect: null
      });
      if (it.id === e.sel) {
        c.strokeStyle = "rgba(255,214,120,0.95)";
        c.lineWidth = 2;
        c.stroke();
      } else if (it.id === e.hov) {
        c.strokeStyle = "rgba(255,236,190,0.6)";
        c.lineWidth = 1.5;
        c.stroke();
      }
    }
    return;
  }
  if (it.k === 1) {
    const v = view(F, it.p);
    if (v[2] < NEAR) return;
    const s = scr(F, v);
    const r = it.draw(c, s[0], s[1], F.f / v[2], e);
    if (r && it.id) hits.push({
      id: it.id,
      poly: null,
      rect: r
    });
    return;
  }
  if (it.k === 2) {
    const o = it.o;
    const pu = [o[0] + it.u[0], o[1] + it.u[1], o[2] + it.u[2]];
    const pv = [o[0] + it.v[0], o[1] + it.v[1], o[2] + it.v[2]];
    if (!facing(F, it.n, o)) return;
    const a = view(F, o),
      b = view(F, pu),
      d = view(F, pv);
    if (a[2] < NEAR || b[2] < NEAR || d[2] < NEAR) return;
    const p0 = scr(F, a),
      p1 = scr(F, b),
      p3 = scr(F, d);
    if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) < it.minPx) return;
    const pc = scr(F, view(F, [pu[0] + it.v[0], pu[1] + it.v[1], pu[2] + it.v[2]]));
    const tex = decalTex(it, e);
    const dp0 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]),
      dp1 = Math.hypot(pc[0] - p3[0], pc[1] - p3[1]);
    const dq0 = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]),
      dq1 = Math.hypot(pc[0] - p1[0], pc[1] - p1[1]);
    const dev = Math.max(Math.abs(dp0 - dp1) / Math.max(1, dp0 + dp1), Math.abs(dq0 - dq1) / Math.max(1, dq0 + dq1));
    const span = Math.max(dp0, dp1, dq0, dq1);
    let m = dev < 0.012 ? 1 : dev < 0.04 ? 2 : dev < 0.1 ? 3 : dev < 0.2 ? 4 : 6;
    if (span < 90) m = Math.min(m, 2);
    if (span < 36) m = 1;
    const cw = it.W / m,
      ch = it.H / m;
    const pt = (uu, vv) => persp(p0, p1, p3, pc, uu, vv);
    for (let gi = 0; gi < m; gi++) for (let gj = 0; gj < m; gj++) {
      const u0 = gi / m,
        u1 = (gi + 1) / m,
        v0 = gj / m,
        v1 = (gj + 1) / m;
      const a00 = pt(u0, v0),
        a10 = pt(u1, v0),
        a01 = pt(u0, v1);
      c.save();
      c.beginPath();
      c.moveTo(a00[0], a00[1]);
      const e1 = pt(u1, v0),
        e2 = pt(u1, v1),
        e3 = pt(u0, v1);
      c.lineTo(e1[0], e1[1]);
      c.lineTo(e2[0], e2[1]);
      c.lineTo(e3[0], e3[1]);
      c.closePath();
      if (m > 1) {
        c.lineWidth = 1;
        c.strokeStyle = "rgba(0,0,0,0)";
      }
      c.clip();
      c.transform((a10[0] - a00[0]) / cw, (a10[1] - a00[1]) / cw, (a01[0] - a00[0]) / ch, (a01[1] - a00[1]) / ch, a00[0], a00[1]);
      c.drawImage(tex.cv, gi * cw * tex.sx, gj * ch * tex.sy, cw * tex.sx + 0.5, ch * tex.sy + 0.5, 0, 0, cw + 0.5 / Math.max(0.01, Math.abs((a10[0] - a00[0]) / cw)), ch + 0.5 / Math.max(0.01, Math.abs((a01[1] - a00[1]) / ch)));
      c.restore();
    }
    return;
  }
  if (it.flowOnly && !e.flow) return;
  const a = view(F, it.a),
    b = view(F, it.b);
  if (a[2] < NEAR || b[2] < NEAR) return;
  const p = scr(F, a),
    q = scr(F, b);
  c.strokeStyle = it.col;
  c.lineWidth = it.w;
  c.beginPath();
  c.moveTo(p[0], p[1]);
  c.lineTo(q[0], q[1]);
  c.stroke();
}
function render(c, W, H, dpr, cam, e, hits) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, H);
  if (e.mood === 0) {
    g.addColorStop(0, "#1d1838");
    g.addColorStop(1, "#3a2620");
  } else if (e.mood === 1) {
    g.addColorStop(0, "#9cc4e4");
    g.addColorStop(1, "#eef1f2");
  } else {
    g.addColorStop(0, "#04050c");
    g.addColorStop(1, "#140f22");
  }
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  const cY = Math.cos(cam.yaw),
    sY = Math.sin(cam.yaw),
    cP = Math.cos(cam.pitch),
    sP = Math.sin(cam.pitch);
  const F = {
    cY,
    sY,
    cP,
    sP,
    cam,
    f: Math.min(W, H) * 1.25,
    cx: W / 2,
    cy: H * 0.52,
    eye: [cam.tx + cam.dist * cP * sY, cam.ty + cam.dist * sP, cam.tz + cam.dist * cP * cY]
  };
  hits.length = 0;
  for (const it of SCENE.bg) drawItem(c, F, it, e, hits);
  const list = [];
  for (const it of SCENE.st) {
    const d = depthOf(F, it);
    if (d !== null) list.push({
      it,
      d
    });
  }
  for (const it of dynamic(e)) {
    const d = depthOf(F, it);
    if (d !== null) list.push({
      it,
      d
    });
  }
  list.sort((a, b) => b.d - a.d);
  for (const x of list) drawItem(c, F, x.it, e, hits);
  for (let i = 0; i < 46; i++) {
    const p = [-4.5 + rnd(i) * 9 + Math.sin(e.t * 0.2 + i) * 0.3, 0.3 + (e.t * 0.04 + rnd(i + 40)) % 1 * 3.8, -8.3 + rnd(i + 80) * 10];
    const v = view(F, p);
    if (v[2] < NEAR) continue;
    const s = scr(F, v);
    const r = Math.max(0.8, 0.022 * F.f / v[2]);
    c.fillStyle = e.mood !== 1 ? "rgba(255,214,140," + (0.25 + 0.35 * Math.sin(e.t + i) ** 2).toFixed(3) + ")" : "rgba(255,255,255,0.35)";
    c.beginPath();
    c.arc(s[0], s[1], r, 0, 6.283);
    c.fill();
  }
  const vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, ["rgba(0,0,0,0.42)", "rgba(0,0,0,0.08)", "rgba(0,0,0,0.6)"][e.mood]);
  c.fillStyle = vg;
  c.fillRect(0, 0, W, H);
}
function pick(hits, x, y) {
  for (let i = hits.length - 1; i >= 0; i--) {
    const h = hits[i];
    if (h.rect) {
      const r = h.rect;
      if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) return h.id;
      continue;
    }
    if (h.poly) {
      const pl = h.poly;
      let inside = false;
      for (let a = 0, b = pl.length - 1; a < pl.length; b = a++) {
        const xi = pl[a][0],
          yi = pl[a][1],
          xj = pl[b][0],
          yj = pl[b][1];
        if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi) inside = !inside;
      }
      if (inside) return h.id;
    }
  }
  return null;
}
function nameOf(id) {
  if (id === "approvals") return "Approval Inbox Tray \u00B7 " + DATA.approvals.length + " items for Shloime";
  if (id.startsWith("p:")) {
    const p = DATA.posted.find(q => "p:" + q.slug === id);
    return p ? p.title : id;
  }
  if (id.startsWith("w:")) {
    const w = DATA.waiting.find(q => "w:" + q.id === id);
    return w ? w.title + " \u00B7 " + w.stage : id;
  }
  const b = DATA.bots.find(q => "b:" + q.id === id);
  return b ? b.name : id;
}
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SLOT_TITLES = {};
function nextSlot(now) {
  const il = new Date(now + 2 * 3600000);
  for (let d = 0; d < 10; d++) {
    const base = Date.UTC(il.getUTCFullYear(), il.getUTCMonth(), il.getUTCDate() + d);
    const day = new Date(base);
    const dow = day.getUTCDay();
    const times = [];
    if (dow >= 1 && dow <= 5) times.push([2, 0]);
    if (dow === 5) times.push([13, 30], [15, 30]);
    if (dow <= 4) times.push([18, 30]);
    for (const tm of times) {
      const at = base + (tm[0] * 60 + tm[1]) * 60000 - 2 * 3600000;
      if (at > now) {
        const pad = n => (n < 10 ? "0" : "") + n;
        const key = day.getUTCFullYear() + "-" + pad(day.getUTCMonth() + 1) + "-" + pad(day.getUTCDate()) + " " + pad(tm[0]) + ":" + pad(tm[1]);
        const h12 = tm[0] % 12 === 0 ? 12 : tm[0] % 12;
        const label = DAYS[dow] + " " + day.getUTCDate() + " Dec " + h12 + ":" + pad(tm[1]) + (tm[0] < 12 ? " am" : " pm");
        return {
          at,
          label,
          title: SLOT_TITLES[key] ?? "Next video"
        };
      }
    }
  }
  return {
    at: now,
    label: "",
    title: ""
  };
}
function fmtCd(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600),
    m = Math.floor(s % 3600 / 60),
    x = s % 60;
  return h + "h " + (m < 10 ? "0" : "") + m + "m " + (x < 10 ? "0" : "") + x + "s";
}
function ilClock(at) {
  const d = new Date(at + 2 * 3600000);
  const p = n => (n < 10 ? "0" : "") + n;
  return p(d.getUTCHours()) + ":" + p(d.getUTCMinutes());
}

// Live data hook: the standalone /dashboard/ copy calls this after fetching videos.json. The canvas never fetches.
function applyLiveState(v, st) {
  const vids = Array.isArray(v) ? v : v && typeof v === "object" && Array.isArray(v.videos) ? v.videos : null;
  if (vids) {
    const posted = [];
    for (const raw of vids) {
      const x = raw;
      if (!x || !x.slug) continue;
      const old = DATA.posted.find(p => p.slug === x.slug);
      posted.push({
        slug: x.slug,
        company: x.company ?? old?.company ?? x.slug,
        title: old?.title ?? x.title ?? x.company ?? x.slug,
        yt: x.id ?? old?.yt ?? "",
        summary: old?.summary ?? (x.summary ?? "").split(/(?<=\.)\s/)[0],
        books: old?.books ?? []
      });
    }
    if (posted.length) {
      DATA.posted.length = 0;
      for (const p of posted) DATA.posted.push(p);
    }
  }
  if (st && typeof st === "object") {
    const s = st;
    if (Array.isArray(s.waiting)) {
      DATA.waiting.length = 0;
      for (const w of s.waiting) DATA.waiting.push(w);
    }
    if (Array.isArray(s.approvals)) {
      DATA.approvals.length = 0;
      for (const a of s.approvals) DATA.approvals.push(a);
    }
    if (Array.isArray(s.completedToday)) {
      DATA.completedToday.length = 0;
      for (const d of s.completedToday) DATA.completedToday.push(d);
    }
    if (Array.isArray(s.bots)) for (const b of s.bots) {
      const t = DATA.bots.find(q => q.id === b.id);
      if (t && b.focus) t.focus = b.focus;
    }
    if (s.asOf) DATA.asOf = s.asOf;
  }
  layoutBooks();
}
globalThis.__assettalesApply = applyLiveState;
function App() {
  const theme = useGrokTheme();
  FONT = theme.font.family;
  const cvRef = useRef(null);
  const camRef = useRef({
    ...PRESETS["Full HQ"],
    yaw: PRESETS["Full HQ"].yaw + 1.1,
    dist: 66,
    pitch: 1.1
  });
  const goalRef = useRef({
    ...PRESETS["Full HQ"]
  });
  const envRef = useRef({
    t: 0,
    mood: 0,
    sel: null,
    hov: null,
    flow: true
  });
  const autoRef = useRef(false);
  const hitsRef = useRef([]);
  const [sel, setSel] = useState(null);
  const [tip, setTip] = useState(null);
  const [auto, setAuto] = useState(false);
  const [tour, setTour] = useState(false);
  const [flow, setFlow] = useState(true);
  const [mood, setMood] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const [feed, setFeed] = useState(true);
  const [q, setQ] = useState("");
  const [preset, setPreset] = useState("Full HQ");
  const [now, setNow] = useState(Date.now());
  const [menu, setMenu] = useState(false);
  const [mfeed, setMfeed] = useState(false);
  const postedCount = DATA.posted.length,
    waitingCount = DATA.waiting.length,
    botCount = DATA.bots.length,
    apprCount = DATA.approvals.length;
  const nx = nextSlot(now);
  NEXT_TITLE = nx.title;
  NEXT_TXT = nx.label.toUpperCase() + " \u00B7 " + nx.title.toUpperCase() + " \u00B7 IN " + fmtCd(nx.at - now).toUpperCase();
  const nearYaw = target => {
    const cur = goalRef.current.yaw;
    return target + 2 * Math.PI * Math.round((cur - target) / (2 * Math.PI));
  };
  const goPreset = useCallback(name => {
    const p = PRESETS[name];
    goalRef.current = {
      ...p,
      yaw: nearYaw(p.yaw)
    };
    setPreset(name);
  }, []);
  const select = useCallback((id, fly) => {
    setSel(id);
    if (id && window.matchMedia && window.matchMedia("(max-width: 768px), (max-height: 520px)").matches) setDrawer(false);
    envRef.current.sel = id;
    if (id && fly) {
      const f = FOCUS[id] ?? [0, 1, 0];
      const g = goalRef.current;
      let yaw = (g.yaw % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
      yaw = Math.max(-0.6, Math.min(0.6, yaw));
      const pitch = id.startsWith("p:") ? 0.2 : id.startsWith("w:") ? 0.8 : 0.5;
      const dist = id.startsWith("p:") ? 5.5 : id.startsWith("w:") ? 5.5 : 7;
      goalRef.current = {
        yaw: nearYaw(id.startsWith("p:") ? 0 : yaw),
        pitch,
        dist,
        tx: f[0],
        ty: f[1],
        tz: f[2]
      };
      setPreset("");
    }
  }, []);
  useEffect(() => {
    envRef.current.mood = mood;
  }, [mood]);
  useEffect(() => {
    envRef.current.flow = flow;
  }, [flow]);
  useEffect(() => {
    autoRef.current = auto;
  }, [auto]);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const slotRef = useRef(0);
  useEffect(() => {
    if (slotRef.current === 0) {
      slotRef.current = nx.at;
      return;
    }
    if (nx.at !== slotRef.current) {
      if (now >= slotRef.current - 1500) launchReq = true;
      slotRef.current = nx.at;
    }
  }, [now]);
  useEffect(() => {
    if (!tour) return;
    let i = 0;
    goPreset(TOUR[0]);
    const id = setInterval(() => {
      i = (i + 1) % TOUR.length;
      goPreset(TOUR[i]);
    }, 5200);
    return () => clearInterval(id);
  }, [tour, goPreset]);
  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let W = 800,
      H = 600,
      dpr = 1;
    const resize = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      W = Math.max(200, r.width);
      H = Math.max(200, r.height);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    };
    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(cv);
    let drag = null;
    let lastTip = "";
    const local = ev => {
      const r = cv.getBoundingClientRect();
      return [ev.clientX - r.left, ev.clientY - r.top];
    };
    const pts = new Map();
    let pinch = null;
    let pinched = false;
    const rebase = () => {
      const p = pts.values().next().value;
      drag = p ? {
        x: p.x,
        y: p.y,
        yaw: goalRef.current.yaw,
        pitch: goalRef.current.pitch,
        moved: true
      } : null;
    };
    const span = () => {
      const it = pts.values();
      const a = it.next().value,
        b = it.next().value;
      return {
        d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
        mx: (a.x + b.x) / 2,
        my: (a.y + b.y) / 2
      };
    };
    const down = ev => {
      const [x, y] = local(ev);
      pts.set(ev.pointerId, {
        x,
        y
      });
      try {
        cv.setPointerCapture(ev.pointerId);
      } catch (err) {/* ignore */}
      if (pts.size === 1) {
        pinched = false;
        drag = {
          x,
          y,
          yaw: goalRef.current.yaw,
          pitch: goalRef.current.pitch,
          moved: false
        };
      } else if (pts.size === 2) {
        const s = span();
        pinch = {
          d: s.d,
          dist: goalRef.current.dist
        };
        pinched = true;
        drag = null;
        setTour(false);
        envRef.current.hov = null;
        setTip(null);
      }
    };
    const move = ev => {
      const [x, y] = local(ev);
      if (pts.has(ev.pointerId)) pts.set(ev.pointerId, {
        x,
        y
      });
      if (pinch && pts.size >= 2) {
        const s = span();
        const g = goalRef.current;
        g.dist = Math.max(3.5, Math.min(80, pinch.dist * (pinch.d / s.d)));
        return;
      }
      if (drag && pts.size <= 1) {
        const dx = x - drag.x,
          dy = y - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 5 && !drag.moved) {
          drag.moved = true;
          setTour(false);
        }
        if (drag.moved) {
          goalRef.current.yaw = drag.yaw - dx * 0.008;
          goalRef.current.pitch = Math.max(0.05, Math.min(1.4, drag.pitch + dy * 0.006));
          cv.style.cursor = "grabbing";
        }
        return;
      }
      if (ev.pointerType === "touch") return;
      const id = pick(hitsRef.current, x, y);
      envRef.current.hov = id;
      cv.style.cursor = id ? "pointer" : "grab";
      const key = id ? id + Math.round(x / 6) + "," + Math.round(y / 6) : "";
      if (key !== lastTip) {
        lastTip = key;
        setTip(id ? {
          id,
          x,
          y
        } : null);
      }
    };
    const up = ev => {
      const [x, y] = local(ev);
      const wasPinch = pinched;
      pts.delete(ev.pointerId);
      if (pinch) {
        if (pts.size >= 2) {
          const s = span();
          pinch = {
            d: s.d,
            dist: goalRef.current.dist
          };
        } else {
          pinch = null;
          rebase();
        }
        cv.style.cursor = "grab";
        return;
      }
      if (pts.size > 0) return;
      if (drag && !drag.moved && !wasPinch && ev.type !== "pointercancel") {
        const id = pick(hitsRef.current, x, y);
        select(id, id !== null);
      }
      drag = null;
      pinched = false;
      cv.style.cursor = "grab";
    };
    const touchGuard = ev => {
      if (ev.touches && ev.touches.length >= 2 && ev.cancelable) ev.preventDefault();
    };
    const leave = () => {
      envRef.current.hov = null;
      lastTip = "";
      setTip(null);
    };
    const wheel = ev => {
      ev.preventDefault();
      const g = goalRef.current;
      g.dist = Math.max(3.5, Math.min(80, g.dist * Math.exp(ev.deltaY * 0.0012)));
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointerleave", leave);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("touchstart", touchGuard, {
      passive: false
    });
    cv.addEventListener("touchmove", touchGuard, {
      passive: false
    });
    cv.addEventListener("wheel", wheel, {
      passive: false
    });
    let last = performance.now();
    let raf = 0;
    const loop = nowT => {
      const raw = Math.max(0, (nowT - last) / 1000);
      last = nowT;
      const dt = Math.min(0.1, raw);
      const e = envRef.current;
      e.t += Math.min(0.25, raw);
      sim(dt, e.t);
      const g = goalRef.current,
        c = camRef.current;
      if (autoRef.current) {
        const dy = dt * 0.15;
        g.yaw += dy;
        c.yaw += dy;
      }
      const k = 1 - Math.exp(-dt * 3);
      c.yaw += (g.yaw - c.yaw) * k;
      c.pitch += (g.pitch - c.pitch) * k;
      c.dist += (g.dist - c.dist) * k;
      c.tx += (g.tx - c.tx) * k;
      c.ty += (g.ty - c.ty) * k;
      c.tz += (g.tz - c.tz) * k;
      render(ctx, W, H, dpr, c, e, hitsRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointerleave", leave);
      cv.removeEventListener("pointercancel", up);
      cv.removeEventListener("touchstart", touchGuard);
      cv.removeEventListener("touchmove", touchGuard);
      cv.removeEventListener("wheel", wheel);
    };
  }, [select]);
  const zoom = f => {
    const g = goalRef.current;
    g.dist = Math.max(3.5, Math.min(80, g.dist * f));
  };
  const btn = active => ({
    background: active ? theme.fill.primary : theme.fill.secondary,
    color: active ? theme.text.onPrimary : theme.text.primary,
    border: "none",
    borderRadius: 8,
    padding: "6px 10px",
    fontSize: 13,
    fontFamily: theme.font.family,
    cursor: "pointer",
    whiteSpace: "nowrap"
  });
  const amber = {
    background: "#F2B33D",
    color: "#2B1D05",
    border: "none",
    borderRadius: 999,
    padding: "5px 12px",
    fontSize: 13,
    fontWeight: 700,
    fontFamily: theme.font.family,
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
  const panel = {
    position: "absolute",
    background: theme.bg.elevated,
    color: theme.text.primary,
    border: "1px solid " + theme.border.default,
    borderRadius: 12,
    fontFamily: theme.font.family
  };
  const ql = q.trim().toLowerCase();
  const match = s => !ql || s.toLowerCase().includes(ql);
  const swatch = col => ({
    display: "inline-block",
    width: 10,
    height: 10,
    borderRadius: 3,
    background: rgba(col, 1),
    marginRight: 8,
    flex: "none"
  });
  const linkStyle = {
    color: theme.text.accent,
    textDecoration: "none",
    fontSize: 13
  };
  const sep = " \u00B7 ";
  const card = useMemo(() => {
    if (!sel) return null;
    if (sel === "approvals") return {
      kicker: "CEO desk" + sep + "Approval Inbox Tray",
      title: "Waiting for You (" + apprCount + ")",
      body: "Open items that need Shloime\u2019s decision.",
      rows: [],
      links: [],
      items: DATA.approvals,
      done: DATA.completedToday
    };
    if (sel.startsWith("p:")) {
      const p = DATA.posted.find(x => "p:" + x.slug === sel);
      if (!p) return null;
      return {
        kicker: "Posted" + sep + "on the Library bookcase",
        title: p.title,
        body: p.summary,
        rows: [],
        items: [],
        done: [],
        links: [{
          t: "Watch on YouTube",
          u: "https://www.youtube.com/watch?v=" + p.yt
        }, {
          t: "Read the story",
          u: "https://assettales.github.io/stories/" + p.slug + "/"
        }].concat(p.books.map(b => ({
          t: "Book: " + b.t,
          u: b.u
        })))
      };
    }
    if (sel.startsWith("w:")) {
      const w = DATA.waiting.find(x => "w:" + x.id === sel);
      if (!w) return null;
      const rows = [["Stage", w.stage], ["Slot", w.slot]];
      if (w.series) rows.push(["Series", w.series]);
      const where = w.place === "table" ? "on the Editorial Table" : w.place === "studio" ? "on 2a Video Maker\u2019s desk" : w.place === "poster" ? "on 3 Poster & Captions\u2019 desk" : "on 1 Research & Script\u2019s desk";
      return {
        kicker: "Waiting" + sep + where,
        title: w.title,
        body: w.next,
        rows,
        items: [],
        done: [],
        links: w.link ? [{
          t: "Open on YouTube",
          u: w.link
        }] : []
      };
    }
    const b = DATA.bots.find(x => "b:" + x.id === sel);
    if (!b) return null;
    return {
      kicker: b.room,
      title: b.name,
      body: b.role,
      rows: [["Now", b.focus]],
      links: [],
      done: [],
      items: []
    };
  }, [sel]);
  const groups = [{
    h: "Waiting for Shloime (" + apprCount + ")",
    items: [{
      id: "approvals",
      label: "Approval Inbox Tray",
      col: [242, 179, 61]
    }]
  }, {
    h: "On the shelves (" + postedCount + ")",
    items: SHELF.map(b => ({
      id: b.id,
      label: nameOf(b.id),
      col: b.col
    }))
  }, {
    h: "Waiting in the offices (" + waitingCount + ")",
    items: TB.map(b => ({
      id: b.id,
      label: b.w.title + sep + b.w.stage,
      col: b.col
    }))
  }, {
    h: "Team (" + botCount + ")",
    items: DATA.bots.map(b => ({
      id: "b:" + b.id,
      label: b.name,
      col: b.col
    }))
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "hq-app" + (menu ? " hq-menu-open" : "") + (mfeed ? " hq-mfeed" : ""),
    style: {
      display: "flex",
      flexDirection: "column",
      height: "calc(100vh - 8px)",
      minHeight: 600,
      background: theme.bg.base,
      color: theme.text.primary,
      fontFamily: theme.font.family
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hq-head",
    style: {
      padding: "10px 12px 8px",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      borderBottom: "1px solid " + theme.border.default
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "6px 14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700
    }
  }, "AssetTales HQ \u00B7 Manhattan"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: theme.text.secondary
    }
  }, postedCount + " Posted" + sep + waitingCount + " Waiting" + sep + apprCount + " Need Approval" + sep + botCount + " Bots" + sep + "Next post in " + fmtCd(nx.at - now) + " (" + nx.title + ", " + nx.label + " Israel time)"), /*#__PURE__*/React.createElement("button", {
    style: amber,
    onClick: () => select("approvals", true)
  }, "Waiting for You (" + apprCount + ")")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, Object.keys(PRESETS).map(n => /*#__PURE__*/React.createElement("button", {
    key: n,
    style: btn(preset === n),
    onClick: () => {
      setTour(false);
      goPreset(n);
    }
  }, n))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: btn(tour),
    onClick: () => setTour(!tour)
  }, "Auto-Tour"), /*#__PURE__*/React.createElement("button", {
    style: btn(auto),
    onClick: () => setAuto(!auto)
  }, "Auto-Orbit"), /*#__PURE__*/React.createElement("button", {
    style: btn(flow),
    onClick: () => setFlow(!flow)
  }, "Pipeline Flow"), /*#__PURE__*/React.createElement("button", {
    style: btn(false),
    onClick: () => {
      launchReq = true;
    }
  }, "Launch Post"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6
    }
  }), MOODS.map((m, i) => /*#__PURE__*/React.createElement("button", {
    key: m,
    style: btn(mood === i),
    onClick: () => setMood(i)
  }, m)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6
    }
  }), /*#__PURE__*/React.createElement("button", {
    style: btn(drawer),
    onClick: () => setDrawer(!drawer)
  }, "Find"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: theme.text.tertiary
    }
  }, "Drag to orbit" + sep + "scroll to zoom" + sep + "click any book, bot or the tray" + sep + "data as of " + DATA.asOf))), /*#__PURE__*/React.createElement("div", {
    className: "hq-stage",
    style: {
      position: "relative",
      flex: 1,
      minHeight: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: cvRef,
    style: {
      width: "100%",
      height: "100%",
      display: "block",
      cursor: "grab",
      touchAction: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "hq-zoom",
    style: {
      position: "absolute",
      right: 12,
      top: 12,
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: btn(false),
    onClick: () => zoom(0.8)
  }, "+"), /*#__PURE__*/React.createElement("button", {
    style: btn(false),
    onClick: () => zoom(1.25)
  }, "\u2212")), !drawer ? /*#__PURE__*/React.createElement("div", {
    className: "hq-feed",
    style: {
      ...panel,
      left: 12,
      bottom: 12,
      width: 300,
      maxWidth: "calc(100% - 24px)",
      padding: feed ? "8px 10px 10px" : "6px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700
    }
  }, "Live HQ Activity", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: theme.text.tertiary
    }
  }, " \u00B7 animation")), /*#__PURE__*/React.createElement("button", {
    style: {
      ...btn(false),
      padding: "2px 8px",
      fontSize: 12
    },
    onClick: () => setFeed(!feed)
  }, feed ? "Hide" : "Show")), feed ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      maxHeight: 150,
      overflowY: "auto"
    }
  }, TICKS.slice(0, 7).map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t.at + ":" + i,
    style: {
      fontSize: 12,
      lineHeight: "16px",
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: theme.text.tertiary,
      flex: "none"
    }
  }, ilClock(t.at)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: i === 0 ? theme.text.primary : theme.text.secondary
    }
  }, t.s))), TICKS.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: theme.text.secondary
    }
  }, "The team is getting settled\u2026") : null) : null) : null, tip && !sel ? /*#__PURE__*/React.createElement("div", {
    style: {
      ...panel,
      left: tip.x + 14,
      top: tip.y + 14,
      padding: "4px 8px",
      fontSize: 12,
      pointerEvents: "none",
      maxWidth: 280
    }
  }, nameOf(tip.id)) : null, drawer ? /*#__PURE__*/React.createElement("div", {
    className: "hq-find",
    style: {
      ...panel,
      left: 12,
      top: 12,
      bottom: 12,
      width: 270,
      maxWidth: "calc(100% - 24px)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 10,
      borderBottom: "1px solid " + theme.border.default
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: q,
    placeholder: "Search books and bots",
    onChange: ev => setQ(ev.target.value),
    style: {
      width: "100%",
      boxSizing: "border-box",
      padding: "6px 8px",
      borderRadius: 8,
      border: "1px solid " + theme.border.default,
      background: theme.fill.secondary,
      color: theme.text.primary,
      fontSize: 13,
      fontFamily: theme.font.family
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "hq-find-x",
    "aria-label": "Close search",
    onClick: () => setDrawer(false)
  }, "\u00D7")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: "auto",
      padding: "6px 4px 10px"
    }
  }, groups.map(grp => {
    const items = grp.items.filter(it => match(it.label));
    if (!items.length) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: grp.h
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        color: theme.text.tertiary,
        padding: "8px 8px 4px",
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, grp.h), items.map(it => /*#__PURE__*/React.createElement("div", {
      key: it.id,
      onClick: () => select(it.id, true),
      style: {
        display: "flex",
        alignItems: "center",
        padding: "5px 8px",
        borderRadius: 8,
        cursor: "pointer",
        fontSize: 13,
        background: sel === it.id ? theme.fill.secondary : "transparent"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: swatch(it.col)
    }), /*#__PURE__*/React.createElement("span", null, it.label))));
  }))) : null, card ? /*#__PURE__*/React.createElement("div", {
    className: "hq-card",
    style: {
      ...panel,
      right: 12,
      bottom: 12,
      width: 350,
      maxWidth: "calc(100% - 24px)",
      maxHeight: "calc(100% - 80px)",
      overflowY: "auto",
      padding: 14,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: theme.text.secondary
    }
  }, card.kicker), /*#__PURE__*/React.createElement("button", {
    style: {
      ...btn(false),
      padding: "2px 8px"
    },
    onClick: () => select(null, false)
  }, "Close")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      lineHeight: "21px"
    }
  }, card.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: theme.text.secondary,
      lineHeight: "18px"
    }
  }, card.body), card.items.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: a.title,
    style: {
      borderTop: "1px solid " + theme.border.default,
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, i + 1 + ". " + a.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: theme.text.secondary,
      lineHeight: "18px",
      marginTop: 2
    }
  }, a.detail))), card.done.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid " + theme.border.default,
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: theme.text.secondary
    }
  }, "Completed Today"), card.done.map(d => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      fontSize: 13,
      lineHeight: "18px",
      marginTop: 2
    }
  }, "\u2713 " + d))) : null, card.rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r[0],
    style: {
      fontSize: 13,
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: theme.text.tertiary,
      minWidth: 48
    }
  }, r[0]), /*#__PURE__*/React.createElement("span", null, r[1]))), card.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.u,
    href: l.u,
    target: "_blank",
    rel: "noopener noreferrer",
    style: linkStyle
  }, l.t + " \u2192"))) : null
, /*#__PURE__*/React.createElement("div", {
  className: "hq-mbar"
}, /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mpill",
  "aria-label": "Open controls menu",
  "aria-expanded": menu ? "true" : "false",
  onClick: () => setMenu(true)
}, "\u2630")), menu ? /*#__PURE__*/React.createElement("div", {
  className: "hq-msheet",
  role: "dialog",
  "aria-label": "HQ controls"
}, /*#__PURE__*/React.createElement("div", {
  className: "hq-msheet-h"
}, /*#__PURE__*/React.createElement("strong", null, "AssetTales HQ \u00B7 Controls"), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mx",
  "aria-label": "Close controls",
  onClick: () => setMenu(false)
}, "\u00D7")), /*#__PURE__*/React.createElement("div", {
  className: "hq-msheet-b"
}, /*#__PURE__*/React.createElement("div", {
  className: "hq-mstats"
}, postedCount + " Posted" + sep + waitingCount + " Waiting" + sep + apprCount + " Need Approval" + sep + botCount + " Bots", /*#__PURE__*/React.createElement("br", null), "Next post in " + fmtCd(nx.at - now) + " (" + nx.title + ", " + nx.label + " Israel time)"), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow hq-mamber",
  onClick: () => {
    setMenu(false);
    select("approvals", true);
  }
}, "Waiting for You (" + apprCount + ")"), /*#__PURE__*/React.createElement("div", {
  className: "hq-mlabel"
}, "Camera views"), /*#__PURE__*/React.createElement("div", {
  className: "hq-mgrid"
}, Object.keys(PRESETS).map(n => /*#__PURE__*/React.createElement("button", {
  type: "button",
  key: n,
  className: "hq-mrow" + (preset === n ? " on" : ""),
  onClick: () => {
    setTour(false);
    goPreset(n);
    setMenu(false);
  }
}, n))), /*#__PURE__*/React.createElement("div", {
  className: "hq-mlabel"
}, "Animation"), /*#__PURE__*/React.createElement("div", {
  className: "hq-mgrid"
}, /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow" + (tour ? " on" : ""),
  onClick: () => setTour(!tour)
}, "Auto-Tour" + (tour ? " \u2713" : "")), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow" + (auto ? " on" : ""),
  onClick: () => setAuto(!auto)
}, "Auto-Orbit" + (auto ? " \u2713" : "")), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow" + (flow ? " on" : ""),
  onClick: () => setFlow(!flow)
}, "Pipeline Flow" + (flow ? " \u2713" : "")), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow",
  onClick: () => {
    launchReq = true;
    setMenu(false);
  }
}, "Launch Post"), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow" + (mfeed ? " on" : ""),
  onClick: () => {
    setMfeed(!mfeed);
    setMenu(false);
  }
}, mfeed ? "Hide Live Activity" : "Show Live Activity")), /*#__PURE__*/React.createElement("div", {
  className: "hq-mlabel"
}, "Lighting"), /*#__PURE__*/React.createElement("div", {
  className: "hq-mgrid"
}, MOODS.map((m, i) => /*#__PURE__*/React.createElement("button", {
  type: "button",
  key: m,
  className: "hq-mrow" + (mood === i ? " on" : ""),
  onClick: () => setMood(i)
}, m))), /*#__PURE__*/React.createElement("div", {
  className: "hq-mlabel"
}, "Find & pages"), /*#__PURE__*/React.createElement("div", {
  className: "hq-mgrid"
}, /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow",
  onClick: () => {
    setMenu(false);
    setDrawer(true);
  }
}, "Find books & bots"), /*#__PURE__*/React.createElement("a", {
  className: "hq-mrow",
  href: "/dashboard/control.html"
}, "Control Room"), /*#__PURE__*/React.createElement("a", {
  className: "hq-mrow",
  href: "/dashboard/classic.html?classic=1"
}, "Classic view"), /*#__PURE__*/React.createElement("button", {
  type: "button",
  className: "hq-mrow",
  onClick: () => {
    var b = document.getElementById("hqout");
    if (b) b.click();
  }
}, "Sign out")), /*#__PURE__*/React.createElement("div", {
  className: "hq-mstats"
}, "Drag to orbit" + sep + "pinch or use + / \u2212 to zoom" + sep + "tap any book, bot or the tray" + sep + "data as of " + DATA.asOf))) : null));
}
window.__assettalesRoot = ReactDOM.createRoot(document.getElementById("root")); window.__assettalesApp = App; window.__assettalesRoot.render(React.createElement(App));