const ESPN_SCOREBOARD_URL =
  "https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard?dates=20260611-20260627&limit=200";

const TEAMS = {
  MEX: { name: "멕시코", rank: 15 },
  RSA: { name: "남아공", rank: 61 },
  KOR: { name: "대한민국", rank: 22 },
  CZE: { name: "체코", rank: 44 },
  SUI: { name: "스위스", rank: 20 },
  CAN: { name: "캐나다", rank: 28 },
  BIH: { name: "보스니아 헤르체고비나", rank: 65 },
  QAT: { name: "카타르", rank: 53 },
  BRA: { name: "브라질", rank: 5 },
  MAR: { name: "모로코", rank: 12 },
  SCO: { name: "스코틀랜드", rank: 45 },
  HAI: { name: "아이티", rank: 82 },
  USA: { name: "미국", rank: 14 },
  AUS: { name: "호주", rank: 27 },
  PAR: { name: "파라과이", rank: 39 },
  TUR: { name: "튀르키예", rank: 26 },
  GER: { name: "독일", rank: 9 },
  CIV: { name: "코트디부아르", rank: 41 },
  ECU: { name: "에콰도르", rank: 24 },
  CUW: { name: "퀴라소", rank: 86 },
  NED: { name: "네덜란드", rank: 7 },
  JPN: { name: "일본", rank: 18 },
  SWE: { name: "스웨덴", rank: 31 },
  TUN: { name: "튀니지", rank: 43 },
  BEL: { name: "벨기에", rank: 6 },
  EGY: { name: "이집트", rank: 33 },
  IRN: { name: "이란", rank: 21 },
  NZL: { name: "뉴질랜드", rank: 89 },
  ESP: { name: "스페인", rank: 1 },
  URU: { name: "우루과이", rank: 16 },
  CPV: { name: "카보베르데", rank: 68 },
  KSA: { name: "사우디", rank: 60 },
  FRA: { name: "프랑스", rank: 3 },
  NOR: { name: "노르웨이", rank: 29 },
  SEN: { name: "세네갈", rank: 19 },
  IRQ: { name: "이라크", rank: 58 },
  ARG: { name: "아르헨티나", rank: 2 },
  ALG: { name: "알제리", rank: 36 },
  AUT: { name: "오스트리아", rank: 25 },
  JOR: { name: "요르단", rank: 64 },
  COL: { name: "콜롬비아", rank: 11 },
  POR: { name: "포르투갈", rank: 4 },
  COD: { name: "DR콩고", rank: 55 },
  UZB: { name: "우즈베키스탄", rank: 57 },
  ENG: { name: "잉글랜드", rank: 8 },
  GHA: { name: "가나", rank: 52 },
  CRO: { name: "크로아티아", rank: 13 },
  PAN: { name: "파나마", rank: 35 },
};

const GROUP_TEAMS = {
  A: ["MEX", "RSA", "KOR", "CZE"],
  B: ["SUI", "CAN", "BIH", "QAT"],
  C: ["BRA", "MAR", "SCO", "HAI"],
  D: ["USA", "PAR", "TUR", "AUS"],
  E: ["GER", "CIV", "ECU", "CUW"],
  F: ["NED", "JPN", "SWE", "TUN"],
  G: ["BEL", "EGY", "IRN", "NZL"],
  H: ["ESP", "URU", "CPV", "KSA"],
  I: ["FRA", "SEN", "IRQ", "NOR"],
  J: ["ARG", "ALG", "AUT", "JOR"],
  K: ["COL", "POR", "COD", "UZB"],
  L: ["ENG", "GHA", "CRO", "PAN"],
};

const TEAM_TO_GROUP = Object.fromEntries(
  Object.entries(GROUP_TEAMS).flatMap(([group, teams]) =>
    teams.map((team) => [team, group]),
  ),
);

const KEY_GROUPS = ["E", "I", "K", "D", "J", "L", "F", "G", "H"];

const WATCH_COPY = {
  D: "호주 승리 또는 파라과이 2골 차 이상 승리가 좋습니다.",
  E: "에콰도르와 퀴라소가 둘 다 이기지 못하면 좋습니다.",
  F: "일본이 스웨덴을 2골 차 이상으로 잡아야 깔끔합니다.",
  G: "이집트가 이란을 이기면 3위가 낮아질 가능성이 큽니다.",
  H: "스페인 승리와 사우디 승리가 같이 필요합니다.",
  I: "세네갈이 이라크를 크게 이기지 않으면 유리합니다.",
  J: "오스트리아가 알제리를 이기면 보험이 됩니다.",
  K: "DR콩고가 우즈베키스탄에 이기지 못하면 매우 좋습니다.",
  L: "가나가 크로아티아를 잡으면 크로아티아가 내려갈 수 있습니다.",
};

const FALLBACK_MATCHES = [
  ["A", "2026-06-11T19:00Z", "MEX", "RSA", 2, 0, "final"],
  ["A", "2026-06-12T01:00Z", "KOR", "CZE", 2, 1, "final"],
  ["A", "2026-06-18T20:00Z", "CZE", "RSA", 1, 1, "final"],
  ["A", "2026-06-19T02:00Z", "MEX", "KOR", 1, 0, "final"],
  ["A", "2026-06-24T20:00Z", "RSA", "KOR", 1, 0, "final"],
  ["A", "2026-06-24T20:00Z", "MEX", "CZE", 3, 0, "final"],
  ["B", "2026-06-12T19:00Z", "CAN", "BIH", 1, 1, "final"],
  ["B", "2026-06-13T01:00Z", "QAT", "SUI", 1, 1, "final"],
  ["B", "2026-06-18T22:00Z", "SUI", "BIH", 4, 1, "final"],
  ["B", "2026-06-19T01:00Z", "CAN", "QAT", 6, 0, "final"],
  ["B", "2026-06-24T22:00Z", "SUI", "CAN", 2, 1, "final"],
  ["B", "2026-06-24T22:00Z", "BIH", "QAT", 3, 1, "final"],
  ["C", "2026-06-13T18:00Z", "BRA", "MAR", 1, 1, "final"],
  ["C", "2026-06-13T22:00Z", "SCO", "HAI", 1, 0, "final"],
  ["C", "2026-06-19T18:00Z", "MAR", "SCO", 1, 0, "final"],
  ["C", "2026-06-19T22:00Z", "BRA", "HAI", 3, 0, "final"],
  ["C", "2026-06-25T02:00Z", "MAR", "HAI", 4, 2, "final"],
  ["C", "2026-06-25T02:00Z", "BRA", "SCO", 3, 0, "final"],
  ["D", "2026-06-13T19:00Z", "USA", "PAR", 4, 1, "final"],
  ["D", "2026-06-13T23:00Z", "AUS", "TUR", 2, 0, "final"],
  ["D", "2026-06-19T19:00Z", "USA", "AUS", 2, 0, "final"],
  ["D", "2026-06-19T23:00Z", "PAR", "TUR", 1, 0, "final"],
  ["D", "2026-06-25T22:00Z", "PAR", "AUS", 0, 0, "scheduled"],
  ["D", "2026-06-25T22:00Z", "TUR", "USA", 0, 0, "scheduled"],
  ["E", "2026-06-14T19:00Z", "GER", "CUW", 7, 1, "final"],
  ["E", "2026-06-14T23:00Z", "CIV", "ECU", 1, 0, "final"],
  ["E", "2026-06-20T18:00Z", "GER", "CIV", 2, 1, "final"],
  ["E", "2026-06-20T22:00Z", "ECU", "CUW", 0, 0, "final"],
  ["E", "2026-06-25T20:00Z", "CUW", "CIV", 0, 0, "scheduled"],
  ["E", "2026-06-25T20:00Z", "ECU", "GER", 0, 0, "scheduled"],
  ["F", "2026-06-14T20:00Z", "NED", "JPN", 2, 2, "final"],
  ["F", "2026-06-15T00:00Z", "SWE", "TUN", 5, 1, "final"],
  ["F", "2026-06-20T20:00Z", "NED", "SWE", 5, 1, "final"],
  ["F", "2026-06-21T00:00Z", "TUN", "JPN", 0, 4, "final"],
  ["F", "2026-06-25T21:00Z", "JPN", "SWE", 0, 0, "scheduled"],
  ["F", "2026-06-25T21:00Z", "TUN", "NED", 0, 0, "scheduled"],
  ["G", "2026-06-15T19:00Z", "BEL", "EGY", 1, 1, "final"],
  ["G", "2026-06-15T23:00Z", "IRN", "NZL", 2, 2, "final"],
  ["G", "2026-06-21T19:00Z", "BEL", "IRN", 0, 0, "final"],
  ["G", "2026-06-21T23:00Z", "NZL", "EGY", 1, 3, "final"],
  ["G", "2026-06-26T22:00Z", "EGY", "IRN", 0, 0, "scheduled"],
  ["G", "2026-06-26T22:00Z", "NZL", "BEL", 0, 0, "scheduled"],
  ["H", "2026-06-15T20:00Z", "ESP", "CPV", 0, 0, "final"],
  ["H", "2026-06-16T00:00Z", "KSA", "URU", 1, 1, "final"],
  ["H", "2026-06-21T20:00Z", "ESP", "KSA", 4, 0, "final"],
  ["H", "2026-06-22T00:00Z", "URU", "CPV", 2, 2, "final"],
  ["H", "2026-06-26T20:00Z", "CPV", "KSA", 0, 0, "scheduled"],
  ["H", "2026-06-26T20:00Z", "URU", "ESP", 0, 0, "scheduled"],
  ["I", "2026-06-16T19:00Z", "FRA", "SEN", 3, 1, "final"],
  ["I", "2026-06-16T23:00Z", "NOR", "IRQ", 4, 1, "final"],
  ["I", "2026-06-22T19:00Z", "FRA", "IRQ", 3, 0, "final"],
  ["I", "2026-06-22T23:00Z", "NOR", "SEN", 3, 2, "final"],
  ["I", "2026-06-26T18:00Z", "SEN", "IRQ", 0, 0, "scheduled"],
  ["I", "2026-06-26T18:00Z", "NOR", "FRA", 0, 0, "scheduled"],
  ["J", "2026-06-16T20:00Z", "ARG", "ALG", 3, 0, "final"],
  ["J", "2026-06-17T00:00Z", "AUT", "JOR", 3, 1, "final"],
  ["J", "2026-06-22T20:00Z", "ARG", "AUT", 2, 0, "final"],
  ["J", "2026-06-23T00:00Z", "ALG", "JOR", 2, 1, "final"],
  ["J", "2026-06-27T21:00Z", "ALG", "AUT", 0, 0, "scheduled"],
  ["J", "2026-06-27T21:00Z", "JOR", "ARG", 0, 0, "scheduled"],
  ["K", "2026-06-17T19:00Z", "POR", "COD", 1, 1, "final"],
  ["K", "2026-06-17T23:00Z", "COL", "UZB", 3, 1, "final"],
  ["K", "2026-06-23T19:00Z", "POR", "UZB", 5, 0, "final"],
  ["K", "2026-06-23T23:00Z", "COL", "COD", 1, 0, "final"],
  ["K", "2026-06-27T19:00Z", "COD", "UZB", 0, 0, "scheduled"],
  ["K", "2026-06-27T19:00Z", "COL", "POR", 0, 0, "scheduled"],
  ["L", "2026-06-17T20:00Z", "ENG", "CRO", 4, 2, "final"],
  ["L", "2026-06-18T00:00Z", "GHA", "PAN", 1, 0, "final"],
  ["L", "2026-06-23T20:00Z", "ENG", "GHA", 0, 0, "final"],
  ["L", "2026-06-24T00:00Z", "CRO", "PAN", 1, 0, "final"],
  ["L", "2026-06-27T17:00Z", "CRO", "GHA", 0, 0, "scheduled"],
  ["L", "2026-06-27T17:00Z", "PAN", "ENG", 0, 0, "scheduled"],
].map(([group, date, home, away, homeGoals, awayGoals, status], index) =>
  makeMatch({ id: `seed-${index}`, group, date, home, away, homeGoals, awayGoals, status }),
);

const PRESETS = {
  survival: {
    "D-PAR-AUS": [0, 1],
    "D-TUR-USA": [0, 2],
    "E-CUW-CIV": [0, 1],
    "E-ECU-GER": [0, 2],
    "F-JPN-SWE": [2, 0],
    "F-TUN-NED": [0, 3],
    "G-EGY-IRN": [1, 0],
    "G-NZL-BEL": [0, 1],
    "H-CPV-KSA": [0, 1],
    "H-URU-ESP": [0, 2],
    "I-SEN-IRQ": [1, 1],
    "I-NOR-FRA": [1, 2],
    "J-ALG-AUT": [0, 1],
    "J-JOR-ARG": [0, 3],
    "K-COD-UZB": [1, 1],
    "K-COL-POR": [1, 1],
    "L-CRO-GHA": [0, 1],
    "L-PAN-ENG": [0, 2],
  },
  draws: {},
};

const R32 = [
  { no: 73, label: "6월 28일", a: ["runner", "A"], b: ["runner", "B"] },
  { no: 74, label: "6월 29일", a: ["winner", "E"], b: ["third", ["A", "B", "C", "D", "F"]] },
  { no: 75, label: "6월 29일", a: ["winner", "F"], b: ["runner", "C"] },
  { no: 76, label: "6월 29일", a: ["winner", "C"], b: ["runner", "F"] },
  { no: 77, label: "6월 30일", a: ["winner", "I"], b: ["third", ["C", "D", "F", "G", "H"]] },
  { no: 78, label: "6월 30일", a: ["runner", "E"], b: ["runner", "I"] },
  { no: 79, label: "6월 30일", a: ["winner", "A"], b: ["third", ["C", "E", "F", "H", "I"]] },
  { no: 80, label: "7월 1일", a: ["winner", "L"], b: ["third", ["E", "H", "I", "J", "K"]] },
  { no: 81, label: "7월 1일", a: ["winner", "D"], b: ["third", ["B", "E", "F", "I", "J"]] },
  { no: 82, label: "7월 1일", a: ["winner", "G"], b: ["third", ["A", "E", "H", "I", "J"]] },
  { no: 83, label: "7월 2일", a: ["runner", "K"], b: ["runner", "L"] },
  { no: 84, label: "7월 2일", a: ["winner", "H"], b: ["runner", "J"] },
  { no: 85, label: "7월 2일", a: ["winner", "B"], b: ["third", ["E", "F", "G", "I", "J"]] },
  { no: 86, label: "7월 3일", a: ["winner", "J"], b: ["runner", "H"] },
  { no: 87, label: "7월 3일", a: ["winner", "K"], b: ["third", ["D", "E", "I", "J", "L"]] },
  { no: 88, label: "7월 3일", a: ["runner", "D"], b: ["runner", "G"] },
];

let matches = [...FALLBACK_MATCHES];
let overrides = loadOverrides();
let predictionMode = loadPredictionMode();
let sourceState = {
  source: "seed",
  lastUpdated: null,
  error: null,
};

const syncTitle = document.querySelector("#syncTitle");
const syncMeta = document.querySelector("#syncMeta");
const liveDot = document.querySelector(".live-dot");
const refreshButton = document.querySelector("#refreshButton");
const statusCard = document.querySelector("#statusCard");
const statusTitle = document.querySelector("#statusTitle");
const statusCopy = document.querySelector("#statusCopy");
const meterFill = document.querySelector("#meterFill");
const belowCount = document.querySelector("#belowCount");
const rankRange = document.querySelector("#rankRange");
const tieCount = document.querySelector("#tieCount");
const openMatchCount = document.querySelector("#openMatchCount");
const floatingSummary = document.querySelector("#floatingSummary");
const floatingTitle = document.querySelector("#floatingTitle");
const floatingMeta = document.querySelector("#floatingMeta");
const priorityList = document.querySelector("#priorityList");
const matchList = document.querySelector("#matchList");
const thirdTable = document.querySelector("#thirdTable");
const koreaBracket = document.querySelector("#koreaBracket");
const bracketList = document.querySelector("#bracketList");

function makeMatch(input) {
  const key = `${input.group}-${input.home}-${input.away}`;
  return {
    id: input.id,
    key,
    group: input.group,
    date: input.date,
    home: input.home,
    away: input.away,
    homeGoals: Number(input.homeGoals) || 0,
    awayGoals: Number(input.awayGoals) || 0,
    status: input.status,
    statusText: input.statusText || statusText(input.status),
    liveClock: input.liveClock || "",
    odds: input.odds || null,
  };
}

function statusText(status) {
  if (status === "final") return "종료";
  if (status === "live") return "진행 중";
  return "예정";
}

function loadOverrides() {
  try {
    return JSON.parse(localStorage.getItem("kor32-overrides-v3")) || {};
  } catch {
    return {};
  }
}

function saveOverrides() {
  try {
    localStorage.setItem("kor32-overrides-v3", JSON.stringify(overrides));
  } catch {
    // This app works without local storage.
  }
}

function loadPredictionMode() {
  try {
    return localStorage.getItem("kor32-prediction-mode-v3") || "odds";
  } catch {
    return "odds";
  }
}

function savePredictionMode() {
  try {
    localStorage.setItem("kor32-prediction-mode-v3", predictionMode);
  } catch {
    // This app works without local storage.
  }
}

async function syncEspnScores(isManual = false) {
  setSyncing(isManual ? "수동 새로고침 중" : "ESPN 결과 확인 중");
  try {
    const response = await fetch(ESPN_SCOREBOARD_URL, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const nextMatches = (data.events || [])
      .map(mapEspnEvent)
      .filter(Boolean)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (nextMatches.length < 60) {
      throw new Error("받은 경기 수가 예상보다 적습니다");
    }

    matches = nextMatches;
    sourceState = {
      source: "espn",
      lastUpdated: new Date(),
      error: null,
    };
  } catch (error) {
    sourceState = {
      source: "seed",
      lastUpdated: new Date(),
      error,
    };
  }
  render();
}

function setSyncing(text) {
  syncTitle.textContent = text;
  syncMeta.textContent = "잠시만 기다려 주세요.";
  liveDot.classList.remove("is-live", "is-error");
}

function mapEspnEvent(event) {
  const competition = event.competitions?.[0];
  const competitors = competition?.competitors || [];
  const home = competitors.find((item) => item.homeAway === "home");
  const away = competitors.find((item) => item.homeAway === "away");
  if (!home || !away) return null;

  const homeCode = home.team.abbreviation;
  const awayCode = away.team.abbreviation;
  const group = TEAM_TO_GROUP[homeCode] || TEAM_TO_GROUP[awayCode];
  if (!group) return null;

  const type = event.status?.type || {};
  const status = type.completed ? "final" : type.state === "in" ? "live" : "scheduled";
  return makeMatch({
    id: event.id,
    group,
    date: event.date,
    home: homeCode,
    away: awayCode,
    homeGoals: Number(home.score),
    awayGoals: Number(away.score),
    status,
    statusText: status === "live" ? type.shortDetail || type.description || statusText(status) : statusText(status),
    liveClock: event.status?.displayClock || "",
    odds: parseOdds(competition.odds, homeCode, awayCode),
  });
}

function scenarioMatches() {
  return matches.map((match) => {
    if (match.status === "final") return match;
    const override = overrides[match.key];
    if (override) {
      return {
        ...match,
        homeGoals: override[0],
        awayGoals: override[1],
        projectionSource: "manual",
      };
    }
    if (match.status === "scheduled" && predictionMode === "odds" && match.odds?.score) {
      return {
        ...match,
        homeGoals: match.odds.score[0],
        awayGoals: match.odds.score[1],
        projectionSource: "odds",
      };
    }
    return {
      ...match,
      projectionSource: "current",
    };
  });
}

function parseOdds(oddsList, homeCode, awayCode) {
  const odds = oddsList?.[0];
  if (!odds) return null;

  const homeMl = readMoneyline(odds.homeTeamOdds?.moneyLine ?? odds.moneyline?.home?.close?.odds);
  const drawMl = readMoneyline(odds.drawOdds?.moneyLine ?? odds.moneyline?.draw?.close?.odds);
  const awayMl = readMoneyline(odds.awayTeamOdds?.moneyLine ?? odds.moneyline?.away?.close?.odds);
  if (![homeMl, drawMl, awayMl].every(Number.isFinite)) return null;

  const implied = {
    home: americanToProbability(homeMl),
    draw: americanToProbability(drawMl),
    away: americanToProbability(awayMl),
  };
  const totalProb = implied.home + implied.draw + implied.away;
  const probabilities = {
    home: implied.home / totalProb,
    draw: implied.draw / totalProb,
    away: implied.away / totalProb,
  };
  const outcome = Object.keys(probabilities).sort(
    (a, b) => probabilities[b] - probabilities[a],
  )[0];

  const overUnder = Number(odds.overUnder);
  const homeSpread = readSpread(odds.pointSpread?.home?.close?.line);
  const awaySpread = readSpread(odds.pointSpread?.away?.close?.line);
  const score = scoreFromOdds({ outcome, overUnder, homeSpread, awaySpread });
  const provider = odds.provider?.displayName || odds.provider?.name || "배당";

  return {
    provider,
    homeCode,
    awayCode,
    homeMl,
    drawMl,
    awayMl,
    probabilities,
    outcome,
    overUnder: Number.isFinite(overUnder) ? overUnder : null,
    homeSpread,
    awaySpread,
    score,
  };
}

function readMoneyline(value) {
  if (value === undefined || value === null) return NaN;
  if (typeof value === "number") return value;
  return Number(String(value).replace("+", ""));
}

function readSpread(value) {
  if (value === undefined || value === null) return null;
  const parsed = Number(String(value).replace("+", ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function americanToProbability(value) {
  if (value < 0) return -value / (-value + 100);
  return 100 / (value + 100);
}

function scoreFromOdds({ outcome, overUnder, homeSpread, awaySpread }) {
  if (outcome === "draw") {
    if (overUnder && overUnder >= 3.5) return [2, 2];
    return [1, 1];
  }

  const spread = outcome === "home" ? homeSpread : awaySpread;
  const marginLine = Math.abs(Number.isFinite(spread) ? spread : 0.5);
  let winnerGoals = 1;
  let loserGoals = 0;

  if (marginLine >= 2.5) {
    winnerGoals = overUnder && overUnder > 3.5 ? 4 : 3;
    loserGoals = overUnder && overUnder > 3.5 ? 1 : 0;
  } else if (marginLine >= 1.5) {
    winnerGoals = overUnder && overUnder >= 3.5 ? 3 : 2;
    loserGoals = overUnder && overUnder >= 3.5 ? 1 : 0;
  } else if (overUnder && overUnder >= 2.5) {
    winnerGoals = 2;
    loserGoals = 1;
  }

  return outcome === "home" ? [winnerGoals, loserGoals] : [loserGoals, winnerGoals];
}

function computeState(inputMatches) {
  const groups = {};
  for (const [group, teamIds] of Object.entries(GROUP_TEAMS)) {
    groups[group] = Object.fromEntries(teamIds.map((id) => [id, makeStat(group, id)]));
  }

  for (const match of inputMatches) {
    applyMatch(groups[match.group], match);
  }

  const standings = {};
  for (const group of Object.keys(groups)) {
    const groupMatches = inputMatches.filter((match) => match.group === group);
    standings[group] = rankGroup(Object.values(groups[group]), groupMatches);
  }

  const thirds = Object.keys(standings)
    .map((group) => ({ ...standings[group][2], group }))
    .sort(compareThirds);

  return { standings, thirds };
}

function makeStat(group, id) {
  return {
    id,
    group,
    name: TEAMS[id].name,
    rank: TEAMS[id].rank,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    pts: 0,
    fair: 0,
  };
}

function applyMatch(groupStats, match) {
  const home = groupStats[match.home];
  const away = groupStats[match.away];
  if (!home || !away) return;

  home.played += 1;
  away.played += 1;
  home.gf += match.homeGoals;
  home.ga += match.awayGoals;
  away.gf += match.awayGoals;
  away.ga += match.homeGoals;
  home.gd = home.gf - home.ga;
  away.gd = away.gf - away.ga;

  if (match.homeGoals > match.awayGoals) {
    home.won += 1;
    away.lost += 1;
    home.pts += 3;
  } else if (match.homeGoals < match.awayGoals) {
    away.won += 1;
    home.lost += 1;
    away.pts += 3;
  } else {
    home.drawn += 1;
    away.drawn += 1;
    home.pts += 1;
    away.pts += 1;
  }
}

function rankGroup(stats, groupMatches) {
  const byPoints = new Map();
  for (const stat of stats) {
    if (!byPoints.has(stat.pts)) byPoints.set(stat.pts, []);
    byPoints.get(stat.pts).push(stat);
  }

  return [...byPoints.keys()]
    .sort((a, b) => b - a)
    .flatMap((points) => resolveGroupTie(byPoints.get(points), groupMatches));
}

function resolveGroupTie(tied, groupMatches) {
  if (tied.length === 1) return tied;

  const ids = new Set(tied.map((item) => item.id));
  const mini = Object.fromEntries(tied.map((item) => [item.id, makeStat(item.group, item.id)]));

  for (const match of groupMatches) {
    if (ids.has(match.home) && ids.has(match.away)) {
      applyMatch(mini, match);
    }
  }

  return [...tied].sort((a, b) => {
    const headA = mini[a.id];
    const headB = mini[b.id];
    return (
      headB.pts - headA.pts ||
      headB.gd - headA.gd ||
      headB.gf - headA.gf ||
      b.gd - a.gd ||
      b.gf - a.gf ||
      b.fair - a.fair ||
      a.rank - b.rank ||
      a.name.localeCompare(b.name, "ko")
    );
  });
}

function compareThirds(a, b) {
  return (
    b.pts - a.pts ||
    b.gd - a.gd ||
    b.gf - a.gf ||
    b.fair - a.fair ||
    a.rank - b.rank ||
    a.name.localeCompare(b.name, "ko")
  );
}

function compareCore(a, b) {
  return a.pts - b.pts || a.gd - b.gd || a.gf - b.gf;
}

function summarize(thirds) {
  const korea = thirds.find((item) => item.id === "KOR");
  const better = thirds.filter((item) => item.id !== "KOR" && compareCore(item, korea) > 0);
  const worse = thirds.filter((item) => item.id !== "KOR" && compareCore(item, korea) < 0);
  const tied = thirds.filter((item) => item.id !== "KOR" && compareCore(item, korea) === 0);
  const bestRank = better.length + 1;
  const worstRank = better.length + tied.length + 1;

  let status = "warning";
  let title = "팀 컨덕트 확인 필요";
  let copy = `한국과 승점·골득실·득점이 같은 3위 팀이 ${tied.length}팀 있습니다. 카드 누적까지 봐야 확정입니다.`;

  if (worstRank <= 8) {
    status = "good";
    title = "시나리오 기준 32강권";
    copy = `동률 변수를 보수적으로 봐도 한국은 3위표 ${bestRank}-${worstRank}위 범위입니다.`;
  } else if (bestRank > 8) {
    status = "danger";
    title = "시나리오 기준 탈락권";
    copy = `한국보다 앞선 3위가 ${better.length}팀입니다. 상위 8팀 밖으로 밀립니다.`;
  } else if (tied.length === 0) {
    copy = `한국은 8위 컷 근처입니다. 남은 경기 한 골에도 순위가 바뀔 수 있습니다.`;
  }

  return { korea, better, worse, tied, bestRank, worstRank, status, title, copy };
}

function render() {
  const projectedMatches = scenarioMatches();
  const state = computeState(projectedMatches);
  const summary = summarize(state.thirds);
  renderModeButtons();
  renderSync();
  renderSummary(summary);
  renderPriority(state, summary);
  renderMatches(projectedMatches);
  renderThirdTable(state.thirds, summary);
  renderBracket(state, summary);
}

function renderModeButtons() {
  document.querySelectorAll("[data-preset]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.preset === predictionMode);
  });
}

function renderSync() {
  const total = matches.length;
  const finalCount = matches.filter((match) => match.status === "final").length;
  const liveCount = matches.filter((match) => match.status === "live").length;
  const scheduledCount = matches.filter((match) => match.status === "scheduled").length;
  const oddsCount = matches.filter((match) => match.status === "scheduled" && match.odds).length;
  const stamp = sourceState.lastUpdated ? formatTime(sourceState.lastUpdated) : "대기 중";

  liveDot.classList.toggle("is-live", sourceState.source === "espn" && !sourceState.error);
  liveDot.classList.toggle("is-error", Boolean(sourceState.error));
  syncTitle.textContent = sourceState.error
    ? "실시간 연결 실패, 내장 데이터 사용 중"
    : "ESPN 실시간 결과 반영 중";
  syncMeta.textContent = `${stamp} 갱신 · 종료 ${finalCount}/${total} · 진행 ${liveCount} · 예정 ${scheduledCount} · 배당예측 ${oddsCount}경기`;
}

function renderSummary(summary) {
  statusCard.classList.remove("is-good", "is-warning", "is-danger");
  statusCard.classList.add(`is-${summary.status}`);
  floatingSummary.classList.remove("is-good", "is-warning", "is-danger");
  floatingSummary.classList.add(`is-${summary.status}`);
  statusTitle.textContent = summary.title;
  statusCopy.textContent = summary.copy;
  floatingTitle.textContent = summary.title;
  meterFill.style.width = `${Math.min(100, (summary.worse.length / 4) * 100)}%`;
  belowCount.textContent = `${summary.worse.length}팀`;
  const rangeText =
    summary.bestRank === summary.worstRank
      ? `${summary.bestRank}위`
      : `${summary.bestRank}-${summary.worstRank}위`;
  rankRange.textContent = rangeText;
  tieCount.textContent = `${summary.tied.length}팀`;
  const openCount = matches.filter((match) => match.status !== "final").length;
  openMatchCount.textContent = `${openCount}경기`;
  floatingMeta.textContent = `아래 ${summary.worse.length}팀 · 3위표 ${rangeText} · 남은 ${openCount}경기`;
}

function renderPriority(state, summary) {
  priorityList.innerHTML = KEY_GROUPS.map((group) => {
    const third = state.standings[group][2];
    const relation = relationToKorea(third, summary.korea);
    return `
      <div class="priority-item">
        <strong>${group}조</strong>
        <div>
          <strong>${third.name} ${third.pts}점 / ${formatGd(third.gd)} / ${third.gf}득점</strong>
          <span>${WATCH_COPY[group]}</span>
        </div>
        <span class="pill ${relation.className}">${relation.label}</span>
      </div>
    `;
  }).join("");
}

function renderMatches(projectedMatches) {
  const finalRoundStarts = new Date("2026-06-25T00:00:00Z").getTime();
  const interestingMatches = projectedMatches.filter(
    (match) =>
      ["D", "E", "F", "G", "H", "I", "J", "K", "L"].includes(match.group) &&
      new Date(match.date).getTime() >= finalRoundStarts,
  );
  const byDate = groupBy(interestingMatches, (match) => formatDate(match.date));

  matchList.innerHTML = Object.entries(byDate)
    .map(([date, dayMatches]) => {
      const cards = dayMatches.map(renderMatchCard).join("");
      return `
        <div class="date-group">
          <div class="date-label">${date}</div>
          ${cards}
        </div>
      `;
    })
    .join("");
}

function renderMatchCard(match) {
  const editable = match.status === "scheduled" || match.status === "live";
  const relationClass = match.status === "final" ? "final" : match.status === "live" ? "live" : "scheduled";
  const key = `${match.group}-${match.home}-${match.away}`;

  return `
    <article class="match-card ${isKeyMatch(match) ? "is-key" : ""}" data-match-key="${key}">
      <div class="match-top">
        <span>${match.group}조 · ${formatKickoff(match.date)}</span>
        <span class="status-pill ${relationClass}">${statusLabel(match)}</span>
      </div>
      <div class="team-row">
        <div class="team-name">${teamName(match.home)}</div>
        <div class="score-control" aria-label="${teamName(match.home)} 대 ${teamName(match.away)} 점수">
          <button class="score-button" data-side="home" data-step="-1" ${editable ? "" : "disabled"} type="button">−</button>
          <input class="score-input" data-side="home" inputmode="numeric" min="0" max="20" type="number" value="${match.homeGoals}" ${editable ? "" : "disabled"} />
          <button class="score-button" data-side="home" data-step="1" ${editable ? "" : "disabled"} type="button">+</button>
          <span class="score-separator">:</span>
          <button class="score-button" data-side="away" data-step="-1" ${editable ? "" : "disabled"} type="button">−</button>
          <input class="score-input" data-side="away" inputmode="numeric" min="0" max="20" type="number" value="${match.awayGoals}" ${editable ? "" : "disabled"} />
          <button class="score-button" data-side="away" data-step="1" ${editable ? "" : "disabled"} type="button">+</button>
        </div>
        <div class="team-name away">${teamName(match.away)}</div>
      </div>
      <p class="match-note">${matchNote(match, editable)}</p>
    </article>
  `;
}

function matchNote(match, editable) {
  if (!editable) return "실제 경기 결과로 반영되어 점수 입력이 잠겼습니다.";
  if (match.projectionSource === "manual") {
    return match.status === "live"
      ? "진행 중 경기의 현재 스코어를 기준으로 직접 조정한 값입니다. 현재값으로 되돌릴 수 있습니다."
      : "직접 수정한 예상 점수입니다. 현재값 또는 배당예측으로 되돌릴 수 있습니다.";
  }
  if (match.status === "live") {
    return "진행 중 경기입니다. ESPN 현재 스코어를 반영했고, 경우의 수 확인용으로 점수 조정도 가능합니다.";
  }
  if (match.projectionSource === "odds" && match.odds) {
    const pick =
      match.odds.outcome === "draw"
        ? "무승부"
        : teamName(match.odds.outcome === "home" ? match.home : match.away);
    const probs = match.odds.probabilities;
    return `${match.odds.provider} 배당 기반: ${pick} 우세 · 홈 ${percent(probs.home)} / 무 ${percent(probs.draw)} / 원정 ${percent(probs.away)} · ML ${formatAmerican(match.odds.homeMl)}, ${formatAmerican(match.odds.drawMl)}, ${formatAmerican(match.odds.awayMl)}`;
  }
  return "ESPN 현재 스코어 기준입니다. 배당예측을 누르면 시장 배당 기반 점수로 채웁니다.";
}

function statusLabel(match) {
  if (match.status === "live") return `진행 중 ${match.liveClock}`.trim();
  return match.statusText;
}

function renderThirdTable(thirds, summary) {
  thirdTable.innerHTML = thirds
    .map((third, index) => {
      const relation = relationToKorea(third, summary.korea);
      const label = third.id === "KOR" ? "한국" : index < 8 ? "진출권" : relation.label;
      const classNames = [third.id === "KOR" ? "is-korea" : "", index === 7 ? "cutoff" : ""]
        .filter(Boolean)
        .join(" ");
      return `
        <tr class="${classNames}">
          <td>${index + 1}</td>
          <td><strong>${third.name}</strong></td>
          <td>${third.group}</td>
          <td>${third.pts}</td>
          <td>${formatGd(third.gd)}</td>
          <td>${third.gf}</td>
          <td><span class="pill ${relation.className}">${label}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderBracket(state, summary) {
  const winnerE = state.standings.E[0];
  const winnerG = state.standings.G[0];
  const qualifies = summary.worstRank <= 8;
  const bubble = summary.bestRank <= 8 && summary.worstRank > 8;

  koreaBracket.innerHTML = `
    <p class="eyebrow">대한민국 3A</p>
    <h2>${qualifies ? "통과 시 상대 후보" : bubble ? "통과 여부가 팀 컨덕트에 걸림" : "현재는 대진표 밖"}</h2>
    <p>
      A조 3위가 32강에 들어가면 FIFA 조합표에 따라 E조 1위 또는 G조 1위와 만납니다.
      정확한 배정은 3위 통과 조합 495개 중 해당 조합으로 결정됩니다.
    </p>
    <div class="opponent-grid">
      <div class="opponent-card">
        <span>E조 1위</span>
        <strong>${winnerE.name}</strong>
      </div>
      <div class="opponent-card">
        <span>G조 1위</span>
        <strong>${winnerG.name}</strong>
      </div>
    </div>
  `;

  const qualifiedThirds = state.thirds.slice(0, 8);
  bracketList.innerHTML = R32.map((match) => {
    const sideA = resolveSide(match.a, state, qualifiedThirds);
    const sideB = resolveSide(match.b, state, qualifiedThirds);
    return `
      <article class="bracket-card">
        <div class="bracket-top">
          <strong>Match ${match.no}</strong>
          <span class="pill">${match.label}</span>
        </div>
        <div class="bracket-sides">
          ${renderSide(sideA)}
          ${renderSide(sideB)}
        </div>
      </article>
    `;
  }).join("");
}

function resolveSide(side, state, qualifiedThirds) {
  const [type, value] = side;
  if (type === "winner") {
    const stat = state.standings[value][0];
    return { label: stat.name, sub: `${value}조 1위` };
  }
  if (type === "runner") {
    const stat = state.standings[value][1];
    return { label: stat.name, sub: `${value}조 2위` };
  }

  const candidates = qualifiedThirds.filter((third) => value.includes(third.group));
  if (!candidates.length) {
    return { label: "3위 배정 대기", sub: `후보 ${value.join("/")}` };
  }

  return {
    label: candidates.map((third) => third.name).join(" / "),
    sub: `후보 ${candidates.map((third) => `3${third.group}`).join(", ")}`,
  };
}

function renderSide(side) {
  return `
    <div class="side">
      <span>${side.label}</span>
      <small>${side.sub}</small>
    </div>
  `;
}

function relationToKorea(third, korea) {
  if (third.id === "KOR") return { label: "한국", className: "tie" };
  const core = compareCore(third, korea);
  if (core < 0) return { label: "도움", className: "good" };
  if (core > 0) return { label: "불리", className: "bad" };
  return { label: "동률", className: "tie" };
}

function isKeyMatch(match) {
  return ["D-PAR-AUS", "E-CUW-CIV", "E-ECU-GER", "F-JPN-SWE", "G-EGY-IRN", "H-CPV-KSA", "H-URU-ESP", "I-SEN-IRQ", "J-ALG-AUT", "K-COD-UZB", "L-CRO-GHA"].includes(
    match.key,
  );
}

function groupBy(items, keyGetter) {
  return items.reduce((acc, item) => {
    const key = keyGetter(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
}

function teamName(code) {
  return TEAMS[code]?.name || code;
}

function formatGd(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function formatAmerican(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function percent(value) {
  return `${Math.round(value * 100)}%`;
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date(dateValue));
}

function formatKickoff(dateValue) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(dateValue));
}

function formatTime(dateValue) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(dateValue);
}

function clampScore(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(20, Math.round(value)));
}

function updateOverride(matchKey, side, value) {
  const match = scenarioMatches().find((item) => item.key === matchKey);
  if (!match || match.status === "final") return;
  const next = overrides[matchKey] ? [...overrides[matchKey]] : [match.homeGoals, match.awayGoals];
  next[side === "home" ? 0 : 1] = clampScore(value);
  overrides = { ...overrides, [matchKey]: next };
  predictionMode = "custom";
  saveOverrides();
  savePredictionMode();
  render();
}

function applyPreset(name) {
  predictionMode = name;
  if (name === "current" || name === "odds") {
    overrides = {};
  } else if (name === "draws") {
    overrides = Object.fromEntries(
      matches
        .filter((match) => match.status !== "final")
        .map((match) => [match.key, [0, 0]]),
    );
  } else {
    overrides = {
      ...overrides,
      ...Object.fromEntries(
        matches
          .filter((match) => match.status !== "final" && PRESETS[name]?.[match.key])
          .map((match) => [match.key, PRESETS[name][match.key]]),
      ),
    };
  }
  saveOverrides();
  savePredictionMode();
  render();
}

matchList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  const card = button.closest("[data-match-key]");
  const side = button.dataset.side;
  const match = scenarioMatches().find((item) => item.key === card.dataset.matchKey);
  const current = side === "home" ? match.homeGoals : match.awayGoals;
  updateOverride(card.dataset.matchKey, side, current + Number(button.dataset.step));
});

matchList.addEventListener("input", (event) => {
  if (!event.target.matches(".score-input")) return;
  const card = event.target.closest("[data-match-key]");
  updateOverride(card.dataset.matchKey, event.target.dataset.side, Number(event.target.value));
});

document.querySelectorAll("[data-preset]").forEach((button) => {
  button.addEventListener("click", () => applyPreset(button.dataset.preset));
});

refreshButton.addEventListener("click", () => syncEspnScores(true));

render();
syncEspnScores();
window.setInterval(() => syncEspnScores(false), 60_000);
