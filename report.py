import csv
import json
import math

import yfinance as yf
import pandas as pd

from datetime import date

# ===== 見たい銘柄のリスト =====
# 銘柄を増やすときは、watchlist.csv に1行追加する
def load_watchlist(path="watchlist.csv"):
    stocks = {}
    with open(path, encoding="utf-8-sig") as f:  # -sig：先頭の見えない印（BOM）があっても読める
        for row in csv.DictReader(f):
            code = (row.get("コード") or "").strip()
            if not code:  # 空の行はとばす
                continue
            name = (row.get("名前") or code).strip()
            sector = (row.get("分野") or "その他").strip()
            role = (row.get("役割") or "監視").strip()
            stocks[code] = (name, sector, role)
    return stocks

stocks = load_watchlist()

# ===== 1銘柄を分析する関数 =====
def analyze(code):
    # 株価データの取得（2年分・週足）
    df = yf.Ticker(code).history(period="2y", interval="1wk")

    # 移動平均線
    df["MA13"] = df["Close"].rolling(13).mean()
    df["MA26"] = df["Close"].rolling(26).mean()

    # RSI
    delta = df["Close"].diff()
    gain = delta.clip(lower=0)
    loss = -delta.clip(upper=0)
    rs = gain.rolling(14).mean() / loss.rolling(14).mean()
    df["RSI"] = 100 - 100 / (1 + rs)

    # 52週高値・安値
    df["High52"] = df["High"].rolling(52).max()
    df["Low52"] = df["Low"].rolling(52).min()

    # 出来高の13週平均（Lv.10用）
    df["VolAvg13"] = df["Volume"].rolling(13).mean()

    # 直近8週の安値（損切りの候補「8週安値の少し下」に使う）
    df["Low8"] = df["Low"].rolling(8).min()

    # いちばん新しい週の結果だけを返す
    latest = df.iloc[-1]
    prev = df.iloc[-2]          # 1週前
    ma13_4w = df["MA13"].iloc[-5]  # 4週前の13週線

    result = {
        "Close": latest["Close"],
        "MA13": latest["MA13"],
        "MA26": latest["MA26"],
        "RSI": latest["RSI"],
        "High52": latest["High52"],
        "Low52": latest["Low52"],
        "Low8": latest["Low8"],
        # 出来高が13週平均の何倍か（1.2なら2割多い）
        "出来高比": latest["Volume"] / latest["VolAvg13"] if latest["VolAvg13"] else None,
        # 13週線が4週間で何%上がった（下がった）か
        "13週線の傾き%": (latest["MA13"] / ma13_4w - 1) * 100,
        # 先週の終値から何%動いたか
        "前週比%": (latest["Close"] / prev["Close"] - 1) * 100,
    }
    return {k: clean(v) for k, v in result.items()}

# ===== 数字をJSONに書ける形にする関数 =====
# NaN（計算できなかった値）や無限大は、JSONに書くとページでエラーになるので None にする
def clean(v):
    if v is None:
        return None
    v = float(v)
    return v if math.isfinite(v) else None

# 数字として使える値だけ返す（"Infinity" などの文字や NaN は None にする）
def num(v):
    try:
        return clean(v)
    except (TypeError, ValueError):
        return None

# ===== 決算発表日・目標株価を取る関数 =====
def get_events(code):
    t = yf.Ticker(code)

    # 次の決算発表日
    earnings = None
    try:
        dates = t.calendar.get("Earnings Date", [])
        if dates:
            earnings = dates[0]
    except Exception:
        pass

    # 会社の情報（目標株価・PER・PBR・ROE・配当）
    info = {}
    try:
        info = t.info or {}
    except Exception:
        pass

    # アナリストの目標株価（平均）
    target = num(info.get("targetMeanPrice"))

    # 企業の数字
    # PER：株価が1株あたり利益の何倍か（低いほど利益に対して割安）
    # PBR：株価が1株あたり純資産の何倍か（1倍より低いと、会社の資産に対して割安）
    # ROE：株主のお金で、1年に何%の利益を出したか（高いほど効率よく稼いでいる）
    roe = num(info.get("returnOnEquity"))

    # 決算までの日数とお知らせ
    note = ""
    if earnings is not None:
        days = (earnings - date.today()).days
        if days < 0:
            note = "発表済み"
        elif days <= 7:
            note = "⚠️来週決算"
        else:
            note = f"あと{days}日"

    return {
        "決算日": earnings,
        "決算メモ": note,
        "目標株価": target,
        "PER": num(info.get("trailingPE")),
        "PBR": num(info.get("priceToBook")),
        "ROE%": roe * 100 if roe is not None else None,
        "1株配当": num(info.get("dividendRate")),  # 1年分の配当（予想）
    }

# ===== トレンドと順張りスコアを判定する関数 =====
def judge(d):
    close = d["Close"]
    ma13 = d["MA13"]
    ma26 = d["MA26"]

    # トレンドの判定
    if close > ma13 > ma26:
        trend = "上昇"
    elif close < ma13 < ma26:
        trend = "下落"
    else:
        trend = "転換中"

    # 順張りスコア（当てはまる数を数える）
    checks = [
        close > ma13,
        ma13 > ma26,
        close > ma26,
        50 <= d["RSI"] <= 70,
        close >= d["High52"] * 0.9,
    ]
    score = int(sum(checks))

    return {"トレンド": trend, "スコア": score}

# ===== ダックスたちの報告を作る関数 =====
def make_reports(results, market_results):
    logs = []
    m = {r["指標"]: r for r in market_results}

    # --- 市場ウォッチ係 ---
    idx = ["日経平均", "S&P500", "ナスダック"]
    below = [n for n in idx if m[n]["Close"] < m[n]["MA13"]]
    vix = m["VIX（恐怖指数）"]["Close"]
    if len(below) == 0 and vix < 20:
        weather = "晴れ"
    elif len(below) == len(idx) and vix >= 25:
        weather = "雨"
    else:
        weather = "くもり"
    moods = {"晴れ": "にっこり", "くもり": "ふつう", "雨": "しんぱい"}
    logs.append({"係": "市場ウォッチ係", "表情": moods[weather],"文": f"主要指数のうち{len(below)}つが13週線の下。VIXは{vix:.1f}。市場の天気は「{weather}」です。"})

    # --- 半導体ウォッチ係 ---
    sox = m["SOX（半導体）"]
    semis = [r for r in results if r["分野"] == "半導体"]
    if sox["Close"] < sox["MA26"] and all(r["トレンド"] != "上昇" for r in semis):
        logs.append({"係": "半導体ウォッチ係", "表情": "しんぱい","文": "SOX指数が26週線の下。半導体株は個別の問題というより、業界全体の流れで下がっています。"})

    # --- トレンド係 ---
    ups = [r["銘柄"] for r in results if r["トレンド"] == "上昇"]
    if ups:
        logs.append({"係": "トレンド係", "表情": "にっこり","文": f"{'・'.join(ups)}は「終値＞13週線＞26週線」。上昇の並びです。"})

    # --- 過熱チェック係 ---
    for r in results:
        if r["RSI"] >= 70:
            text = f"{r['銘柄']}のRSIが{r['RSI']:.0f}。買われすぎゾーンです。"
            if r.get("目標まで%") is not None and r["目標まで%"] < 0:
                text += "目標株価も超えていて、上がりすぎのサインが重なっています。"
            logs.append({"係": "過熱チェック係", "表情": "しんぱい", "文": text})

    # --- アナリスト係 ---
    gaps = [r["銘柄"] for r in results
            if r.get("目標まで%") is not None and r["目標まで%"] >= 50 and r["トレンド"] != "上昇"]
    if gaps:
        logs.append({"係": "アナリスト係", "表情": "ふつう","文": f"{'・'.join(gaps)}は目標株価まで+50%以上。株価が急に下がると目標株価の更新は遅れがちなので、「上がる余地」とそのまま信じないでね。"})

    # --- 決算係 ---
    soon = [r["銘柄"] for r in results if r["決算メモ"] == "⚠️来週決算"]
    done = [r["銘柄"] for r in results if r["決算メモ"] == "発表済み"]
    upcoming = [r["決算日"] for r in results if r["決算メモ"].startswith("あと")]
    if soon:
        logs.append({"係": "決算係", "表情": "しんぱい","文": f"来週は{'・'.join(soon)}の決算。大きく動くかもしれません。"})
    if done:
        logs.append({"係": "決算係", "表情": "ふつう","文": f"{'・'.join(done)}は決算発表済み。次の予定日はまだ出ていません。"})
    if upcoming:
        first, last = min(upcoming), max(upcoming)
        logs.append({"係": "決算係", "表情": "ふつう","文": f"次の決算は{first.month}月{first.day}日〜{last.month}月{last.day}日に集中しています。"})

    return logs, weather

# ===== 全銘柄をまとめて分析 =====
results = []
for code, (name, sector, role) in stocks.items():
    data = analyze(code)
    data.update(get_events(code))
    if data["目標株価"] and data["Close"]:
        data["目標まで%"] = (data["目標株価"] / data["Close"] - 1) * 100
        # 今の株価と大きくちがいすぎるときは、データが古い・分割前などの可能性があるので使わない
        if data["目標まで%"] > 150 or data["目標まで%"] < -60:
            data["目標株価メモ"] = "データがおかしいかも（使わない）"
            data["目標株価"] = None
            data["目標まで%"] = None
    # 配当利回り：1年の配当が株価の何%か
    if data["1株配当"] and data["Close"]:
        data["配当利回り%"] = data["1株配当"] / data["Close"] * 100
    # JSONに書けない値（NaNなど）を None にする
    data = {k: clean(v) if isinstance(v, float) else v for k, v in data.items()}
    data.update(judge(data))
    data["銘柄"] = name
    data["分野"] = sector
    data["コード"] = code
    data["役割"] = role
    results.append(data)

# ===== 市場の空気 =====
market = {
    "^VIX": "VIX（恐怖指数）",
    "^N225": "日経平均",
    "^GSPC": "S&P500",
    "^IXIC": "ナスダック",
    "^SOX": "SOX（半導体）",
    "JPY=X": "ドル円",
    "^TNX": "米10年金利",
}

market_results = []
for code, name in market.items():
    data = analyze(code)
    data["指標"] = name
    market_results.append(data)

market_report = pd.DataFrame(market_results).set_index("指標")
print("=== 市場の空気 ===")
print(market_report.round(1))
print()

# ===== 結果を表にして表示 =====
report = pd.DataFrame(results).set_index("銘柄")
print(report[["Close", "RSI", "トレンド", "スコア", "決算メモ", "目標まで%"]].round(0))

# ===== ダックスたちの報告 =====
logs, weather = make_reports(results, market_results)
print()
print(f"=== ダックスたちの報告（市場の天気：{weather}）===")
for log in logs:
    print(f"[{log['係']}]（{log['表情']}）{log['文']}")

# ===== ページ用のデータを書き出す =====
output = {
    "updated": date.today().isoformat(),
    "weather": weather,
    "market": market_results,
    "stocks": results,
    "reports": logs,
}

with open("docs/data.json", "w", encoding="utf-8") as f:
    json.dump(output, f, ensure_ascii=False, indent=2, default=str)

print()
print("data.json を書き出しました")