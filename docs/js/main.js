// ===== 天気ごとの設定 =====
const WEATHER = {
    "晴れ": { mood: "にっこり", word: "攻めやすい空気", color: "up" },
    "くもり": { mood: "ふつう", word: "守り寄り", color: "up" },
    "雨": { mood: "しんぱい", word: "守り優先", color: "down" },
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
    { term: "目標株価", what: "アナリストが予想する株価の平均。", how: "あくまで予想。株価が急に動くと更新が遅れることも多い。" },
    { term: "損切りライン・利確ライン", what: "「ここまで下がったら売る」「ここまで上がったら売る」と、買う前に決めておく価格。", how: "感情で判断しないためのルール。初期値の損切り-8%・利確+20%は、投資家ウィリアム・オニールの考え方が参考。" },
    { term: "平均取得単価", what: "何回かに分けて買ったときの、1株あたりの平均の値段。", how: "（買った金額の合計）÷（株数の合計）。損益はこの値段をもとに計算する。" },
    { term: "SOX指数・ドル円・米10年金利", what: "半導体業界の指数／1ドルが何円か／アメリカの長期金利。", how: "円安は輸出企業に追い風、金利上昇は成長株に逆風。" },
];

// ===== チェックリストの項目 =====
const CHECKS = ["市場の空気を見た", "銘柄を見た", "注意サインを確認した", "保有を確認した", "AIに相談した"];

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

// 前の形（1銘柄＝1回の購入）で保存されたデータを、新しい形（購入履歴つき）に直す
function migrate(list) {
    return list.map((h) => (h.lots ? h : {
        code: h.code,
        stop: h.stop,
        take: h.take,
        lots: [{ shares: h.shares, cost: h.cost, date: h.date || "" }],
    }));
}

// ===== 今の状態 =====
const state = {
    mode: load("mode", "順張り"),       // 順張り / 逆張り
    filter: "all",                      // 絞り込みタブ
    holdings: migrate(load("holdings", [])), // 保有：{ code, stop, take, lots: [{ shares, cost, date }] }
};

// ===== 小さな便利関数 =====
const fmt = (n, digits = 0) =>
    Number(n).toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits });

// 株数（少数株・端数にも対応。小数点以下は最大6けたまで表示）
const fmtShares = (n) => Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });

// 通貨の単位（日本株は「.T」で終わる）
const unit = (s) => (s["コード"] ? (s["コード"].endsWith(".T") ? "円" : "ドル") : "");
const isYen = (s) => unit(s) !== "ドル";
const money = (s, n) => `${fmt(n, isYen(s) ? 0 : 2)}${unit(s)}`;

// +12% / -3% のように符号付きで表示
const signed = (n, digits = 0) => `${n > 0 ? "+" : ""}${fmt(n, digits)}`;

// 52週の位置（0〜100%）
const position = (s) => Math.round(((s["Close"] - s["Low52"]) / (s["High52"] - s["Low52"])) * 100);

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

// ===== Lv.の計算（順張り・逆張り 各10項目） =====
// 市場のデータと天気は、データを読み込んだときに入れる
const CTX = { market: {}, weather: "" };

// その銘柄の「分野の流れ」を見る指数
function sectorIndex(s) {
    if (s["分野"] === "半導体" || s["分野"] === "AI") return CTX.market["SOX（半導体）"];
    return s["コード"] && s["コード"].endsWith(".T") ? CTX.market["日経平均"] : CTX.market["ナスダック"];
}

// 数字があるときだけ比べる（データがないときは「当てはまらない」にする）
const has = (v) => v !== null && v !== undefined;

// 順張りの10項目：[項目名, 当てはまるか]
// （どの銘柄にも当てはまる「天気」「決算」は、点数ではなく注意サインで見る）
function trendChecks(s) {
    const idx = sectorIndex(s);
    const up = s["トレンド"] === "上昇";
    const gap = s["目標まで%"];
    return [
        ["終値が13週線より上", s["Close"] > s["MA13"]],
        ["13週線が26週線より上", s["MA13"] > s["MA26"]],
        ["終値が26週線より上", s["Close"] > s["MA26"]],
        ["RSIが50〜70（勢いがあって過熱していない）", s["RSI"] >= 50 && s["RSI"] <= 70],
        ["1年の高値の90%以上", s["Close"] >= s["High52"] * 0.9],
        ["上がった週に出来高が2割以上増えている", s["Close"] > s["MA13"] && has(s["出来高比"]) && s["出来高比"] >= 1.2 && s["前週比%"] > 0],
        ["13週線が上向き", has(s["13週線の傾き%"]) && s["13週線の傾き%"] > 0],
        ["分野（または市場）の指数も13週線より上", !!idx && idx["Close"] > idx["MA13"]],
        ["上昇トレンドで、今週も上がった", up && has(s["前週比%"]) && s["前週比%"] > 0],
        ["上昇トレンドで、目標株価までまだ余地がある", up && gap != null && gap >= 0],
    ];
}

// 逆張りの10項目
function contraChecks(s) {
    const gap = s["目標まで%"];
    const notUp = s["トレンド"] !== "上昇";
    const slope = s["13週線の傾き%"];
    return [
        ["上昇トレンドではない（下がっている・転換中）", notUp],
        ["RSIが35以下（売られすぎ寄り）", s["RSI"] <= 35],
        ["52週の位置が30%以下（1年の安値圏）", position(s) <= 30],
        ["13週線より10%以上下（短期で大きく下げた）", s["Close"] <= s["MA13"] * 0.9],
        ["26週線より10%以上下（半年の平均より大きく下）", s["Close"] <= s["MA26"] * 0.9],
        ["目標株価まで+20%以上", gap != null && gap >= 20],
        ["安値圏だけど、1年の安値から10%以上戻している", position(s) <= 40 && s["Close"] >= s["Low52"] * 1.1],
        ["13週線は下向きだけど、下がり方がゆるやか（4週で-3%以内）", has(slope) && slope < 0 && slope >= -3],
        ["下がっている中で、終値が先週より上（下げ止まりの兆し）", notUp && has(s["前週比%"]) && s["前週比%"] > 0],
        ["売られすぎ寄りで出来高が多い（売りが出つくした可能性）", s["RSI"] <= 40 && has(s["出来高比"]) && s["出来高比"] >= 1.2],
    ];
}

const countOk = (checks) => checks.filter(([, ok]) => ok).length;
const trendScore = (s) => countOk(trendChecks(s));
const contraScore = (s) => countOk(contraChecks(s));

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
    const close = s["Close"];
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
    if (info.stopLeft <= 0) return { type: "down", text: "損切りラインを下回っています" };
    if (info.takeLeft <= 0) return { type: "up", text: "利確ラインに届いています" };
    if (info.stopLeft <= 3) return { type: "down", text: `損切りラインまであと${fmt(info.stopLeft, 1)}%` };
    return { type: "neutral", text: `損切りラインまであと${fmt(info.stopLeft, 1)}%｜利確ラインまであと${fmt(info.takeLeft, 1)}%` };
}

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

// ===== カフェの絵（SVG）を作る =====
function sceneSVG(weather, sectors) {
    // 窓の外の天気
    const sky = {
        "晴れ": `<rect x="36" y="28" width="180" height="120" fill="#CFE3EC"/>
             <circle cx="90" cy="70" r="22" fill="#F2C14E"/>`,
        "くもり": `<rect x="36" y="28" width="180" height="120" fill="#C7D0D5"/>
             <ellipse cx="90" cy="62" rx="30" ry="14" fill="#F2F2F0"/><ellipse cx="112" cy="56" rx="22" ry="14" fill="#F2F2F0"/>
             <ellipse cx="170" cy="112" rx="28" ry="12" fill="#E6E6E4"/>`,
        "雨": `<rect x="36" y="28" width="180" height="120" fill="#A9B4BA"/>
             <ellipse cx="90" cy="58" rx="32" ry="15" fill="#8E989E"/><ellipse cx="116" cy="52" rx="24" ry="15" fill="#8E989E"/>
             <path d="M70 90 l-6 14 M100 92 l-6 14 M130 90 l-6 14 M160 96 l-6 14 M85 120 l-6 14 M145 122 l-6 14" stroke="#E3EBEF" stroke-width="3" stroke-linecap="round"/>`,
    };

    // 黒板：分野ごとの上昇・下落
    const board = sectors.slice(0, 3).map((sec, i) => {
        const up = sec.ups.filter(Boolean).length * 2 > sec.ups.length;
        return `<text x="408" y="${80 + i * 22}" font-size="13" fill="${up ? "#B9D3E0" : "#F2B98F"}">${sec.name} ${up ? "↑" : "↓"}</text>`;
    }).join("");

    // テーブル（分野ごとに1つ）
    const space = 540 / sectors.length;
    const scale = Math.min(1, space / 160);
    const tables = sectors.map((sec, i) => {
        const cx = 15 + space * (i + 0.5);
        const shown = sec.ups.slice(0, 4);
        const rest = sec.ups.length - shown.length;
        const mugs = shown.map((up, j) => {
            const x = Math.round((j - (shown.length - 1) / 2) * 32 - 12);
            const c = up ? "#3E5A6B" : "#9A4E26";
            const steam = up
                ? `<path d="M${x + 6} -21 Q${x + 2} -26 ${x + 7} -31 M${x + 14} -21 Q${x + 10} -26 ${x + 15} -31" stroke="#A39486" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
                : "";
            return `<rect x="${x}" y="-18" width="20" height="18" rx="3" fill="${c}"/>
              <path d="M${x + 20} -14 Q${x + 27} -9 ${x + 20} -4" stroke="${c}" stroke-width="3" fill="none"/>${steam}`;
        }).join("");
        const more = rest > 0 ? `<text x="62" y="-4" font-size="12" fill="#3B2A20">+${rest}</text>` : "";
        const upCount = sec.ups.filter(Boolean).length;
        const labelColor = upCount * 2 > sec.ups.length ? "#B9D3E0" : "#F2B98F";
        return `
      <g transform="translate(${cx} 252) scale(${scale})">
        <ellipse cx="0" cy="64" rx="52" ry="6" fill="#B89C80"/>
        <rect x="-4" y="26" width="8" height="38" fill="#6B4226"/>
        <ellipse cx="0" cy="62" rx="18" ry="5" fill="#6B4226"/>
        <ellipse cx="0" cy="0" rx="72" ry="12" fill="#8B5E3C"/>
        <ellipse cx="0" cy="-2" rx="64" ry="8" fill="#A57650"/>
        ${mugs}${more}
        <rect x="-56" y="8" width="112" height="22" rx="5" fill="#6B4226"/>
        <text x="0" y="24" text-anchor="middle" font-size="13" fill="${labelColor}">${sec.name}（${sec.ups.length}）</text>
      </g>`;
    }).join("");

    return `
    <svg class="p-scene__svg" viewBox="0 0 760 340" role="img" aria-label="カフェの店内。窓の外は${weather}。分野ごとのテーブルに銘柄のマグカップ">
      <rect width="760" height="340" fill="#EADFD3"/>
      <rect x="0" y="230" width="760" height="110" fill="#D8C0A5"/>
      <path d="M0 260 H760 M0 295 H760" stroke="#C9AE8F" stroke-width="2"/>
      ${sky[weather] || sky["くもり"]}
      <rect x="36" y="28" width="180" height="120" rx="10" fill="none" stroke="#8B5E3C" stroke-width="6"/>
      <path d="M126 28 V148 M36 88 H216" stroke="#8B5E3C" stroke-width="4"/>
      <text x="126" y="176" text-anchor="middle" font-size="14" fill="#6B4226">市場の天気：${weather}</text>
      <circle cx="300" cy="64" r="26" fill="#FFFDF9" stroke="#8B5E3C" stroke-width="4"/>
      <path d="M300 64 V48 M300 64 L312 70" stroke="#3B2A20" stroke-width="3" stroke-linecap="round"/>
      <rect x="390" y="26" width="160" height="104" rx="8" fill="#3B2A20" stroke="#8B5E3C" stroke-width="5"/>
      <text x="470" y="52" text-anchor="middle" font-size="13" fill="#F5EFE8">今週のボード</text>
      ${board}
      <rect x="560" y="176" width="190" height="62" rx="6" fill="#8B5E3C"/>
      <rect x="560" y="170" width="190" height="10" rx="4" fill="#6B4226"/>
      <rect x="575" y="140" width="34" height="32" rx="4" fill="#5C4A3D"/>
      <circle cx="592" cy="156" r="6" fill="#C9A27E"/>
      ${tables}
    </svg>`;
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
    return `・${s["銘柄"]}（${s["分野"]}）：終値 ${money(s, s["Close"])}、トレンド ${s["トレンド"]}、順張りLv.${trendScore(s)}/10、逆張りLv.${contraScore(s)}/10、RSI ${Math.round(s["RSI"])}、52週の位置 ${position(s)}%、決算 ${s["決算メモ"]}、目標株価まで ${target}`;
}
function holdingLine(s) {
    const info = holdingInfo(s);
    if (!info) return "";
    const { h } = info;
    return `・${s["銘柄"]}：${fmtShares(h.shares)}株、平均取得単価 ${money(s, h.cost)}（${h.lots.length}回に分けて購入）、損益 ${signed(info.plRate, 1)}%（${signed(info.plAmount, isYen(s) ? 0 : 2)}${unit(s)}）、損切りライン ${money(s, info.stopPrice)}（-${h.stop}%）、利確ライン ${money(s, info.takePrice)}（+${h.take}%）`;
}
function promptAll(data) {
    const holdings = data.stocks.map(holdingLine).filter(Boolean);
    return `私が作った投資判断補助ツールの、今週（${data.updated}）の結果です。今は「${state.mode}」の目線で見ています。

【市場の空気】天気：${data.weather}
${marketLines(data)}

【銘柄】
${data.stocks.map(stockLine).join("\n")}

【私の保有】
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
${holding ? `\n【私の保有】\n${holding}\n` : "\n【私の保有】この銘柄は持っていません\n"}
この銘柄について、今の状況をどう分析しますか？株の初心者にも分かるように教えてください。`;
}

// ===== ページで作る報告（保有チェック係・逆張り係） =====
function pageReports(data) {
    const list = [];

    // 保有チェック係
    const held = data.stocks.map((s) => ({ s, info: holdingInfo(s) })).filter((x) => x.info);
    if (!held.length) {
        list.push({ "係": "保有チェック係", "表情": "ふつう", "文": "保有を入力すると、損切りラインまでの距離をお知らせします。" });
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
fetch("data.json")
    .then((res) => res.json())
    .then((data) => {
        const weather = data.weather;
        const sectors = groupBySector(data.stocks);
        const m = Object.fromEntries(data.market.map((x) => [x["指標"], x]));
        CTX.market = m;
        CTX.weather = weather;

        // ----- 毎回変わらない部分 -----
        document.getElementById("headerDachs").innerHTML = dachsSVG("にっこり");
        document.getElementById("updated").textContent = data.updated;
        document.getElementById("week").textContent = `WEEK ${weekNumber(data.updated)}`;
        document.getElementById("sceneSvg").innerHTML = sceneSVG(weather, sectors);
        document.getElementById("barista").innerHTML = dachsSVG(WEATHER[weather].mood);
        document.getElementById("bubble").innerHTML = addGloss(makeBubble(weather, sectors));
        document.getElementById("holdingLead").innerHTML = addGloss("損益と、損切りライン・利確ラインまでの距離を計算します。入力した内容は、このブラウザの中だけに保存されます。");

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
                const target = s["目標まで%"] != null ? `目標まで ${signed(Math.round(s["目標まで%"]))}%` : "目標株価なし";
                const earnType = s["決算メモ"].includes("来週") ? "down" : "neutral";
                const info = holdingInfo(s);
                const status = info ? holdingStatus(info) : null;
                const index = data.stocks.indexOf(s);
                return `
          <article class="c-card p-stocks__card${info ? " is-held" : ""}">
            <div class="p-stocks__top">
              <div>
                <h3 class="p-stocks__name">${s["銘柄"]}</h3>
                <p class="p-stocks__meta">${s["分野"]}｜終値 ${money(s, s["Close"])}</p>
              </div>
              <div class="p-stocks__lv">
                <span class="p-stocks__lv-mode">${state.mode}</span>
                Lv.${lv}
              </div>
            </div>
            <div class="p-stocks__badges">
              ${info ? `<span class="c-badge c-badge--held">保有中</span>` : ""}
              <span class="c-badge c-badge--${trendType}">${trendText}</span>
              <span class="c-badge c-badge--${earnType}">決算 ${s["決算メモ"]}</span>
              <span class="c-badge c-badge--neutral">${target}</span>
            </div>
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
              <p class="p-holdings__name">${s["銘柄"]}</p>
              <p class="p-holdings__pl p-holdings__pl--${info.plRate >= 0 ? "up" : "down"}">${signed(info.plRate, 1)}%</p>
            </div>
            <p class="p-holdings__detail">${fmtShares(h.shares)}株｜平均取得単価 ${money(s, h.cost)} → 今 ${money(s, s["Close"])}｜損益 ${signed(info.plAmount, isYen(s) ? 0 : 2)}${unit(s)}</p>
            <p class="p-holdings__detail">損切りライン ${money(s, info.stopPrice)}（-${h.stop}%）｜利確ライン ${money(s, info.takePrice)}（+${h.take}%）</p>
            <p class="p-holdings__status">${decorate(status.text)}</p>
            <details class="p-holdings__lots">
              <summary>購入履歴（${h.lots.length}回）</summary>
              <ul>${lots}</ul>
            </details>
            <div class="p-holdings__actions">
              <button class="p-holdings__link" type="button" data-edit="${h.code}">買い増し・損切り％を変更</button>
              <button class="p-holdings__link" type="button" data-delete="${h.code}">この銘柄を全部削除</button>
            </div>
          </li>`;
            }).join("") : `<li class="p-holdings__empty">まだ保有は入力されていません</li>`;
        };

        // ----- 全部まとめて描き直す -----
        const renderAll = () => {
            document.querySelectorAll(".c-switch__btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === state.mode));
            renderStatus();
            renderReports();
            renderStocks();
            renderHoldings();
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

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const code = form.elements.code.value;
            const shares = Number(form.elements.shares.value);
            const cost = Number(form.elements.cost.value);
            const stop = Number(form.elements.stop.value);
            const take = Number(form.elements.take.value);
            const date = form.elements.date.value;
            const existing = state.holdings.find((h) => h.code === code);
            const noLot = !form.elements.shares.value && !form.elements.cost.value;

            if (!(stop > 0 && take > 0)) {
                showToast("損切り・利確は0より大きい数字で入れてね");
                return;
            }
            if (noLot && existing) {
                // 株数・取得単価が空なら、損切り・利確の％だけ変更
                existing.stop = stop;
                existing.take = take;
            } else if (shares > 0 && cost > 0) {
                if (existing) {
                    // 同じ銘柄があれば「買い増し」として追加
                    existing.lots.push({ shares, cost, date });
                    existing.stop = stop;
                    existing.take = take;
                } else {
                    state.holdings.push({ code, stop, take, lots: [{ shares, cost, date }] });
                }
            } else {
                showToast("株数と取得単価は0より大きい数字で入れてね");
                return;
            }
            save("holdings", state.holdings);
            form.reset();
            updateUnit();
            document.getElementById("holdingFormWrap").open = false;
            showToast(existing && !noLot ? "買い増しとして追加しました" : "保存しました");
            renderAll();
        });

        // 変更・削除
        document.getElementById("holdingList").addEventListener("click", (e) => {
            const del = e.target.closest("[data-delete]");
            const edit = e.target.closest("[data-edit]");
            const lotBtn = e.target.closest("[data-lot]");
            if (del) {
                state.holdings = state.holdings.filter((h) => h.code !== del.dataset.delete);
            } else if (lotBtn) {
                // 購入履歴を1回分だけ削除（なくなったら銘柄ごと消す）
                const h = state.holdings.find((x) => x.code === lotBtn.dataset.code);
                h.lots.splice(Number(lotBtn.dataset.lot), 1);
                state.holdings = state.holdings.filter((x) => x.lots.length);
            } else if (edit) {
                const h = state.holdings.find((x) => x.code === edit.dataset.edit);
                form.reset();
                form.elements.code.value = h.code;
                form.elements.stop.value = h.stop;
                form.elements.take.value = h.take;
                updateUnit();
                document.getElementById("holdingFormWrap").open = true;
                form.elements.shares.focus();
                return;
            } else {
                return;
            }
            save("holdings", state.holdings);
            showToast("削除しました");
            renderAll();
        });

        // PC⇔スマホでデータを移す
        const transfer = document.getElementById("transferText");
        document.getElementById("exportBtn").addEventListener("click", () => {
            transfer.value = JSON.stringify(state.holdings);
            copyText(transfer.value, "保有データをコピーしました。もう一方の端末の「読み込み」に貼り付けてね");
        });
        document.getElementById("importBtn").addEventListener("click", () => {
            try {
                const list = JSON.parse(transfer.value);
                if (!Array.isArray(list)) throw new Error();
                state.holdings = migrate(list);
                save("holdings", state.holdings);
                showToast("読み込みました");
                renderAll();
            } catch (err) {
                showToast("読み込めませんでした。書き出したデータをそのまま貼り付けてね");
            }
        });

        // ----- チェックリスト（その週の分をブラウザに保存） -----
        const key = `checklist-${data.updated}`;
        let checked = load(key, []);
        const renderChecks = () => {
            document.getElementById("checkItems").innerHTML = CHECKS.map((c, i) => `
        <button class="p-scene__check-item" type="button" data-index="${i}" aria-pressed="${checked.includes(i)}">${checked.includes(i) ? "✓ " : ""}${c}</button>`).join("");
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

        renderAll();
    });
