// Traditional Chinese (zh-TW) plan-description dictionary, keyed by plan id.
// Drafted for the non-removed plans; any id without an entry falls back to the
// English description (see translatePlanDescription in src/ch/planI18n.ts).
// Proper nouns — book titles, author names, and plan/program names (e.g.
// "Novice 1", "Intermediate 2", "Marathon Excellence") — are intentionally kept
// in English. Safe to edit by hand.

// Several plans share an identical English description; they share a translation.
const HANSONS =
  "《Hansons Marathon Method》摘要：「Hansons Marathon Method 捨棄了超長距離跑與高里程的週末——這兩項老派的跑步傳統往往會讓跑者受傷並感到氣餒。採用 Hansons 方法的跑者會逐步累積到馬拉松成功所需的中高里程，並把這些里程更合理地分散到一整週。透過輕鬆日搭配配速精準的速度、肌力與節奏訓練，跑者將鍛鍊身心，得以跑完馬拉松最艱難的最後幾英里——並強勢完賽。」";

const MEE_BREEZE =
  "「Breeze 計畫是低里程計畫，專為仍在熟悉馬拉松訓練與比賽的新手馬拉松跑者設計。Breeze 計畫所需的時間不多，訓練內容也比里程較高的 Marathon Excellence 計畫更為輕鬆。Breeze 很適合第一次跑馬拉松的人、容易受傷的跑者、週末戰士，以及經驗少於兩年的跑者。」——John Davis《Marathon Excellence for Everyone》";

const MEE_WIND =
  "「Wind 計畫的里程已高到足以在各個訓練階段支撐更多樣、更進階的訓練。如果你想認真投入馬拉松訓練，卻還沒準備好承受高量計畫所伴隨的時間投入與身體壓力，這會是很好的選擇。如果你想締造個人最佳成績、想取得波士頓馬拉松資格，或已有兩年以上經驗，Wind 都非常合適。」——John Davis《Marathon Excellence for Everyone》";

const MEE_GALE =
  "「如果你對馬拉松有遠大目標，想提升訓練層級，Gale 是很好的選擇。Gale 計畫對許多跑者而言正處於甜蜜點：量足以帶來絕佳的成績回報，又不至於多到每天都得一天兩練。如果你想締造顯著的個人最佳成績、正再次挑戰波士頓或其他大城市馬拉松的資格，或已有三年以上經驗，Gale 都非常合適。」——John Davis《Marathon Excellence for Everyone》";

const MEE_TORNADO =
  "「Tornado 計畫在各個訓練階段都採用進階訓練，幫助你發揮馬拉松的全部潛能。這無疑是一份高要求的計畫，無論在時間或身體壓力上皆然，但回報是卓越的體能水準。Tornado 很適合在高里程訓練中表現良好、且有四年以上經驗的跑者，也適合想要重大突破或顯著 PR、力拚登上頒獎台，或在菁英組競爭的跑者。」——John Davis《Marathon Excellence for Everyone》";

const MEE_HURRICANE =
  "「Hurricane 計畫運用高里程與高量訓練，將你的馬拉松表現推向極限。這份計畫專為追求頂尖成績、並願意採取高風險高回報策略的跑者設計。Hurricane 很適合在高里程訓練中表現極佳、有五年以上經驗的跑者，以及在區域、全國與國際層級競爭的跑者。」——John Davis《Marathon Excellence for Everyone》";

export const planDescriptionsZhTW: Record<string, string> = {
  // Boston Marathon levels
  boston_level_one:
    "等級一（新手或初學者）以平均每週跑步四天為核心設計。本計畫的里程從每週 25 英里開始逐步增加，在里程高峰週可達每週 40 英里。此外，長跑距離最長可達 16-18 英里。",
  boston_level_two:
    "等級二（新手到中階）以平均每週跑步五天為核心設計。本計畫的里程從每週 30 英里開始逐步增加，在里程高峰週可達每週 45 英里。此外，長跑距離最長可達 18-20 英里。",
  boston_level_three:
    "等級三（中階到進階）以平均每週跑步六天為核心設計。本計畫的里程從每週 35 英里開始逐步增加，在里程高峰週可達每週 55 英里。此外，長跑距離最長可達 20 英里。",
  boston_level_four:
    "等級四（進階）以平均每週跑步六到七天為核心設計。本計畫的里程從每週 35 英里開始逐步增加，在里程高峰週可達每週 60 英里。此外，長跑距離最長可達 20-22 英里。",

  // Couch to 5K / 10K
  c25k:
    "最受歡迎的「Couch to 5K」計畫之一，幫助你離開沙發，在 8 週內不間斷地跑完 5K。",
  c25k_rbp: "來自 Runner's Blueprint 的熱門 8 週「Couch to 5K」計畫。",
  hansons_c25k:
    "「Hansons Couch Potato to 10k」：適合新手的熱門「Couch to 10k」計畫之一。",

  // Faster Road Racing
  frr_bb_02:
    "出自 Pete D. Pfitzinger 與 Philip Latter 所著《Faster Road Racing: 5K to Half Marathon》的「基礎訓練 2：逐步建立至每週 45 英里（72 公里）」。",
  frr_15k10m_01:
    "「本課表適合過去每週訓練 25 到 35 英里的跑者。如果你每週跑不到 25 英里，應先依照第 8 章的基礎訓練課表，建立到每週 30 英里，再嘗試本課表。本課表從每週 31 英里開始，在距離目標賽事還有三週時逐步增加到 45 英里，接著進入減量，讓你在比賽當天保持良好狀態並充分恢復。」",
  frr_15k10m_02:
    "「本課表適合過去每週訓練 40 到 50 英里的跑者。如果你每週跑不到 40 英里，應先依照第 8 章的基礎訓練課表，建立到每週 45 英里，再嘗試本課表。本課表從每週 46 英里開始，在距離目標賽事還有三週時逐步增加到 60 英里，接著進入減量，讓你在比賽當天保持良好狀態並充分恢復。」",
  frr_15k10m_03:
    "「本課表適合過去每週訓練 55 到 65 英里的跑者。如果你每週跑不到 55 英里，應先依照第 8 章建立到每週 60 英里的課表，再嘗試本課表。本課表從每週 61 英里開始，在距離目標賽事還有三週時逐步增加到 80 英里，接著進入減量，讓你在比賽當天保持良好狀態並充分恢復。」",

  // Pfitzinger / Douglas
  pfitz_multi_4:
    "出自 Pete Pfitzinger 與 Scott Douglas 所著《Advanced Marathoning》的「四週多場馬拉松」。",
  pfitz_12_multi:
    "出自 Pete Pfitzinger 與 Scott Douglas 所著《Advanced Marathoning》（第三版）的「多場馬拉松，12 週課表」。",

  // Hansons Marathon Method (identical summary)
  hansons_beg_half: HANSONS,
  hansons_adv_half: HANSONS,
  hansons_beg_mara: HANSONS,
  hansons_adv_mara: HANSONS,

  // Marathon Excellence for Everyone (12/18-week variants share a description)
  mee_breeze_12: MEE_BREEZE,
  mee_breeze_18: MEE_BREEZE,
  mee_wind_12: MEE_WIND,
  mee_wind_18: MEE_WIND,
  mee_gale_12: MEE_GALE,
  mee_gale_18: MEE_GALE,
  mee_tornado_12: MEE_TORNADO,
  mee_tornado_18: MEE_TORNADO,
  mee_hurricane_12: MEE_HURRICANE,
  mee_hurricane_18: MEE_HURRICANE,

  // Hal Higdon — marathon
  higdon_nov_mara1:
    "Hal Higdon：Novice 1：「這是 Hal 最受歡迎的課表：Novice 1 馬拉松訓練計畫。如果你正在為第一場馬拉松訓練，這就是為你準備的訓練計畫！即使你是經驗豐富的馬拉松跑者，也可以選擇這份計畫，作為回歸這項心愛運動的溫和、低里程方式。已有超過一百萬名跑者成功使用 Hal 的計畫。Novice 1 會帶你抵達起點線——以及終點線。」（更多細節請見下方連結）",
  higdon_nov_mara2:
    "Hal Higdon：Novice 2：「Novice 2 的設計恰好介於 Novice 1 與 Intermediate 1 馬拉松計畫之間。它專為可能已經跑完第一場馬拉松、想在訓練第二或第三場時再增加一點里程的跑者設計，期望能改善成績，甚至取得波士頓馬拉松資格。」（更多細節請見下方連結）",
  higdon_int_mara1:
    "Hal Higdon：Intermediate 1：「Hal 的 Intermediate 1 馬拉松訓練計畫比 Novice 2 高一階。它專為可能曾用新手計畫跑完第一場馬拉松、如今想提升訓練強度並期望改善個人最佳成績的跑者設計。不建議第一次跑馬拉松的人使用。如果你是初馬跑者，請在決定購買哪份計畫前，先看看各個新手計畫的說明。每天 Hal 都會寄電子郵件告訴你該怎麼跑，並提供訓練建議。」（更多細節請見下方連結）",
  higdon_int_mara2:
    "Hal Higdon：Intermediate 2：「Intermediate 1 與 Intermediate 2 馬拉松訓練計畫的差別是什麼？就只是一點點里程而已。選擇後者的跑者會在計畫尾聲跑三次 20 英里長跑，而非兩次；通往這些 20 英里長跑的里程也稍多一些。除此之外，兩份計畫基本相同。你會依據自己跑過多少場馬拉松、以及訓練進展如何，來選擇其中之一。」（更多細節請見下方連結）",
  higdon_adv_mara1:
    "Hal Higdon：Advanced 1：「這份為 Advanced 1 馬拉松跑者設計的訓練計畫採取漸進式累積——與新手和中階跑者的計畫類似，差別在於你從 10 英里起步，並以三次 20 英里長跑達到高峰。馬拉松配速的訓練也更多（通常排在週六，即週日長跑的前一天）。不過最大的差異是加入了速度訓練。Advanced 1 有一天速度訓練；Advanced 2 則有兩天。自己挑吧。」（更多細節請見下方連結）",
  higdon_adv_mara2:
    "Hal Higdon：Advanced 2：「Advanced 2 馬拉松訓練計畫是 Hal 提供中最嚴苛的一份。按下購買鍵前請務必了解這一點。它甚至不一定適合已有 10 或 20 場馬拉松經驗的老手。除了高里程與三次 20 英里長跑之外，Advanced 2 還安排了兩天速度訓練。」（更多細節請見下方連結）",
  higdon_mara3:
    "Hal Higdon：Marathon 3：「Marathon 3 計畫恰好介於 Novice 2 與 Intermediate 1 之間，但它的主要特色（也是吸引力所在）是每週只安排三天跑步，並為我們這些在跑步訓練之間需要更多休息的人額外加入交叉訓練。因此 Marathon 3 適合經驗豐富的跑者，也就是已經跑了一兩年以上、並曾在 5K 到馬拉松之間距離參賽的人。這不是一份輕鬆的計畫。那三天請預期跑更多里程。在這份長達 24 週的計畫中，你還會跑三次 20 英里長跑。」（更多細節請見下方連結）",
  higdon_senior_mara:
    "Hal Higdon：Senior：「Senior 計畫是專為經驗豐富、希望維持相對較低每週里程的跑者設計的特別課表。」",

  // Hal Higdon — half marathon
  higdon_nov_half1:
    "Hal Higdon：Half Marathon Novice 1：「Novice 1 計畫專為想為人生第一場 13.1 英里賽事做準備的初學跑者設計。如果 13.1 英里的比賽里程對你而言已綽綽有餘、（至少現階段）沒有跑 26.2 英里的打算，那你發現了我們最溫和的訓練計畫之一。只要你能應付第 1 週安排的 3 到 4 英里跑，這份計畫會讓你在 12 週後準備好跑完 13.1 英里。」（更多細節請見下方連結）",
  higdon_int_half1:
    "Hal Higdon：Half Marathon Intermediate 1：「Half Marathon Intermediate 1 以穩定的長短跑為特色。Intermediate 1 是以耐力為基礎的計畫；Intermediate 2 則是以速度為基礎的計畫。這兩份中階課表存在於平行宇宙中，難度相同，只是訓練取向略有不同。它們是半程馬拉松距離從新手經中階到進階這條合理進階路線的一部分。購買前，請看看 Intermediate 2，也回頭看看 Novice 2，確保你為自己的能力水準挑選正確的計畫。如果有任何疑慮，寧可選擇較輕鬆的一份。」（更多細節請見下方連結）",
  higdon_int_half2:
    "Hal Higdon：Half Marathon Intermediate 2：「Half Marathon Intermediate 1 與 Intermediate 2 的主要差別在於本計畫（Intermediate 2）安排了一天速度訓練。Intermediate 1 與 2 像漫畫裡的地球一號與地球二號那樣，平行存在於不同的宇宙。週一是交叉訓練，從 30 分鐘起步，在第 11 週（離半馬賽事一週前）達到 1 小時高峰。週二與週四是輕鬆日：3 到 5 英里。中間的週三進行速度訓練，節奏跑與田徑場間歇交替進行。週五是休息日，接著週六做一些配速跑，週日進行長跑，從 5 英里起步，在半馬前一週達到 12 英里高峰。別搞錯了，Half Intermediate 2 是給經驗豐富的跑者：那些已揮別新手階段、想提升表現的人。」（更多細節請見下方連結）",
  higdon_hm3:
    "Hal Higdon：Half Marathon 3（HM3）：「歡迎來到 Half Marathon 3，也就是 HM3。這是為 Hal Higdon 的半程馬拉松訓練新設計的計畫，旨在對應廣受歡迎、每週跑三天並交叉訓練兩天的 Marathon 3 計畫。它認知到一個事實：並非所有跑者都能承受每週 4、5、6 天，尤其是 7 天的跑步。我們各不相同，會以各種方式取得成功。HM3 為期 12 週，目標是你所選的半程馬拉松。報名 HM3 時，請務必設定正確的結束日期，讓所有訓練都能對齊你的目標賽事。HM3 的週一固定是休息日，用以從週末的高強度訓練中恢復。週二與週四是輕鬆跑日，多半維持可以對話的配速。中間的週三進行交叉訓練，最受歡迎的交叉訓練形式是有氧運動：騎車、游泳，甚至走路。週五是另一個休息日，週六長跑、週日交叉訓練，不過為了方便你也可以對調這兩項訓練。」（更多細節請見下方連結）",
};
