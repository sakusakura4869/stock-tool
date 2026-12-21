// ===== 天気ごとの設定 =====
const WEATHER = {
    "晴れ": { mood: "にっこり", word: "攻めやすい空気", color: "up", icon: "sun" },
    "くもり": { mood: "ふつう", word: "守り寄り", color: "up", icon: "cloud" },
    "雨": { mood: "しんぱい", word: "守り優先", color: "down", icon: "rain" },
};

// ===== 用語ミニ辞典のデータ =====
const GLOSSARY = [
    { term: "市場の天気", what: "市場全体の空気を天気で表したもの。主要指数の流れとVIXで決まる。", how: "晴れ＝攻めやすい、くもり＝慎重に、雨＝守り優先。" },
    { term: "VIX（恐怖指数）", what: "市場の「こわがり度」。", how: "20超えで不安強め、30超えはかなり怖がっている状態。" },
    { term: "移動平均線（13週線・26週線）", what: "過去約3か月・約半年の終値の平均。", how: "株価が線より上なら上向き。終値＞13週線＞26週線は上昇の並び。" },
    { term: "順張り・逆張り", what: "順張りは上がっている株に乗る作戦、逆張りは下がった株を安く買う作戦。", how: "上のボタンで切り替えると、Lv.と注目する銘柄が変わる。" },
    { term: "Lv.（順張りモード）", what: "上昇の勢いを10項目でチェックした点数（Lv.0〜10）。", how: "銘柄カードの「Lv.の内訳」で、どの項目に当てはまったか見られる。" },
    { term: "Lv.（逆張りモード）", what: "売られすぎ・安値圏・下げ止まりを10項目でチェックした点数（Lv.0〜10）。", how: "Lv.が高くても買いの合図ではない。下がっている理由や下げ止まりも確認する。" },
    { term: "出来高", what: "その週に売り買いされた株の数。", how: "いつもより多いときは、注目が集まっているサイン。" },
    { term: "過熱度（RSI）", what: "最近どれくらい買われたかを0〜100で表したもの。", how: "70以上は買われすぎ、30以下は売られすぎ。" },
    { term: "位置（52週）", what: "1年の安値を0%、高値を100%としたときの今の場所。", how: "100%に近いほど高値圏、0%に近いほど安値圏。" },
    { term: "目標株価", what: "アナリストが予想する株価の平均。", how: "あくまで予想。株価が急に動くと更新が遅れることも多い。今の株価と大きくちがいすぎるときは「データ確認中」として使わない。" },
    { term: "PER（株価収益率）", what: "株価が、1株あたりの1年の利益の何倍か。", how: "低いほど利益に対して割安。目安は15倍前後だけど、業種によってちがうので同じ業種どうしでくらべる。" },
    { term: "PBR（株価純資産倍率）", what: "株価が、1株あたりの会社の純資産（持ち物から借金を引いたもの）の何倍か。", how: "1倍より低いと、会社の資産に対して割安と言われる。" },
    { term: "ROE（自己資本利益率）", what: "株主のお金を使って、1年に何%の利益を出したか。", how: "高いほど効率よく稼いでいる。8〜10%以上が目安と言われる。" },
    { term: "配当利回り", what: "1年分の配当（予想）が、今の株価の何%か。", how: "高いほど配当が多い。ただし、株価が大きく下がって利回りが高く見えることもある。" },
    { term: "損切りライン・利確ライン", what: "「ここまで下がったら売る」「ここまで上がったら売る」と、買う前に決めておく価格。", how: "感情で判断しないためのルール。初期値の損切り-8%・利確+20%は、投資家ウィリアム・オニールの考え方が参考。" },
    { term: "平均取得単価", what: "何回かに分けて買ったときの、1株あたりの平均の値段。", how: "（買った金額の合計）÷（株数の合計）。損益はこの値段をもとに計算する。" },
    { term: "SOX指数・ドル円・米10年金利", what: "半導体業界の指数／1ドルが何円か／アメリカの長期金利。", how: "円安は輸出企業に追い風、金利上昇は成長株に逆風。" },
];

// ===== チェックリストの項目 =====
// 毎週土曜の30分の流れ：市場 → 銘柄 → 売買の判断 → 保有 → 記録・ふりかえり
const CHECKS = ["市場の空気を見た", "監視銘柄を見た", "売買を決めた（見送りもOK）", "もっている株を確認した", "記録・ふりかえりをした"];

// ===== 株の言葉の「かんたんな意味」 =====
// 文章の中にこの言葉が出てきたら、うしろに（意味）を付ける
const GLOSS = [
    ["SOX指数", "半導体の会社の株をまとめた指数"],
    ["VIX", "市場のこわがり度"],
    ["RSI", "買われすぎ・売られすぎの目安"],
    ["主要指数", "日経平均など、市場全体の株価の目安"],
    ["13週線", "約3か月の平均株価"],
    ["26週線", "約半年の平均株価"],
    ["目標株価", "アナリストが予想する株価"],
    ["決算", "会社の成績発表"],
    ["高値圏", "1年の中で高いあたり"],
    ["安値圏", "1年の中で安いあたり"],
    ["円安", "円の価値が下がること"],
    ["輸出企業", "海外で売って稼ぐ会社"],
    ["逆張り", "下がった株を安く買う作戦"],
    ["損切りライン", "これ以上下がったら売ると決めた価格"],
    ["利確ライン", "ここまで上がったら売ると決めた価格"],
    ["平均取得単価", "何回かに分けて買ったときの1株あたりの平均"],
];

function addGloss(text) {
    let html = text;
    GLOSS.forEach(([word, meaning]) => {
        // まだ意味が付いていない、最初の1か所だけに付ける
        html = html.replace(new RegExp(`${word}(?!（)`), `${word}<span class="c-gloss">（${meaning}）</span>`);
    });
    return html;
}

// ===== 買い時・売り時に関わる言葉にマーカーを引く =====
// buy＝買いを考える材料（青）、sell＝売り・注意の材料（オレンジ）
const MARKS = [
    ["buy", "上昇の並び"],
    ["buy", "逆張りの注目候補"],
    ["buy", "売られすぎ・安値圏のサインが重なっています"],
    ["buy", "売られすぎゾーン"],
    ["buy", "売られすぎ手前"],
    ["sell", "買われすぎゾーン"],
    ["sell", "飛びつき注意"],
    ["sell", "上がりすぎのサインが重なっています"],
    ["sell", "損切りラインを下回っています"],
    ["sell", "損切りラインまであと3%以内"],
    ["sell", "利確ラインに届いています"],
    ["sell", "下げ止まりを確認してから"],
    ["sell", "目標株価より上にいる"],
];

function addMarks(text) {
    let html = text;
    MARKS.forEach(([type, phrase]) => {
        html = html.replace(phrase, `<mark class="c-mark c-mark--${type}">${phrase}</mark>`);
    });
    return html;
}

// マーカー → 意味の順に付ける
const decorate = (text) => addGloss(addMarks(text));

// ===== ブラウザへの保存・読み込み =====
// （保存できない環境でも止まらないように try で囲む）
function load(key, fallback) {
    try {
        const v = JSON.parse(localStorage.getItem(key));
        return v ?? fallback;
    } catch (e) {
        return fallback;
    }
}
function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        /* 保存できなくても動くように */
    }
}

// 前の形で保存されたデータを、今の形に直す
// ・1銘柄＝1回の購入 → 購入履歴（lots）つき
// ・短期／長期（term）、持つ理由（reason）、見直し日（review）がなければ足す
function migrate(list) {
    return list.map((h) => {
        const x = h.lots ? h : {
            code: h.code,
            stop: h.stop,
            take: h.take,
            lots: [{ shares: h.shares, cost: h.cost, date: h.date || "" }],
        };
        return { term: "短期", reason: "", review: "", ...x };
    });
}

// ===== 練習／本番 =====
// 保有とおかねの設定は、練習と本番で別々に保存する（holdings-練習 / holdings-本番 など）
const PLAYS = ["練習", "本番"];
const MONEY_DEFAULT = {
    budget: 50000,  // 予算（円）
    risk: 2,        // 1回の許容損失（短期枠の何%か）
    totalRisk: 6,   // 合計リスクの上限（短期枠の何%か）
    stop: 8,        // 損切りの基本（-何%か）
    cost: 0.5,      // コスト見込み（片道 何%か）
    rest: 3,        // 何回連続で損切りしたら休むか
};

// 前の形（"holdings" 1つだけ）で保存されていたら、練習のほうに移す
if (load("holdings-練習", null) === null && load("holdings", null)) {
    save("holdings-練習", load("holdings", []));
}

// ===== 今の状態 =====
const state = {
    mode: load("mode", "順張り"),   // 順張り / 逆張り
    filter: "all",                  // 絞り込みタブ
    play: PLAYS.includes(load("play", "練習")) ? load("play", "練習") : "練習", // 練習 / 本番
    holdings: [],                   // 保有：{ code, term, stop, take, reason, review, lots: [{ shares, cost, date }] }
    money: {},                      // おかねの設定（MONEY_DEFAULT と同じ形）
    records: [],                    // ぼうけんのきろく（買い・売り・見送り）
};

// 今の「練習／本番」の保有とおかねの設定を読み込む
function loadPlay() {
    state.holdings = migrate(load(`holdings-${state.play}`, []));
    state.money = { ...MONEY_DEFAULT, ...load(`money-${state.play}`, {}) };
    state.records = load(`records-${state.play}`, []);
}
const saveHoldings = () => save(`holdings-${state.play}`, state.holdings);
const saveMoney = () => save(`money-${state.play}`, state.money);
const saveRecords = () => save(`records-${state.play}`, state.records);

// 今日の日付（日本時間で YYYY-MM-DD）
const today = () => new Date().toLocaleDateString("sv-SE");
loadPlay();

// ===== 役割ごとのラベルの色 =====
const ROLE_TYPE = { "長期候補": "info", "短期候補": "up", "監視": "neutral" };

// ===== 小さな便利関数 =====
const fmt = (n, digits = 0) =>
    Number(n).toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits });

// 株数（少数株・端数にも対応。小数点以下は最大6けたまで表示）
const fmtShares = (n) => Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });

// 通貨の単位（日本株は「.T」で終わる）
const unit = (s) => (s["コード"] ? (s["コード"].endsWith(".T") ? "円" : "ドル") : "");
const isYen = (s) => unit(s) !== "ドル";
const money = (s, n) => `${fmt(n, isYen(s) ? 0 : 2)}${unit(s)}`;
const yen = (n) => `${fmt(n)}円`;

// ===== 毎日の値段（docs/today.json、平日に更新） =====
// 週の分析（data.json）は土曜日のまま。こちらは「その日の始値・終値」だけ
let TODAY = { updated: "", prices: {} };
let WEEK_UPDATED = ""; // data.json の更新日（あとで入れる）

// その銘柄の毎日の値段（週のデータより新しいときだけ使う）
function dailyOf(s) {
    const p = TODAY.prices && TODAY.prices[s["コード"]];
    if (!p || !has(p.close)) return null;
    // 週のデータの終値は「更新日からさかのぼって、いちばん近い金曜日」の値段。
    // 毎日の値段の日付がそれより古ければ、週のデータのほうが新しいので使わない
    return p.date >= weekPriceDate() ? p : null;
}
// 週のデータの値段の日（更新日からさかのぼって、いちばん近い金曜日）
function weekPriceDate() {
    const d = new Date(`${WEEK_UPDATED}T00:00:00Z`);
    while (d.getUTCDay() !== 5) d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
}
// 今の値段：毎日の値段があればその終値、なければ週のデータの終値
const nowPrice = (s) => (dailyOf(s) ? dailyOf(s).close : s["Close"]);
// 「12/2」のような短い日付
const shortDate = (d) => (d ? `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}` : "");

// ドルを円に直す（ドル円の値は、データを読んだあとに入れる）
let USDJPY = 150;
const toYen = (s, n) => (isYen(s) ? n : n * USDJPY);

// +12% / -3% のように符号付きで表示
const signed = (n, digits = 0) => `${n > 0 ? "+" : ""}${fmt(n, digits)}`;


// 注意サインがあるか（過熱・来週決算・損切りラインに近い）
const isCaution = (s) => s["RSI"] >= 70 || s["決算メモ"].includes("来週") || (holdingInfo(s)?.stopLeft ?? 99) <= 3;

// その日が何週目か（ISO週番号）
function weekNumber(dateStr) {
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    const week1 = new Date(d.getFullYear(), 0, 4);
    return 1 + Math.round(((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
}

// 下にお知らせを出す
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-show");
    setTimeout(() => toast.classList.remove("is-show"), 2500);
}
// コピーして、お知らせを出す
function copyText(text, message = "コピーしました。Claudeに貼り付けて相談してね") {
    navigator.clipboard.writeText(text).then(() => showToast(message));
}

// 今のモードのスコア・項目
const score = (s) => (state.mode === "逆張り" ? contraScore(s) : trendScore(s));
const checksOf = (s) => (state.mode === "逆張り" ? contraChecks(s) : trendChecks(s));

// ===== 保有の計算 =====
// 株数の合計と、平均取得単価
function totals(h) {
    const shares = h.lots.reduce((sum, lot) => sum + lot.shares, 0);
    const amount = h.lots.reduce((sum, lot) => sum + lot.shares * lot.cost, 0);
    return { shares, cost: shares ? amount / shares : 0 };
}

function holdingInfo(s) {
    const found = state.holdings.find((x) => x.code === s["コード"]);
    if (!found || !found.lots.length) return null;
    const h = { ...found, ...totals(found) }; // h.shares＝合計株数、h.cost＝平均取得単価
    const close = nowPrice(s); // 毎日の値段があれば、それで損切り・利確までの距離を見る
    // 長期保有は、損切り・利確のラインを使わない
    if (h.term === "長期") {
        return {
            h,
            plRate: (close / h.cost - 1) * 100,
            plAmount: (close - h.cost) * h.shares,
            stopPrice: null,
            takePrice: null,
            stopLeft: Infinity,
            takeLeft: Infinity,
        };
    }
    const stopPrice = h.cost * (1 - h.stop / 100);
    const takePrice = h.cost * (1 + h.take / 100);
    return {
        h,
        plRate: (close / h.cost - 1) * 100,             // 損益率
        plAmount: (close - h.cost) * h.shares,          // 損益額
        stopPrice,
        takePrice,
        stopLeft: ((close - stopPrice) / close) * 100,  // 損切りラインまであと何%（マイナスなら下回っている）
        takeLeft: ((takePrice - close) / close) * 100,  // 利確ラインまであと何%（マイナスなら到達）
    };
}

// 保有の状態をひとことで
function holdingStatus(info) {
    if (info.h.term === "長期") return { type: "neutral", text: `長期保有｜次の見直し：${info.h.review || "まだ決めていません"}` };
    if (info.stopLeft <= 0) return { type: "down", text: "損切りラインを下回っています" };
    if (info.takeLeft <= 0) return { type: "up", text: "利確ラインに届いています" };
    if (info.stopLeft <= 3) return { type: "down", text: `損切りラインまであと${fmt(info.stopLeft, 1)}%` };
    return { type: "neutral", text: `損切りラインまであと${fmt(info.stopLeft, 1)}%｜利確ラインまであと${fmt(info.takeLeft, 1)}%` };
}

// ===== おかねの計算 =====
// 長期枠＝長期の株に使ったお金、短期枠＝予算から長期枠をのぞいたお金
// 1回の許容損失と合計リスクの上限は、どちらも「短期枠」をもとに計算する
function moneyInfo(stocks) {
    const m = state.money;
    const rows = state.holdings
        .map((h) => ({ h: { ...h, ...totals(h) }, s: stocks.find((s) => s["コード"] === h.code) }))
        .filter((x) => x.s && x.h.shares > 0);
    const invested = (x) => toYen(x.s, x.h.shares * x.h.cost);

    const longs = rows.filter((x) => x.h.term === "長期");
    const shorts = rows.filter((x) => x.h.term !== "長期");
    const longFrame = longs.reduce((sum, x) => sum + invested(x), 0);
    const shortFrame = Math.max(m.budget - longFrame, 0);
    const shortUsed = shorts.reduce((sum, x) => sum + invested(x), 0);

    // 短期の株を、ぜんぶ損切りしたときの損失（買う・売るのコスト込み）
    // 1株あたり：（取得単価 − 損切りの値段）＋ 買うときのコスト ＋ 売るときのコスト
    const risks = shorts.map((x) => {
        const stopPrice = x.h.cost * (1 - x.h.stop / 100);
        const perShare = x.h.cost - stopPrice + (x.h.cost + stopPrice) * (m.cost / 100);
        return {
            name: x.s["銘柄"],
            sector: x.s["分野"],
            shares: x.h.shares,
            stopText: money(x.s, stopPrice),
            loss: toYen(x.s, perShare * x.h.shares),
            amount: invested(x),
        };
    });
    const riskNow = risks.reduce((sum, r) => sum + r.loss, 0);

    // いちばん多い分野と、その割合（短期の保有の中で）
    const bySector = {};
    risks.forEach((r) => { bySector[r.sector] = (bySector[r.sector] || 0) + r.amount; });
    const top = Object.entries(bySector).sort((a, b) => b[1] - a[1])[0];

    return {
        longs,
        longFrame,
        shortFrame,
        shortUsed,
        cash: shortFrame - shortUsed,
        riskOne: shortFrame * m.risk / 100,
        riskLimit: shortFrame * m.totalRisk / 100,
        risks,
        riskNow,
        topSector: top && shortUsed ? { name: top[0], pct: (top[1] / shortUsed) * 100 } : null,
    };
}

// ===== セーブ（バックアップ） =====
// 練習・本番の両方の「保有・おかねの設定・記録」と、順張り／逆張りを1つにまとめる
const SAVE_DAYS = 7; // この日数セーブしていなかったら、お知らせする

function makeSave() {
    const plays = {};
    PLAYS.forEach((p) => {
        plays[p] = {
            holdings: load(`holdings-${p}`, []),
            money: load(`money-${p}`, {}),
            records: load(`records-${p}`, []),
        };
    });
    return { app: "dachs-quest", version: 1, savedAt: new Date().toISOString(), mode: state.mode, play: state.play, plays };
}

// セーブを読み込む（前の形＝今の練習／本番だけのデータ・保有のリストだけ、も読める）
function applySave(v) {
    if (v && v.app === "dachs-quest" && v.plays) {
        PLAYS.forEach((p) => {
            const d = v.plays[p];
            if (!d) return;
            save(`holdings-${p}`, Array.isArray(d.holdings) ? d.holdings : []);
            save(`money-${p}`, d.money || {});
            save(`records-${p}`, Array.isArray(d.records) ? d.records : []);
        });
        if (v.mode) { state.mode = v.mode; save("mode", v.mode); }
        if (PLAYS.includes(v.play)) { state.play = v.play; save("play", v.play); }
        // ロードしたセーブの日を「前回のセーブ」にする（その日の内容はファイルに残っているので）
        if (v.savedAt) save("lastSave", v.savedAt);
    } else {
        const list = Array.isArray(v) ? v : v && v.holdings;
        if (!Array.isArray(list)) throw new Error("読めない形です");
        save(`holdings-${state.play}`, list);
        if (!Array.isArray(v) && v.money) save(`money-${state.play}`, v.money);
        if (!Array.isArray(v) && Array.isArray(v.records)) save(`records-${state.play}`, v.records);
    }
    loadPlay();
}

// 前回セーブしてから何日たったか（一度もなければ null）
function daysSinceSave() {
    const last = load("lastSave", null);
    if (!last) return null;
    return Math.floor((Date.now() - new Date(last).getTime()) / 86400000);
}
// セーブをすすめるか（データが何もなければ、すすめない）
function needSave() {
    const hasData = PLAYS.some((p) => load(`holdings-${p}`, []).length || load(`records-${p}`, []).length);
    if (!hasData) return false;
    const d = daysSinceSave();
    return d === null || d >= SAVE_DAYS;
}

// ===== 成績の計算（売りの記録から） =====
function statsOf(sells) {
    const wins = sells.filter((r) => r.pl > 0);
    const losses = sells.filter((r) => r.pl <= 0);
    const sum = (list) => list.reduce((a, r) => a + r.pl, 0);
    const avgWin = wins.length ? sum(wins) / wins.length : 0;
    const avgLoss = losses.length ? sum(losses) / losses.length : null; // 負けがまだなければ null
    return {
        n: sells.length,
        total: sum(sells),
        winRate: sells.length ? (wins.length / sells.length) * 100 : 0,
        avgWin,
        avgLoss,
        // 損益比：平均の利益が、平均の損の何倍か（1より大きいと、勝率が低くても増えやすい）
        ratio: avgLoss ? avgWin / Math.abs(avgLoss) : null,
        worst: losses.length ? Math.min(...losses.map((r) => r.pl)) : null, // いちばん大きい損
        cut: sells.filter((r) => r.reasonType === "損切り").length,
        take: sells.filter((r) => r.reasonType === "利確").length,
    };
}

// 消す前に確認する（まちがえて消さないように）
const confirmDelete = () => window.confirm("この記録を消しますか？（元にもどせません）");

// ===== ツールの判断（今週の判定） =====
// 決め方は js/judge.js の judgeOf()（毎週の記録にも同じものを使う）
const JUDGE_TYPE = { "買い候補": "up", "押し目待ち": "info", "様子見": "neutral", "購入見送り": "down" };
const toolJudge = (s) => judgeOf(s, state.mode);

// ツールの判断と、自分の判断（買う／見送る）が同じかどうか
const sameJudge = (tool, my) => (tool === "買い候補") === (my === "買う");

// ===== ぼうけんのきろく =====
function addRecord(rec) {
    state.records.push({ id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, date: today(), ...rec });
    saveRecords();
}

// 買ったときの記録（その時のツールの判断も一緒に残す）
function buyRecord(s, { term, shares, price, stop, take, reason }) {
    addRecord({
        type: "買い",
        code: s["コード"],
        name: s["銘柄"],
        term,
        shares,
        price,
        stop: term === "長期" ? null : stop,
        take: term === "長期" ? null : take,
        reason: reason || "",
        mode: state.mode,
        risk: state.money.risk,
        lv: score(s),
        tool: toolJudge(s),
        my: "買う",
    });
}

// いちばん新しい売りから数えて、損切りが何回つづいているか
function lossStreak() {
    let n = 0;
    for (const r of [...state.records].reverse()) {
        if (r.type !== "売り") continue;
        if (r.reasonType !== "損切り") break;
        n++;
    }
    return n;
}

// ===== かう前にしらべる：損切りの3つの候補 =====
// 「少し下」＝その線や安値の1%下（ちょうどの値段だと、ふつうの値動きで引っかかりやすいため）
const STOP_NEAR = 3;   // 幅がこれより小さいと「近すぎ」
const STOP_FAR = 15;   // 幅がこれより大きいと「広すぎ」

function stopCandidates(s, price) {
    const m = state.money;
    const list = [
        { key: "base", label: `基本（-${m.stop}%）`, stop: price * (1 - m.stop / 100), tech: false },
        { key: "ma13", label: "13週線の少し下", stop: has(s["MA13"]) ? s["MA13"] * 0.99 : null, tech: true },
        { key: "low8", label: "直近8週の安値の少し下", stop: has(s["Low8"]) ? s["Low8"] * 0.99 : null, tech: true },
    ];
    return list.map((c) => {
        if (!has(c.stop)) return { ...c, ok: false, note: "データがまだありません（次の土曜の更新で出ます）" };
        if (c.stop >= price) return { ...c, ok: false, note: "買う値段より上にあるので使えません" };
        const width = ((price - c.stop) / price) * 100;
        // 1株あたりの損（買う・売るのコスト込み、円）
        const perShare = toYen(s, price - c.stop + (price + c.stop) * (m.cost / 100));
        const warn = width < STOP_NEAR ? "near" : width > STOP_FAR ? "far" : "";
        return { ...c, ok: true, width, perShare, warn };
    });
}

// おすすめをえらぶ
// ・幅が3%〜15%のものだけ
// ・「13週線」「8週安値」は、割れたら流れがくずれた合図になるので、こちらを先に考える
//   （2つとも使えるなら、幅が小さいほう＝たくさん買えるほう）
// ・どちらも使えなければ、基本の-8%
function pickStop(cands) {
    const good = cands.filter((c) => c.ok && !c.warn);
    const tech = good.filter((c) => c.tech).sort((a, b) => a.width - b.width);
    return tech[0] || good.find((c) => !c.tech) || null;
}

function stopReason(cands, pick) {
    if (!pick) return "どの候補も、近すぎるか広すぎるか、使えません。今回は買うのを見送るのがよさそう。";
    const parts = [`おすすめは「${pick.label}」だよ。`];
    if (pick.tech) parts.push("ここを割ったら上昇の流れがくずれた合図になるから、損切りの理由がはっきりするよ。");
    cands.filter((c) => c !== pick).forEach((c) => {
        if (!c.ok) return;
        if (c.warn === "near") parts.push(`${c.label}は幅${fmt(c.width, 1)}%で近すぎて、ふつうの値動きで売られやすいよ。`);
        if (c.warn === "far") parts.push(`${c.label}は幅${fmt(c.width, 1)}%で広すぎて、1回の損が大きくなるよ。`);
    });
    return parts.join("");
}

// ===== 企業の数字の注意 =====
// ふつうでは考えにくい数字のときは、判断に使わないように注意を出す
const PER_ODD = 100;  // PERがこれより大きい → その年の利益が一時的に少ないかも
const ROE_ODD = 60;   // ROEがこれより大きい（またはマイナスでこれより小さい）→ データのクセかも

function fundNotes(s) {
    const notes = [];
    if (has(s["PER"]) && s["PER"] > PER_ODD) notes.push(`PERが${PER_ODD}倍をこえています。その年の利益が一時的に少ないことが多いので、PERは判断に使わないでね`);
    if (has(s["PER"]) && s["PER"] < 0) notes.push("PERがマイナス（赤字）です。PERは判断に使えません");
    if (has(s["ROE%"]) && Math.abs(s["ROE%"]) > ROE_ODD) notes.push("ROEがふつうでは考えにくい数字です。データのクセかもしれないので、うのみにしないでね");
    return notes;
}
// 数字に「⚠」をつけるか
const perOdd = (s) => has(s["PER"]) && (s["PER"] > PER_ODD || s["PER"] < 0);
const roeOdd = (s) => has(s["ROE%"]) && Math.abs(s["ROE%"]) > ROE_ODD;

// ===== 銘柄を分野ごとにまとめる =====
function groupBySector(stocks) {
    const sectors = [];
    stocks.forEach((s) => {
        let sec = sectors.find((x) => x.name === s["分野"]);
        if (!sec) {
            sec = { name: s["分野"], ups: [] };
            sectors.push(sec);
        }
        sec.ups.push(s["トレンド"] === "上昇");
    });
    return sectors;
}

// ===== せかいのてんき：指数ごとの表示 =====
// [data.json の名前, 画面に出す名前]
const MARKET_ROWS = [
    ["日経平均", "日経平均"],
    ["S&P500", "S&P500"],
    ["ナスダック", "ナスダック"],
    ["SOX（半導体）", "SOX（半導体）"],
    ["VIX（恐怖指数）", "VIX（恐怖指数）"],
    ["ドル円", "ドル円"],
    ["米10年金利", "米10年金利"],
];

// 指数ごとの「今どうなっているか」を返す → { value: 数字, text: 説明, type: 色 }
function marketState(name, x) {
    if (name === "VIX（恐怖指数）") {
        const v = x["Close"];
        const state = v >= 30 ? ["こわがり", "down"] : v >= 20 ? ["不安強め", "warn"] : ["落ち着き", "up"];
        return { value: fmt(v, 1), text: state[0], type: state[1] };
    }
    if (name === "ドル円") {
        return { value: `${fmt(x["Close"], 1)}円`, text: x["Close"] > x["MA26"] ? "円安方向" : "円高方向", type: "neutral" };
    }
    if (name === "米10年金利") {
        const up = (x["前週比%"] ?? 0) > 0;
        return { value: `${fmt(x["Close"], 2)}%`, text: up ? "↑ 先週より上" : "↓ 先週より下", type: up ? "warn" : "neutral" };
    }
    const above = x["Close"] >= x["MA13"];
    return { value: fmt(x["Close"]), text: above ? "↑ 13週線の上" : "↓ 13週線の下", type: above ? "up" : "down" };
}

// ===== 今週のひとこと =====
function makeBubble(weather, sectors) {
    const ups = sectors.filter((s) => s.ups.filter(Boolean).length * 2 > s.ups.length).map((s) => s.name);
    const downs = sectors.filter((s) => s.ups.filter(Boolean).length === 0).map((s) => s.name);
    let text = `今週は「${WEATHER[weather].word}」。`;
    if (ups.length && downs.length) text += `${ups.join("・")}は元気だけど、${downs.join("・")}は下がってるよ。`;
    else if (ups.length) text += `${ups.join("・")}は元気だよ。`;
    else if (downs.length) text += `${downs.join("・")}は下がってるよ。`;
    return text + "あわてずにいこうね。";
}

// ===== 銘柄カード用のひとことメモ =====
function stockNote(s) {
    const notes = [];
    const rsi = Math.round(s["RSI"]);
    const pos = position(s);
    const gap = s["目標まで%"];

    // トレンド
    if (s["トレンド"] === "上昇") notes.push("上昇トレンド");
    if (s["トレンド"] === "下落") notes.push("下落トレンド");
    if (s["トレンド"] === "転換中") notes.push("トレンドの転換中。様子見");

    // 過熱度
    if (rsi >= 70) notes.push(`RSIが${rsi}で買われすぎゾーン。飛びつき注意`);
    else if (rsi <= 30) notes.push(`RSIが${rsi}で売られすぎゾーン`);
    else if (rsi <= 35) notes.push(`RSIが${rsi}で売られすぎ手前`);

    // 1年の中の位置
    if (pos >= 90) notes.push(`52週の位置が${pos}%で高値圏`);
    else if (pos <= 25) notes.push(`52週の位置が${pos}%で安値圏`);

    // 目標株価
    if (gap != null && gap < 0) notes.push("目標株価より上にいる");
    if (gap != null && gap >= 50 && s["トレンド"] !== "上昇") {
        notes.push(`目標株価と+${Math.round(gap)}%も離れている。株価が急に下がると目標株価の更新は遅れがちなので注意`);
    }

    // 逆張りモードの注意
    if (state.mode === "逆張り" && contraScore(s) >= 6) {
        notes.push("逆張りの注目候補。ただし下がっている理由がある場合もあるので、下げ止まりを確認してから");
    }

    return notes.join("。") + "。";
}

// ===== AIに相談する文章 =====
function marketLines(data) {
    return data.market.map((m) => `・${m["指標"]}：${fmt(m["Close"], 1)}（13週線 ${fmt(m["MA13"], 1)}）`).join("\n");
}
function stockLine(s) {
    const target = s["目標まで%"] != null ? `${Math.round(s["目標まで%"])}%` : "データなし";
    return `・${s["銘柄"]}（${s["分野"]}）：終値 ${money(s, s["Close"])}、トレンド ${s["トレンド"]}、順張りLv.${trendScore(s)}/10、逆張りLv.${contraScore(s)}/10、RSI ${Math.round(s["RSI"])}、52週の位置 ${position(s)}%、決算 ${s["決算メモ"]}、目標株価まで ${target}、PER ${has(s["PER"]) ? fmt(s["PER"], 1) + "倍" + (perOdd(s) ? "（ふつうでない数字なので参考外）" : "") : "-"}、PBR ${has(s["PBR"]) ? fmt(s["PBR"], 2) + "倍" : "-"}、ROE ${has(s["ROE%"]) ? fmt(s["ROE%"], 1) + "%" + (roeOdd(s) ? "（ふつうでない数字なので参考外）" : "") : "-"}、配当利回り ${has(s["配当利回り%"]) ? fmt(s["配当利回り%"], 2) + "%" : "-"}`;
}
function holdingLine(s) {
    const info = holdingInfo(s);
    if (!info) return "";
    const { h } = info;
    if (h.term === "長期") {
        return `・${s["銘柄"]}【長期保有】：${fmtShares(h.shares)}株、平均取得単価 ${money(s, h.cost)}、損益 ${signed(info.plRate, 1)}%、持つ理由「${h.reason || "未記入"}」、次の見直し ${h.review || "未定"}`;
    }
    return `・${s["銘柄"]}【短期】：${fmtShares(h.shares)}株、平均取得単価 ${money(s, h.cost)}（${h.lots.length}回に分けて購入）、損益 ${signed(info.plRate, 1)}%（${signed(info.plAmount, isYen(s) ? 0 : 2)}${unit(s)}）、損切りライン ${money(s, info.stopPrice)}（-${h.stop}%）、利確ライン ${money(s, info.takePrice)}（+${h.take}%）`;
}
// おかねのようす（AIに相談するときに入れる）
function moneyLine(data) {
    const mi = moneyInfo(data.stocks);
    const m = state.money;
    return `【おかね（${state.play}）】予算 ${yen(m.budget)}｜長期枠 ${yen(mi.longFrame)}｜短期枠 ${yen(mi.shortFrame)}
1回の許容損失：短期枠の${m.risk}%＝${yen(mi.riskOne)}｜合計リスク：今 ${yen(mi.riskNow)} / 上限 ${yen(mi.riskLimit)}（短期枠の${m.totalRisk}%）｜損切りの基本 -${m.stop}%｜コスト見込み 片道${m.cost}%`;
}

function promptAll(data) {
    const holdings = data.stocks.map(holdingLine).filter(Boolean);
    return `私が作った投資判断補助ツールの、今週（${data.updated}）の結果です。今は「${state.mode}」の目線で見ています。

【市場の空気】天気：${data.weather}
${marketLines(data)}

【銘柄】
${data.stocks.map(stockLine).join("\n")}

${moneyLine(data)}

【私の保有（${state.play}）】
${holdings.length ? holdings.join("\n") : "なし"}

【ツールのコメント】
${data.reports.map((r) => `・${r["係"]}：${r["文"]}`).join("\n")}

この結果をどう分析しますか？株の初心者にも分かるように教えてください。`;
}
function promptStock(data, s) {
    const holding = holdingLine(s);
    return `私が作った投資判断補助ツールの、今週（${data.updated}）の結果です。今は「${state.mode}」の目線で見ています。

【市場の空気】天気：${data.weather}

【銘柄】
${stockLine(s)}

${moneyLine(data)}
${holding ? `\n【私の保有（${state.play}）】\n${holding}\n` : `\n【私の保有（${state.play}）】この銘柄は持っていません\n`}
この銘柄について、今の状況をどう分析しますか？株の初心者にも分かるように教えてください。`;
}

// ===== ページで作る報告（保有チェック係・逆張り係） =====
function pageReports(data) {
    const list = [];

    // 保有チェック係
    // （長期保有は損切りラインを使わないので、短期だけを見る）
    const held = data.stocks.map((s) => ({ s, info: holdingInfo(s) })).filter((x) => x.info && x.info.h.term !== "長期");
    if (!held.length) {
        list.push({ "係": "保有チェック係", "表情": "ふつう", "文": `短期の保有（${state.play}）を入力すると、損切りラインまでの距離をお知らせします。` });
    } else {
        const under = held.filter((x) => x.info.stopLeft <= 0).map((x) => x.s["銘柄"]);
        const near = held.filter((x) => x.info.stopLeft > 0 && x.info.stopLeft <= 3).map((x) => x.s["銘柄"]);
        const reached = held.filter((x) => x.info.takeLeft <= 0).map((x) => x.s["銘柄"]);
        if (under.length) list.push({ "係": "保有チェック係", "表情": "しんぱい", "文": `${under.join("・")}が損切りラインを下回っています。決めたルールを思い出してね。` });
        if (near.length) list.push({ "係": "保有チェック係", "表情": "しんぱい", "文": `${near.join("・")}は損切りラインまであと3%以内です。` });
        if (reached.length) list.push({ "係": "保有チェック係", "表情": "にっこり", "文": `${reached.join("・")}が利確ラインに届いています。` });
        if (!under.length && !near.length && !reached.length) {
            list.push({ "係": "保有チェック係", "表情": "にっこり", "文": "保有中の銘柄は、どれも損切りラインまで余裕があります。" });
        }
    }

    // 逆張り係（逆張りモードのときだけ）
    if (state.mode === "逆張り") {
        const picks = data.stocks.filter((s) => contraScore(s) >= 7).map((s) => `${s["銘柄"]}（Lv.${contraScore(s)}）`);
        list.push(picks.length
            ? { "係": "逆張り係", "表情": "ふつう", "文": `${picks.join("・")}は売られすぎ・安値圏のサインが重なっています。ただし下がっている理由がある場合もあるので、下げ止まりを確認してからね。` }
            : { "係": "逆張り係", "表情": "ふつう", "文": "今週は、逆張りのサインが重なっている銘柄はありません。" });
    }

    return list;
}

// ===== 画面を作る =====
// ===== ページを最新にする =====
// ホーム画面に置いたページは、古い内容を覚えたままになりやすい。
// アドレスの最後に「?v=今の時刻」をつけて開き直すと、新しく読み込まれる
const reloadFresh = () => location.replace(`${location.pathname}?v=${Date.now()}${location.hash}`);
document.getElementById("reloadBtn").addEventListener("click", reloadFresh);
document.getElementById("updateBtn").addEventListener("click", reloadFresh);

// 公開されている index.html の版と、今開いている版をくらべる。ちがったらお知らせを出す
const myVersion = document.querySelector('meta[name="app-version"]').content;
fetch(`index.html?check=${Date.now()}`, { cache: "no-store" })
    .then((res) => res.text())
    .then((html) => {
        const m = html.match(/name="app-version" content="([^"]+)"/);
        if (m && m[1] !== myVersion) document.getElementById("updateBar").hidden = false;
    })
    .catch(() => {}); // 電波がないときなどは何もしない

// 毎日の値段は、なくても動くように（まだ作っていないときなど）
const todayLoad = fetch("today.json", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .catch(() => null);

// データはいつも新しいものを読む（覚えている古いものを使わない）
fetch("data.json", { cache: "no-store" })
    .then((res) => res.json())
    .then((data) => {
        WEEK_UPDATED = data.updated;
        const weather = data.weather;
        const sectors = groupBySector(data.stocks);
        const m = Object.fromEntries(data.market.map((x) => [x["指標"], x]));
        CTX.market = m;
        CTX.weather = weather;
        if (m["ドル円"]) USDJPY = m["ドル円"]["Close"];

        // ----- 毎回変わらない部分 -----
        document.getElementById("headerDachs").innerHTML = dachsSVG("にっこり", true);
        document.getElementById("updated").textContent = data.updated;
        document.getElementById("week").textContent = `WEEK ${weekNumber(data.updated)}`;
        document.getElementById("dialogFace").innerHTML = dachsSVG(WEATHER[weather].mood, true);
        document.getElementById("itemsFace").innerHTML = dachsSVG("にっこり", true);
        document.getElementById("bubble").innerHTML = addGloss(makeBubble(weather, sectors));

        // 見出しの左に、ドット絵アイコンをつける
        document.querySelectorAll("[data-icon]").forEach((el) => el.insertAdjacentHTML("afterbegin", iconSVG(el.dataset.icon)));

        // ----- せかいのてんき -----
        document.getElementById("weatherIcon").innerHTML = iconSVG(WEATHER[weather].icon, "p-weather__icon");
        document.getElementById("weatherWord").textContent = weather;
        document.getElementById("weatherSub").textContent = WEATHER[weather].word;
        document.getElementById("marketList").innerHTML = MARKET_ROWS
            .filter(([name]) => m[name])
            .map(([name, label]) => {
                const st = marketState(name, m[name]);
                return `
        <li class="p-weather__item">
          <span>${label}</span>
          <span class="p-weather__value">${st.value}</span>
          <span class="p-weather__state p-weather__state--${st.type}">${st.text}</span>
        </li>`;
            }).join("");

        // ----- ステータス -----
        const renderStatus = () => {
            const upCount = data.stocks.filter((s) => s["トレンド"] === "上昇").length;
            const picks = data.stocks.filter((s) => contraScore(s) >= 6).length;
            const cautions = data.stocks.filter(isCaution);
            const usd = m["ドル円"];
            const second = state.mode === "逆張り"
                ? { label: "逆張りの注目候補", value: `${picks} / ${data.stocks.length}`, sub: "逆張りLv.6以上の銘柄数", color: "main" }
                : { label: "上昇中の銘柄", value: `${upCount} / ${data.stocks.length}`, sub: "トレンドが上昇の銘柄数", color: "main" };
            const tiles = [
                { label: "市場の天気", value: weather, sub: `VIX ${fmt(m["VIX（恐怖指数）"]["Close"], 1)}・主要指数から判定`, color: WEATHER[weather].color },
                second,
                { label: "注意サイン", value: `${cautions.length}件`, sub: cautions.length ? cautions.map((s) => s["銘柄"]).join("・") : "なし", color: cautions.length ? "down" : "up" },
                { label: "ドル円", value: fmt(usd["Close"], 1), sub: usd["Close"] > usd["MA26"] ? "円安方向・輸出企業に追い風" : "円高方向・輸出企業に逆風", color: "up" },
            ];
            document.getElementById("status").innerHTML = tiles.map((t) => `
        <div class="p-status__item">
          <p class="p-status__label">${t.label}</p>
          <p class="p-status__value p-status__value--${t.color}">${t.value}</p>
          <p class="p-status__sub">${addGloss(t.sub)}</p>
        </div>`).join("");
        };

        // ----- ダックスたちの報告 -----
        const renderReports = () => {
            const reports = [...pageReports(data), ...data.reports];
            document.getElementById("reports").innerHTML = reports.map((r) => `
        <li class="p-reports__item">
          <div class="p-reports__face">${dachsSVG(r["表情"], true)}</div>
          <div>
            <p class="p-reports__who p-reports__who--${r["表情"] === "しんぱい" ? "down" : r["表情"] === "にっこり" ? "up" : "main"}">${r["係"]}</p>
            <p class="p-reports__text">${decorate(r["文"])}</p>
          </div>
        </li>`).join("");
        };

        // ----- 銘柄ステータス -----
        const renderStocks = () => {
            const list = data.stocks
                .filter((s) => {
                    if (state.filter === "up") return s["トレンド"] === "上昇";
                    if (state.filter === "down") return s["トレンド"] !== "上昇";
                    if (state.filter === "caution") return isCaution(s);
                    if (state.filter === "held") return holdingInfo(s);
                    return true;
                })
                .sort((a, b) => score(b) - score(a)); // Lv.が高い順

            document.getElementById("stocks").innerHTML = list.length ? list.map((s) => {
                const lv = score(s);
                const trendType = s["トレンド"] === "上昇" ? "up" : s["トレンド"] === "下落" ? "down" : "neutral";
                const trendText = { "上昇": "↑ 上昇中", "下落": "↓ 下落中", "転換中": "→ 転換中" }[s["トレンド"]];
                const rsi = Math.round(s["RSI"]);
                const pos = position(s);
                const target = s["目標まで%"] != null ? `目標まで ${signed(Math.round(s["目標まで%"]))}%` : s["目標株価メモ"] ? "目標株価：データ確認中" : "目標株価なし";
                // 企業の数字（取れたものだけ）
                const fund = [
                    has(s["PER"]) ? `PER ${fmt(s["PER"], 1)}倍${perOdd(s) ? "⚠" : ""}` : "",
                    has(s["PBR"]) ? `PBR ${fmt(s["PBR"], 2)}倍` : "",
                    has(s["ROE%"]) ? `ROE ${fmt(s["ROE%"], 1)}%${roeOdd(s) ? "⚠" : ""}` : "",
                    has(s["配当利回り%"]) ? `配当 ${fmt(s["配当利回り%"], 2)}%` : "",
                ].filter(Boolean).join("｜");
                const earnType = s["決算メモ"].includes("来週") ? "down" : "neutral";
                const info = holdingInfo(s);
                const status = info ? holdingStatus(info) : null;
                const index = data.stocks.indexOf(s);
                return `
          <article class="c-card p-stocks__card${info ? " is-held" : ""}">
            <div class="p-stocks__top">
              <div>
                <h3 class="p-stocks__name">${s["銘柄"]}${s["役割"] ? `<span class="c-badge c-badge--${ROLE_TYPE[s["役割"]] || "neutral"}">${s["役割"]}</span>` : ""}</h3>
                <p class="p-stocks__meta">${s["分野"]}｜週の終値 ${money(s, s["Close"])}</p>
                ${dailyOf(s) ? `<p class="p-stocks__meta">${shortDate(dailyOf(s).date)}：始値 ${money(s, dailyOf(s).open)}｜終値 ${money(s, dailyOf(s).close)}${has(dailyOf(s).prevClose) ? `（前日比 ${signed((dailyOf(s).close / dailyOf(s).prevClose - 1) * 100, 1)}%）` : ""}</p>` : ""}
              </div>
              <div class="p-stocks__lv">
                <span class="p-stocks__lv-mode">${state.mode}</span>
                Lv.${lv}
              </div>
            </div>
            <div class="p-stocks__badges">
              ${info ? `<span class="c-badge c-badge--held">保有中</span>` : ""}
              <span class="c-badge c-badge--${JUDGE_TYPE[toolJudge(s)]}">判断：${toolJudge(s)}</span>
              <span class="c-badge c-badge--${trendType}">${trendText}</span>
              <span class="c-badge c-badge--${earnType}">決算 ${s["決算メモ"]}</span>
              <span class="c-badge c-badge--neutral">${target}</span>
              ${s["出来高比"] != null ? `<span class="c-badge c-badge--neutral">出来高 13週平均の${fmt(s["出来高比"], 1)}倍</span>` : ""}
            </div>
            ${fund ? `<p class="p-stocks__fund">企業の数字：${fund}</p>` : ""}
            ${fundNotes(s).map((n) => `<p class="p-stocks__fund-warn">⚠ ${n}</p>`).join("")}
            ${info ? `
            <div class="p-stocks__holding p-stocks__holding--${status.type}">
              <p>損益 <strong>${signed(info.plRate, 1)}%</strong>（${signed(info.plAmount, isYen(s) ? 0 : 2)}${unit(s)}）</p>
              <p>${decorate(status.text)}</p>
            </div>` : ""}
            <div class="p-stocks__bars">
              <div class="c-bar"><span>${state.mode === "逆張り" ? "割安度" : "勢い"}</span><div class="c-bar__track"><div class="c-bar__fill c-bar__fill--power" style="width:${lv * 10}%"></div></div><span class="c-bar__value">${lv}/10</span></div>
              <div class="c-bar"><span>過熱度</span><div class="c-bar__track"><div class="c-bar__fill c-bar__fill--${rsi >= 70 ? "hot" : "heat"}" style="width:${rsi}%"></div></div><span class="c-bar__value">${rsi}</span></div>
              <div class="c-bar"><span>位置</span><div class="c-bar__track"><div class="c-bar__fill c-bar__fill--pos" style="width:${pos}%"></div></div><span class="c-bar__value">${pos}%</span></div>
            </div>
            <p class="p-stocks__note-text">${decorate(stockNote(s))}</p>
            <details class="p-stocks__checks">
              <summary>Lv.の内訳（${state.mode}）</summary>
              <ul>
                ${checksOf(s).map(([label, ok]) => `<li class="${ok ? "is-ok" : ""}">${ok ? "✓" : "・"} ${label}</li>`).join("")}
              </ul>
            </details>
            <button class="c-button js-ai-stock" type="button" data-index="${index}">この銘柄をAIに相談</button>
          </article>`;
            }).join("") : `<p class="p-stocks__empty">当てはまる銘柄はありません</p>`;

            document.getElementById("stocksNote").innerHTML = addGloss(state.mode === "逆張り"
                ? "Lv.＝逆張りスコア（10項目）：売られすぎ・安値圏・下げ止まりをチェック。Lv.が高い順に並んでいます。"
                : "Lv.＝順張りスコア（10項目）：上昇の勢いをチェック。Lv.が高い順に並んでいます。")
                + `<br><mark class="c-mark c-mark--buy">青のマーカー</mark>＝買いを考える材料、<mark class="c-mark c-mark--sell">オレンジのマーカー</mark>＝売り・注意の材料。Lv.は「候補をしぼる目安」で、買いの合図ではありません。`;
        };

        // ----- わたしの保有 -----
        const renderHoldings = () => {
            const area = document.getElementById("holdingList");
            const rows = state.holdings
                .map((h) => ({ s: data.stocks.find((s) => s["コード"] === h.code) }))
                .filter((x) => x.s && holdingInfo(x.s));

            area.innerHTML = rows.length ? rows.map(({ s }) => {
                const info = holdingInfo(s);
                const { h } = info;
                const status = holdingStatus(info);
                const lots = h.lots.map((lot, i) => `
          <li class="p-holdings__lot">
            <span>${lot.date || "日付なし"}｜${fmtShares(lot.shares)}株 × ${money(s, lot.cost)}</span>
            <button class="p-holdings__link" type="button" data-code="${h.code}" data-lot="${i}" aria-label="${s["銘柄"]}の${i + 1}回目の購入を削除">削除</button>
          </li>`).join("");
                return `
          <li class="p-holdings__item p-holdings__item--${status.type}">
            <div class="p-holdings__top">
              <p class="p-holdings__name">${s["銘柄"]} <span class="c-badge c-badge--${h.term === "長期" ? "info" : "up"}">${h.term}</span></p>
              <p class="p-holdings__pl p-holdings__pl--${info.plRate >= 0 ? "up" : "down"}">${signed(info.plRate, 1)}%</p>
            </div>
            <p class="p-holdings__detail">${fmtShares(h.shares)}株｜平均取得単価 ${money(s, h.cost)} → 今 ${money(s, nowPrice(s))}${dailyOf(s) ? `（${shortDate(dailyOf(s).date)}）` : ""}｜損益 ${signed(info.plAmount, isYen(s) ? 0 : 2)}${unit(s)}</p>
            ${h.term === "長期"
                ? `<p class="p-holdings__detail">持つ理由：${h.reason || "（まだ書いていません）"}</p>`
                : `<p class="p-holdings__detail">損切りライン ${money(s, info.stopPrice)}（-${h.stop}%）｜利確ライン ${money(s, info.takePrice)}（+${h.take}%）</p>`}
            <p class="p-holdings__status">${decorate(status.text)}</p>
            <details class="p-holdings__lots">
              <summary>購入履歴（${h.lots.length}回）</summary>
              <ul>${lots}</ul>
            </details>
            <div class="p-holdings__actions">
              <button class="p-holdings__link" type="button" data-sell="${h.code}">売った記録をつける</button>
              <button class="p-holdings__link" type="button" data-edit="${h.code}">${h.term === "長期" ? "買い増し・理由を変更" : "買い増し・損切り％を変更"}</button>
              <button class="p-holdings__link" type="button" data-delete="${h.code}">この銘柄を全部削除</button>
            </div>
          </li>`;
            }).join("") : `<li class="p-holdings__empty">まだ保有（${state.play}）は入力されていません</li>`;
            document.getElementById("holdingLead").innerHTML = addGloss(`今は「${state.play}」の保有です。損益と、損切りライン・利確ラインまでの距離を計算します。入力した内容は、このブラウザの中だけに保存されます。`);
        };

        // ----- おかね・ごうけいリスク -----
        const renderMoney = () => {
            const m = state.money;
            const mi = moneyInfo(data.stocks);
            const longPct = m.budget ? Math.min((mi.longFrame / m.budget) * 100, 100) : 0;

            // 練習／本番のボタンと、ヘッダーのチップ
            document.querySelectorAll(".p-money__play-btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.play === state.play));
            document.getElementById("playChip").textContent = state.play === "練習" ? "れんしゅう中" : "本番";
            document.getElementById("playChip").className = `c-badge ${state.play === "練習" ? "c-badge--held" : "c-badge--down"}`;

            // ダックスのひとこと（連続損切りが決めた回数になったら「休もう」）
            const streak = lossStreak();
            document.getElementById("itemsFace").innerHTML = dachsSVG(streak >= m.rest ? "しんぱい" : "にっこり", true);
            if (needSave()) {
                document.getElementById("itemsFace").innerHTML = dachsSVG("しんぱい", true);
                const d = daysSinceSave();
                document.getElementById("itemsBubble").innerHTML = d === null
                    ? "まだ一度もセーブしていないよ。いちばん下の「セーブ」で、ファイルに残しておこう！"
                    : `前回のセーブから${d}日たったよ。そろそろセーブしよう！`;
            } else if (streak >= m.rest) {
                document.getElementById("itemsBubble").innerHTML = `損切りが${streak}回つづいたよ。ルールどおり、少し休もう。次の週は新しく買わずに、ふりかえりをしようね。`;
            } else document.getElementById("itemsBubble").innerHTML = (state.play === "練習"
                ? "今は「れんしゅう」だよ。ここで買ったことにした株は、本番のお金とは別に記録するね。"
                : "今は「本番」だよ。実際に買った株を入れてね。")
                + `予算のうち、長期の株をのぞいた「短期枠」で、${m.risk}%ルールと合計リスクを計算しているよ。`;

            const longNames = mi.longs.map((x) => `${x.s["銘柄"]} ${fmtShares(x.h.shares)}株`).join("・");
            const tile = (label, value, note, color = "") => `
          <div class="p-money__tile">
            <p class="p-money__label">${label}</p>
            <p class="p-money__value${color ? ` p-money__value--${color}` : ""}">${value}</p>
            ${note ? `<p class="p-money__note">${note}</p>` : ""}
          </div>`;

            document.getElementById("moneyBox").innerHTML = `
          <div class="p-money__frame">
            <div class="p-money__row"><span>予算（${state.play}）</span><span class="p-money__gold">${yen(m.budget)}</span></div>
            <div class="p-money__bar" aria-hidden="true">
              <div class="p-money__bar-long" style="width:${longPct}%"></div>
              <div class="p-money__bar-short"></div>
            </div>
            <div class="p-money__row p-money__row--small">
              <span class="p-money__long">■ 長期枠 ${yen(mi.longFrame)}</span>
              <span class="p-money__short">■ 短期枠 ${yen(mi.shortFrame)}</span>
            </div>
            <p class="p-money__note">${longNames ? `長期枠：${longNames}（損切りルールの対象外）` : "長期で持つ株はまだありません（全部が短期枠）"}</p>
            ${mi.longFrame > m.budget ? `<p class="p-money__warn">長期の株が予算をこえています</p>` : ""}
          </div>
          <div class="p-money__grid">
            <div class="p-money__tile">
              <p class="p-money__label">1回の許容損失</p>
              <p class="p-money__value p-money__value--down">${yen(mi.riskOne)}</p>
              <p class="p-money__note">短期枠の${m.risk}%（3%は例外）</p>
              <div class="p-money__chips" role="group" aria-label="許容損失の％">
                ${[1, 2, 3].map((p) => `<button class="p-money__chip" type="button" data-risk="${p}" aria-pressed="${m.risk === p}">${p}%</button>`).join("")}
              </div>
              ${m.risk === 3 ? `<p class="p-money__warn">3%は例外。使う理由を記録しておこう</p>` : ""}
            </div>
            ${tile("合計リスクの上限", yen(mi.riskLimit), `短期枠の${m.totalRisk}%`, "down")}
            ${tile("損切りの基本", `-${m.stop}%`, "銘柄ごとに変更OK")}
            ${tile("連続損切りで休む", `${m.rest}回`, `今 ${lossStreak()}回`, lossStreak() >= m.rest ? "down" : "")}
          </div>
          <div class="p-money__row p-money__row--box"><span>コスト見込み（手数料・スプレッドなど）</span><span>片道 ${m.cost}%</span></div>
          <div class="p-money__row p-money__row--box"><span>短期枠の残り（まだ使っていないお金）</span><span>${yen(mi.cash)}</span></div>`;

            // ごうけいリスク
            const riskPct = mi.riskLimit ? Math.min((mi.riskNow / mi.riskLimit) * 100, 100) : 0;
            const over = mi.riskNow > mi.riskLimit;
            document.getElementById("riskBox").innerHTML = `
          <p class="c-card__lead">短期で持っている株を、ぜんぶ損切りしたときの損失（コスト込み）</p>
          <div class="p-money__meter">
            <div class="p-money__bar"><div class="p-money__bar-fill${over ? " is-over" : ""}" style="width:${riskPct}%"></div></div>
            <span>${yen(mi.riskNow)} / ${yen(mi.riskLimit)}</span>
          </div>
          ${mi.risks.length ? `<ul class="p-money__list">${mi.risks.map((r) => `
            <li class="p-money__row p-money__row--small"><span>${r.name} ${fmtShares(r.shares)}株（損切り ${r.stopText}）</span><span class="p-money__down">-${yen(r.loss)}</span></li>`).join("")}
          </ul>` : `<p class="p-money__note">短期で持っている株はまだありません</p>`}
          ${over ? `<p class="p-money__warn p-money__warn--down">合計リスクが上限をこえています。新しく買うのはやめておこう</p>` : ""}
          ${mi.topSector && mi.topSector.pct >= 60 ? `<p class="p-money__warn">注意：短期の保有が「${mi.topSector.name}」に集中しています（${fmt(mi.topSector.pct)}%）</p>` : ""}`;
        };

        // ----- ぼうけんのきろく -----
        const renderRecords = () => {
            const list = [...state.records].reverse(); // 新しい順
            document.getElementById("recordLead").textContent = `「${state.play}」の記録：${state.records.length}件（買い ${state.records.filter((r) => r.type === "買い").length}・売り ${state.records.filter((r) => r.type === "売り").length}・見送り ${state.records.filter((r) => r.type === "見送り").length}）`;
            document.getElementById("recordList").innerHTML = list.length ? list.map((r) => {
                const s = data.stocks.find((x) => x["コード"] === r.code) || { "コード": r.code };
                const p = (n) => (has(n) ? money(s, n) : "-");
                const typeClass = { "買い": "buy", "売り": "sell", "見送り": "skip" }[r.type];
                const judge = r.type === "売り"
                    ? `<p class="p-log__judge">その時のツールの判断：${r.tool}（${r.mode} Lv.${r.lv}）</p>`
                    : `<p class="p-log__judge">ツール：${r.tool}（${r.mode} Lv.${r.lv}）｜わたし：${r.my} → <span class="${sameJudge(r.tool, r.my) ? "p-money__up" : "p-money__gold"}">${sameJudge(r.tool, r.my) ? "同じ" : "ちがう"}</span></p>`;
                let body = "";
                if (r.type === "買い") {
                    body = `
            ${r.reason ? `<p class="p-log__text">${r.term === "長期" ? "持つ理由" : "理由"}：${r.reason}</p>` : ""}
            ${r.term === "短期" ? `<p class="p-log__sub">予定：損切り ${p(r.price * (1 - r.stop / 100))}（-${r.stop}%）／利確 ${p(r.price * (1 + r.take / 100))}（+${r.take}%）｜許容損失 ${r.risk}%</p>` : ""}`;
                } else if (r.type === "売り") {
                    body = `
            <p class="p-log__text">損益 <span class="${r.pl >= 0 ? "p-money__up" : "p-money__down"}">${signed(r.pl)}円（${signed(r.plPct, 1)}%）</span>｜売った理由：${r.reasonType}</p>
            <p class="p-log__sub">買った値段（平均）${p(r.buyPrice)}｜コスト込み</p>
            ${r.comment ? `<p class="p-log__sub">ひとこと：${r.comment}</p>` : ""}`;
                } else {
                    body = r.reason ? `<p class="p-log__text">見送った理由：${r.reason}</p>` : "";
                }
                return `
          <li class="p-log__item p-log__item--${typeClass}">
            <div class="p-log__top">
              <span>${r.date}　<span class="p-log__type">${r.type}</span>　${r.name}${r.type === "見送り" ? "" : ` ${fmtShares(r.shares)}株`}</span>
              <span>${r.type === "見送り" ? "" : p(r.price)}</span>
            </div>
            <div class="p-log__chips">
              ${r.term ? `<span class="c-badge c-badge--${r.term === "長期" ? "info" : "up"}">${r.term}</span>` : ""}
              <span class="c-badge c-badge--neutral">${r.mode}</span>
            </div>
            ${judge}
            ${body}
            <button class="p-holdings__link" type="button" data-record-delete="${r.id}">この記録を消す</button>
          </li>`;
            }).join("") : `<li class="p-holdings__empty">まだ記録はありません。「かう前にしらべる」から買ったり見送ったりすると、ここに残ります</li>`;
        };

        // 記録を消す
        document.getElementById("recordList").addEventListener("click", (e) => {
            const btn = e.target.closest("[data-record-delete]");
            if (!btn) return;
            if (!confirmDelete()) return;
            state.records = state.records.filter((r) => r.id !== btn.dataset.recordDelete);
            saveRecords();
            showToast("記録を消しました");
            renderAll();
        });

        // ----- 売った記録をつける -----
        const sellForm = document.getElementById("sellForm");
        const fillSellForm = (code) => {
            sellForm.elements.code.innerHTML = state.holdings.map((h) => {
                const s = data.stocks.find((x) => x["コード"] === h.code);
                return s ? `<option value="${h.code}">${s["銘柄"]}（${h.term}・${fmtShares(totals(h).shares)}株）</option>` : "";
            }).join("");
            if (code) sellForm.elements.code.value = code;
            const h = state.holdings.find((x) => x.code === sellForm.elements.code.value);
            const s = h && data.stocks.find((x) => x["コード"] === h.code);
            sellForm.elements.shares.value = h ? totals(h).shares : "";
            sellForm.elements.price.value = s ? (isYen(s) ? Math.round(nowPrice(s)) : nowPrice(s).toFixed(2)) : "";
            document.getElementById("sellUnit").textContent = s ? unit(s) : "";
        };
        sellForm.elements.code.addEventListener("change", () => fillSellForm(sellForm.elements.code.value));

        sellForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const h = state.holdings.find((x) => x.code === sellForm.elements.code.value);
            const s = h && data.stocks.find((x) => x["コード"] === h.code);
            if (!h || !s) return showToast("売る株をえらんでね");
            const t = totals(h);
            const shares = Number(sellForm.elements.shares.value);
            const price = Number(sellForm.elements.price.value);
            if (!(shares > 0 && shares <= t.shares + 1e-9)) return showToast(`株数は ${fmtShares(t.shares)}株までで入れてね`);
            if (!(price > 0)) return showToast("売った値段を入れてね");

            // 損益（買う・売るのコスト込み）
            const c = state.money.cost / 100;
            const perShare = price - t.cost - (t.cost + price) * c;
            addRecord({
                type: "売り",
                code: h.code,
                name: s["銘柄"],
                term: h.term,
                shares,
                price,
                buyPrice: t.cost,
                pl: toYen(s, perShare * shares),
                plPct: (perShare / t.cost) * 100,
                reasonType: sellForm.elements.reasonType.value,
                comment: sellForm.elements.comment.value.trim(),
                mode: h.mode || state.mode,
                risk: h.risk || state.money.risk,
                lv: score(s),
                tool: toolJudge(s),
            });

            // 売った分だけ、保有を減らす（平均取得単価は変わらないように、全部の購入を同じ割合で減らす）
            const rate = 1 - shares / t.shares;
            h.lots.forEach((lot) => { lot.shares *= rate; });
            h.lots = h.lots.filter((lot) => lot.shares > 1e-9);
            state.holdings = state.holdings.filter((x) => x.lots.length);
            saveHoldings();

            sellForm.reset();
            document.getElementById("sellFormWrap").open = false;
            showToast(lossStreak() >= state.money.rest ? `損切りが${lossStreak()}回つづいたよ。少し休もう` : "売った記録をつけました");
            renderAll();
        });

        // ----- かう前にしらべる -----
        const checkForm = document.getElementById("checkForm");
        let stopPick = null; // 選んだ損切りの候補（key）。null ならおすすめ
        let lastCheck = null; // AIに相談するときに使う

        const renderCheck = () => {
            const area = document.getElementById("checkResult");
            const s = data.stocks.find((x) => x["コード"] === checkForm.elements.code.value);
            const isLong = checkForm.elements.term.value === "長期";
            checkForm.querySelectorAll(".js-long").forEach((el) => { el.hidden = !isLong; });
            checkForm.querySelectorAll(".js-short").forEach((el) => { el.hidden = isLong; });
            document.getElementById("checkUnit").textContent = s ? unit(s) : "";
            const price = Number(checkForm.elements.price.value);
            if (!s || !(price > 0)) {
                area.innerHTML = `<p class="p-money__note">銘柄と、買う予定の値段を入れてね</p>`;
                lastCheck = null;
                return;
            }
            const m = state.money;
            const mi = moneyInfo(data.stocks);
            const buyYen = toYen(s, price * (1 + m.cost / 100)); // 1株買うのにかかるお金（コスト込み）
            const sharesInput = Number(checkForm.elements.shares.value);
            const earn = s["決算メモ"] || "";
            const earnSoon = earn.includes("来週");
            const lv = score(s);

            // 長期（保有）：損切りは使わず、お金の枠だけ確認
            if (isLong) {
                const shares = sharesInput > 0 ? sharesInput : 1;
                const cost = buyYen * shares;
                const after = mi.longFrame + cost;
                area.innerHTML = `
          <div class="p-money__frame">
            <div class="p-money__row"><span>株数</span><span>${fmtShares(shares)}株</span></div>
            <div class="p-money__row"><span>購入金額（コスト込み）</span><span>${yen(cost)}</span></div>
            <div class="p-money__row"><span>買ったあとの長期枠</span><span class="p-money__long">${yen(after)}</span></div>
            <div class="p-money__row"><span>買ったあとの短期枠</span><span class="p-money__short">${yen(Math.max(m.budget - after, 0))}</span></div>
            <p class="p-money__note">短期枠が減ると、1回の許容損失は ${yen(Math.max(m.budget - after, 0) * m.risk / 100)} になります</p>
            ${after > m.budget ? `<p class="p-money__warn p-money__warn--down">予算をこえてしまいます</p>` : `<p class="p-check__ok">✓ 予算の中に収まります</p>`}
            ${earnSoon ? `<p class="p-money__warn">⚠ 来週決算です。決算を見てからでもおそくないよ</p>` : ""}
          </div>
          <p class="p-money__note">長期の株は、損切りのかわりに「持つ理由」と「見直し日」で管理します。</p>`;
                lastCheck = { s, price, isLong, shares, cost };
                return;
            }

            // 短期（売買）：損切りの3つの候補をくらべる
            const cands = stopCandidates(s, price);
            const rec = pickStop(cands);
            const chosen = cands.find((c) => c.key === stopPick && c.ok) || rec || cands.find((c) => c.ok);
            const cashShares = Math.floor(mi.cash / buyYen);
            const maxOf = (c) => Math.max(Math.min(Math.floor(mi.riskOne / c.perShare), cashShares), 0);

            const candHtml = cands.map((c) => `
          <label class="p-check__cand${c === chosen ? " is-chosen" : ""}${c.ok ? "" : " is-disabled"}">
            <input type="radio" name="stopPick" value="${c.key}" ${c === chosen ? "checked" : ""} ${c.ok ? "" : "disabled"}>
            <span>
              <span class="p-check__cand-name">${c.label}${c.ok ? `：${money(s, c.stop)}` : ""} ${c === rec ? `<span class="c-badge c-badge--up">おすすめ</span>` : ""}</span>
              ${c.ok
                ? `<span class="p-check__cand-sub">幅 ${fmt(c.width, 1)}%｜1株 -${yen(c.perShare)}（コスト込み）｜最大${maxOf(c)}株</span>
                   ${c.warn === "near" ? `<span class="p-check__cand-warn">⚠ 近すぎ（${STOP_NEAR}%未満）：ふつうの値動きで売られやすい</span>` : ""}
                   ${c.warn === "far" ? `<span class="p-check__cand-warn">⚠ 広すぎ（${STOP_FAR}%超え）：1回の損が大きくなる</span>` : ""}`
                : `<span class="p-check__cand-sub">${c.note}</span>`}
            </span>
          </label>`).join("");

            let summary = "";
            if (chosen) {
                const max = maxOf(chosen);
                const shares = sharesInput > 0 ? sharesInput : max;
                const take = Number(checkForm.elements.take.value) || 20;
                const takePrice = price * (1 + take / 100);
                const cost = buyYen * shares;
                const loss = chosen.perShare * shares;
                const profit = toYen(s, (takePrice - price - (price + takePrice) * (m.cost / 100)) * shares);
                const riskAfter = mi.riskNow + loss;
                // 買ったあとの分野のかたより
                const sameSector = mi.risks.filter((r) => r.sector === s["分野"]).reduce((sum, r) => sum + r.amount, 0) + cost;
                const sectorPct = ((sameSector) / (mi.shortUsed + cost)) * 100;
                const ok = (cond, good, bad, warn = false) => `<p class="${cond ? "p-check__ok" : warn ? "p-money__warn" : "p-money__warn p-money__warn--down"}">${cond ? "✓ " + good : "⚠ " + bad}</p>`;
                summary = `
          <div class="p-money__frame">
            <div class="p-money__row"><span>株数</span><span>${fmtShares(shares)}株${sharesInput > 0 ? "" : `（${m.risk}%ルールの最大）`}</span></div>
            <div class="p-money__row"><span>購入金額（コスト込み）</span><span>${yen(cost)}（短期枠の${fmt(mi.shortFrame ? (cost / mi.shortFrame) * 100 : 0)}%）</span></div>
            <div class="p-money__row p-money__up"><span>利確 ${money(s, takePrice)}で売れたら</span><span>+${yen(profit)}</span></div>
            <div class="p-money__row p-money__down"><span>損切り ${money(s, chosen.stop)}で売ったら</span><span>-${yen(loss)}</span></div>
            <p class="p-money__note">（どちらもコスト込み）</p>
            <div class="p-check__checks">
              ${shares < 1 ? `<p class="p-money__warn p-money__warn--down">⚠ 許容損失（${yen(mi.riskOne)}）の中では、1株も買えません</p>` : ok(loss <= mi.riskOne, `許容損失（${yen(mi.riskOne)}）以内です`, `許容損失（${yen(mi.riskOne)}）をこえています`)}
              ${ok(riskAfter <= mi.riskLimit, `合計リスク ${yen(riskAfter)} / ${yen(mi.riskLimit)}（上限以内）`, `合計リスク ${yen(riskAfter)} が上限 ${yen(mi.riskLimit)} をこえます`)}
              ${ok(cost <= mi.cash, `短期枠の残り（${yen(mi.cash)}）で買えます`, `短期枠の残り（${yen(mi.cash)}）が足りません`)}
              ${ok(!earnSoon, `決算は来週ではありません（${earn}）`, "来週決算です。新しく買うのは見送り（決算をまたぐと、損切りの値段を飛び越えて下がることがある）")}
              ${sectorPct >= 60 && mi.shortUsed > 0 ? `<p class="p-money__warn">注意：短期の保有が「${s["分野"]}」に集中します（${fmt(sectorPct)}%）</p>` : ""}
              ${lossStreak() >= m.rest ? `<p class="p-money__warn p-money__warn--down">⚠ 損切りが${lossStreak()}回つづいています。今週は休もう</p>` : ""}
              <p class="p-money__note">ツールの判断：${toolJudge(s)}（${state.mode} Lv.${lv}）</p>
            </div>
          </div>`;
                lastCheck = { s, price, isLong, cands, rec, chosen, shares, take, takePrice, cost, loss, profit, riskAfter, mi, earn, lv };
            } else {
                lastCheck = { s, price, isLong, cands, rec, chosen: null };
            }

            area.innerHTML = `
          <p class="p-money__label">損切りの値段をえらぶ（3つの候補をくらべる）</p>
          <div class="p-check__cands">${candHtml}</div>
          <div class="c-dialog p-check__dialog">
            <div class="c-dialog__who">${dachsSVG(rec ? "ふつう" : "しんぱい", true)}ダックス</div>
            <p class="c-dialog__text">${stopReason(cands, rec)}</p>
          </div>
          ${summary}
          <p class="p-check__promise">やくそく：損切りの値段は<strong>買う前に決める</strong>。買ったあとに下げない（上げるのはOK）</p>`;
        };

        // 銘柄をえらぶ欄をつくる（えらんだら、今の終値を「買う予定の値段」に入れる）
        checkForm.elements.code.innerHTML = data.stocks.map((s) => `<option value="${s["コード"]}">${s["銘柄"]}（${s["コード"]}）｜${s["役割"] || ""}</option>`).join("");
        const setPrice = () => {
            const s = data.stocks.find((x) => x["コード"] === checkForm.elements.code.value);
            if (s) checkForm.elements.price.value = isYen(s) ? Math.round(s["Close"]) : s["Close"].toFixed(2);
            renderLatest();
        };

        // 最新の始値・終値のボタン（毎日の値段があるときだけ）
        const renderLatest = () => {
            const s = data.stocks.find((x) => x["コード"] === checkForm.elements.code.value);
            const p = s && dailyOf(s);
            const box = document.getElementById("checkLatest");
            if (!p) {
                box.innerHTML = `<p class="p-money__note">今入っているのは、土曜日の更新の値段（前の金曜日の終値）です。</p>`;
                return;
            }
            box.innerHTML = `
          <p class="p-money__note">最新の値段（${shortDate(p.date)}）：始値 ${money(s, p.open)}｜終値 ${money(s, p.close)}</p>
          <div class="p-check__latest-btns">
            <button class="c-button" type="button" data-latest="open">${shortDate(p.date)}の始値を入れる</button>
            <button class="c-button" type="button" data-latest="close">${shortDate(p.date)}の終値を入れる</button>
          </div>`;
        };
        document.getElementById("checkLatest").addEventListener("click", (e) => {
            const btn = e.target.closest("[data-latest]");
            if (!btn) return;
            const s = data.stocks.find((x) => x["コード"] === checkForm.elements.code.value);
            const p = s && dailyOf(s);
            if (!p) return;
            const v = p[btn.dataset.latest];
            checkForm.elements.price.value = isYen(s) ? Math.round(v) : v.toFixed(2);
            renderCheck();
        });
        setPrice();
        checkForm.addEventListener("change", (e) => {
            if (e.target.name === "code") {
                setPrice();
                stopPick = null;
            }
            renderCheck();
        });
        checkForm.addEventListener("input", (e) => {
            if (["price", "shares", "take"].includes(e.target.name)) renderCheck();
        });
        checkForm.addEventListener("submit", (e) => e.preventDefault());
        document.getElementById("checkResult").addEventListener("change", (e) => {
            if (e.target.name === "stopPick") {
                stopPick = e.target.value;
                renderCheck();
            }
        });

        // この内容で「もっている株」に入れる
        document.getElementById("checkAdd").addEventListener("click", () => {
            const c = lastCheck;
            if (!c) return showToast("銘柄と値段を入れてね");
            if (state.holdings.find((h) => h.code === c.s["コード"])) {
                return showToast("この銘柄はもう持っています。買い増しは「もっている株」から入れてね");
            }
            const date = today();
            const common = { mode: state.mode, risk: state.money.risk };
            if (c.isLong) {
                const reason = checkForm.elements.reason.value.trim();
                state.holdings.push({ code: c.s["コード"], term: "長期", stop: state.money.stop, take: 20, reason, review: checkForm.elements.review.value, ...common, lots: [{ shares: c.shares, cost: c.price, date }] });
                buyRecord(c.s, { term: "長期", shares: c.shares, price: c.price, reason });
            } else {
                if (!c.chosen || !(c.shares >= 1)) return showToast("この条件では買えません");
                const stop = Math.round(((c.price - c.chosen.stop) / c.price) * 1000) / 10; // 損切りの幅（%、小数1けた）
                state.holdings.push({ code: c.s["コード"], term: "短期", stop, take: c.take, reason: "", review: "", ...common, lots: [{ shares: c.shares, cost: c.price, date }] });
                buyRecord(c.s, { term: "短期", shares: c.shares, price: c.price, stop, take: c.take, reason: checkForm.elements.buyReason.value.trim() });
            }
            saveHoldings();
            checkForm.elements.buyReason.value = "";
            showToast(`「${state.play}」の、もっている株と記録に入れました`);
            renderAll();
        });

        // 見送りを記録（買わなかった理由と、その時のツールの判断を残す）
        document.getElementById("checkSkip").addEventListener("click", () => {
            const s = data.stocks.find((x) => x["コード"] === checkForm.elements.code.value);
            if (!s) return;
            addRecord({
                type: "見送り",
                code: s["コード"],
                name: s["銘柄"],
                term: checkForm.elements.term.value,
                shares: 0,
                price: Number(checkForm.elements.price.value) || s["Close"],
                reason: checkForm.elements.buyReason.value.trim(),
                mode: state.mode,
                risk: state.money.risk,
                lv: score(s),
                tool: toolJudge(s),
                my: "見送る",
            });
            checkForm.elements.buyReason.value = "";
            showToast(`${s["銘柄"]}の見送りを記録しました`);
            renderAll();
        });

        // 3つの候補をAIに相談
        document.getElementById("checkAi").addEventListener("click", () => {
            const c = lastCheck;
            if (!c || c.isLong) return showToast("短期で、銘柄と値段を入れてから押してね");
            const lines = c.cands.map((x) => x.ok
                ? `・${x.label}：${money(c.s, x.stop)}（幅${fmt(x.width, 1)}%、1株あたり-${yen(x.perShare)}、${x.warn === "near" ? "近すぎ" : x.warn === "far" ? "広すぎ" : "OK"}）`
                : `・${x.label}：使えない（${x.note}）`).join("\n");
            copyText(`買う前に、損切りの値段を相談させてください。

${stockLine(c.s)}
買う予定の値段：${money(c.s, c.price)}
${moneyLine(data)}

【損切りの候補】
${lines}
ツールのおすすめ：${c.rec ? c.rec.label : "なし（見送り）"}
${c.chosen ? `えらんだ候補：${c.chosen.label}／${fmtShares(c.shares)}株／損切りしたら-${yen(c.loss)}（コスト込み）` : ""}
決算：${c.earn}

どの損切りの値段がよさそうか、理由といっしょに教えてください。株の初心者にも分かるようにお願いします。`);
        });

        // ----- ツールの判断は当たってる？（毎週の判断の記録 docs/history/ を使う） -----
        let snaps = [];        // 毎週の判断の記録（古い順）
        let accWeeks = 4;        // 何週後でくらべるか（4 または 13）
        const JUDGE_ORDER = ["買い候補", "押し目待ち", "様子見", "購入見送り"];
        const DAY = 86400000;

        const renderAccuracy = () => {
            const area = document.getElementById("accuracy");
            document.querySelectorAll("[data-acc]").forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.acc) === accWeeks));
            if (!snaps.length) {
                area.innerHTML = `<p class="p-money__note">毎週土曜日の判断が、ここにたまっていきます。最初の記録は次の土曜日です。</p>`;
                return;
            }
            // くらべる相手：判断した日から「○週後」以降で、いちばん近い記録
            const rows = {};
            JUDGE_ORDER.forEach((j) => { rows[j] = { n: 0, ret: 0, ex: 0, win: 0 }; });
            let pairs = 0;
            snaps.forEach((snap) => {
                const t0 = new Date(snap.date).getTime();
                const later = snaps.find((x) => new Date(x.date).getTime() >= t0 + (accWeeks * 7 - 1) * DAY);
                if (!later) return;
                pairs++;
                snap.stocks.forEach((st) => {
                    const after = later.stocks.find((x) => x.code === st.code);
                    const j = st[state.mode] && st[state.mode].judge;
                    if (!after || !rows[j]) return;
                    // 日本株は日経平均、米国株はS&P500とくらべる
                    const idx = st.code.endsWith(".T") ? "日経平均" : "S&P500";
                    const ret = (after.close / st.close - 1) * 100;
                    const idxRet = (later.market[idx] / snap.market[idx] - 1) * 100;
                    const r = rows[j];
                    r.n++;
                    r.ret += ret;
                    r.ex += ret - idxRet;
                    if (ret - idxRet > 0) r.win++;
                });
            });
            const first = new Date(new Date(snaps[0].date).getTime() + accWeeks * 7 * DAY).toLocaleDateString("ja-JP");
            if (!pairs) {
                area.innerHTML = `<p class="p-money__note">判断の記録：${snaps.length}週分。${accWeeks}週後の結果が出るのは ${first} ごろからです。</p>`;
                return;
            }
            const avg = (x, n) => (n ? signed(x / n, 1) + "%" : "-");
            // 当たっていたら緑、外れていたらピンク
            // （買い候補は指数より上がれば当たり、購入見送りは指数より下がれば当たり。ほかの2つは色をつけない）
            const goodClass = (j, r) => {
                if (!r.n || (j !== "買い候補" && j !== "購入見送り")) return "";
                const good = j === "買い候補" ? r.ex > 0 : r.ex < 0;
                return good ? "p-money__up" : "p-money__down";
            };
            area.innerHTML = `
          <div class="p-acc__table">
            <span class="p-acc__head">判断（${state.mode}）</span><span class="p-acc__head">回数</span><span class="p-acc__head">${accWeeks}週後</span><span class="p-acc__head">指数より</span>
            ${JUDGE_ORDER.map((j) => {
                const r = rows[j];
                return `<span class="p-acc__judge p-acc__judge--${JUDGE_TYPE[j]}">${j}</span><span>${r.n}</span><span>${avg(r.ret, r.n)}</span><span class="${goodClass(j, r)}">${avg(r.ex, r.n)}</span>`;
            }).join("")}
          </div>
          <p class="p-money__note">判断の記録：${snaps.length}週分（くらべられたのは ${pairs}週分）。「買い候補」が指数より上がり、「購入見送り」が指数より下がっていれば、判断が役に立っています。回数が少ないうちは、たまたまのことも多いので参考ていどに。</p>`;
        };
        document.getElementById("accTabs").addEventListener("click", (e) => {
            const btn = e.target.closest("[data-acc]");
            if (!btn) return;
            accWeeks = Number(btn.dataset.acc);
            renderAccuracy();
        });

        // 記録を読みこむ（なくても、ほかの画面はふつうに動く）
        fetch("history/index.json", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : []))
            .then((dates) => Promise.all(dates.map((d) => fetch(`history/${d}.json`).then((res) => res.json()))))
            .then((list) => {
                snaps = list.sort((a, b) => a.date.localeCompare(b.date));
                renderAccuracy();
            })
            .catch(() => renderAccuracy());

        // ----- つよさ（成績） -----
        let powerPlay = state.play;   // 練習 / 本番 / ぜんぶ
        let powerTerm = "短期";        // 短期 / 長期 / ぜんぶ

        // 見る記録をえらぶ
        const powerRecords = () => {
            const plays = powerPlay === "ぜんぶ" ? PLAYS : [powerPlay];
            return plays.flatMap((p) => (p === state.play ? state.records : load(`records-${p}`, [])).map((r) => ({ ...r, play: p })))
                .filter((r) => powerTerm === "ぜんぶ" || r.term === powerTerm);
        };

        const renderPower = () => {
            document.querySelectorAll("[data-pplay]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pplay === powerPlay));
            document.querySelectorAll("[data-pterm]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pterm === powerTerm));
            const recs = powerRecords();
            const sells = recs.filter((r) => r.type === "売り");
            const st = statsOf(sells);
            const colorOf = (n) => (n > 0 ? "p-money__up" : n < 0 ? "p-money__down" : "");

            // ダックスのひとこと
            let mood = "ふつう";
            let talk = "売った記録がたまると、ここに成績が出るよ。まずは「かう前にしらべる」から、練習の売買をしてみよう！";
            if (st.n) {
                mood = st.total >= 0 ? "にっこり" : "しんぱい";
                talk = st.total >= 0
                    ? `${st.n}回の売買で ${signed(st.total)}円。この調子で、ルールを守っていこう！`
                    : `${st.n}回の売買で ${signed(st.total)}円。損切りでルールを守れていれば、それも大事な経験値だよ。`;
                if (st.n < 10) talk += "（10回より少ないうちは、たまたまのことも多いよ）";
            }
            document.getElementById("powerFace").innerHTML = dachsSVG(mood, true);
            document.getElementById("powerBubble").textContent = talk;

            const cell = (label, value, cls = "") => `
          <div class="p-money__tile"><p class="p-money__label">${label}</p><p class="p-money__value ${cls}">${value}</p></div>`;
            document.getElementById("powerStats").innerHTML = `
          <div class="p-money__grid">
            ${cell("累計の損益", `${signed(st.total)}円`, colorOf(st.total))}
            ${cell("勝率", st.n ? `${fmt(st.winRate)}%` : "-")}
            ${cell("平均の利益", st.n ? `${signed(st.avgWin)}円` : "-", "p-money__up")}
            ${cell("平均の損", st.avgLoss !== null ? `${signed(st.avgLoss)}円` : "-", "p-money__down")}
          </div>
          <div class="p-money__row p-money__row--box"><span>売買の回数（売った回数）</span><span>${st.n}回（利確 ${st.take}・損切り ${st.cut}・そのほか ${st.n - st.take - st.cut}）</span></div>
          <div class="p-money__row p-money__row--box"><span>損益比（平均の利益 ÷ 平均の損）</span><span>${st.ratio ? fmt(st.ratio, 2) : "-"}</span></div>
          <div class="p-money__row p-money__row--box"><span>いちばん大きい損</span><span class="p-money__down">${st.worst !== null ? `${signed(st.worst)}円` : "-"}</span></div>
          <p class="p-money__note">損益はコスト込み。損益比が1より大きいと、勝率が5割より低くてもお金は増えやすくなります。</p>`;

            // 順張りと逆張り・許容損失ごと（同じ形の表）
            const table = (groups) => `
          <div class="p-power__table">
            <span class="p-acc__head"></span><span class="p-acc__head">回数</span><span class="p-acc__head">勝率</span><span class="p-acc__head">損益</span>
            ${groups.map(([label, list]) => {
                const g = statsOf(list);
                return `<span>${label}</span><span>${g.n}</span><span>${g.n ? `${fmt(g.winRate)}%` : "-"}</span><span class="${colorOf(g.total)}">${g.n ? `${signed(g.total)}円` : "-"}</span>`;
            }).join("")}
          </div>`;
            document.getElementById("powerModes").innerHTML = table([
                ["順張り", sells.filter((r) => r.mode === "順張り")],
                ["逆張り", sells.filter((r) => r.mode === "逆張り")],
            ]) + `<p class="p-money__note">買ったときのモードで分けています。</p>`;
            document.getElementById("powerRisks").innerHTML = table([1, 2, 3].map((p) => [`${p}%`, sells.filter((r) => r.risk === p)]))
                + `<p class="p-money__note">買ったときの許容損失で分けています。3%は例外なので、2%とくらべてみよう。</p>`;

            // ツールの判断と、自分の判断
            const decided = recs.filter((r) => r.type === "買い" || r.type === "見送り");
            const same = decided.filter((r) => sameJudge(r.tool, r.my)).length;
            document.getElementById("powerAgree").innerHTML = `
          <div class="p-money__row p-money__row--box"><span>ツールと同じ判断をした回数</span><span>${decided.length ? `${same} / ${decided.length}回（${fmt((same / decided.length) * 100)}%）` : "-"}</span></div>`;

            // 長期保有のようす（今の「練習／本番」の保有から）
            const longs = state.holdings.filter((h) => h.term === "長期")
                .map((h) => ({ h, s: data.stocks.find((x) => x["コード"] === h.code) }))
                .filter((x) => x.s);
            const now = today();
            document.getElementById("powerLong").innerHTML = longs.length ? longs.map(({ h, s }) => {
                const info = holdingInfo(s);
                const over = h.review && h.review <= now;
                return `
          <div class="p-money__frame">
            <div class="p-money__row"><span>${s["銘柄"]} ${fmtShares(info.h.shares)}株（${state.play}）</span><span class="${colorOf(info.plRate)}">${signed(info.plRate, 1)}%</span></div>
            <p class="p-money__note">持つ理由：${h.reason || "（まだ書いていません）"}</p>
            <p class="${over ? "p-money__warn" : "p-money__note"}">次の見直し：${h.review || "まだ決めていません"}${over ? "（見直しの日になりました。持つ理由がまだ続いているか確認しよう）" : ""}</p>
          </div>`;
            }).join("") : `<p class="p-money__note">長期で持っている株はありません（「${state.play}」）</p>`;

            // ふりかえり（売ったときのひとこと、新しい順に5つ）
            const notes = [...sells].filter((r) => r.comment).reverse().slice(0, 5);
            document.getElementById("powerNotes").innerHTML = notes.length
                ? `<ul class="p-money__list">${notes.map((r) => `<li class="p-power__note"><span class="p-money__label">${r.date} ${r.name}（${r.reasonType}・<span class="${colorOf(r.pl)}">${signed(r.pl)}円</span>）</span><span>${r.comment}</span></li>`).join("")}</ul>`
                : `<p class="p-money__note">売ったときの「ひとことふりかえり」が、ここに並びます。</p>`;
        };

        document.getElementById("powerPlay").addEventListener("click", (e) => {
            const b = e.target.closest("[data-pplay]");
            if (b) { powerPlay = b.dataset.pplay; renderPower(); }
        });
        document.getElementById("powerTerm").addEventListener("click", (e) => {
            const b = e.target.closest("[data-pterm]");
            if (b) { powerTerm = b.dataset.pterm; renderPower(); }
        });

        // ふりかえりをAIに相談
        document.getElementById("powerAi").addEventListener("click", () => {
            const recs = powerRecords();
            const st = statsOf(recs.filter((r) => r.type === "売り"));
            const line = (r) => {
                if (r.type === "売り") return `・${r.date} 売り ${r.name} ${fmtShares(r.shares)}株 ${signed(r.pl)}円（${signed(r.plPct, 1)}%）理由：${r.reasonType}／買ったときのモード：${r.mode}・許容損失${r.risk}%${r.comment ? `／ひとこと：${r.comment}` : ""}`;
                if (r.type === "買い") return `・${r.date} 買い ${r.name} ${fmtShares(r.shares)}株（${r.term}）ツール：${r.tool}（${r.mode} Lv.${r.lv}）${r.term === "短期" ? `／損切り-${r.stop}%・利確+${r.take}%` : ""}${r.reason ? `／理由：${r.reason}` : ""}`;
                return `・${r.date} 見送り ${r.name} ツール：${r.tool}（${r.mode} Lv.${r.lv}）${r.reason ? `／理由：${r.reason}` : ""}`;
            };
            copyText(`私が作った投資判断補助ツールでつけている、売買の記録（${powerPlay}・${powerTerm}）です。

【成績】売った回数 ${st.n}回｜累計 ${signed(st.total)}円｜勝率 ${st.n ? fmt(st.winRate) : "-"}%｜平均の利益 ${signed(st.avgWin)}円｜平均の損 ${st.avgLoss !== null ? signed(st.avgLoss) : "-"}円｜損益比 ${st.ratio ? fmt(st.ratio, 2) : "-"}
${moneyLine(data)}

【記録（古い順）】
${recs.length ? recs.map(line).join("\n") : "まだありません"}

この記録から、私の売買のクセ（よいところ・直したほうがいいところ）を見つけて、次に気をつけることを教えてください。株の初心者にも分かるようにお願いします。`, "ふりかえりをコピーしました。Claudeに貼り付けて相談してね");
        });

        // ----- 全部まとめて描き直す -----
        const renderAll = () => {
            document.querySelectorAll(".c-switch__btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === state.mode));
            renderStatus();
            renderReports();
            renderStocks();
            renderHoldings();
            renderMoney();
            renderCheck();
            renderRecords();
            renderSave();
            renderAccuracy();
            renderPower();
            // 売る記録のフォームは、開いて入力している途中なら書きかえない
            if (!document.getElementById("sellFormWrap").open) fillSellForm(sellForm.elements.code.value);
        };

        // ----- 保有フォームの準備 -----
        const form = document.getElementById("holdingForm");
        form.elements.code.innerHTML = data.stocks.map((s) => `<option value="${s["コード"]}">${s["銘柄"]}（${s["コード"]}）</option>`).join("");

        // 銘柄を選んだら、取得単価の単位を変える
        const updateUnit = () => {
            const s = data.stocks.find((x) => x["コード"] === form.elements.code.value);
            document.getElementById("costUnit").textContent = s ? unit(s) : "";
        };
        form.elements.code.addEventListener("change", updateUnit);
        updateUnit();

        // 短期／長期で、出す入力欄を切り替える
        const updateTerm = () => {
            const isLong = form.elements.term.value === "長期";
            form.querySelectorAll(".js-short").forEach((el) => { el.hidden = isLong; });
            form.querySelectorAll(".js-long").forEach((el) => { el.hidden = !isLong; });
        };
        form.addEventListener("change", (e) => { if (e.target.name === "term") updateTerm(); });

        // フォームを空にして、損切りの初期値をおかねの設定に合わせる
        const resetForm = () => {
            form.reset();
            form.elements.stop.value = state.money.stop;
            updateUnit();
            updateTerm();
        };
        resetForm();

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const code = form.elements.code.value;
            const term = form.elements.term.value;
            const shares = Number(form.elements.shares.value);
            const cost = Number(form.elements.cost.value);
            const stop = Number(form.elements.stop.value);
            const take = Number(form.elements.take.value);
            const reason = form.elements.reason.value.trim();
            const review = form.elements.review.value;
            const date = form.elements.date.value;
            const existing = state.holdings.find((h) => h.code === code);
            const noLot = !form.elements.shares.value && !form.elements.cost.value;

            // 短期は、損切り・利確の％が必要
            if (term === "短期" && !(stop > 0 && take > 0)) {
                showToast("損切り・利確は0より大きい数字で入れてね");
                return;
            }
            // 短期／長期・損切り・理由などの設定（購入履歴とは別）
            const settings = term === "長期" ? { term, reason, review } : { term, stop, take };

            if (noLot && existing) {
                // 株数・取得単価が空なら、設定だけ変更
                Object.assign(existing, settings);
            } else if (shares > 0 && cost > 0) {
                if (existing) {
                    // 同じ銘柄があれば「買い増し」として追加
                    existing.lots.push({ shares, cost, date });
                    Object.assign(existing, settings);
                } else {
                    state.holdings.push({ code, stop: state.money.stop, take: 20, reason: "", review: "", mode: state.mode, risk: state.money.risk, ...settings, lots: [{ shares, cost, date }] });
                }
                // ぼうけんのきろくにも「買い」を残す
                const s = data.stocks.find((x) => x["コード"] === code);
                const hh = state.holdings.find((x) => x.code === code);
                if (s) buyRecord(s, { term: hh.term, shares, price: cost, stop: hh.stop, take: hh.take, reason: hh.term === "長期" ? hh.reason : "" });
            } else {
                showToast("株数と取得単価は0より大きい数字で入れてね");
                return;
            }
            saveHoldings();
            resetForm();
            document.getElementById("holdingFormWrap").open = false;
            showToast(existing && !noLot ? "買い増しとして追加しました" : "保存しました");
            renderAll();
        });

        // 変更・削除
        document.getElementById("holdingList").addEventListener("click", (e) => {
            const del = e.target.closest("[data-delete]");
            const edit = e.target.closest("[data-edit]");
            const lotBtn = e.target.closest("[data-lot]");
            const sell = e.target.closest("[data-sell]");
            if (sell) {
                fillSellForm(sell.dataset.sell);
                document.getElementById("sellFormWrap").open = true;
                sellForm.elements.price.focus();
                return;
            }
            if (del) {
                state.holdings = state.holdings.filter((h) => h.code !== del.dataset.delete);
            } else if (lotBtn) {
                // 購入履歴を1回分だけ削除（なくなったら銘柄ごと消す）
                const h = state.holdings.find((x) => x.code === lotBtn.dataset.code);
                h.lots.splice(Number(lotBtn.dataset.lot), 1);
                state.holdings = state.holdings.filter((x) => x.lots.length);
            } else if (edit) {
                const h = state.holdings.find((x) => x.code === edit.dataset.edit);
                resetForm();
                form.elements.code.value = h.code;
                form.elements.term.value = h.term;
                form.elements.stop.value = h.stop ?? state.money.stop;
                form.elements.take.value = h.take ?? 20;
                form.elements.reason.value = h.reason || "";
                form.elements.review.value = h.review || "";
                updateUnit();
                updateTerm();
                document.getElementById("holdingFormWrap").open = true;
                form.elements.shares.focus();
                return;
            } else {
                return;
            }
            saveHoldings();
            showToast("削除しました");
            renderAll();
        });

        // ----- セーブ（バックアップ） -----
        const renderSave = () => {
            const last = load("lastSave", null);
            const d = daysSinceSave();
            const lastEl = document.getElementById("saveLast");
            lastEl.textContent = last ? `${new Date(last).toLocaleDateString("ja-JP")}（${d === 0 ? "今日" : `${d}日前`}）` : "まだセーブしていません";
            lastEl.className = needSave() ? "p-money__down" : "p-money__gold";
            document.getElementById("saveTab").classList.toggle("is-alert", needSave());
        };
        const markSaved = () => {
            save("lastSave", new Date().toISOString());
            renderAll();
        };
        // 読み込んだあと、画面をぜんぶ作り直す
        const afterLoad = () => {
            document.querySelectorAll(".c-switch__btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === state.mode));
            resetForm();
            fillMoneyForm();
            renderAll();
        };

        // ファイルでセーブ（ダウンロード）
        document.getElementById("saveFileBtn").addEventListener("click", () => {
            const blob = new Blob([JSON.stringify(makeSave(), null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `dachs-quest-save-${today()}.json`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            markSaved();
            showToast("セーブしました（ファイルをダウンロード）");
        });

        // ファイルからロード
        const loadFile = document.getElementById("loadFile");
        document.getElementById("loadFileBtn").addEventListener("click", () => loadFile.click());
        loadFile.addEventListener("change", () => {
            const file = loadFile.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const v = JSON.parse(reader.result);
                    if (!window.confirm("今のデータを、このセーブの内容で上書きします。よいですか？")) return;
                    applySave(v);
                    afterLoad();
                    showToast("ロードしました");
                } catch (err) {
                    showToast("読み込めませんでした。ダックスのセーブファイルをえらんでね");
                } finally {
                    loadFile.value = "";
                }
            };
            reader.readAsText(file);
        });

        // ----- スプシ（Googleスプレッドシート）にセーブ／ロード -----
        // 窓口のアドレスとあいことばは、この端末のブラウザの中だけに覚える（コードやセーブには入れない）
        const sheetForm = document.getElementById("sheetForm");
        const sheetConf = () => load("sheet", { url: "", secret: "" });
        sheetForm.elements.url.value = sheetConf().url;
        sheetForm.elements.secret.value = sheetConf().secret;
        const sheetStatus = (text, bad = false) => {
            const el = document.getElementById("sheetStatus");
            el.textContent = text;
            el.className = bad ? "p-money__warn p-money__warn--down" : "p-money__note";
        };
        const renderSheet = () => {
            const last = load("lastSheetSave", null);
            if (!sheetConf().url) sheetStatus("まだせっていしていません。下の「スプシのせってい」から入れてね");
            else sheetStatus(last ? `前回のスプシセーブ：${new Date(last).toLocaleString("ja-JP")}` : "せってい済み。まだスプシにセーブしていません");
        };
        renderSheet();
        sheetForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const url = sheetForm.elements.url.value.trim();
            if (url && !/^https:\/\/script\.google\.com\//.test(url)) return showToast("アドレスは https://script.google.com/ で始まるものを入れてね");
            save("sheet", { url, secret: sheetForm.elements.secret.value });
            document.getElementById("sheetSetWrap").open = false;
            showToast("スプシのせっていを保存しました");
            renderSheet();
        });

        // スプシの窓口に送る（Content-Type を text/plain にすると、Apps Script にそのまま届く）
        const callSheet = (body) => {
            const { url, secret } = sheetConf();
            if (!url) return Promise.reject(new Error("先に「スプシのせってい」を入れてね"));
            return fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...body, secret }) })
                .then((res) => res.json())
                .then((v) => {
                    if (!v.ok) throw new Error(v.error || "うまくいきませんでした");
                    return v;
                });
        };

        document.getElementById("sheetSaveBtn").addEventListener("click", (e) => {
            const btn = e.currentTarget;
            btn.disabled = true;
            sheetStatus("スプシにセーブしています…");
            callSheet({ action: "save", save: makeSave() })
                .then(() => {
                    save("lastSheetSave", new Date().toISOString());
                    showToast("スプシにセーブしました");
                    markSaved(); // 「前回のセーブ」も今日にする
                    renderSheet();
                })
                .catch((err) => sheetStatus(`セーブできませんでした：${err.message}`, true))
                .finally(() => { btn.disabled = false; });
        });

        document.getElementById("sheetLoadBtn").addEventListener("click", (e) => {
            const btn = e.currentTarget;
            if (!window.confirm("今のデータを、スプシにあるいちばん新しいセーブで上書きします。よいですか？")) return;
            btn.disabled = true;
            sheetStatus("スプシから読みこんでいます…");
            callSheet({ action: "load" })
                .then((v) => {
                    applySave(v.save);
                    afterLoad();
                    showToast(`スプシからロードしました（${new Date(v.save.savedAt).toLocaleString("ja-JP")} のセーブ）`);
                })
                .catch((err) => sheetStatus(`ロードできませんでした：${err.message}`, true))
                .finally(() => { btn.disabled = false; });
        });

        // 文章でコピー／貼り付けてロード（ファイルが使いにくいとき）
        const transfer = document.getElementById("transferText");
        document.getElementById("exportBtn").addEventListener("click", () => {
            transfer.value = JSON.stringify(makeSave());
            copyText(transfer.value, "セーブの文章をコピーしました。もう一方の端末で貼り付けてロードしてね");
            markSaved();
        });
        document.getElementById("importBtn").addEventListener("click", () => {
            try {
                const v = JSON.parse(transfer.value);
                if (!window.confirm("今のデータを、この内容で上書きします。よいですか？")) return;
                applySave(v);
                afterLoad();
                transfer.value = "";
                showToast("ロードしました");
            } catch (err) {
                showToast("読み込めませんでした。コピーした文章をそのまま貼り付けてね");
            }
        });

        // ----- チェックリスト（その週の分をブラウザに保存） -----
        const key = `checklist-${data.updated}`;
        let checked = load(key, []);
        const renderChecks = () => {
            document.getElementById("checkItems").innerHTML = CHECKS.map((c, i) => `
        <button class="p-weather__check-item" type="button" data-index="${i}" aria-pressed="${checked.includes(i)}">${checked.includes(i) ? "✓ " : ""}${c}</button>`).join("");
            document.getElementById("checkCount").textContent = `${checked.length} / ${CHECKS.length}`;
            document.getElementById("checkBar").style.width = `${(checked.length / CHECKS.length) * 100}%`;
        };
        renderChecks();
        document.getElementById("checkItems").addEventListener("click", (e) => {
            const btn = e.target.closest("button");
            if (!btn) return;
            const i = Number(btn.dataset.index);
            checked = checked.includes(i) ? checked.filter((x) => x !== i) : [...checked, i];
            save(key, checked);
            renderChecks();
        });

        // ----- 練習／本番の切り替え -----
        document.querySelector(".p-money__play").addEventListener("click", (e) => {
            const btn = e.target.closest("[data-play]");
            if (!btn || btn.dataset.play === state.play) return;
            state.play = btn.dataset.play;
            save("play", state.play);
            powerPlay = state.play;
            loadPlay();
            resetForm();
            fillMoneyForm();
            showToast(`「${state.play}」に切り替えました`);
            renderAll();
        });

        // ----- 許容損失の％（1%／2%／3%） -----
        document.getElementById("moneyBox").addEventListener("click", (e) => {
            const chip = e.target.closest("[data-risk]");
            if (!chip) return;
            state.money.risk = Number(chip.dataset.risk);
            saveMoney();
            renderAll();
        });

        // ----- おかねの設定フォーム -----
        const moneyForm = document.getElementById("moneyForm");
        const MONEY_FIELDS = ["budget", "totalRisk", "stop", "cost", "rest"];
        const fillMoneyForm = () => MONEY_FIELDS.forEach((k) => { moneyForm.elements[k].value = state.money[k]; });
        fillMoneyForm();
        moneyForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const next = {};
            for (const k of MONEY_FIELDS) {
                const v = Number(moneyForm.elements[k].value);
                if (!(v >= 0) || moneyForm.elements[k].value === "") {
                    showToast("数字を入れてね");
                    return;
                }
                next[k] = v;
            }
            Object.assign(state.money, next);
            saveMoney();
            document.getElementById("moneyFormWrap").open = false;
            showToast("おかねの設定を保存しました");
            renderAll();
        });

        // ----- モード切り替え -----
        document.querySelector(".c-switch").addEventListener("click", (e) => {
            const btn = e.target.closest(".c-switch__btn");
            if (!btn) return;
            state.mode = btn.dataset.mode;
            save("mode", state.mode);
            renderAll();
        });

        // ----- 絞り込みタブ -----
        document.querySelector(".p-stocks__tabs").addEventListener("click", (e) => {
            const tab = e.target.closest("button");
            if (!tab) return;
            document.querySelectorAll(".p-stocks__tab").forEach((t) => t.setAttribute("aria-pressed", t === tab));
            state.filter = tab.dataset.filter;
            renderStocks();
        });

        // ----- AIに相談ボタン -----
        document.querySelector(".js-ai-all").addEventListener("click", () => copyText(promptAll(data)));
        document.getElementById("stocks").addEventListener("click", (e) => {
            const btn = e.target.closest(".js-ai-stock");
            if (btn) copyText(promptStock(data, data.stocks[Number(btn.dataset.index)]));
        });

        // ----- 用語ミニ辞典 -----
        document.getElementById("glossary").innerHTML = GLOSSARY.map((g) => `
      <div class="p-glossary__item">
        <dt class="p-glossary__term">${g.term}</dt>
        <dd class="p-glossary__what">${g.what}</dd>
        <dd class="p-glossary__how">見かた：${g.how}</dd>
      </div>`).join("");

        // ----- 部屋の切り替え（下のコマンド） -----
        // アドレスの最後（#info など）で、どの部屋を出すか決める
        const ROOMS = ["info", "items", "power"];
        const showRoom = (room) => {
            if (!ROOMS.includes(room)) room = "info";
            ROOMS.forEach((r) => { document.getElementById(`room-${r}`).hidden = r !== room; });
            document.querySelectorAll(".p-room-nav__btn").forEach((b) => {
                if (b.dataset.room === room) b.setAttribute("aria-current", "page");
                else b.removeAttribute("aria-current");
            });
        };
        document.querySelector(".p-room-nav").addEventListener("click", (e) => {
            const btn = e.target.closest("[data-room]");
            if (!btn) return;
            location.hash = btn.dataset.room; // → 下の hashchange が動く
            window.scrollTo(0, 0);
        });
        window.addEventListener("hashchange", () => showRoom(location.hash.slice(1)));
        showRoom(location.hash.slice(1));

        renderAll();

        // 毎日の値段が読めたら、もう一度描き直す
        todayLoad.then((t) => {
            if (!t) return;
            TODAY = t;
            document.getElementById("dailyInfo").textContent = `毎日の値段：${t.updated} 更新`;
            renderLatest();
            renderAll();
        });
    });
