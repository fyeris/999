# 999天気・PM2.5チェッカー

都市名を入力すると、現在の天気（気温・湿度・風速・天気コード）と PM2.5 の値が一覧で表示される Web アプリです。

企画概要

1行企画: 都市名を入れると、現在の天気と湿度・風速・PM2.5が一覧で出るアプリ

使う API: Open-Meteo（Geocoding / Forecast / Air Quality）

入力するもの: 都市名（例：名古屋、東京、Sapporo）

画面に出す値:

current.temperature_2m（気温）

current.relative_humidity_2m（湿度）

current.wind_speed_10m（風速）

current.weather_code（天気コード）

airQuality.current.pm2_5（PM2.5）

止める入力（1/18 実装予定）: 空欄または空白だけのときは、「都市名を入力してから押してください。」と表示して止める

フォルダ構成

app/
├── index.html      # 画面のHTML
├── css/
│   └── style.css   # スタイルシート
└── js/
    └── main.js     # 日本語の設計・仮データ・画面表示の処理


現在の実装状況（12-A）

日本語での設計コメント（① 決めること / ④ 画面に出す手順）を記述済み

Open-Meteo の返り値と同じ構造の仮データ（data）を使って画面表示を実装済み

「調べる」ボタンを繰り返し押してもカードが増えないよう、結果の箱を毎回空にしてから描画

今後の予定

1/9（Week 13）: 仮のデータを fetch で取得した本物の API データに入れ替え、入力した都市名に応じて結果が変わるようにする

1/18（Week 14）: checkInput に「止める入力」の門番処理（if 文）を実装し、異常な入力で動作を確認する
