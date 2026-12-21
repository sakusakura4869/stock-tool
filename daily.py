# ===== 毎日の値段（始値・終値）を取る =====
# 平日に GitHub Actions で動かして、docs/today.json を作る
# ・週の分析（docs/data.json）は土曜日のまま。こちらは「その日の値段」だけ
# ・使いみち：月曜日の始値で記録する／もっている株の損切りラインを毎日確認する
import csv
import json
import math
from datetime import datetime, timedelta, timezone

import yfinance as yf

JST = timezone(timedelta(hours=9))


# 数字として使える値だけ返す（NaN などは None）
def num(v):
    try:
        v = float(v)
    except (TypeError, ValueError):
        return None
    return v if math.isfinite(v) else None


# watchlist.csv からコードだけ読む（report.py と同じ読み方）
def load_codes(path="watchlist.csv"):
    with open(path, encoding="utf-8-sig") as f:
        return [(row.get("コード") or "").strip() for row in csv.DictReader(f) if (row.get("コード") or "").strip()]


prices = {}
for code in load_codes():
    try:
        # 直近10日分の日足（休みの日があっても、最新の営業日が入るように少し多めに取る）
        df = yf.Ticker(code).history(period="10d", interval="1d")
        df = df.dropna(subset=["Close"])  # 始値がまだ入っていない日もあるので、終値があれば使う
        if df.empty:
            print(f"{code}：データが取れませんでした")
            continue
        last = df.iloc[-1]
        prev = df.iloc[-2] if len(df) >= 2 else None
        prices[code] = {
            "date": df.index[-1].strftime("%Y-%m-%d"),  # その値段の日（営業日）
            "open": num(last["Open"]),                  # 始値
            "high": num(last["High"]),                  # 高値
            "low": num(last["Low"]),                    # 安値
            "close": num(last["Close"]),                # 終値（取引中なら、その時点の値段）
            "prevClose": num(prev["Close"]) if prev is not None else None,  # 前の日の終値
        }
        print(f"{code}：{prices[code]['date']} 始値 {prices[code]['open']} 終値 {prices[code]['close']}")
    except Exception as e:  # 1銘柄で失敗しても、ほかは続ける
        print(f"{code}：エラー {e}")

# 前の today.json より古い日付しか取れなかった銘柄は、前のデータを残す
# （Yahoo!のデータが一時的に古いものを返すことがあるため。新しいほうを消さないように）
try:
    with open("docs/today.json", encoding="utf-8") as f:
        old = json.load(f).get("prices", {})
except (FileNotFoundError, json.JSONDecodeError):
    old = {}
for code, p in old.items():
    if code in prices and p.get("date", "") > prices[code]["date"]:
        print(f"{code}：取れたデータ（{prices[code]['date']}）が前より古いので、前の値段（{p['date']}）を残します")
        prices[code] = p
    elif code not in prices and code in load_codes():
        prices[code] = p  # 今回取れなかった銘柄も、前の値段を残す

out = {
    "updated": datetime.now(JST).strftime("%Y-%m-%d %H:%M"),  # 取ってきた日時（日本時間）
    "prices": prices,
}
with open("docs/today.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("today.json を書き出しました")
