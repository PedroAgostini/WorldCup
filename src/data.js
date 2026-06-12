export const liveScheduleUrl =
  "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json";

export const espnScoreboardUrl =
  "https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard";

export const fullMatchBaseUrl =
  "https://raw.githubusercontent.com/openfootball/worldcup/master/more";

export const trophyImageUrl =
  "https://upload.wikimedia.org/wikipedia/commons/1/10/FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_04.jpg";

export const emblemImageUrl =
  "https://commons.wikimedia.org/wiki/Special:FilePath/2026_FIFA_World_Cup_emblem_(with_wordmark).svg";

export const broadcastLinks = [
  ["CazeTV YouTube", "Brasil", "https://www.youtube.com/@CazeTV"],
  ["FIFA Match Centre", "Global", "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures"],
  ["FIFA YouTube", "Highlights", "https://www.youtube.com/@fifa"],
  ["FOX One", "EUA ingles", "https://www.fox.com/soccer/fifa-world-cup"],
  ["Peacock", "EUA espanhol", "https://www.peacocktv.com/sports/soccer/fifa-world-cup"]
].map(([label, market, href]) => ({ label, market, href }));

export const roleLabels = {
  GK: "Goleiros",
  DF: "Defensores",
  MF: "Meio-campistas",
  FW: "Atacantes"
};

export const roleOrder = ["GK", "DF", "MF", "FW"];

export const groups2026 = [
  ["A", ["Mexico", "South Africa", "South Korea", "Czech Republic"]],
  ["B", ["Canada", "Switzerland", "Qatar", "Bosnia & Herzegovina"]],
  ["C", ["Brazil", "Morocco", "Haiti", "Scotland"]],
  ["D", ["USA", "Paraguay", "Australia", "Turkey"]],
  ["E", ["Germany", "Curacao", "Ivory Coast", "Ecuador"]],
  ["F", ["Netherlands", "Japan", "Sweden", "Tunisia"]],
  ["G", ["Belgium", "Egypt", "Iran", "New Zealand"]],
  ["H", ["Spain", "Cape Verde", "Saudi Arabia", "Uruguay"]],
  ["I", ["France", "Senegal", "Norway", "Iraq"]],
  ["J", ["Argentina", "Algeria", "Austria", "Jordan"]],
  ["K", ["Portugal", "DR Congo", "Uzbekistan", "Colombia"]],
  ["L", ["England", "Croatia", "Ghana", "Panama"]]
];

export const teamCodes = {
  Algeria: "dz",
  Argentina: "ar",
  Australia: "au",
  Austria: "at",
  Belgium: "be",
  "Bosnia & Herzegovina": "ba",
  Brazil: "br",
  Brasil: "br",
  Bulgaria: "bg",
  Canada: "ca",
  "Cape Verde": "cv",
  Colombia: "co",
  Croatia: "hr",
  Curacao: "cw",
  "Curaçao": "cw",
  Czechoslovakia: "cz",
  "Czech Republic": "cz",
  Czechia: "cz",
  Denmark: "dk",
  "DR Congo": "cd",
  Ecuador: "ec",
  Egypt: "eg",
  England: "gb-eng",
  Franca: "fr",
  France: "fr",
  Germany: "de",
  "Germany FR": "de",
  Ghana: "gh",
  Greece: "gr",
  Haiti: "ht",
  Hungary: "hu",
  Iran: "ir",
  Iraq: "iq",
  Italia: "it",
  Italy: "it",
  "Ivory Coast": "ci",
  "Côte d'Ivoire": "ci",
  Japan: "jp",
  Jordan: "jo",
  Mexico: "mx",
  Morocco: "ma",
  Netherlands: "nl",
  "New Zealand": "nz",
  Norway: "no",
  Panama: "pa",
  Paraguay: "py",
  Poland: "pl",
  Portugal: "pt",
  Qatar: "qa",
  Romania: "ro",
  "Saudi Arabia": "sa",
  Scotland: "gb-sct",
  Senegal: "sn",
  "South Africa": "za",
  "South Korea": "kr",
  "Soviet Union": "ru",
  Spain: "es",
  Sweden: "se",
  Switzerland: "ch",
  Tchecoslovaquia: "cz",
  Tunisia: "tn",
  Turkey: "tr",
  Uruguai: "uy",
  Uruguay: "uy",
  USA: "us",
  "United States": "us",
  Uzbekistan: "uz",
  "West Germany": "de",
  Yugoslavia: "rs"
};

export const teamWikiTitles = {
  USA: "United States men's national soccer team",
  England: "England national football team",
  Scotland: "Scotland national football team",
  Curacao: "Curacao national football team",
  "Ivory Coast": "Ivory Coast national football team",
  "DR Congo": "DR Congo national football team",
  "Czech Republic": "Czech Republic national football team",
  "Bosnia & Herzegovina": "Bosnia and Herzegovina national football team"
};

export const stadiums2026 = [
  ["New York/New Jersey", "New York New Jersey Stadium", "MetLife Stadium", "Estados Unidos", "82.500", "Final"],
  ["Mexico City", "Mexico City Stadium", "Estadio Azteca", "Mexico", "83.000", "Abertura"],
  ["Dallas", "Dallas Stadium", "AT&T Stadium", "Estados Unidos", "94.000", "Semifinal"],
  ["Atlanta", "Atlanta Stadium", "Mercedes-Benz Stadium", "Estados Unidos", "75.000", "Semifinal"],
  ["Los Angeles", "Los Angeles Stadium", "SoFi Stadium", "Estados Unidos", "70.000", "Quartas"],
  ["Miami", "Miami Stadium", "Hard Rock Stadium", "Estados Unidos", "65.000", "3o lugar"],
  ["Boston", "Boston Stadium", "Gillette Stadium", "Estados Unidos", "65.000", "Quartas"],
  ["Kansas City", "Kansas City Stadium", "Arrowhead Stadium", "Estados Unidos", "73.000", "Quartas"],
  ["Houston", "Houston Stadium", "NRG Stadium", "Estados Unidos", "72.000", "Oitavas"],
  ["Philadelphia", "Philadelphia Stadium", "Lincoln Financial Field", "Estados Unidos", "69.000", "Oitavas"],
  ["Seattle", "Seattle Stadium", "Lumen Field", "Estados Unidos", "69.000", "Oitavas"],
  ["San Francisco Bay Area", "Bay Area Stadium", "Levi's Stadium", "Estados Unidos", "71.000", "32 avos"],
  ["Toronto", "Toronto Stadium", "BMO Field", "Canada", "45.000", "32 avos"],
  ["Vancouver", "Vancouver Stadium", "BC Place", "Canada", "54.000", "Oitavas"],
  ["Guadalajara", "Guadalajara Stadium", "Estadio Akron", "Mexico", "48.000", "Grupos"],
  ["Monterrey", "Monterrey Stadium", "Estadio BBVA", "Mexico", "53.500", "32 avos"]
].map(([city, fifaName, stadium, country, capacity, role]) => ({
  city,
  fifaName,
  stadium,
  country,
  capacity,
  role,
  wiki: stadium
}));

export const historicalCups = [
  [1930, "Uruguai", "Uruguai 4-2 Argentina", "Uruguai", "Argentina", "Jose Nasazzi e Guillermo Stabile", "A primeira Copa terminou em Montevideu, com virada uruguaia diante da Argentina e enorme carga simbolica para o futebol sul-americano.", "1930 FIFA World Cup"],
  [1934, "Italia", "Italia 2-1 Tchecoslovaquia (pro.)", "Italia", "Czechoslovakia", "Giuseppe Meazza", "A Italia venceu em casa em uma Copa de eliminatorias diretas, marcada por pressao politica e jogos fisicos.", "1934 FIFA World Cup"],
  [1938, "Franca", "Italia 4-2 Hungria", "Italia", "Hungary", "Leonidas da Silva", "A bicampea Italia confirmou dominio antes da pausa causada pela Segunda Guerra; Leonidas virou fenomeno mundial pelo Brasil.", "1938 FIFA World Cup"],
  [1950, "Brasil", "Uruguai 2-1 Brasil (quadrangular final)", "Uruguai", "Brazil", "Obdulio Varela e Ademir", "O Maracanazo decidiu a Copa em um quadrangular final: Ghiggia virou heroi uruguaio e o Maracana silenciou.", "1950 FIFA World Cup"],
  [1954, "Suica", "Alemanha Ocidental 3-2 Hungria", "West Germany", "Hungary", "Ferenc Puskas, Fritz Walter e Sandor Kocsis", "O Milagre de Berna derrubou a Hungria Magica, ate entao favorita absoluta e invicta havia anos.", "1954 FIFA World Cup"],
  [1958, "Suecia", "Brasil 5-2 Suecia", "Brasil", "Sweden", "Didi, Pele e Garrincha", "Pele, aos 17 anos, encantou o mundo; Didi comandou o meio-campo e o Brasil ganhou sua primeira estrela.", "1958 FIFA World Cup"],
  [1962, "Chile", "Brasil 3-1 Tchecoslovaquia", "Brasil", "Czechoslovakia", "Garrincha", "Com Pele lesionado cedo, Garrincha assumiu a Copa e levou o Brasil ao bicampeonato.", "1962 FIFA World Cup"],
  [1966, "Inglaterra", "Inglaterra 4-2 Alemanha Ocidental (pro.)", "England", "West Germany", "Bobby Charlton e Eusebio", "O gol de Geoff Hurst no travessao virou debate eterno; a Inglaterra levantou sua unica Copa.", "1966 FIFA World Cup"],
  [1970, "Mexico", "Brasil 4-1 Italia", "Brasil", "Italy", "Pele, Jairzinho e Gerson", "A selecao de 1970 consolidou uma das equipes mais celebradas da historia com futebol ofensivo e fluido.", "1970 FIFA World Cup"],
  [1974, "Alemanha Ocidental", "Alemanha Ocidental 2-1 Holanda", "West Germany", "Netherlands", "Johan Cruyff e Franz Beckenbauer", "O futebol total holandes brilhou, mas a frieza alema decidiu a final em Munique.", "1974 FIFA World Cup"],
  [1978, "Argentina", "Argentina 3-1 Holanda (pro.)", "Argentina", "Netherlands", "Mario Kempes", "Kempes marcou duas vezes na final e virou o rosto da primeira conquista argentina.", "1978 FIFA World Cup"],
  [1982, "Espanha", "Italia 3-1 Alemanha Ocidental", "Italy", "West Germany", "Paolo Rossi", "Rossi ressurgiu no mata-mata, eliminou o Brasil de Tele Santana e liderou a Azzurra ao tri.", "1982 FIFA World Cup"],
  [1986, "Mexico", "Argentina 3-2 Alemanha Ocidental", "Argentina", "West Germany", "Diego Maradona", "Maradona fez a Copa de um genio: Mao de Deus, gol do seculo e passe decisivo na final.", "1986 FIFA World Cup"],
  [1990, "Italia", "Alemanha Ocidental 1-0 Argentina", "West Germany", "Argentina", "Salvatore Schillaci e Lothar Matthaus", "Uma final tensa foi decidida por penalti de Brehme; Schillaci virou artilheiro-surpresa.", "1990 FIFA World Cup"],
  [1994, "Estados Unidos", "Brasil 0-0 Italia (3-2 pen.)", "Brasil", "Italy", "Romario e Roberto Baggio", "A primeira final decidida nos penaltis deu o tetra ao Brasil, com Romario como simbolo tecnico.", "1994 FIFA World Cup"],
  [1998, "Franca", "Franca 3-0 Brasil", "France", "Brazil", "Zinedine Zidane e Ronaldo", "Zidane marcou duas vezes de cabeca e a Franca conquistou sua primeira Copa em casa.", "1998 FIFA World Cup"],
  [2002, "Coreia do Sul/Japao", "Brasil 2-0 Alemanha", "Brasil", "Germany", "Ronaldo e Oliver Kahn", "Ronaldo voltou do drama fisico, fez oito gols e decidiu a final para o penta brasileiro.", "2002 FIFA World Cup"],
  [2006, "Alemanha", "Italia 1-1 Franca (5-3 pen.)", "Italy", "France", "Zinedine Zidane, Fabio Cannavaro e Andrea Pirlo", "A cabecada de Zidane marcou a final, mas a Italia venceu nos penaltis e fechou uma campanha defensiva enorme.", "2006 FIFA World Cup"],
  [2010, "Africa do Sul", "Espanha 1-0 Holanda (pro.)", "Spain", "Netherlands", "Diego Forlan, Xavi e Andres Iniesta", "Iniesta decidiu no fim da prorrogacao e a Espanha coroou a era do toque e posse.", "2010 FIFA World Cup"],
  [2014, "Brasil", "Alemanha 1-0 Argentina (pro.)", "Germany", "Argentina", "Lionel Messi, James Rodriguez e Manuel Neuer", "Gotze decidiu no Maracana; a Alemanha chegou ao tetra apos o historico 7-1 na semifinal.", "2014 FIFA World Cup"],
  [2018, "Russia", "Franca 4-2 Croacia", "France", "Croatia", "Luka Modric, Kylian Mbappe e Antoine Griezmann", "A Croacia fez campanha heroica, mas a Franca de Mbappe e Griezmann foi letal na final.", "2018 FIFA World Cup"],
  [2022, "Catar", "Argentina 3-3 Franca (4-2 pen.)", "Argentina", "France", "Lionel Messi e Kylian Mbappe", "Uma das maiores finais: Messi ergueu a taca, Mbappe fez hat-trick e a Argentina venceu nos penaltis.", "2022 FIFA World Cup"]
].map(([year, host, final, winner, runnerUp, best, moment, imageTitle]) => ({
  year,
  host,
  final,
  winner,
  runnerUp,
  best,
  moment,
  imageTitle
}));

export const watchInfo = [
  {
    market: "Brasil",
    channels: "CazeTV, Globo, SporTV e Globoplay",
    note:
      "A CazeTV anunciou transmissao dos 104 jogos; a Globo exibira jogos do Brasil, a final e parte da competicao."
  },
  {
    market: "Estados Unidos",
    channels: "FOX, FS1, FOX One, Telemundo, Universo e Peacock",
    note:
      "FOX/FS1 cobrem em ingles; Telemundo/Universo/Peacock cobrem em espanhol, com parte dos jogos na TV aberta."
  },
  {
    market: "Canada",
    channels: "TSN, CTV e RDS",
    note:
      "Transmissao nacional em ingles e frances, com jogos dos anfitrioes em destaque."
  },
  {
    market: "Mexico",
    channels: "TelevisaUnivision, TV Azteca e plataformas locais",
    note:
      "A programacao pode variar por pacote e sinal local; confira a grade no dia do jogo."
  }
];

export const sourceLinks = [
  ["FIFA - calendario e sedes", "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/match-schedule-fixtures-results-teams-stadiums"],
  ["OpenFootball worldcup.json", "https://github.com/openfootball/worldcup.json"],
  ["OpenFootball lineups", "https://github.com/openfootball/worldcup/tree/master/more"],
  ["Fjelstul World Cup Database", "https://github.com/jfjelstul/worldcup"],
  ["FIFA - acordo CazeTV Brasil", "https://inside.fifa.com/news/cazetv-agreement-strengthens-world-cup-26-coverage-in-brazil"],
  ["Wikipedia/Commons imagens", "https://www.wikipedia.org/"]
];
