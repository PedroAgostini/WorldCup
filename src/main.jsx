import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Filter,
  Goal,
  Globe2,
  History,
  Landmark,
  Link2,
  ListVideo,
  MapPin,
  Menu,
  PlayCircle,
  Radio,
  Search,
  Shield,
  Shirt,
  Sparkles,
  Star,
  Trophy,
  Tv,
  Users,
  X,
  Youtube,
  Zap
} from "lucide-react";
import {
  broadcastLinks,
  emblemImageUrl,
  espnScoreboardUrl,
  fullMatchBaseUrl,
  groups2026,
  historicalCups,
  liveScheduleUrl,
  roleLabels,
  roleOrder,
  sourceLinks,
  stadiums2026,
  teamCodes,
  teamWikiTitles,
  trophyImageUrl,
  watchInfo
} from "./data";
import "./styles.css";

const formatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short"
});

const dateOnlyFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric"
});

const normalize = (value) =>
  String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const teamAliases = {
  "Bosnia & Herzegovina": ["Bosnia & Herzegovina", "Bosnia and Herzegovina"],
  "Bosnia-Herzegovina": ["Bosnia & Herzegovina", "Bosnia and Herzegovina"],
  "Czech Republic": ["Czech Republic", "Czechia"],
  Curacao: ["Curacao", "Curaçao"],
  "Curaçao": ["Curacao", "Curaçao"],
  "DR Congo": ["DR Congo", "Congo DR"],
  "Côte d'Ivoire": ["Ivory Coast", "Cote d'Ivoire"],
  Turkey: ["Turkey", "Turkiye"],
  USA: ["USA", "United States"],
  "United States": ["USA", "United States"],
  Brasil: ["Brasil", "Brazil"],
  Uruguai: ["Uruguay"],
  Italia: ["Italy"],
  Franca: ["France"],
  "Alemanha Ocidental": ["West Germany", "Germany FR"],
  Tchecoslovaquia: ["Czechoslovakia"]
};

const wikiApi = "https://en.wikipedia.org/w/api.php";
const wikidataSparql = "https://query.wikidata.org/sparql";
const espnSearchUrl = "https://site.web.api.espn.com/apis/search/v2";

const p = (name, position) => ({ name, position });

const finalTacticalCorrections = {
  "2022:Argentina": [
    [p("Emiliano MARTINEZ", "GK")],
    [p("Nicolas TAGLIAFICO", "LB"), p("Nicolas OTAMENDI", "LCB"), p("Cristian ROMERO", "RCB"), p("Nahuel MOLINA", "RB")],
    [p("Alexis MAC ALLISTER", "LCM"), p("Enzo FERNANDEZ", "CM"), p("Rodrigo DE PAUL", "RCM")],
    [p("Angel DI MARIA", "LW"), p("Julian ALVAREZ", "ST"), p("Lionel MESSI", "RW")]
  ],
  "2022:France": [
    [p("Hugo LLORIS", "GK")],
    [p("Theo HERNANDEZ", "LB"), p("Dayot UPAMECANO", "LCB"), p("Raphael VARANE", "RCB"), p("Jules KOUNDE", "RB")],
    [p("Adrien RABIOT", "LDM"), p("Aurelien TCHOUAMENI", "RDM")],
    [p("Kylian MBAPPE", "LW"), p("Antoine GRIEZMANN", "AM"), p("Ousmane DEMBELE", "RW")],
    [p("Olivier GIROUD", "ST")]
  ],
  "2018:France": [
    [p("Hugo LLORIS", "GK")],
    [p("Lucas HERNANDEZ", "LB"), p("Samuel UMTITI", "LCB"), p("Raphael VARANE", "RCB"), p("Benjamin PAVARD", "RB")],
    [p("N'Golo KANTE", "LDM"), p("Paul POGBA", "RDM")],
    [p("Blaise MATUIDI", "LW"), p("Antoine GRIEZMANN", "AM"), p("Kylian MBAPPE", "RW")],
    [p("Olivier GIROUD", "ST")]
  ],
  "2018:Croatia": [
    [p("Danijel SUBASIC", "GK")],
    [p("Ivan STRINIC", "LB"), p("Domagoj VIDA", "LCB"), p("Dejan LOVREN", "RCB"), p("Sime VRSALJKO", "RB")],
    [p("Marcelo BROZOVIC", "CDM")],
    [p("Ivan PERISIC", "LM"), p("Ivan RAKITIC", "LCM"), p("Luka MODRIC", "RCM"), p("Ante REBIC", "RM")],
    [p("Mario MANDZUKIC", "ST")]
  ],
  "2014:Germany": [
    [p("Manuel NEUER", "GK")],
    [p("Benedikt HOWEDES", "LB"), p("Mats HUMMELS", "LCB"), p("Jerome BOATENG", "RCB"), p("Philipp LAHM", "RB")],
    [p("Bastian SCHWEINSTEIGER", "LDM"), p("Christoph KRAMER", "RDM")],
    [p("Mesut OEZIL", "LW"), p("Toni KROOS", "AM"), p("Thomas MUELLER", "RW")],
    [p("Miroslav KLOSE", "ST")]
  ],
  "2014:Argentina": [
    [p("Sergio ROMERO", "GK")],
    [p("Marcos ROJO", "LB"), p("Ezequiel GARAY", "LCB"), p("Martin DEMICHELIS", "RCB"), p("Pablo ZABALETA", "RB")],
    [p("Enzo PEREZ", "LCM"), p("Javier MASCHERANO", "CM"), p("Lucas BIGLIA", "RCM")],
    [p("Ezequiel LAVEZZI", "LW"), p("Gonzalo HIGUAIN", "ST"), p("Lionel MESSI", "RW")]
  ],
  "2010:Spain": [
    [p("Iker CASILLAS", "GK")],
    [p("Joan CAPDEVILA", "LB"), p("Carles PUYOL", "LCB"), p("Gerard PIQUE", "RCB"), p("Sergio RAMOS", "RB")],
    [p("Xabi ALONSO", "LDM"), p("Sergio BUSQUETS", "CDM"), p("Xavi HERNANDEZ", "RCM")],
    [p("David VILLA", "LW"), p("PEDRO", "RW"), p("Andres INIESTA", "AM")]
  ],
  "2010:Netherlands": [
    [p("Maarten STEKELENBURG", "GK")],
    [p("Giovanni VAN BRONCKHORST", "LB"), p("Joris MATHIJSEN", "LCB"), p("John HEITINGA", "RCB"), p("Gregory VAN DER WIEL", "RB")],
    [p("Nigel DE JONG", "LDM"), p("Mark VAN BOMMEL", "RDM")],
    [p("Dirk KUYT", "LW"), p("Wesley SNEIJDER", "AM"), p("Arjen ROBBEN", "RW")],
    [p("Robin VAN PERSIE", "ST")]
  ],
  "2006:Italy": [
    [p("Gianluigi BUFFON", "GK")],
    [p("Fabio GROSSO", "LB"), p("Marco MATERAZZI", "LCB"), p("Fabio CANNAVARO", "RCB"), p("Gianluca ZAMBROTTA", "RB")],
    [p("Simone PERROTTA", "LCM"), p("Andrea PIRLO", "CM"), p("Gennaro GATTUSO", "RCM")],
    [p("Francesco TOTTI", "LAM"), p("Mauro CAMORANESI", "RAM")],
    [p("Luca TONI", "ST")]
  ],
  "2006:France": [
    [p("Fabien BARTHEZ", "GK")],
    [p("Eric ABIDAL", "LB"), p("William GALLAS", "LCB"), p("Lilian THURAM", "RCB"), p("Willy SAGNOL", "RB")],
    [p("Claude MAKELELE", "LDM"), p("Patrick VIEIRA", "RDM")],
    [p("Florent MALOUDA", "LW"), p("Zinedine ZIDANE", "AM"), p("Franck RIBERY", "RW")],
    [p("Thierry HENRY", "ST")]
  ],
  "2002:Brasil": [
    [p("MARCOS", "GK")],
    [p("ROQUE JUNIOR", "LCB3"), p("EDMILSON", "CB"), p("LUCIO", "RCB3")],
    [p("ROBERTO CARLOS", "LWB"), p("GILBERTO SILVA", "LCM"), p("KLEBERSON", "RCM"), p("CAFU", "RWB")],
    [p("RIVALDO", "AM")],
    [p("RONALDINHO", "LST"), p("RONALDO", "RST")]
  ],
  "2002:Germany": [
    [p("Oliver KAHN", "GK")],
    [p("Christoph METZELDER", "LCB3"), p("Carsten RAMELOW", "CB"), p("Thomas LINKE", "RCB3")],
    [p("Marco BODE", "LWB"), p("Jens JEREMIES", "LCM"), p("Dietmar HAMANN", "CM"), p("Bernd SCHNEIDER", "RCM"), p("Torsten FRINGS", "RWB")],
    [p("Oliver NEUVILLE", "LST"), p("Miroslav KLOSE", "RST")]
  ]
};

function parseMatchDate(match) {
  const offsetMatch = String(match.time || "").match(/UTC([+-]\d+)/);
  const hourMatch = String(match.time || "").match(/^(\d{1,2}):(\d{2})/);
  if (!offsetMatch || !hourMatch) return new Date(`${match.date}T12:00:00Z`);
  const localHour = Number(hourMatch[1]);
  const minute = Number(hourMatch[2]);
  const offset = Number(offsetMatch[1]);
  const [year, month, day] = match.date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, localHour - offset, minute));
}

function flagUrl(team) {
  const code =
    teamCodes[team] ||
    teamCodes[(teamAliases[team] || []).find((alias) => teamCodes[alias])] ||
    Object.entries(teamCodes).find(([name]) => normalize(name) === normalize(team))?.[1];
  return code ? `https://flagcdn.com/${code}.svg` : "";
}

function searchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function wikipediaSearchUrl(query) {
  return `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`;
}

async function fetchWikiImage(title, size = 1400) {
  const encoded = wikiSummaryTitle(title);

  // Strategy 1: pageimages API (returns designated lead image)
  try {
    const r = await fetch(
      `${wikiApi}?origin=*&action=query&format=json&prop=pageimages&piprop=thumbnail|original` +
      `&pithumbsize=${size}&redirects=1&titles=${encoded}`
    );
    if (r.ok) {
      const d = await r.json();
      const page = Object.values(d.query?.pages || {})[0];
      const src = page?.original?.source || page?.thumbnail?.source;
      if (src) return src;
    }
  } catch {}

  // Strategy 2: REST summary (has thumbnails even when pageimages returns none)
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`);
    if (r.ok) {
      const d = await r.json();
      const src = d.originalimage?.source || d.thumbnail?.source;
      if (src) return src;
    }
  } catch {}

  return "";
}

function sameTeamName(a, b) {
  const aNames = [a, ...(teamAliases[a] || [])].map(normalize);
  const bNames = [b, ...(teamAliases[b] || [])].map(normalize);
  return aNames.some((name) => bNames.includes(name));
}

function dateToken(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

async function fetchEspnScoreboard() {
  const now = new Date();
  const dates = [-1, 0, 1].map((offset) => {
    const date = new Date(now);
    date.setDate(now.getDate() + offset);
    return dateToken(date);
  });
  const responses = await Promise.allSettled(
    [...new Set(dates)].map(async (date) => {
      const response = await fetch(`${espnScoreboardUrl}?dates=${date}&cache=${Date.now()}`);
      if (!response.ok) throw new Error(`ESPN HTTP ${response.status}`);
      return response.json();
    })
  );

  return responses
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value.events || [])
    .map((event) => {
      const competition = event.competitions?.[0] || {};
      return {
        id: event.id,
        date: event.date,
        state: competition.status?.type?.state || event.status?.type?.state,
        detail: competition.status?.type?.shortDetail || competition.status?.type?.detail || event.status?.type?.detail || "",
        competitors: (competition.competitors || []).map((competitor) => ({
          team: competitor.team?.displayName || competitor.team?.name || "",
          score: Number(competitor.score || 0)
        }))
      };
    });
}

function mergeEspnScores(matches, events) {
  if (!events.length) return matches;
  return matches.map((match) => {
    const event = events.find((candidate) => {
      const hasHome = candidate.competitors.some((competitor) => sameTeamName(competitor.team, match.team1));
      const hasAway = candidate.competitors.some((competitor) => sameTeamName(competitor.team, match.team2));
      return hasHome && hasAway;
    });
    if (!event) return match;

    const score1 = event.competitors.find((competitor) => sameTeamName(competitor.team, match.team1))?.score;
    const score2 = event.competitors.find((competitor) => sameTeamName(competitor.team, match.team2))?.score;
    if (!Number.isFinite(score1) || !Number.isFinite(score2)) return match;

    const score = { ...(match.score || {}) };
    if (event.state === "in") score.live = [score1, score2];
    if (event.state === "post" && !score.ft) score.ft = [score1, score2];

    return {
      ...match,
      score,
      liveState: event.state,
      statusDetail: event.detail,
      scoreProvider: "ESPN"
    };
  });
}

async function searchWikipediaTitle(player, team) {
  const query = `${player.name || player} ${team || ""} national team footballer`;
  const url = `${wikiApi}?origin=*&action=query&list=search&format=json&srlimit=1&srsearch=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Wikipedia search unavailable");
  const data = await response.json();
  return data.query?.search?.[0]?.title || `${player.name || player} footballer`;
}

async function fetchEspnPlayerImage(player, team) {
  const name = player.name || player;
  const queries = [name, `${name} ${team || ""} soccer`].filter(Boolean);
  for (const query of queries) {
    const response = await fetch(`${espnSearchUrl}?query=${encodeURIComponent(query)}&limit=8`);
    if (!response.ok) continue;
    const data = await response.json();
    const candidates = (data.results || [])
      .filter((result) => result.type === "player")
      .flatMap((result) => result.contents || []);
    const exact = candidates.find((candidate) => normalize(candidate.displayName) === normalize(name)) || candidates[0];
    const image = exact?.image?.default || exact?.image?.defaultDark || "";
    if (image) return image;
  }
  return "";
}

async function fetchPlayerProfile(player, team) {
  const title = await searchWikipediaTitle(player, team);
  const summaryResponse = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiSummaryTitle(title)}`);
  if (!summaryResponse.ok) throw new Error("Nao foi possivel carregar o perfil do jogador");
  const summary = await summaryResponse.json();
  const wikidataId = summary.wikibase_item;
  const wikidata = wikidataId ? await fetchWikidataProfile(wikidataId) : { clubs: [], honors: [], tournaments: [] };
  const wikiImage = summary.originalimage?.source || (await fetchWikiImage(title, 900).catch(() => ""));
  const espnImage = wikiImage ? "" : await fetchEspnPlayerImage(player, team).catch(() => "");
  const image = wikiImage || espnImage || summary.thumbnail?.source || "";

  return {
    title,
    name: summary.title || player.name || player,
    description: summary.description || "",
    extract: summary.extract || "Resumo indisponivel na Wikipedia.",
    image,
    page: summary.content_urls?.desktop?.page || wikipediaSearchUrl(title),
    wikidataId,
    ...wikidata
  };
}

async function fetchWikidataProfile(entityId) {
  const query = `
    SELECT ?kind ?item ?itemLabel ?startYear ?endYear WHERE {
      {
        wd:${entityId} p:P54 ?clubStmt.
        ?clubStmt ps:P54 ?item.
        OPTIONAL { ?clubStmt pq:P580 ?start. BIND(YEAR(?start) AS ?startYear) }
        OPTIONAL { ?clubStmt pq:P582 ?end. BIND(YEAR(?end) AS ?endYear) }
        BIND("clubs" AS ?kind)
      }
      UNION
      {
        wd:${entityId} wdt:P166 ?item.
        BIND("honors" AS ?kind)
      }
      UNION
      {
        wd:${entityId} wdt:P1344 ?item.
        BIND("tournaments" AS ?kind)
      }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "pt,en". }
    }
    ORDER BY ?startYear
    LIMIT 200
  `;
  const response = await fetch(`${wikidataSparql}?format=json&query=${encodeURIComponent(query)}`, {
    headers: { Accept: "application/sparql-results+json" }
  });
  if (!response.ok) return { clubs: [], honors: [], tournaments: [] };
  const data = await response.json();
  const seenClubs = new Set();
  const clubs = [];
  const honors = [];
  const tournaments = [];
  data.results?.bindings?.forEach((row) => {
    const kind = row.kind?.value;
    const label = row.itemLabel?.value;
    if (!kind || !label) return;
    if (kind === "clubs") {
      if (seenClubs.has(label)) return;
      seenClubs.add(label);
      const start = row.startYear?.value;
      const end = row.endYear?.value;
      const years = start ? (end ? `${start}–${end}` : `${start}–`) : "";
      clubs.push(years ? `${label} (${years})` : label);
    } else if (kind === "honors" && !honors.includes(label)) {
      honors.push(label);
    } else if (kind === "tournaments" && !tournaments.includes(label)) {
      tournaments.push(label);
    }
  });
  return { clubs, honors, tournaments };
}

function useLiveSchedule() {
  const [matches, setMatches] = useState([]);
  const [status, setStatus] = useState("Carregando resultados...");
  const [updatedAt, setUpdatedAt] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const [response, espnEvents] = await Promise.all([
          fetch(`${liveScheduleUrl}?cache=${Date.now()}`),
          fetchEspnScoreboard()
        ]);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (ignore) return;
        const baseMatches = data.matches.map((match, index) => ({
            ...match,
            id: `${match.num || index + 1}-${match.date}-${match.team1}-${match.team2}`,
            kickoff: parseMatchDate(match)
          }));
        setMatches(mergeEspnScores(baseMatches, espnEvents));
        setUpdatedAt(new Date());
        setStatus("Calendario OpenFootball + placar ao vivo ESPN");
      } catch (error) {
        if (!ignore) setStatus(`Fonte ao vivo indisponivel: ${error.message}`);
      }
    }

    load();
    const timer = window.setInterval(load, 15000);
    return () => {
      ignore = true;
      window.clearInterval(timer);
    };
  }, []);

  return { matches, status, updatedAt };
}

function scoreLabel(match) {
  if (!match.score?.ft) return "x";
  const [a, b] = match.score.ft;
  const shootout = match.score?.p ? ` (${match.score.p.join("-")} pen.)` : "";
  return `${a} - ${b}${shootout}`;
}

function displayScore(match) {
  if (getMatchState(match) === "Ao vivo") {
    const live = match.score?.live || match.score?.current || match.score?.running;
    if (Array.isArray(live)) return `${live[0]} - ${live[1]}`;
    return "Ao vivo";
  }
  if (match.score?.ft) return scoreLabel(match);
  return "x";
}

function getMatchState(match) {
  if (match.liveState === "in") return "Ao vivo";
  if (match.liveState === "post" && match.score?.ft) return "Encerrado";
  if (match.score?.ft) return "Encerrado";
  const now = Date.now();
  const kickoff = match.kickoff?.getTime?.() || 0;
  if (Math.abs(now - kickoff) < 115 * 60 * 1000 && now >= kickoff) return "Ao vivo";
  return kickoff > now ? "Proximo" : "Pendente";
}

function matchStatusLabel(match) {
  const state = getMatchState(match);
  return state === "Ao vivo" && match.statusDetail ? `${state} · ${match.statusDetail}` : state;
}

function groupLetter(match) {
  return match.group?.replace("Group ", "") || "Z";
}

function sortMatches(matches, order) {
  const sorted = [...matches];
  return sorted.sort((a, b) => {
    const dateDiff = (a.kickoff?.getTime?.() || 0) - (b.kickoff?.getTime?.() || 0);
    const groupDiff = groupLetter(a).localeCompare(groupLetter(b), "pt-BR", { numeric: true });
    if (order === "Data desc") return -dateDiff || groupDiff;
    if (order === "Grupo") return groupDiff || dateDiff;
    return dateDiff || groupDiff;
  });
}

function computeStandings(matches) {
  const base = Object.fromEntries(
    groups2026.map(([group, teams]) => [
      group,
      teams.map((team) => ({ team, p: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0 }))
    ])
  );

  matches
    .filter((match) => match.group && match.score?.ft)
    .forEach((match) => {
      const group = match.group.replace("Group ", "");
      const rows = base[group];
      if (!rows) return;
      const home = rows.find((row) => normalize(row.team) === normalize(match.team1));
      const away = rows.find((row) => normalize(row.team) === normalize(match.team2));
      if (!home || !away) return;
      const [hg, ag] = match.score.ft;
      home.j += 1;
      away.j += 1;
      home.gp += hg;
      home.gc += ag;
      away.gp += ag;
      away.gc += hg;
      if (hg > ag) {
        home.v += 1;
        away.d += 1;
        home.p += 3;
      } else if (ag > hg) {
        away.v += 1;
        home.d += 1;
        away.p += 3;
      } else {
        home.e += 1;
        away.e += 1;
        home.p += 1;
        away.p += 1;
      }
      home.sg = home.gp - home.gc;
      away.sg = away.gp - away.gc;
    });

  return Object.entries(base).map(([group, rows]) => ({
    group,
    rows: rows.sort((a, b) => b.p - a.p || b.sg - a.sg || b.gp - a.gp || a.team.localeCompare(b.team))
  }));
}

function cleanPlayerToken(text) {
  return text
    .replace(/\[[^\]]+\]/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .trim();
}

function extractSubstitutes(text) {
  return [...text.matchAll(/\(\s*\d[\d+]*'\s*([^)[,]+?)(?:\s*\[|[\),])/g)]
    .map((match) => cleanPlayerToken(match[1]))
    .filter(Boolean);
}

function parseLineupLines(text) {
  return text
    .split(/\s+-\s+/)
    .map((line) =>
      cleanPlayerToken(line)
        .split(/,\s+/)
        .map((name) => name.trim().replace(/^\d+\s*/, ""))
        .filter(Boolean)
    )
    .filter((line) => line.length);
}

function formationFromLines(lines) {
  const shape = lines.slice(1).map((line) => line.length);
  return shape.length ? shape.join("-") : "Fonte textual";
}

function playerName(entry) {
  return typeof entry === "string" ? entry : entry?.name || "";
}

function correctedLineupLines(year, team, fallbackLines) {
  const direct = finalTacticalCorrections[`${year}:${team}`];
  if (direct) return direct;
  const aliases = teamAliases[team] || [];
  const aliasKey = aliases.map((alias) => finalTacticalCorrections[`${year}:${alias}`]).find(Boolean);
  return aliasKey || fallbackLines;
}

const positionCoordinates = {
  GK: [50, 88],
  LB: [14, 70],
  LCB: [38, 70],
  LCB3: [28, 70],
  CB: [50, 70],
  RCB: [62, 70],
  RCB3: [72, 70],
  RB: [86, 70],
  LWB: [14, 55],
  RWB: [86, 55],
  LDM: [36, 54],
  CDM: [50, 54],
  RDM: [64, 54],
  LCM: [29, 46],
  CM: [50, 42],
  RCM: [71, 46],
  LM: [14, 38],
  LAM: [36, 36],
  AM: [50, 36],
  RAM: [64, 36],
  RM: [86, 38],
  LW: [14, 22],
  RW: [86, 22],
  LST: [38, 20],
  ST: [50, 20],
  RST: [62, 20]
};

function layoutLinePlayers(lines) {
  if (!lines?.length) return [];
  const lineCount = lines.length;
  return lines.flatMap((line, lineIndex) => {
    const y = lineCount === 1 ? 50 : 88 - (lineIndex * 68) / (lineCount - 1);
    return line.map((entry, playerIndex) => {
      const name = playerName(entry);
      const position = typeof entry === "string" ? "" : entry?.position || "";
      const explicitSpot = positionCoordinates[position];
      const total = line.length;
      const spread = total === 1 ? [50] : Array.from({ length: total }, (_, index) => 14 + (index * 72) / (total - 1));
      return {
        name,
        position,
        number: playerIndex + 1,
        x: explicitSpot?.[0] ?? spread[playerIndex],
        y: explicitSpot?.[1] ?? y
      };
    });
  });
}

async function fetchFinalLineups(cup) {
  const response = await fetch(`${fullMatchBaseUrl}/${cup.year}_full.txt`);
  if (!response.ok) throw new Error("Nao foi possivel carregar o arquivo de escalacoes");
  const text = await response.text();
  const block = cup.year === 1950 ? extract1950Block(text) : text.split("\u25aa Final").pop();
  const teams = [cup.winner, cup.runnerUp];

  return teams.map((team) => {
    const aliases = teamAliases[team] || [team];
    const lines = block.split("\n");
    let start = -1;
    let alias = aliases[0];
    for (const candidate of aliases) {
      start = lines.findIndex((line) => normalize(line).startsWith(`${normalize(candidate)} `) && line.includes(":"));
      if (start >= 0) {
        alias = candidate;
        break;
      }
    }
    if (start < 0) return { team, players: [], starters: [] };
    const collected = [lines[start].replace(new RegExp(`^\\s*${alias}:\\s*`, "i"), "")];
    for (let i = start + 1; i < lines.length; i += 1) {
      const line = lines[i];
      if (/^(Refs|Penalties|[A-Z][^:]{2,40}:)/.test(line.trim())) break;
      if (!line.trim()) break;
      collected.push(line);
    }
    const rawLineup = collected.join(" ");
    const sourceLines = parseLineupLines(rawLineup);
    const lineupLines = correctedLineupLines(cup.year, team, sourceLines);
    const starters = lineupLines.flat().slice(0, 11).map(playerName);
    const substitutes = extractSubstitutes(rawLineup);
    const players = [...starters, ...substitutes.filter((name) => !starters.includes(name))];
    return { team, players, starters, lines: lineupLines, formation: formationFromLines(lineupLines), substitutes };
  });
}

function extract1950Block(text) {
  const marker = "Brazil v Uruguay";
  const index = text.indexOf(marker);
  return index >= 0 ? text.slice(index, index + 1800) : text;
}

async function fetchSquad(team) {
  const response = await fetch(`${fullMatchBaseUrl}/2026_squads.txt`);
  if (!response.ok) throw new Error("Nao foi possivel carregar o elenco");
  const text = await response.text();
  const aliases = teamAliases[team] || [team];
  const chunks = text.split(/\n== /).map((chunk) => chunk.replace(/^== /, ""));
  const section = chunks.find((chunk) => aliases.some((alias) => normalize(chunk.split("\n")[0]).startsWith(normalize(alias))));
  if (!section) return [];
  return section
    .split("\n")
    .map((line) => line.match(/^\s*(\d+),\s*(.*?)\s{2,}(GK|DF|MF|FW),\s*b\.\s*([0-9/]+)/))
    .filter(Boolean)
    .map((match) => ({ number: match[1], name: match[2].trim(), role: match[3], birth: match[4] }))
    .slice(0, 26);
}

function wikiSummaryTitle(title) {
  return encodeURIComponent(title.replace(/\s+/g, "_"));
}

function WikiImage({ title, alt }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const image = await fetchWikiImage(title, 1600);
        if (!ignore) setSrc(image);
      } catch {
        if (!ignore) setSrc("");
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [title]);

  return src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : <div className="imageFallback" aria-hidden="true" />;
}

function TeamHistory({ team }) {
  const [summary, setSummary] = useState("");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const title = teamWikiTitles[team] || `${team} national football team`;
        const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiSummaryTitle(title)}`);
        const data = await response.json();
        if (!ignore) setSummary(data.extract || "Historico indisponivel no resumo publico.");
      } catch {
        if (!ignore) setSummary("Historico indisponivel no momento.");
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [team]);

  return <p>{summary}</p>;
}

function groupSquad(squad) {
  return Object.fromEntries(
    roleOrder.map((role) => [role, squad.filter((player) => player.role === role)])
  );
}

function buildNarratedMoments(match) {
  const goals = [
    ...(match.goals1 || []).map((goal) => ({ ...goal, team: match.team1 })),
    ...(match.goals2 || []).map((goal) => ({ ...goal, team: match.team2 }))
  ];
  if (!goals.length) {
    if (match.score?.ft) return ["Jogo finalizado sem gols registrados na fonte publica."];
    return ["A narracao de lances aparece conforme gols e eventos forem publicados pela fonte ao vivo."];
  }
  return goals
    .sort((a, b) => Number.parseInt(a.minute, 10) - Number.parseInt(b.minute, 10))
    .map((goal) => `${goal.minute}' - Gol de ${goal.name} para ${goal.team}.`);
}

function knockoutRoundInfo(round) {
  const r = normalize(round || "");
  if (!r) return null;
  if (r.includes("32") || r.includes("thirty")) return { label: "32 avos de Final", order: 0 };
  if (r.includes("16") || r.includes("oitava") || r.includes("last 16")) return { label: "Oitavas de Final", order: 1 };
  if (r.includes("quarter") || r.includes("quarta")) return { label: "Quartas de Final", order: 2 };
  if (r.includes("semi")) return { label: "Semifinais", order: 3 };
  if (r.includes("third") || r.includes("3rd") || r.includes("terceiro") || r.includes("bronze") || r.includes("lugar")) return { label: "3o Lugar", order: 4 };
  if (r === "final" || r.includes("the final") || r.includes("world cup final")) return { label: "Final", order: 5 };
  if (r.includes("final")) return { label: "Final", order: 5 };
  return null;
}

function isKnockoutMatch(match) {
  const group = match.group || "";
  if (/^Group\s+[A-L]/i.test(group)) return false;
  return knockoutRoundInfo(match.round) !== null;
}

function App() {
  const { matches, status, updatedAt } = useLiveSchedule();
  const [matchFilter, setMatchFilter] = useState("Todos");
  const [matchOrder, setMatchOrder] = useState("Data asc");
  const [groupFilter, setGroupFilter] = useState("Todos");
  const [query, setQuery] = useState("");
  const [selectedCup, setSelectedCup] = useState(historicalCups[historicalCups.length - 1]);
  const [selectedLineupTeam, setSelectedLineupTeam] = useState("");
  const [timelineStart, setTimelineStart] = useState(Math.max(0, historicalCups.length - 6));
  const [lineups, setLineups] = useState({});
  const [lineupStatus, setLineupStatus] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("Brazil");
  const [squad, setSquad] = useState([]);
  const [squadStatus, setSquadStatus] = useState("");
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [matchSquads, setMatchSquads] = useState({});
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const standings = useMemo(() => computeStandings(matches), [matches]);
  const liveMatches = useMemo(() => matches.filter((match) => getMatchState(match) === "Ao vivo"), [matches]);
  const latestResults = useMemo(() => matches.filter((match) => match.score?.ft).slice(-6).reverse(), [matches]);
  const upcoming = useMemo(() => matches.filter((match) => !match.score?.ft).slice(0, 6), [matches]);
  const teams = useMemo(() => groups2026.flatMap(([, groupTeams]) => groupTeams), []);
  const groupOptions = useMemo(() => groups2026.map(([group]) => group), []);

  const filteredMatches = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const filtered = matches.filter((match) => {
      const text = normalize(`${match.team1} ${match.team2} ${match.ground} ${match.group} ${match.round}`);
      const matchesQuery = !query || text.includes(normalize(query));
      const state = getMatchState(match);
      const groupOk = groupFilter === "Todos" || groupLetter(match) === groupFilter;
      const filterOk =
        matchFilter === "Todos" ||
        (matchFilter === "Hoje" && match.date === today) ||
        (matchFilter === "Ao vivo" && state === "Ao vivo") ||
        (matchFilter === "Encerrados" && state === "Encerrado") ||
        (matchFilter === "Proximos" && state !== "Encerrado");
      return matchesQuery && groupOk && filterOk;
    });
    return sortMatches(filtered, matchOrder);
  }, [matches, matchFilter, matchOrder, groupFilter, query]);

  const timelineWindow = useMemo(
    () => historicalCups.slice(timelineStart, timelineStart + 6),
    [timelineStart]
  );
  const cupLineups = lineups[selectedCup.year] || [];
  const selectedLineup = cupLineups.find((side) => side.team === selectedLineupTeam) || cupLineups[0];
  const activeLineupTeam = selectedLineup?.team || "";

  function moveTimeline(direction) {
    setTimelineStart((current) => {
      const next = current + direction;
      return Math.min(Math.max(next, 0), Math.max(historicalCups.length - 6, 0));
    });
  }

  function jumpTimeline(index) {
    setTimelineStart(Math.min(Math.max(index - 2, 0), Math.max(historicalCups.length - 6, 0)));
  }

  async function loadLineups(cup) {
    setSelectedCup(cup);
    if (lineups[cup.year]) {
      setSelectedLineupTeam(lineups[cup.year][0]?.team || "");
      return;
    }
    setLineupStatus("Buscando escalacoes completas no OpenFootball...");
    try {
      const data = await fetchFinalLineups(cup);
      setLineups((current) => ({ ...current, [cup.year]: data }));
      setSelectedLineupTeam(data[0]?.team || "");
      setLineupStatus("");
    } catch (error) {
      setLineupStatus(error.message);
    }
  }

  async function loadSquad(team) {
    setSelectedTeam(team);
    setSquadStatus("Carregando elenco de 2026...");
    try {
      const data = await fetchSquad(team);
      setSquad(data);
      setSquadStatus(data.length ? "" : "Elenco nao encontrado no arquivo publico.");
    } catch (error) {
      setSquadStatus(error.message);
    }
  }

  useEffect(() => {
    loadSquad("Brazil");
  }, []);

  useEffect(() => {
    if (!selectedMatch) return;
    let ignore = false;
    async function load() {
      const sides = await Promise.all(
        [selectedMatch.team1, selectedMatch.team2].map(async (team) => {
          try {
            return [team, await fetchSquad(team)];
          } catch {
            return [team, []];
          }
        })
      );
      if (!ignore) setMatchSquads(Object.fromEntries(sides));
    }
    load();
    return () => {
      ignore = true;
    };
  }, [selectedMatch]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#placar" aria-label="Ir para o placar">
          <img src={emblemImageUrl} alt="Copa do Mundo 2026" />
        </a>
        <nav className="desktopNav">
          <a href="#placar">Placar</a>
          <a href="#matamata">Mata a Mata</a>
          <a href="#historia">Historia</a>
          <a href="#selecoes">Selecoes</a>
          <a href="#estadios">Estadios</a>
          <a href="#assistir">Assistir</a>
        </nav>
        <button
          className="hamburger"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        {mobileMenuOpen && (
          <div className="mobileNav">
            {["placar", "matamata", "historia", "selecoes", "estadios", "assistir"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {id === "matamata" ? "Mata a Mata" : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        )}
      </header>

      <section className="hero" id="placar">
        <div className="heroCopy">
          <span className="eyebrow"><Radio size={16} /> Dados ao vivo + identidade 2026</span>
          <h1>Copa do Mundo 2026</h1>
          <p>
            Central com placar em tempo real, transmissao, jogos, grupos, estadios, selecoes, historias e finais em
            visualizacao tatica.
          </p>
          <div className="heroStats">
            <span><Users size={18} /> 48 selecoes</span>
            <span><CalendarDays size={18} /> 104 jogos</span>
            <span><Landmark size={18} /> 16 sedes</span>
          </div>
        </div>
        <div className="trophyStage">
          <img src={trophyImageUrl} alt="Taca da Copa do Mundo FIFA" />
        </div>
        <div className="liveBoard">
          <div className="boardHeader">
            <div>
              <span>Atualizacao</span>
              <strong>{updatedAt ? updatedAt.toLocaleTimeString("pt-BR") : "..."}</strong>
            </div>
            <Zap size={24} />
          </div>
          <p>{status}</p>
          <div className="ticker">
            {(liveMatches.length ? liveMatches : latestResults.length ? latestResults : upcoming).slice(0, 3).map((match) => (
              <MatchMini key={match.id} match={match} onSelect={setSelectedMatch} />
            ))}
          </div>
        </div>
      </section>

      <section className="section liveSection">
        <div className="sectionHead">
          <div>
            <span className="eyebrow"><Filter size={16} /> Jogos e resultados</span>
            <h2>Tabela da Copa 2026</h2>
          </div>
          <label className="searchBox">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar selecao, cidade ou fase" />
          </label>
        </div>
        <div className="filters" role="tablist" aria-label="Filtros de jogos">
          {["Todos", "Hoje", "Ao vivo", "Encerrados", "Proximos"].map((filter) => (
            <button key={filter} className={matchFilter === filter ? "active" : ""} onClick={() => setMatchFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>
        <div className="matchControls" aria-label="Ordem e grupos dos jogos">
          <CustomSelect
            label="Ordenar"
            value={matchOrder}
            onChange={setMatchOrder}
            options={[
              { value: "Data asc", label: "Data crescente" },
              { value: "Data desc", label: "Data decrescente" },
              { value: "Grupo", label: "Grupo A-L" }
            ]}
          />
          <CustomSelect
            label="Grupo"
            value={groupFilter}
            onChange={setGroupFilter}
            options={[
              { value: "Todos", label: "Todos os grupos" },
              ...groupOptions.map((g) => ({ value: g, label: `Grupo ${g}` }))
            ]}
          />
          <strong className="matchCount">{filteredMatches.length} jogos</strong>
        </div>
        <div className="matchGrid">
          {filteredMatches.slice(0, 36).map((match) => <MatchCard key={match.id} match={match} onSelect={setSelectedMatch} />)}
        </div>
      </section>

      <section className="section split">
        <div>
          <div className="sectionHead compact">
            <div>
              <span className="eyebrow"><Shield size={16} /> Classificacao</span>
              <h2>Grupos A-L</h2>
            </div>
          </div>
          <div className="groupGrid">
            {standings.map(({ group, rows }) => (
              <table className="groupTable" key={group}>
                <caption>Grupo {group}</caption>
                <thead>
                  <tr><th>Selecao</th><th>J</th><th>SG</th><th>Pts</th></tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.team}>
                      <td><Flag team={row.team} /> {row.team}</td>
                      <td>{row.j}</td>
                      <td>{row.sg}</td>
                      <td>{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </div>
        <aside className="upcomingPanel">
          <span className="eyebrow"><Clock3 size={16} /> Proximos jogos</span>
          {upcoming.map((match) => <MatchMini key={match.id} match={match} onSelect={setSelectedMatch} />)}
        </aside>
      </section>

      <section className="section" id="matamata">
        <div className="sectionHead">
          <div>
            <span className="eyebrow"><Trophy size={16} /> Fase eliminatoria</span>
            <h2>Tabela do Mata a Mata</h2>
          </div>
        </div>
        <KnockoutBracket matches={matches} onSelect={setSelectedMatch} />
      </section>

      <section className="section" id="historia">
        <div className="sectionHead">
          <div>
            <span className="eyebrow"><History size={16} /> Todas as Copas</span>
            <h2>Linha do tempo das finais</h2>
          </div>
          <div className="timelineActions">
            <button className="timelineNavButton" onClick={() => moveTimeline(-1)} disabled={timelineStart === 0} aria-label="Copas anteriores">
              <ChevronLeft size={20} />
            </button>
            <button className="timelineNavButton" onClick={() => moveTimeline(1)} disabled={timelineStart >= historicalCups.length - 6} aria-label="Proximas Copas">
              <ChevronRight size={20} />
            </button>
            <button className="sourceButton" onClick={() => loadLineups(selectedCup)}>
              <Users size={18} /> Carregar campo tatico
            </button>
          </div>
        </div>
        <div className="timelineShell">
          <div className="timeline">
            {timelineWindow.map((cup) => (
              <button
                className={`timelineItem ${selectedCup.year === cup.year ? "selected" : ""}`}
                key={cup.year}
                onClick={() => loadLineups(cup)}
              >
                <WikiImage title={cup.imageTitle} alt={`Foto da Copa de ${cup.year}`} />
                <span>{cup.year}</span>
                <strong>{cup.final}</strong>
                <small>{cup.host}</small>
              </button>
            ))}
          </div>
          <div className="timelineRail" aria-label="Navegacao por edicao da Copa">
            {historicalCups.map((cup, index) => (
              <button
                key={cup.year}
                className={selectedCup.year === cup.year ? "active" : ""}
                onClick={() => {
                  jumpTimeline(index);
                  loadLineups(cup);
                }}
              >
                <span>{cup.year}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="historyDetail">
          <div className="historyLineupPanel">
            {!!cupLineups.length && (
              <LineupSelector lineups={cupLineups} active={activeLineupTeam} onChange={setSelectedLineupTeam} />
            )}
            {lineupStatus && <p className="muted">{lineupStatus}</p>}
            {selectedLineup ? (
              <TacticalPitch key={selectedLineup.team} side={selectedLineup} />
            ) : (
              <div className="lineupEmpty">
                <Users size={48} />
                <p>Clique em "Carregar campo tatico" para ver a escalacao da final</p>
              </div>
            )}
          </div>
          <div className="historyInfoPanel">
            <span className="eyebrow"><Sparkles size={16} /> {selectedCup.year}</span>
            <h3>{selectedCup.final}</h3>
            <p className="historyMoment">{selectedCup.moment}</p>
            <dl>
              <div><dt>Campeao</dt><dd>{selectedCup.winner}</dd></div>
              <div><dt>Vice-campeo</dt><dd>{selectedCup.runnerUp}</dd></div>
              <div><dt>Melhores nomes</dt><dd>{selectedCup.best}</dd></div>
              <div><dt>Sede</dt><dd>{selectedCup.host}</dd></div>
            </dl>
            <div className="historyWikiImage">
              <WikiImage title={selectedCup.imageTitle} alt={`Copa do Mundo ${selectedCup.year}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="selecoes">
        <div className="sectionHead">
          <div>
            <span className="eyebrow"><Globe2 size={16} /> Participantes 2026</span>
            <h2>Historia e convocacao das selecoes</h2>
          </div>
        </div>
        <div className="teamGrid">
          {teams.map((team) => (
            <button className={`teamCard ${selectedTeam === team ? "selected" : ""}`} key={team} onClick={() => loadSquad(team)}>
              <Flag team={team} />
              <span>{team}</span>
            </button>
          ))}
        </div>
        <div className="teamDetail singleCol">
          <SquadPanel squad={squad} status={squadStatus} team={selectedTeam} onPlayerSelect={setSelectedPlayer} />
        </div>
      </section>

      <section className="section" id="estadios">
        <div className="sectionHead">
          <div>
            <span className="eyebrow"><MapPin size={16} /> Cidades-sede</span>
            <h2>Estadios da Copa 2026</h2>
          </div>
        </div>
        <div className="stadiumGrid">
          {stadiums2026.map((venue) => (
            <article className="stadiumCard" key={venue.stadium}>
              <WikiImage title={venue.wiki} alt={venue.stadium} />
              <div>
                <span>{venue.role}</span>
                <h3>{venue.fifaName}</h3>
                <p>{venue.stadium} - {venue.city}, {venue.country}</p>
                <small>Capacidade aproximada: {venue.capacity}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="assistir">
        <div className="sectionHead">
          <div>
            <span className="eyebrow"><Tv size={16} /> Onde assistir</span>
            <h2>Transmissao por mercado</h2>
          </div>
        </div>
        <div className="watchGrid">
          {watchInfo.map((item) => (
            <article className="watchCard" key={item.market}>
              <h3>{item.market}</h3>
              <strong>{item.channels}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div>
          <strong>Fontes e atualizacao</strong>
          <p>
            Resultados atualizados a cada minuto a partir do JSON publico. Fotos e resumos sao carregados da
            Wikipedia/Commons sob demanda.
          </p>
        </div>
        <div className="sources">
          {sourceLinks.map(([label, href]) => (
            <a href={href} target="_blank" rel="noreferrer" key={href}>{label} <ExternalLink size={14} /></a>
          ))}
        </div>
        <div className="footerCredit">
          Developed by Pedro Agostini
        </div>
      </footer>

      {selectedMatch && (
        <MatchModal
          match={selectedMatch}
          squads={matchSquads}
          onClose={() => setSelectedMatch(null)}
          onPlayerSelect={setSelectedPlayer}
        />
      )}

      {selectedPlayer && (
        <PlayerModal
          player={selectedPlayer.player}
          team={selectedPlayer.team}
          onClose={() => setSelectedPlayer(null)}
        />
      )}
    </main>
  );
}

function CustomSelect({ label, value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div className="customSelect" ref={ref}>
      {label && <span className="customSelectLabel">{label}</span>}
      <button className={`customSelectTrigger${open ? " open" : ""}`} onClick={() => setOpen(!open)}>
        <span>{current?.label || value}</span>
        <ChevronDown size={15} className={`customSelectChevron${open ? " rotated" : ""}`} />
      </button>
      {open && (
        <ul className="customSelectDropdown">
          {options.map((opt) => (
            <li key={opt.value}>
              <button
                className={opt.value === value ? "active" : ""}
                onClick={() => { onChange(opt.value); setOpen(false); }}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function KnockoutMatchCard({ match, onSelect }) {
  const hasScore = !!match.score?.ft;
  const [s1, s2] = match.score?.ft || [null, null];
  const pen = match.score?.p;
  const w1 = hasScore && (s1 > s2 || (s1 === s2 && pen && pen[0] > pen[1]));
  const w2 = hasScore && (s2 > s1 || (s1 === s2 && pen && pen[1] > pen[0]));
  return (
    <button className="knockoutMatch" onClick={() => onSelect(match)}>
      <div className={`knockoutTeam${w1 ? " winner" : hasScore && !w1 ? " loser" : ""}`}>
        <span className="knockoutTeamName"><Flag team={match.team1} />{match.team1}</span>
        {hasScore && <span className="knockoutScore">{s1}</span>}
      </div>
      <div className={`knockoutTeam${w2 ? " winner" : hasScore && !w2 ? " loser" : ""}`}>
        <span className="knockoutTeamName"><Flag team={match.team2} />{match.team2}</span>
        {hasScore && <span className="knockoutScore">{s2}</span>}
      </div>
      {pen && <div className="knockoutShootout">Pen: {pen[0]}-{pen[1]}</div>}
      {!hasScore && match.kickoff && (
        <div className="knockoutDate">{dateOnlyFormatter.format(match.kickoff)}</div>
      )}
    </button>
  );
}

function KnockoutBracket({ matches, onSelect }) {
  const [activePhase, setActivePhase] = useState(null);
  const knockoutMatches = matches.filter(isKnockoutMatch);

  const roundsMap = {};
  knockoutMatches.forEach((m) => {
    const info = knockoutRoundInfo(m.round);
    if (!info) return;
    if (!roundsMap[info.label]) roundsMap[info.label] = { ...info, matches: [] };
    roundsMap[info.label].matches.push(m);
  });
  const sortedRounds = Object.values(roundsMap).sort((a, b) => a.order - b.order);
  const currentLabel = activePhase || sortedRounds[0]?.label;
  const currentRound = sortedRounds.find((r) => r.label === currentLabel) || sortedRounds[0];

  if (!knockoutMatches.length) {
    return (
      <div className="knockoutEmpty">
        <Trophy size={48} />
        <p>A tabela do mata-a-mata sera publicada quando os jogos eliminatorios forem definidos.</p>
        <small>Os jogos da fase de grupos iniciam em junho de 2026.</small>
      </div>
    );
  }

  return (
    <div className="knockoutWrapper">
      <div className="knockoutPhaseSelector">
        {sortedRounds.map((round) => (
          <button
            key={round.label}
            className={`knockoutPhaseTab${currentLabel === round.label ? " active" : ""}`}
            onClick={() => setActivePhase(round.label)}
          >
            {round.label}
            <span className="knockoutPhaseCount">{round.matches.length}</span>
          </button>
        ))}
      </div>
      {currentRound && (
        <div className="knockoutMatchesGrid">
          {currentRound.matches.map((match) => (
            <KnockoutMatchCard key={match.id} match={match} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}

function LineupSelector({ lineups, active, onChange }) {
  return (
    <div className="lineupSelector">
      <span className="lineupSelectorLabel">Escalacao</span>
      <div className="lineupSelectorButtons">
        {lineups.map((side) => (
          <button
            key={side.team}
            className={`lineupSelectorBtn${active === side.team ? " active" : ""}`}
            onClick={() => onChange(side.team)}
          >
            <Flag team={side.team} />
            <span>{side.team}</span>
            {side.formation && <small>{side.formation}</small>}
          </button>
        ))}
      </div>
    </div>
  );
}

function MatchMini({ match, onSelect }) {
  return (
    <button className="matchMini" onClick={() => onSelect(match)}>
      <span>{match.group || match.round}</span>
      <strong><Flag team={match.team1} /> {match.team1} {displayScore(match)} {match.team2} <Flag team={match.team2} /></strong>
      <small>{formatter.format(match.kickoff)} - {match.ground}</small>
    </button>
  );
}

function MatchCard({ match, onSelect }) {
  const state = getMatchState(match);
  return (
    <button className={`matchCard state${state.replace(/\s/g, "")}`} onClick={() => onSelect(match)}>
      <div className="matchTop">
        <span>{match.group || match.round}</span>
        <strong>{matchStatusLabel(match)}</strong>
      </div>
      <div className="scoreRow">
        <TeamName team={match.team1} />
        <span className={`score ${state === "Ao vivo" ? "liveScore" : ""}`}>{displayScore(match)}</span>
        <TeamName team={match.team2} />
      </div>
      <div className="matchMeta">
        <span><Clock3 size={15} /> {formatter.format(match.kickoff)}</span>
        <span><MapPin size={15} /> {match.ground}</span>
      </div>
      {!!(match.goals1?.length || match.goals2?.length) && (
        <p className="goals">
          {[...(match.goals1 || []).map((goal) => `${goal.name} ${goal.minute}'`), ...(match.goals2 || []).map((goal) => `${goal.name} ${goal.minute}'`)].join(" | ")}
        </p>
      )}
      <span className="openMatch"><Link2 size={15} /> Ver transmissao, lances e escalacoes</span>
    </button>
  );
}

function MatchModal({ match, squads, onClose, onPlayerSelect }) {
  const state = getMatchState(match);
  const highlightsQuery = `${match.team1} ${match.team2} FIFA World Cup 2026 highlights`;
  const liveQuery = `${match.team1} ${match.team2} Copa 2026 ao vivo CazeTV`;
  const moments = buildNarratedMoments(match);

  return (
    <div className="modalBackdrop" role="dialog" aria-modal="true">
      <div className="matchModal">
        <button className="closeButton" onClick={onClose} aria-label="Fechar detalhes">
          <X size={20} />
        </button>
        <div className="modalHero">
          <div>
            <span className="eyebrow"><Radio size={16} /> {matchStatusLabel(match)}</span>
            <h2>{match.team1} {displayScore(match)} {match.team2}</h2>
            <p>{match.group || match.round} - {dateOnlyFormatter.format(match.kickoff)} - {match.ground}</p>
          </div>
          <div className="modalScore">
            <Flag team={match.team1} />
            <strong>{displayScore(match)}</strong>
            <Flag team={match.team2} />
          </div>
        </div>

        <div className="modalGrid">
          <section>
            <h3><PlayCircle size={20} /> Transmissao</h3>
            <div className="linkGrid">
              {broadcastLinks.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  <span>{link.market}</span>
                  <strong>{link.label}</strong>
                  <ExternalLink size={15} />
                </a>
              ))}
              <a href={searchUrl(liveQuery)} target="_blank" rel="noreferrer">
                <span>Busca do jogo</span>
                <strong>YouTube / CazeTV</strong>
                <Youtube size={15} />
              </a>
            </div>
          </section>

          <section>
            <h3><ListVideo size={20} /> Melhores momentos narrados</h3>
            <ol className="momentList">
              {moments.map((moment) => <li key={moment}>{moment}</li>)}
            </ol>
            {match.score?.ft && (
              <a className="highlightButton" href={searchUrl(highlightsQuery)} target="_blank" rel="noreferrer">
                <Youtube size={18} /> Procurar melhores momentos no YouTube
              </a>
            )}
          </section>
        </div>

        <section className="modalLineups">
          <h3><Shirt size={20} /> Escalacoes e convocados</h3>
          <p className="muted">
            Escalacoes oficiais de 2026 dependem da publicacao da fonte do jogo. Enquanto isso, o painel mostra a
            convocacao disponivel e aponta o Match Centre para a ficha oficial.
          </p>
          <div className="modalSquads">
            {[match.team1, match.team2].map((team) => (
              <div className="miniSquad" key={team}>
                <h4><Flag team={team} /> {team}</h4>
                {(squads[team] || []).slice(0, 11).map((player) => (
                  <button key={`${team}-${player.name}`} onClick={() => onPlayerSelect({ player, team })}>
                    {player.number} {player.name}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function TacticalPitch({ side }) {
  const positionedPlayers = layoutLinePlayers(side.lines?.length ? side.lines : [side.starters]);
  return (
    <div className="tacticalCard">
      <div className="tacticalHeader">
        <h4>{side.team}</h4>
        <span>{side.formation || "Fonte textual"}</span>
      </div>
      <div className="pitch">
        {positionedPlayers.map((player, index) => {
          return (
            <div className="playerDot" key={`${side.team}-${player.name}-${index}`} style={{ left: `${player.x}%`, top: `${player.y}%` }}>
              <span>{player.position || index + 1}</span>
              <strong>{player.name}</strong>
            </div>
          );
        })}
      </div>
      <details>
        <summary>Substituicoes registradas</summary>
        <ol>
          {(side.substitutes || []).map((player) => <li key={player}>{player}</li>)}
        </ol>
      </details>
    </div>
  );
}

function SquadPanel({ squad, status, team, onPlayerSelect }) {
  const grouped = groupSquad(squad);
  return (
    <div className="squadPanel">
      <div className="squadPanelHead">
        <h3>Convocacao 2026</h3>
        <span>{squad.length || 0} jogadores</span>
      </div>
      {status && <p className="muted">{status}</p>}
      <div className="squadSections">
        {roleOrder.map((role) => (
          <section className="squadSection" key={role}>
            <h4>{roleLabels[role]}</h4>
            <div className="squadCards">
              {(grouped[role] || []).map((player) => (
                <button className="playerCard" key={`${player.number}-${player.name}`} onClick={() => onPlayerSelect({ player, team })}>
                  <span>{player.number}</span>
                  <strong>{player.name}</strong>
                  <small>{player.role} - nasc. {player.birth}</small>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function PlayerModal({ player, team, onClose }) {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("Carregando carreira do jogador...");

  useEffect(() => {
    let ignore = false;
    async function load() {
      setStatus("Carregando carreira do jogador...");
      try {
        const data = await fetchPlayerProfile(player, team);
        if (!ignore) {
          setProfile(data);
          setStatus("");
        }
      } catch (error) {
        if (!ignore) setStatus(error.message);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [player, team]);

  const worldCups = (profile?.tournaments || []).filter((item) => /world cup|copa do mundo/i.test(item));
  const otherTournaments = (profile?.tournaments || []).filter((item) => !/world cup|copa do mundo/i.test(item)).slice(0, 12);

  return (
    <div className="modalBackdrop" role="dialog" aria-modal="true">
      <div className="playerModal">
        <button className="closeButton" onClick={onClose} aria-label="Fechar jogador">
          <X size={20} />
        </button>
        <div className="playerProfileHero">
          <div className="playerPortrait">
            {profile?.image ? <img src={profile.image} alt={profile.name} loading="lazy" decoding="async" /> : <Shirt size={72} />}
          </div>
          <div>
            <span className="eyebrow"><Star size={16} /> {team}</span>
            <h2>{profile?.name || player.name}</h2>
            <p>{profile?.description || `${roleLabels[player.role] || player.role} - camisa ${player.number || "-"}`}</p>
            <div className="playerChips">
              <span>Camisa {player.number || "-"}</span>
              <span>{roleLabels[player.role] || player.role}</span>
              {player.birth && <span>Nasc. {player.birth}</span>}
            </div>
          </div>
        </div>

        {status && <p className="muted profileStatus">{status}</p>}
        {profile && (
          <div className="profileGrid">
            <section className="profileSummary">
              <h3>Sobre o jogador</h3>
              <p>{profile.extract}</p>
              <a className="highlightButton" href={profile.page} target="_blank" rel="noreferrer">
                <ExternalLink size={18} /> Ver perfil completo na Wikipedia
              </a>
            </section>

            <ProfileList title="Clubes na carreira" items={profile.clubs} empty="Clubes nao encontrados no Wikidata." icon={<Shirt size={15} />} />
            <ProfileList title="Titulos e premios" items={profile.honors} empty="Titulos nao encontrados no Wikidata." icon={<Trophy size={15} />} />
            {worldCups.length > 0 && (
              <ProfileList title="Historico em Copas do Mundo" items={worldCups} empty="" icon={<Globe2 size={15} />} />
            )}
            {otherTournaments.length > 0 && (
              <ProfileList title="Outros torneios" items={otherTournaments} empty="" icon={<Shield size={15} />} />
            )}

            <section className="profileSearches">
              <h3>Links rapidos</h3>
              <div className="linkGrid">
                <a href={wikipediaSearchUrl(`${player.name} career stats`)} target="_blank" rel="noreferrer">
                  <span>Estatisticas</span>
                  <strong>Carreira detalhada</strong>
                  <ExternalLink size={15} />
                </a>
                <a href={searchUrl(`${player.name} ${team} highlights`)} target="_blank" rel="noreferrer">
                  <span>Video</span>
                  <strong>Melhores momentos</strong>
                  <Youtube size={15} />
                </a>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileList({ title, items, empty, icon }) {
  return (
    <section className="profileList">
      <h3>{icon && <span className="profileListIcon">{icon}</span>}{title}</h3>
      {items?.length ? (
        <ul>
          {items.slice(0, 24).map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : (
        <p className="muted">{empty}</p>
      )}
    </section>
  );
}

function TeamName({ team }) {
  return <span className="teamName"><Flag team={team} /> <span className="teamLabel">{team}</span></span>;
}

function Flag({ team }) {
  const [failed, setFailed] = useState(false);
  const src = flagUrl(team);
  useEffect(() => setFailed(false), [src]);
  return src && !failed ? (
    <img className="flag" src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
  ) : (
    <span className="flag empty" title={team} />
  );
}

createRoot(document.getElementById("root")).render(<App />);
