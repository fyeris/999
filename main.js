// ==================================================
// ① 日本語で決める（コードより先に書いて、commit する）
// ==================================================
// 1行企画：都市名を入れると、現在の天気と湿度・風速・PM2.5が一覧で出るアプリ
// 使う API：Open-Meteo（Geocoding / Forecast / Air Quality）
// 入れるもの：都市名（例：名古屋、東京、Sapporo）
// 画面に出す値（返事の中の名前のまま）：current の temperature_2m, relative_humidity_2m, wind_speed_10m, weather_code と airQuality の pm2_5
// 止める入力：空欄または空白だけのときは、「都市名を入力してから押してください。」と出す


// ==================================================
// ② 仮のデータ（API の返事から、使う値だけを、外側の名前ごと写す）
// ==================================================
const data = {
    placeName: "名古屋",
    current: {
        temperature_2m: 12.4,
        relative_humidity_2m: 58,
        wind_speed_10m: 3.2,
        weather_code: 1,
        time: "2026-12-21T14:00"
    },
    airQuality: {
        current: {
            pm2_5: 8.5
        }
    }
};


// ==================================================
// ③ 門番：止めるなら知らせる文を、通してよいなら "" を返す（１２-５と同じ形）
//    今日（１２-Ａ）はこのままでよい。1/18（１４-Ａ）に、①の「止める入力」を if で書く
// ==================================================
function checkInput(keyword) {
    // 1/18 に、ここに if を書く（①の「止める入力」）
    return "";
}


// ==================================================
// ④ 画面に出す：箱を空にして、仮のデータから部品を作って足す
// ==================================================
// 画面に出す手順（日本語で）：
// 1. 結果の箱を空にする
// 2. 仮のデータから天気と PM2.5 の項目を取り出す
// 3. 項目を入れたカードを作って、箱に足す
function showResult(keyword) {
    const box = document.getElementById("result");
    box.textContent = "";

    const note = document.createElement("p");
    note.textContent = "（仮のデータ）「" + keyword + "」の結果";
    box.appendChild(note);

    const items = [
        ["都市", data.placeName],
        ["気温", data.current.temperature_2m + " °C"],
        ["湿度", data.current.relative_humidity_2m + " %"],
        ["風速", data.current.wind_speed_10m + " m/s"],
        ["天気コード", String(data.current.weather_code)],
        ["PM2.5", data.airQuality.current.pm2_5 + " μg/m³"]
    ];

    for (const [label, value] of items) {
        const card = document.createElement("div");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = label + ": " + value;

        card.appendChild(title);
        box.appendChild(card);
    }
}


// ==================================================
// ⑤ 送ったとき（１２-５の send と同じ形・書き換えなくてよい）
// ==================================================
function send(event) {
    event.preventDefault();
    const keyword = document.getElementById("keyword").value;
    const error = checkInput(keyword);
    if (error !== "") {
        document.getElementById("input-error").textContent = error;
        document.getElementById("keyword").classList.add("error");
        return;
    }
    document.getElementById("input-error").textContent = "";
    document.getElementById("keyword").classList.remove("error");
    showResult(keyword);
}

document.getElementById("search-form").addEventListener("submit", send);