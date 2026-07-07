import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
console.log("Firebase OK");

const db = getFirestore(app);

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", login);

function login() {

    const staff = document.getElementById("staff").value;

    if (staff === "") {
        alert("担当者を選択してください。");
        return;
    }

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";

    document.getElementById("staffName").textContent =
        "担当者：" + staff;

}

let cameraSales = 0;
let cameraMeeting = 0;

let noCameraSales = 0;
let noCameraMeeting = 0;

let knockSales = 0;
let knockMeeting = 0;

let voiceSales = 0;
let voiceMeeting = 0;


// ===== 午前保存 =====

const morningSaveBtn = document.getElementById("morningSaveBtn");

morningSaveBtn.addEventListener("click", saveMorning);

function saveMorning() {

    const morningData = {

        cameraSales: Number(document.getElementById("amCameraSales").value) || 0,
        cameraMeeting: Number(document.getElementById("amCameraMeeting").value) || 0,

        noCameraSales: Number(document.getElementById("amNoCameraSales").value) || 0,
        noCameraMeeting: Number(document.getElementById("amNoCameraMeeting").value) || 0,

        knockSales: Number(document.getElementById("amKnockSales").value) || 0,
        knockMeeting: Number(document.getElementById("amKnockMeeting").value) || 0,

        voiceSales: Number(document.getElementById("amVoiceSales").value) || 0,
        voiceMeeting: Number(document.getElementById("amVoiceMeeting").value) || 0,

        satisfaction: Number(document.getElementById("amSatisfaction").value) || 0

    };

    localStorage.setItem("morningData", JSON.stringify(morningData));

    alert("午前データを保存しました！");

}

// ===== 日中保存 =====

const daySaveBtn = document.getElementById("daySaveBtn");

daySaveBtn.addEventListener("click", saveDay);

function saveDay() {

    const dayData = {

        cameraSales: Number(document.getElementById("dayCameraSales").value) || 0,
        cameraMeeting: Number(document.getElementById("dayCameraMeeting").value) || 0,

        noCameraSales: Number(document.getElementById("dayNoCameraSales").value) || 0,
        noCameraMeeting: Number(document.getElementById("dayNoCameraMeeting").value) || 0,

        knockSales: Number(document.getElementById("dayKnockSales").value) || 0,
        knockMeeting: Number(document.getElementById("dayKnockMeeting").value) || 0,

        voiceSales: Number(document.getElementById("dayVoiceSales").value) || 0,
        voiceMeeting: Number(document.getElementById("dayVoiceMeeting").value) || 0,

        satisfaction: Number(document.getElementById("daySatisfaction").value) || 0

    };

    localStorage.setItem("dayData", JSON.stringify(dayData));

    alert("日中データを保存しました！");

}
// ===== 夕方保存 =====

const pmSaveBtn = document.getElementById("pmSaveBtn");

pmSaveBtn.addEventListener("click", savePm);

function savePm() {

    const pmData = {

        cameraSales: Number(document.getElementById("pmCameraSales").value) || 0,
        cameraMeeting: Number(document.getElementById("pmCameraMeeting").value) || 0,

        noCameraSales: Number(document.getElementById("pmNoCameraSales").value) || 0,
        noCameraMeeting: Number(document.getElementById("pmNoCameraMeeting").value) || 0,

        knockSales: Number(document.getElementById("pmKnockSales").value) || 0,
        knockMeeting: Number(document.getElementById("pmKnockMeeting").value) || 0,

        voiceSales: Number(document.getElementById("pmVoiceSales").value) || 0,
        voiceMeeting: Number(document.getElementById("pmVoiceMeeting").value) || 0,

        satisfaction: Number(document.getElementById("pmSatisfaction").value) || 0

    };

    localStorage.setItem("pmData", JSON.stringify(pmData));

    alert("夕方データを保存しました！");

}

// ===== 本日の集計 =====

const calcBtn = document.getElementById("calcBtn");

calcBtn.addEventListener("click", calcToday);

function calcToday() {

    // カメラ付き
     cameraSales =
        (Number(amCameraSales.value)||0) +
        (Number(dayCameraSales.value)||0) +
        (Number(pmCameraSales.value)||0);

     cameraMeeting =
        (Number(amCameraMeeting.value)||0) +
        (Number(dayCameraMeeting.value)||0) +
        (Number(pmCameraMeeting.value)||0);

    // カメラなし
     noCameraSales =
        (Number(amNoCameraSales.value)||0) +
        (Number(dayNoCameraSales.value)||0) +
        (Number(pmNoCameraSales.value)||0);

     noCameraMeeting =
        (Number(amNoCameraMeeting.value)||0) +
        (Number(dayNoCameraMeeting.value)||0) +
        (Number(pmNoCameraMeeting.value)||0);

    // ノック
     knockSales =
        (Number(amKnockSales.value)||0) +
        (Number(dayKnockSales.value)||0) +
        (Number(pmKnockSales.value)||0);

     knockMeeting =
        (Number(amKnockMeeting.value)||0) +
        (Number(dayKnockMeeting.value)||0) +
        (Number(pmKnockMeeting.value)||0);

    // 声がけ
     voiceSales =
        (Number(amVoiceSales.value)||0) +
        (Number(dayVoiceSales.value)||0) +
        (Number(pmVoiceSales.value)||0);

     voiceMeeting =
        (Number(amVoiceMeeting.value)||0) +
        (Number(dayVoiceMeeting.value)||0) +
        (Number(pmVoiceMeeting.value)||0);

    // 合計
    const totalSales =
        cameraSales +
        noCameraSales +
        knockSales +
        voiceSales;

    const totalMeeting =
        cameraMeeting +
        noCameraMeeting +
        knockMeeting +
        voiceMeeting;

    // 満足度平均
    const satisfaction =
        (Number(amSatisfaction.value)||0) +
        (Number(daySatisfaction.value)||0) +
        (Number(pmSatisfaction.value)||0);

    const average = (satisfaction / 3).toFixed(1);

    function rate(a,b){
        if(a===0) return "0%";
        return ((b/a)*100).toFixed(1)+"%";
    }

    cameraTotal.textContent = `${cameraSales}【${cameraMeeting}】`;
    noCameraTotal.textContent = `${noCameraSales}【${noCameraMeeting}】`;
    knockTotal.textContent = `${knockSales}【${knockMeeting}】`;
    voiceTotal.textContent = `${voiceSales}【${voiceMeeting}】`;

    cameraRate.textContent = rate(cameraSales,cameraMeeting);
    noCameraRate.textContent = rate(noCameraSales,noCameraMeeting);
    knockRate.textContent = rate(knockSales,knockMeeting);
    voiceRate.textContent = rate(voiceSales,voiceMeeting);

    grandTotal.textContent = `${totalSales}【${totalMeeting}】`;
    finalRate.textContent = rate(totalSales,totalMeeting);

    averageSatisfaction.textContent = average;

}

// ===== 本日保存 =====

const todaySaveBtn = document.getElementById("todaySaveBtn");

todaySaveBtn.addEventListener("click", saveToday);


async function saveToday() {

const result = {
staff: document.getElementById("staff").value,
    staff: document.getElementById("staffName").textContent,

    grandTotal: document.getElementById("grandTotal").textContent,
    finalRate: document.getElementById("finalRate").textContent,

    // 午前
    amCameraSales: Number(amCameraSales.value)||0,
    amCameraMeeting: Number(amCameraMeeting.value)||0,
    amNoCameraSales: Number(amNoCameraSales.value)||0,
    amNoCameraMeeting: Number(amNoCameraMeeting.value)||0,
    amKnockSales: Number(amKnockSales.value)||0,
    amKnockMeeting: Number(amKnockMeeting.value)||0,
    amVoiceSales: Number(amVoiceSales.value)||0,
    amVoiceMeeting: Number(amVoiceMeeting.value)||0,

    // 日中
    dayCameraSales: Number(dayCameraSales.value)||0,
    dayCameraMeeting: Number(dayCameraMeeting.value)||0,
    dayNoCameraSales: Number(dayNoCameraSales.value)||0,
    dayNoCameraMeeting: Number(dayNoCameraMeeting.value)||0,
    dayKnockSales: Number(dayKnockSales.value)||0,
    dayKnockMeeting: Number(dayKnockMeeting.value)||0,
    dayVoiceSales: Number(dayVoiceSales.value)||0,
    dayVoiceMeeting: Number(dayVoiceMeeting.value)||0,

    // 夕方
    pmCameraSales: Number(pmCameraSales.value)||0,
    pmCameraMeeting: Number(pmCameraMeeting.value)||0,
    pmNoCameraSales: Number(pmNoCameraSales.value)||0,
    pmNoCameraMeeting: Number(pmNoCameraMeeting.value)||0,
    pmKnockSales: Number(pmKnockSales.value)||0,
    pmKnockMeeting: Number(pmKnockMeeting.value)||0,
    pmVoiceSales: Number(pmVoiceSales.value)||0,
    pmVoiceMeeting: Number(pmVoiceMeeting.value)||0,

    averageSatisfaction: document.getElementById("averageSatisfaction").textContent,

    date: new Date().toLocaleDateString("ja-JP")
};

await addDoc(collection(db, "sales"), result);

alert("本日のデータを保存しました！");
lockInputs();

localStorage.setItem("todayLocked","true");

localStorage.setItem(
    "savedDate",
    new Date().toLocaleDateString("ja-JP")
);

}


// ===== 本日保存後ロック =====

function lockInputs() {

    const inputs = document.querySelectorAll("input");

    inputs.forEach(input => {
        input.disabled = true;
    });

    document.getElementById("morningSaveBtn").disabled = true;
    document.getElementById("daySaveBtn").disabled = true;
    document.getElementById("pmSaveBtn").disabled = true;
    document.getElementById("calcBtn").disabled = true;
    document.getElementById("todaySaveBtn").disabled = true;

}

// ===== ロック状態を復元 =====

/*

window.addEventListener("load", () => {

    if(localStorage.getItem("todayLocked") === "true"){

        lockInputs();

    }

});

*/

// ===== 店舗合計 =====

// ===== 店舗合計 =====

const todaySummaryBtn = document.getElementById("todaySummaryBtn");

todaySummaryBtn.addEventListener("click", showTodaySummary);

async function showTodaySummary() {

    const area = document.getElementById("todaySummaryArea");

    area.style.display = "block";
    area.innerHTML = "読み込み中...";

    const snapshot = await getDocs(collection(db, "sales"));

    let html = "<h3>本日店舗合計</h3>";

    snapshot.forEach(doc => {

        const d = doc.data();

        const today = new Date().toLocaleDateString("ja-JP");

        if (d.date !== today) return;

        // 午前
        const amSales =
            (d.amCameraSales || 0) +
            (d.amNoCameraSales || 0) +
            (d.amKnockSales || 0) +
            (d.amVoiceSales || 0);

        const amMeeting =
            (d.amCameraMeeting || 0) +
            (d.amNoCameraMeeting || 0) +
            (d.amKnockMeeting || 0) +
            (d.amVoiceMeeting || 0);

        // 日中
        const daySales =
            (d.dayCameraSales || 0) +
            (d.dayNoCameraSales || 0) +
            (d.dayKnockSales || 0) +
            (d.dayVoiceSales || 0);

        const dayMeeting =
            (d.dayCameraMeeting || 0) +
            (d.dayNoCameraMeeting || 0) +
            (d.dayKnockMeeting || 0) +
            (d.dayVoiceMeeting || 0);

        // 夕方
        const pmSales =
            (d.pmCameraSales || 0) +
            (d.pmNoCameraSales || 0) +
            (d.pmKnockSales || 0) +
            (d.pmVoiceSales || 0);

        const pmMeeting =
            (d.pmCameraMeeting || 0) +
            (d.pmNoCameraMeeting || 0) +
            (d.pmKnockMeeting || 0) +
            (d.pmVoiceMeeting || 0);

        // 本日合計
        const totalSales = amSales + daySales + pmSales;
        const totalMeeting = amMeeting + dayMeeting + pmMeeting;
                // 月合計4項目
        const cameraSales =
            (d.amCameraSales || 0) +
            (d.dayCameraSales || 0) +
            (d.pmCameraSales || 0);

        const cameraMeeting =
            (d.amCameraMeeting || 0) +
            (d.dayCameraMeeting || 0) +
            (d.pmCameraMeeting || 0);

        const noCameraSales =
            (d.amNoCameraSales || 0) +
            (d.dayNoCameraSales || 0) +
            (d.pmNoCameraSales || 0);

        const noCameraMeeting =
            (d.amNoCameraMeeting || 0) +
            (d.dayNoCameraMeeting || 0) +
            (d.pmNoCameraMeeting || 0);

        const knockSales =
            (d.amKnockSales || 0) +
            (d.dayKnockSales || 0) +
            (d.pmKnockSales || 0);

        const knockMeeting =
            (d.amKnockMeeting || 0) +
            (d.dayKnockMeeting || 0) +
            (d.pmKnockMeeting || 0);

        const voiceSales =
            (d.amVoiceSales || 0) +
            (d.dayVoiceSales || 0) +
            (d.pmVoiceSales || 0);

        const voiceMeeting =
            (d.amVoiceMeeting || 0) +
            (d.dayVoiceMeeting || 0) +
            (d.pmVoiceMeeting || 0);

        function rate(sales, meeting) {
            return sales === 0
                ? "0%"
                : ((meeting / sales) * 100).toFixed(1) + "%";
        }

        html += `
<div style="border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:12px;background:#fff;">

<strong>${d.staff.replace("担当者：","")}</strong><br><br>

<b>【午前】</b><br>
カメラ付き：${d.amCameraSales || 0}【${d.amCameraMeeting || 0}】 ${rate(d.amCameraSales || 0, d.amCameraMeeting || 0)}<br>
カメラなし：${d.amNoCameraSales || 0}【${d.amNoCameraMeeting || 0}】 ${rate(d.amNoCameraSales || 0, d.amNoCameraMeeting || 0)}<br>
ノック：${d.amKnockSales || 0}【${d.amKnockMeeting || 0}】 ${rate(d.amKnockSales || 0, d.amKnockMeeting || 0)}<br>
声かけ：${d.amVoiceSales || 0}【${d.amVoiceMeeting || 0}】 ${rate(d.amVoiceSales || 0, d.amVoiceMeeting || 0)}<br>
合計：${amSales}【${amMeeting}】<br>
面談率：${rate(amSales, amMeeting)}<br>

<hr>

<b>【日中】</b><br>

カメラ付き：${d.dayCameraSales || 0}【${d.dayCameraMeeting || 0}】 ${rate(d.dayCameraSales || 0, d.dayCameraMeeting || 0)}<br>
カメラなし：${d.dayNoCameraSales || 0}【${d.dayNoCameraMeeting || 0}】 ${rate(d.dayNoCameraSales || 0, d.dayNoCameraMeeting || 0)}<br>
ノック：${d.dayKnockSales || 0}【${d.dayKnockMeeting || 0}】 ${rate(d.dayKnockSales || 0, d.dayKnockMeeting || 0)}<br>
声かけ：${d.dayVoiceSales || 0}【${d.dayVoiceMeeting || 0}】 ${rate(d.dayVoiceSales || 0, d.dayVoiceMeeting || 0)}<br>
合計：${daySales}【${dayMeeting}】<br>
面談率：${rate(daySales, dayMeeting)}<br>

<hr>

<b>【夕方】</b><br>

カメラ付き：${d.pmCameraSales || 0}【${d.pmCameraMeeting || 0}】 ${rate(d.pmCameraSales || 0, d.pmCameraMeeting || 0)}<br>
カメラなし：${d.pmNoCameraSales || 0}【${d.pmNoCameraMeeting || 0}】 ${rate(d.pmNoCameraSales || 0, d.pmNoCameraMeeting || 0)}<br>
ノック：${d.pmKnockSales || 0}【${d.pmKnockMeeting || 0}】 ${rate(d.pmKnockSales || 0, d.pmKnockMeeting || 0)}<br>
声かけ：${d.pmVoiceSales || 0}【${d.pmVoiceMeeting || 0}】 ${rate(d.pmVoiceSales || 0, d.pmVoiceMeeting || 0)}<br>
合計：${pmSales}【${pmMeeting}】<br>
面談率：${rate(pmSales, pmMeeting)}<br>

<hr>

<b>【本日合計】</b><br>

カメラ付き：${cameraSales}【${cameraMeeting}】 ${rate(cameraSales, cameraMeeting)}<br>
カメラなし：${noCameraSales}【${noCameraMeeting}】 ${rate(noCameraSales, noCameraMeeting)}<br>
ノック：${knockSales}【${knockMeeting}】 ${rate(knockSales, knockMeeting)}<br>
声かけ：${voiceSales}【${voiceMeeting}】 ${rate(voiceSales, voiceMeeting)}<br>

<hr>

<b>本日合計</b><br>
合計：${d.grandTotal}<br>
面談率：${d.finalRate}<br>
満足度：${d.averageSatisfaction}

</div>
`;
    });

    area.innerHTML = html;
}

// ===== 月間集計 =====

const monthlySummaryBtn = document.getElementById("monthlySummaryBtn");

monthlySummaryBtn.addEventListener("click", showMonthlySummary);

async function showMonthlySummary() {

    const area = document.getElementById("monthlySummaryArea");

    area.style.display = "block";
    area.innerHTML = "読み込み中...";

    const snapshot = await getDocs(collection(db, "sales"));

    const month = new Date().toLocaleDateString("ja-JP", {
        year: "numeric",
        month: "numeric"
    });

    let html = `<h3>${month} 月間集計</h3>`;

   const members = {};

    // 午前
let amSales = 0;
let amMeeting = 0;

// 日中
let daySales = 0;
let dayMeeting = 0;

// 夕方
let pmSales = 0;
let pmMeeting = 0;

snapshot.forEach(doc => {

    const d = doc.data();

    if (!d.date) return;
    if (!d.date.startsWith(month)) return;

    const name = d.staff.replace("担当者：", "").trim();

    if (!members[name]) {
        members[name] = {
            

    // 月合計
    cameraSales:0,
    cameraMeeting:0,
    noCameraSales:0,
    noCameraMeeting:0,
    knockSales:0,
    knockMeeting:0,
    voiceSales:0,
    voiceMeeting:0,

    // 午前
    amCameraSales:0,
    amCameraMeeting:0,
    amNoCameraSales:0,
    amNoCameraMeeting:0,
    amKnockSales:0,
    amKnockMeeting:0,
    amVoiceSales:0,
    amVoiceMeeting:0,

    // 日中
    dayCameraSales:0,
    dayCameraMeeting:0,
    dayNoCameraSales:0,
    dayNoCameraMeeting:0,
    dayKnockSales:0,
    dayKnockMeeting:0,
    dayVoiceSales:0,
    dayVoiceMeeting:0,

    // 夕方
    pmCameraSales:0,
    pmCameraMeeting:0,
    pmNoCameraSales:0,
    pmNoCameraMeeting:0,
    pmKnockSales:0,
    pmKnockMeeting:0,
    pmVoiceSales:0,
    pmVoiceMeeting:0,

    satisfaction:0,
    count:0

};

    }

    members[name].cameraSales += Number(d.cameraSales)||0;
    members[name].cameraMeeting += Number(d.cameraMeeting)||0;

    members[name].noCameraSales += Number(d.noCameraSales)||0;
    members[name].noCameraMeeting += Number(d.noCameraMeeting)||0;

    members[name].knockSales += Number(d.knockSales)||0;
    members[name].knockMeeting += Number(d.knockMeeting)||0;

    members[name].voiceSales += Number(d.voiceSales)||0;
    members[name].voiceMeeting += Number(d.voiceMeeting)||0;

    members[name].satisfaction += Number(d.averageSatisfaction)||0;
    members[name].count++;

    // 午前
members[name].amCameraSales += Number(d.amCameraSales)||0;
members[name].amCameraMeeting += Number(d.amCameraMeeting)||0;
members[name].amNoCameraSales += Number(d.amNoCameraSales)||0;
members[name].amNoCameraMeeting += Number(d.amNoCameraMeeting)||0;
members[name].amKnockSales += Number(d.amKnockSales)||0;
members[name].amKnockMeeting += Number(d.amKnockMeeting)||0;
members[name].amVoiceSales += Number(d.amVoiceSales)||0;
members[name].amVoiceMeeting += Number(d.amVoiceMeeting)||0;

// 日中
members[name].dayCameraSales += Number(d.dayCameraSales)||0;
members[name].dayCameraMeeting += Number(d.dayCameraMeeting)||0;
members[name].dayNoCameraSales += Number(d.dayNoCameraSales)||0;
members[name].dayNoCameraMeeting += Number(d.dayNoCameraMeeting)||0;
members[name].dayKnockSales += Number(d.dayKnockSales)||0;
members[name].dayKnockMeeting += Number(d.dayKnockMeeting)||0;
members[name].dayVoiceSales += Number(d.dayVoiceSales)||0;
members[name].dayVoiceMeeting += Number(d.dayVoiceMeeting)||0;

// 夕方
members[name].pmCameraSales += Number(d.pmCameraSales)||0;
members[name].pmCameraMeeting += Number(d.pmCameraMeeting)||0;
members[name].pmNoCameraSales += Number(d.pmNoCameraSales)||0;
members[name].pmNoCameraMeeting += Number(d.pmNoCameraMeeting)||0;
members[name].pmKnockSales += Number(d.pmKnockSales)||0;
members[name].pmKnockMeeting += Number(d.pmKnockMeeting)||0;
members[name].pmVoiceSales += Number(d.pmVoiceSales)||0;
members[name].pmVoiceMeeting += Number(d.pmVoiceMeeting)||0;

});

for(const name in members){

    const m = members[name];

   // 午前
const amSales =
    m.amCameraSales +
    m.amNoCameraSales +
    m.amKnockSales +
    m.amVoiceSales;

const amMeeting =
    m.amCameraMeeting +
    m.amNoCameraMeeting +
    m.amKnockMeeting +
    m.amVoiceMeeting;


// 日中
const daySales =
    m.dayCameraSales +
    m.dayNoCameraSales +
    m.dayKnockSales +
    m.dayVoiceSales;

const dayMeeting =
    m.dayCameraMeeting +
    m.dayNoCameraMeeting +
    m.dayKnockMeeting +
    m.dayVoiceMeeting;


// 夕方
const pmSales =
    m.pmCameraSales +
    m.pmNoCameraSales +
    m.pmKnockSales +
    m.pmVoiceSales;

const pmMeeting =
    m.pmCameraMeeting +
    m.pmNoCameraMeeting +
    m.pmKnockMeeting +
    m.pmVoiceMeeting;


// 月合計
const totalSales = amSales + daySales + pmSales;
const totalMeeting = amMeeting + dayMeeting + pmMeeting;

const cameraRate =
    (m.amCameraSales + m.dayCameraSales + m.pmCameraSales) == 0
    ? "0%"
    : (
        (m.amCameraMeeting + m.dayCameraMeeting + m.pmCameraMeeting) /
        (m.amCameraSales + m.dayCameraSales + m.pmCameraSales) * 100
      ).toFixed(1) + "%";

const noCameraRate =
    (m.amNoCameraSales + m.dayNoCameraSales + m.pmNoCameraSales) == 0
    ? "0%"
    : (
        (m.amNoCameraMeeting + m.dayNoCameraMeeting + m.pmNoCameraMeeting) /
        (m.amNoCameraSales + m.dayNoCameraSales + m.pmNoCameraSales) * 100
      ).toFixed(1) + "%";

const knockRate =
    (m.amKnockSales + m.dayKnockSales + m.pmKnockSales) == 0
    ? "0%"
    : (
        (m.amKnockMeeting + m.dayKnockMeeting + m.pmKnockMeeting) /
        (m.amKnockSales + m.dayKnockSales + m.pmKnockSales) * 100
      ).toFixed(1) + "%";

const voiceRate =
    (m.amVoiceSales + m.dayVoiceSales + m.pmVoiceSales) == 0
    ? "0%"
    : (
        (m.amVoiceMeeting + m.dayVoiceMeeting + m.pmVoiceMeeting) /
        (m.amVoiceSales + m.dayVoiceSales + m.pmVoiceSales) * 100
      ).toFixed(1) + "%";

    const rate = totalSales==0 ? "0%" : ((totalMeeting/totalSales)*100).toFixed(1)+"%";

    html += `
<div style="border:1px solid #ddd;padding:10px;margin-bottom:10px;border-radius:8px;">

<strong>${name}</strong><br><br>

<b>【午前】</b><br>
カメラ付き：${m.amCameraSales}【${m.amCameraMeeting}】 ${m.amCameraSales==0 ? "0%" : ((m.amCameraMeeting/m.amCameraSales)*100).toFixed(1)+"%"}<br>
カメラなし：${m.amNoCameraSales}【${m.amNoCameraMeeting}】 ${m.amNoCameraSales==0 ? "0%" : ((m.amNoCameraMeeting/m.amNoCameraSales)*100).toFixed(1)+"%"}<br>
ノック：${m.amKnockSales}【${m.amKnockMeeting}】 ${m.amKnockSales==0 ? "0%" : ((m.amKnockMeeting/m.amKnockSales)*100).toFixed(1)+"%"}<br>
声かけ：${m.amVoiceSales}【${m.amVoiceMeeting}】 ${m.amVoiceSales==0 ? "0%" : ((m.amVoiceMeeting/m.amVoiceSales)*100).toFixed(1)+"%"}<br>
<hr>

<b>【日中】</b><br>
カメラ付き：${m.dayCameraSales}【${m.dayCameraMeeting}】 ${m.dayCameraSales==0 ? "0%" : ((m.dayCameraMeeting/m.dayCameraSales)*100).toFixed(1)+"%"}<br>
カメラなし：${m.dayNoCameraSales}【${m.dayNoCameraMeeting}】 ${m.dayNoCameraSales==0 ? "0%" : ((m.dayNoCameraMeeting/m.dayNoCameraSales)*100).toFixed(1)+"%"}<br>
ノック：${m.dayKnockSales}【${m.dayKnockMeeting}】 ${m.dayKnockSales==0 ? "0%" : ((m.dayKnockMeeting/m.dayKnockSales)*100).toFixed(1)+"%"}<br>
声かけ：${m.dayVoiceSales}【${m.dayVoiceMeeting}】 ${m.dayVoiceSales==0 ? "0%" : ((m.dayVoiceMeeting/m.dayVoiceSales)*100).toFixed(1)+"%"}<br>
<hr>

<b>【夕方】</b><br>
カメラ付き：${m.pmCameraSales}【${m.pmCameraMeeting}】 ${m.pmCameraSales==0 ? "0%" : ((m.pmCameraMeeting/m.pmCameraSales)*100).toFixed(1)+"%"}<br>
カメラなし：${m.pmNoCameraSales}【${m.pmNoCameraMeeting}】 ${m.pmNoCameraSales==0 ? "0%" : ((m.pmNoCameraMeeting/m.pmNoCameraSales)*100).toFixed(1)+"%"}<br>
ノック：${m.pmKnockSales}【${m.pmKnockMeeting}】 ${m.pmKnockSales==0 ? "0%" : ((m.pmKnockMeeting/m.pmKnockSales)*100).toFixed(1)+"%"}<br>
声かけ：${m.pmVoiceSales}【${m.pmVoiceMeeting}】 ${m.pmVoiceSales==0 ? "0%" : ((m.pmVoiceMeeting/m.pmVoiceSales)*100).toFixed(1)+"%"}<br>
合計：${pmSales}【${pmMeeting}】<br>
面談率：${pmSales==0 ? "0%" : ((pmMeeting/pmSales)*100).toFixed(1)+"%"}<br>

<hr>

<b>【月合計】</b><br>
カメラ付き：${m.amCameraSales+m.dayCameraSales+m.pmCameraSales}
【${m.amCameraMeeting+m.dayCameraMeeting+m.pmCameraMeeting}】 ${cameraRate}<br>

カメラなし：${m.amNoCameraSales+m.dayNoCameraSales+m.pmNoCameraSales}
【${m.amNoCameraMeeting+m.dayNoCameraMeeting+m.pmNoCameraMeeting}】 ${noCameraRate}<br>

ノック：${m.amKnockSales+m.dayKnockSales+m.pmKnockSales}
【${m.amKnockMeeting+m.dayKnockMeeting+m.pmKnockMeeting}】 ${knockRate}<br>

声かけ：${m.amVoiceSales+m.dayVoiceSales+m.pmVoiceSales}
【${m.amVoiceMeeting+m.dayVoiceMeeting+m.pmVoiceMeeting}】 ${voiceRate}<br>
<hr>

<b>月合計</b><br>
合計：${totalSales}【${totalMeeting}】<br>
面談率：${rate}<br>
満足度：${(m.satisfaction/m.count).toFixed(1)}

</div>
`;

}

    area.innerHTML = html;

}

// ===============================
// 全データリセット
// ===============================
const resetAllBtn = document.getElementById("resetAllBtn");

if (resetAllBtn) {
  resetAllBtn.addEventListener("click", async () => {

    const password = prompt("管理者パスワードを入力してください");

    if (password !== "1234") {   // ←好きなパスワードに変更OK
      alert("パスワードが違います");
      return;
    }

    if (!confirm("本当に全データを削除しますか？この操作は元に戻せません。")) {
      return;
    }

    const snapshot = await getDocs(collection(db, "sales"));

    for (const item of snapshot.docs) {
      await deleteDoc(doc(db, "sales", item.id));
    }

    alert("全データを削除しました");
    location.reload();
  });
}

// ===============================
// 日付が変わったら自動リセット
// ===============================
window.addEventListener("load", () => {

    const today = new Date().toLocaleDateString("ja-JP");
    const savedDate = localStorage.getItem("savedDate");

    if (savedDate && savedDate !== today) {

    localStorage.clear();

    location.reload();

}

});



