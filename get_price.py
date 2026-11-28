import yfinance as yf

# ===== 株価データの取得 =====
# 任天堂（7974.T）の株価を、2年分・週足で取ってくる
ticker = yf.Ticker("7974.T")
df = ticker.history(period="2y", interval="1wk")

# ===== 移動平均線 =====
# 終値の13週平均（短期）と26週平均（中期）
df["MA13"] = df["Close"].rolling(13).mean()
df["MA26"] = df["Close"].rolling(26).mean()

# ===== RSI（買われすぎ・売られすぎの目安） =====
# 前の週からの値動き
delta = df["Close"].diff()
# 上がった分だけ・下がった分だけを取り出す
gain = delta.clip(lower=0)
loss = -delta.clip(upper=0)
# 14週間の「平均の上げ幅 ÷ 平均の下げ幅」
rs = gain.rolling(14).mean() / loss.rolling(14).mean()
# 0〜100の数字に変換（70以上＝買われすぎ、30以下＝売られすぎ）
df["RSI"] = 100 - 100 / (1 + rs)

# ===== 52週高値・安値 =====
# 直近1年間でいちばん高い値・安い値
df["High52"] = df["High"].rolling(52).max()
df["Low52"] = df["Low"].rolling(52).min()

# ===== 結果の表示 =====
# 直近10週分を、小数点を四捨五入して表示
print(df[["Close", "MA13", "MA26", "RSI", "High52", "Low52"]].tail(10).round(0))