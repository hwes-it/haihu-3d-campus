// ============================================================
// 海湖國小 3D 校園 — 教室代號對應表（唯一需要維護的資料檔）
//
// ★ 以後班級換教室 / 重新編班，只要改下面每一列的 name（班級名稱）就好，
//   code（教室原本代號）不用動，3D 畫面與搜尋會自動更新。
//   例：{ code: "C101", name: "一甲", ... }  →  改成 name: "二甲"
//
// 欄位說明：
//   code     教室原本代號（3D 標籤主要顯示這個）
//   name     目前班級 / 用途名稱（搜尋班級名也找得到）
//   building 棟別："A" / "B" / "C"
//   floor    樓層：1 / 2 / 3
//   slot     沿建築立面的位置序號（由西到東、或由北到南，從 0 開始）
//   span     （選填）這間教室橫跨幾個 slot，預設 1
//   note     （選填）資訊卡上顯示的補充說明
//   pc       （選填，之後盤點再填）班級電腦，如 pc: { brand: "Lenovo", year: 112 }
//   display  （選填，之後盤點再填）觸屏，如 display: { brand: "ViewSonic", year: 113 }
// ============================================================

window.ROOMS = [
  // ---------- C 棟 1F（西 → 東；一甲在東端） ----------
  { code: "C108", name: "資源班",   building: "C", floor: 1, slot: 0 },
  { code: "C107", name: "特教班",   building: "C", floor: 1, slot: 1 },
  { code: "C106", name: "特教班",   building: "C", floor: 1, slot: 2 },
  { code: "C105", name: "二乙",     building: "C", floor: 1, slot: 3 },
  { code: "C104", name: "二甲",     building: "C", floor: 1, slot: 4 },
  { code: "C103", name: "一丙",     building: "C", floor: 1, slot: 5 },
  { code: "C102", name: "一乙",     building: "C", floor: 1, slot: 6 },
  { code: "C101", name: "一甲",     building: "C", floor: 1, slot: 7 },

  // ---------- C 棟 2F（西 → 東） ----------
  { code: "C207", name: "圖書室",       building: "C", floor: 2, slot: 0, span: 3,
    note: "圖書室內含一小部分藏書室（C206）" },
  { code: "C206", name: "藏書室",       building: "C", floor: 2, slot: 1,
    note: "位於圖書室（C207）內" },
  { code: "C205", name: "英語教室",     building: "C", floor: 2, slot: 3 },
  { code: "C204", name: "三乙",         building: "C", floor: 2, slot: 4 },
  { code: "C203", name: "三甲",         building: "C", floor: 2, slot: 5 },
  { code: "C202", name: "中年級自然教室", building: "C", floor: 2, slot: 6 },
  { code: "C201", name: "高年級自然教室", building: "C", floor: 2, slot: 7 },

  // ---------- A 棟 1F（西 → 東） ----------
  { code: "A101", name: "幼兒園", building: "A", floor: 1, slot: 0, span: 2 },
  { code: "A103", name: "幼兒園", building: "A", floor: 1, slot: 2 },

  // ---------- A 棟 2F（西 → 東） ----------
  { code: "A201", name: "四丙", building: "A", floor: 2, slot: 0 },
  { code: "A202", name: "四乙", building: "A", floor: 2, slot: 1 },
  { code: "A203", name: "四甲", building: "A", floor: 2, slot: 2 },

  // ---------- A 棟 3F（西 → 東） ----------
  { code: "A301", name: "電腦教室",       building: "A", floor: 3, slot: 0 },
  { code: "A302", name: "藝文教室",       building: "A", floor: 3, slot: 1 },
  { code: "A303", name: "音樂器材室＋檔案室", building: "A", floor: 3, slot: 2 },

  // ---------- B 棟 1F（北 → 南；slot 5 為文化走廊，無代號） ----------
  { code: "B101", name: "幼兒園",       building: "B", floor: 1, slot: 0 },
  { code: "B102", name: "幼兒園",       building: "B", floor: 1, slot: 1 },
  { code: "B103", name: "校長室",       building: "B", floor: 1, slot: 2 },
  { code: "B104", name: "影印室",       building: "B", floor: 1, slot: 3,
    note: "電腦及影印室" },
  { code: "B105", name: "大辦公室",     building: "B", floor: 1, slot: 4,
    note: "行政辦公室" },
  // slot 5：文化走廊（地標，無教室代號）
  { code: "B106", name: "會議室",       building: "B", floor: 1, slot: 6 },
  { code: "B107", name: "英語教室",     building: "B", floor: 1, slot: 7 },

  // ---------- B 棟 2F（北 → 南） ----------
  { code: "B201", name: "六丙",       building: "B", floor: 2, slot: 0 },
  { code: "B202", name: "六乙",       building: "B", floor: 2, slot: 1 },
  { code: "B203", name: "六甲",       building: "B", floor: 2, slot: 2 },
  { code: "B204", name: "主機房",     building: "B", floor: 2, slot: 3 },
  { code: "B205", name: "本土語教室", building: "B", floor: 2, slot: 4 },
  { code: "B206", name: "輔導室",     building: "B", floor: 2, slot: 5 },
  { code: "B207", name: "人事主計室", building: "B", floor: 2, slot: 6 },
  { code: "B208", name: "五乙",       building: "B", floor: 2, slot: 7 },
  { code: "B209", name: "五甲",       building: "B", floor: 2, slot: 8 },
];

// 無代號地標（同樣可搜尋、點擊看資訊；slot 規則同上）
window.LANDMARKS = [
  { code: "", name: "文化走廊", building: "B", floor: 1, slot: 5,
    note: "B 棟 1F，大辦公室與會議室之間" },
  // 孔子銅像：電腦室前面、涼亭旁（前庭 B）。x / z 為校園座標（公尺，北 = -Z），可微調位置。
  { code: "", name: "孔子銅像", building: "入口廣場", floor: 1, slot: 0, x: 54, z: -35,
    note: "校門正前方、遮棚走道旁的地標式孔子銅像", doorX: 54, doorZ: -42.5 },
  { code: "", name: "涼亭", building: "東側庭園", floor: 1, slot: 0, x: 68, z: -18,
    note: "遮棚走道盡頭的涼亭，橘黃琉璃瓦、紅柱", doorX: 68, doorZ: -24.5 },
  { code: "", name: "司令台", building: "綜合球場", floor: 1, slot: 0, x: 9, z: -2,
    note: "綜合球場東側" },
  { code: "", name: "警衛室", building: "校門旁", floor: 1, slot: 0, x: 64, z: -45,
    note: "海豚牆後、車道旁、花台起始端旁邊", doorX: 59.2, doorZ: -43 },
  { code: "", name: "校門", building: "北側", floor: 1, slot: 0, x: 54, z: -52,
    note: "海湖國小正門：帆船紀念碑、海豚牆與彩繪電動門", doorX: 54, doorZ: -46 },
  { code: "", name: "學生活動中心", building: "西側", floor: 1, slot: 0, x: -58, z: 10,
    note: "校園西側大禮堂", doorX: -43, doorZ: 10 },
];
