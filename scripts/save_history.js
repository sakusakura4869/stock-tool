// ===== 毎週の判断を記録する =====
// docs/data.json を読んで、その日の「ツールの判断」を docs/history/日付.json に保存する
// （GitHub Actions で report.py のあとに動かす）
//
// ・判定のルールは、ページと同じ docs/js/judge.js を使う
// ・同じ日付のファイルがすでにあれば、前の判断は書きかえない（あとで足された銘柄だけ追加する）
//   → あとから結果に合わせて、判断を書きかえられないようにするため

const fs = require("fs");
const path = require("path");
const { LOGIC_VERSION, CTX, scoreOf, judgeOf } = require("../docs/js/judge.js");

const DOCS = path.join(__dirname, "..", "docs");
const HISTORY = path.join(DOCS, "history");
const MODES = ["順張り", "逆張り"];

const data = JSON.parse(fs.readFileSync(path.join(DOCS, "data.json"), "utf-8"));

// 記録するのは土曜日のデータだけ（週に1回の判断にそろえるため）
// 　週の途中に watchlist.csv を変えて動いたときは、記録しないで終わる
// 　（どうしても記録したいときは node scripts/save_history.js --force）
const isSaturday = new Date(`${data.updated}T00:00:00Z`).getUTCDay() === 6;
if (!isSaturday && !process.argv.includes("--force")) {
    console.log(`${data.updated} は土曜日ではないので、判断の記録はしません`);
    process.exit(0);
}
CTX.market = Object.fromEntries(data.market.map((x) => [x["指標"], x]));
CTX.weather = data.weather;

// その日の判断を作る
const stocks = data.stocks
    .filter((s) => s["Close"] !== null && s["Close"] !== undefined)
    .map((s) => {
        const row = { code: s["コード"], name: s["銘柄"], sector: s["分野"], role: s["役割"] || "", close: s["Close"] };
        MODES.forEach((mode) => {
            row[mode] = { lv: scoreOf(s, mode), judge: judgeOf(s, mode) };
        });
        return row;
    });

// 指数の終値（あとで「指数とくらべる」ときに使う）
const market = Object.fromEntries(data.market.map((x) => [x["指標"], x["Close"]]));

fs.mkdirSync(HISTORY, { recursive: true });
const file = path.join(HISTORY, `${data.updated}.json`);

let snap = { date: data.updated, logic: LOGIC_VERSION, weather: data.weather, market, stocks };
if (fs.existsSync(file)) {
    // すでにある日 → 前の判断はそのまま。新しい銘柄だけ足す
    const old = JSON.parse(fs.readFileSync(file, "utf-8"));
    const known = new Set(old.stocks.map((x) => x.code));
    const added = stocks.filter((x) => !known.has(x.code));
    snap = { ...old, stocks: [...old.stocks, ...added] };
    console.log(`${data.updated} はもう記録があります。足した銘柄：${added.length}件`);
} else {
    console.log(`${data.updated} の判断を記録しました（${stocks.length}銘柄）`);
}
fs.writeFileSync(file, JSON.stringify(snap, null, 1));

// 記録した日付の一覧（ページはこれを見て、どのファイルを読むか決める）
const dates = fs.readdirSync(HISTORY)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .map((f) => f.replace(".json", ""))
    .sort();
fs.writeFileSync(path.join(HISTORY, "index.json"), JSON.stringify(dates));
