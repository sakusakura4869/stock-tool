// ===== ドット絵のダックスを作る関数 =====
// mood：にっこり / ふつう / しんぱい
// face：true なら顔だけ（上の12行）
// 20×20マスの絵を、1マス＝1つの四角（rect）にしてSVGで描きます

// 絵の元：1文字＝1マス（. は透明）
const DACHS_ROWS = [
  "......OOOOOOOO......",
  "....OOFFFFFFFFOO....",
  "...OFFFFFFFFFFFFO...",
  "..OOFFFFFFFFFFFFOO..",
  ".ODDOFFFFFFFFFFODDO.",
  ".ODDOFEWFFFFEWFODDO.",
  ".ODDOFEEFFFFEEFODDO.",
  ".ODDOFFFMNNMFFFODDO.",
  ".ODDOFPFMMMMFPFODDO.",
  ".ODDDOFFFMMFFFODDDO.",
  "..ODDDOOFFFFOODDDO..",
  "...OOO.OFFFFO.OOO...",
  "......OFFFFFFO......",
  ".....OFFFFFFFFO.....",
  ".....OFFFFFFFFO.OO..",
  ".....OFFMMMMFFOOFO..",
  "....OOFFMMMMFFFFO...",
  "...OFFOFFFFFFOFFO...",
  "...OFFOOOOOOOOFFO...",
  "....OOO......OOO....",
];

// 文字ごとの色（O＝フチ、F＝毛、D＝耳、M＝口のまわり、E＝目、W＝目の光、N＝鼻、P＝ほっぺ、R＝口の中、B＝汗）
const DACHS_COLORS = {
  O: "#3A2010", F: "#F0A868", D: "#C86E3C", M: "#F8D0A0", E: "#281810",
  W: "#FFFFFF", N: "#5A321E", P: "#F08C8C", R: "#E04848", B: "#68B8F8",
};

function dachsSVG(mood = "ふつう", face = false) {
  const rows = DACHS_ROWS.map((r) => r.split(""));

  // 表情を変える（[行, 列] のマスを塗りかえる）
  const paint = (cells, ch) => cells.forEach(([y, x]) => { rows[y][x] = ch; });
  if (mood === "にっこり") {
    paint([[5, 6], [5, 7], [6, 6], [6, 7], [5, 12], [5, 13], [6, 12], [6, 13]], "F"); // 目を消して
    paint([[6, 5], [5, 6], [6, 7], [6, 12], [5, 13], [6, 14]], "E");                 // 「^」の目に
    paint([[8, 9], [8, 10]], "R");                                                   // 口を開ける
  }
  if (mood === "しんぱい") {
    paint([[5, 6], [5, 7], [5, 12], [5, 13], [6, 6], [6, 13]], "F");                 // 目を小さく
    paint([[4, 7], [5, 6], [4, 12], [5, 13]], "E");                                  // 八の字の眉
    paint([[1, 17], [2, 17], [2, 18], [3, 17], [3, 18]], "B");                       // 汗
  }

  const used = face ? rows.slice(0, 12) : rows;
  let rects = "";
  used.forEach((row, y) => row.forEach((ch, x) => {
    if (DACHS_COLORS[ch]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${DACHS_COLORS[ch]}"/>`;
  }));

  return `<svg class="c-dachs" viewBox="0 0 20 ${used.length}" shape-rendering="crispEdges" role="img" aria-label="ドット絵のダックスフンド（${mood}）">${rects}</svg>`;
}

// ===== 8×8マスの小さなドット絵アイコン =====
// 見出しの左につける（使い方：<h2 data-icon="coin">）
const ICON_COLORS = {
  O: "#0A0A1A", Y: "#FFD166", d: "#D9A441", W: "#F7F7FF", B: "#8ED8FF", b: "#A0643C",
  R: "#FF2E88", G: "#4EF3C9", L: "#B8A9FF", S: "#C8C8E8",
};
const ICONS = {
  coin: ["..OOOO..", ".OYYYYO.", "OYWYYYYO", "OYWYYYdO", "OYYYYYdO", "OYYYYddO", ".OYdddO.", "..OOOO.."],
  glass: [".OOOO...", "OWBBWO..", "OBBBBO..", "OBBBBO..", "OWBBWO..", ".OOOOOO.", ".....ObO", "......OO"],
  bag: ["..OYYO..", "...OO...", "..ObbO..", ".ObbbbO.", "ObbYYbbO", "ObbbbbbO", "ObbbbbbO", ".OOOOOO."],
  book: ["OOOOOOO.", "ORRRRRRO", "ORWWWWRO", "ORRRRRRO", "ORWWWRRO", "ORRRRRRO", "ORRRRRRO", "OOOOOOO."],
  hourglass: ["OOOOOOOO", ".OYYYYO.", "..OYYO..", "...OO...", "..O..O..", ".O.YY.O.", "OYYYYYYO", "OOOOOOOO"],
  save: ["OOOOOOO.", "OGWWWGOO", "OGWWWGGO", "OGGGGGGO", "OGOOOOGO", "OGOWWOGO", "OGOWWOGO", "OOOOOOOO"],
  sword: ["......OS", ".....OSO", "....OSO.", "...OSO..", "O.OSO...", ".OYO....", "OYdO....", "OO..O..."],
  shield: ["OOOOOOOO", "OLLLLLLO", "OLYYYYLO", "OLYLLYLO", "OLYYYYLO", ".OLLLLO.", "..OLLO..", "...OO..."],
  heart: [".OO..OO.", "ORRO ORRO".replace(" ", ""), "ORRRRRRO", "ORWRRRRO", ".ORRRRO.", "..ORRO..", "...OO...", "........"],
  flag: ["O.......", "OGGGGG..", "OGGWGGG.", "OGGGGG..", "O.......", "O.......", "O.......", "OO......"],
  warn: ["...OO...", "..OYYO..", "..OYYO..", ".OYOOYO.", ".OYOOYO.", "OYYYYYYO", "OYYOOYYO", "OOOOOOOO"],
  cloud: ["........", "...OOO..", "..OWWWO.", ".OWWWWWO", "OWWWWWWO", "OSSSSSSO", ".OOOOOO.", "........"],
  sun: ["...YY...", ".Y.YY.Y.", "..YYYY..", "YYYWYYYY", "YYYYYYYY", "..YYYY..", ".Y.YY.Y.", "...YY..."],
  rain: ["...OOO..", "..OWWWO.", ".OWWWWWO", "OSSSSSSO", ".OOOOOO.", "........", ".B..B..B", "B..B..B."],
};

function iconSVG(name, className = "c-icon") {
  const rows = ICONS[name];
  if (!rows) return "";
  let rects = "";
  rows.forEach((row, y) => row.split("").forEach((ch, x) => {
    if (ICON_COLORS[ch]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${ICON_COLORS[ch]}"/>`;
  }));
  return `<svg class="${className}" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
