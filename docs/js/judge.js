// ===== 判定のルール（ページと、毎週の記録の両方で使う） =====
// ブラウザでは <script> で読み込み、GitHub Actions では Node.js から require して使う
// ※ ここを変えると判定が変わるので、変えたときは LOGIC_VERSION も変える
const LOGIC_VERSION = "v1";

// 52週の中での位置（0〜100%）
const position = (s) => Math.round(((s["Close"] - s["Low52"]) / (s["High52"] - s["Low52"])) * 100);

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

// モード（順張り／逆張り）ごとの Lv.
const scoreOf = (s, mode) => (mode === "逆張り" ? contraScore(s) : trendScore(s));

// ===== ツールの判断 =====
// Lv.と過熱ぐあいから、4つのどれかにする
// ・Lv.3以下 → 購入見送り
// ・過熱している（RSI 70以上、または1年の高値圏90%以上）→ 押し目待ち（少し下がるのを待つ）
// ・Lv.7以上 → 買い候補
// ・それ以外 → 様子見
function judgeOf(s, mode) {
    const lv = scoreOf(s, mode);
    if (lv <= 3) return "購入見送り";
    if (s["RSI"] >= 70 || position(s) >= 90) return "押し目待ち";
    if (lv >= 7) return "買い候補";
    return "様子見";
}

// Node.js（GitHub Actions）から使うときだけ、外に出す
if (typeof module !== "undefined" && module.exports) {
    module.exports = { LOGIC_VERSION, CTX, scoreOf, judgeOf };
}
