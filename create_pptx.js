// 週威脅情資報告產生器（Midnight Executive 主題）
const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.title = "2026/11 第 5 週威脅情資報告";

const C = { bg: "0D1B2A", panel: "1B263B", panel2: "415A77", accent: "E0A458", cyan: "4CC9F0", red: "EF476F", green: "06D6A0", text: "E0E1DD", mute: "9AA5B1" };
const F = "Microsoft JhengHei";
const REPORT_DATE = "2026-11-30";

function base(title, tier, tierColor) {
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.15, h: 7.5, fill: { color: tierColor || C.accent } });
  s.addText(title, { x: 0.5, y: 0.3, w: 10.3, h: 0.7, fontFace: F, fontSize: 26, bold: true, color: C.text });
  if (tier) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.9, y: 0.4, w: 2.2, h: 0.45, fill: { color: tierColor }, rectRadius: 0.1 });
  if (tier) s.addText(tier, { x: 10.9, y: 0.4, w: 2.2, h: 0.45, fontFace: F, fontSize: 12, bold: true, color: C.bg, align: "center", valign: "middle" });
  s.addText(`威脅情資週報 ${REPORT_DATE}｜來源：iThome 及原廠研究報告`, { x: 0.5, y: 7.05, w: 9, h: 0.3, fontFace: F, fontSize: 9, color: C.mute });
  return s;
}
const th = (t) => ({ text: t, options: { bold: true, color: C.bg, fill: { color: C.accent }, fontFace: F, fontSize: 11 } });
const td = (t, o = {}) => ({ text: t, options: Object.assign({ color: C.text, fill: { color: C.panel }, fontFace: F, fontSize: 10 }, o) });

// ---------- 封面 ----------
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.OVAL, { x: 9.8, y: -1.5, w: 5, h: 5, fill: { color: C.panel } });
  s.addShape(pres.shapes.OVAL, { x: 11, y: 4.8, w: 3.5, h: 3.5, fill: { color: C.panel2, transparency: 50 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.2, w: 0.12, h: 2.2, fill: { color: C.accent } });
  s.addText("週威脅情資報告", { x: 1.2, y: 2.1, w: 9, h: 1, fontFace: F, fontSize: 44, bold: true, color: C.text });
  s.addText("Weekly Threat Intelligence Report｜2026 年 11 月 第 5 週", { x: 1.2, y: 3.1, w: 10, h: 0.5, fontFace: F, fontSize: 20, color: C.accent });
  s.addText("依情資金字塔：戰略 ‧ 戰術 ‧ 操作 ‧ 技術 四層呈現\n報告日期 " + REPORT_DATE + "（涵蓋 11/23–11/30 事件）", { x: 1.2, y: 3.8, w: 10, h: 0.8, fontFace: F, fontSize: 14, color: C.mute });
}


const RED = C.red, ACC = C.accent;
function table(s, rows, colW, rowH, y = 1.2, fs) {
  s.addTable(rows, { x: 0.5, y, w: 12.3, colW, border: { type: "solid", color: C.bg, pt: 1.5 }, rowH, valign: "middle" });
}
const mono = { fontFace: "Consolas", fontSize: 10 };


// ---------- 事件總覽 ----------
{
  const s = base("本週重大事件總覽", "EXECUTIVE SUMMARY", C.accent);
  const ev = [
    ["Mitel MiCollab 零時差", "修補前一天即遭利用", "Accenture：攻擊者利用 MiCollab 漏洞（11/15，修補前一天）植入 Webshell，12 分鐘首次下指令、30 分鐘取得 root、32 分鐘登入網域控制站，約 20 小時後入侵備份與資料庫並外傳；疑似 AI 輔助", RED],
    ["ARTEX AI 攻擊框架", "中、北韓與網路犯罪組織採用", "微軟：至少 6 個組織使用，曾 5 分鐘由 GitHub 外洩憑證到竊取 Azure Key Vault；Shadowserver 掃描全球約 4,200 個框架暴露，臺灣 10 個", RED],
    ["PolinRider（北韓）", "GitHub 儲存庫供應鏈污染", "SafeDep：375 個公開儲存庫、260 個帳號被植入 58 行 Python 載入器，以以太坊交易資料作為死投遞（dead drop）取得 JS 惡意碼", RED],
    ["SYS010 竊資攻擊", "鎖定 Meta 企業帳號", "Bitdefender：假動態桌布軟體 + Meta 廣告，濫用瀏覽器企業管理強制安裝擴充套件，可讀取並刪除 Gmail／Outlook 郵件、掩蓋入侵跡象", ACC],
    ["假求職測驗 NuGet", ".NET 開發者遭鎖定", "Socket：13 個惡意 NuGet 套件、4 個帳號、28 個版本，活動自 7 月；以 GitHub 為 C2、Telegram 回報，竊取 Chrome 設定檔資料", C.cyan],
  ];
  ev.forEach((e, i) => {
    const y = 1.3 + i * 1.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 12.3, h: 0.95, fill: { color: C.panel }, rectRadius: 0.08 });
    s.addShape(pres.shapes.OVAL, { x: 0.7, y: y + 0.3, w: 0.35, h: 0.35, fill: { color: e[3] } });
    s.addText(e[0], { x: 1.2, y: y + 0.08, w: 3.3, h: 0.45, fontFace: F, fontSize: 16, bold: true, color: C.text });
    s.addText(e[1], { x: 1.2, y: y + 0.5, w: 3.3, h: 0.35, fontFace: F, fontSize: 11, color: C.accent });
    s.addText(e[2], { x: 4.6, y, w: 8.1, h: 0.95, fontFace: F, fontSize: 11, color: C.text, valign: "middle" });
  });
}

// ---------- 戰略情資 ----------
{
  const s = base("戰略情資：威脅趨勢", "戰略｜CISO／管理層", C.cyan);
  const cards = [
    ["AI 縮短攻擊時間至分鐘級", "MiCollab 入侵 32 分鐘即取得網域控制權；ARTEX 5 分鐘由外洩憑證到 Key Vault。瑞士 NCSC 建議重大更新後 24 小時內修補對外系統。"],
    ["零時差早於修補", "MiCollab 於修補前一天遭利用，CISA 11/25 將 5 個 MiCollab 漏洞納入 KEV。僅套用修補不足，須回溯是否已被入侵。"],
    ["開發者供應鏈成為高價值入口", "北韓 PolinRider 直接污染原始碼儲存庫，繞過相依套件掃描；假求職測驗以 NuGet 套件入侵 .NET 開發者。"],
    ["合法服務與機制被濫用", "區塊鏈交易資料、GitHub API、Telegram、瀏覽器企業管理功能皆被當作 C2 或持久化手段，傳統網域／IP 黑名單效果有限。"],
  ];
  cards.forEach((c, i) => {
    const x = 0.5 + (i % 2) * 6.25, y = 1.3 + Math.floor(i / 2) * 2.7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 6.0, h: 2.5, fill: { color: C.panel }, rectRadius: 0.1 });
    s.addShape(pres.shapes.RECTANGLE, { x, y: y + 0.25, w: 0.08, h: 0.8, fill: { color: C.cyan } });
    s.addText(c[0], { x: x + 0.3, y: y + 0.2, w: 5.5, h: 0.7, fontFace: F, fontSize: 17, bold: true, color: C.cyan });
    s.addText(c[1], { x: x + 0.3, y: y + 0.95, w: 5.5, h: 1.4, fontFace: F, fontSize: 13, color: C.text, valign: "top" });
  });
}
{
  const s = base("戰略情資：產業風險與管理建議", "戰略｜CISO／管理層", C.cyan);
  const hi = { color: C.red, bold: true }, mid = { color: C.accent, bold: true };
  table(s, [
    [th("產業／資產"), th("風險等級"), th("風險說明"), th("管理層行動")],
    [td("企業通訊／UC 平臺"), td("高", hi), td("MiCollab 零時差可由 Webshell 快速橫向至 AD、備份與資料庫"), td("確認修補並回溯 11/6 起入侵跡象；管理介面不對外")],
    [td("雲端／身分（Azure）"), td("高", hi), td("AI 代理自動搜尋外洩憑證並竊取 Key Vault"), td("憑證輪替、受控身分、Defender for Key Vault")],
    [td("軟體開發／DevOps"), td("高", hi), td("原始碼庫與 NuGet 套件遭污染，開發機成為跳板"), td("程式碼入庫審查、套件來源驗證；求職測驗須在隔離環境執行")],
    [td("行銷／社群廣告團隊"), td("中高", mid), td("Meta 企業帳號與廣告付款資料遭竊，郵件警示遭刪除"), td("限制瀏覽器擴充套件與 MDM 註冊；盤點廣告帳號權限")],
    [td("臺灣金融／網銀用戶"), td("中", mid), td("偽冒短劇 App 濫用無障礙權限盜轉（刑事局：逾 100 起）"), td("加強用戶宣導，僅自官方商店下載")],
  ], [2.4, 1.2, 4.3, 4.4], 0.8);
}

// ---------- 戰術情資 ----------
{
  const s = base("戰術情資：MITRE ATT&CK TTP 對應（1/2）", "戰術｜SOC 主管", C.green);
  table(s, [
    [th("事件"), th("攻擊步驟"), th("Technique ID"), th("名稱")],
    [td("MiCollab"), td("利用 MiCollab 漏洞（修補前）"), td("T1190"), td("Exploit Public-Facing Application")],
    [td("MiCollab"), td("植入 Webshell，12 分鐘內執行首個命令"), td("T1505.003"), td("Web Shell")],
    [td("MiCollab"), td("30 分鐘內取得 root 權限"), td("T1068"), td("Exploitation for Privilege Escalation")],
    [td("MiCollab"), td("以 LDAP 連接器憑證登入網域控制站"), td("T1078.002／T1552"), td("Domain Accounts／Unsecured Credentials")],
    [td("MiCollab"), td("Kerberoasting 取得服務帳號憑證"), td("T1558.003"), td("Kerberoasting")],
    [td("MiCollab"), td("檔案分享區搜刮明文密碼"), td("T1552.001／T1039"), td("Credentials In Files／Network Shared Drive")],
    [td("MiCollab"), td("Cloudflare quick tunnel 測試上傳"), td("T1572"), td("Protocol Tunneling")],
    [td("MiCollab"), td("入侵備份伺服器與資料庫，Java 工具匯出，HTTPS 外傳"), td("T1213／T1041"), td("Data from Info Repositories／Exfil Over C2")],
    [td("ARTEX"), td("AI 代理掃描偵察→搜尋 GitHub 外洩憑證→竊取 Key Vault"), td("T1595／T1552.001／T1555.006"), td("Active Scanning／Creds in Files／Cloud Secrets Mgmt Stores")],
  ], [1.7, 5.0, 2.7, 2.9], 0.55);
  s.addText("註：Technique 對應為依 Accenture／微軟報告步驟之分析判斷（Accenture 報告含 ATT&CK 對應，本頁為摘要）。", { x: 0.5, y: 6.7, w: 12, h: 0.3, fontFace: F, fontSize: 10, color: C.mute });
}
{
  const s = base("戰術情資：MITRE ATT&CK TTP 對應（2/2）", "戰術｜SOC 主管", C.green);
  table(s, [
    [th("事件"), th("攻擊步驟"), th("Technique ID"), th("名稱")],
    [td("PolinRider"), td("竄改 GitHub 儲存庫，植入 58 行 Python 載入器"), td("T1195.002"), td("Compromise Software Supply Chain")],
    [td("PolinRider"), td("開發者啟動程式或執行 pytest 時觸發"), td("T1059.006／T1204.002"), td("Python／User Execution")],
    [td("PolinRider"), td("查詢以太坊錢包交易，取回 calldata 還原 JS"), td("T1102.001／T1027"), td("Dead Drop Resolver／Obfuscated Files")],
    [td("PolinRider"), td("交由 Node.js 執行，連線 C2 下載後續碼"), td("T1059.007／T1071.001"), td("JavaScript／Web Protocols")],
    [td("SYS010"), td("Meta 廣告誘導下載免費動態桌布軟體"), td("T1583.008／T1204.002"), td("Malvertising／User Execution")],
    [td("SYS010"), td("Electron 應用載入惡意碼（資源完整性未驗證）"), td("T1218.015"), td("Electron Applications")],
    [td("SYS010"), td("濫用瀏覽器雲端管理強制安裝擴充套件"), td("T1176.001"), td("Browser Extensions")],
    [td("SYS010"), td("讀取 Gmail／Outlook，刪除安全警示信"), td("T1114.002／T1070.008"), td("Remote Email Collection／Clear Mailbox Data")],
    [td("NuGet 假求職"), td("假測驗專案引入惡意 NuGet 套件，建置時執行"), td("T1566.003／T1195.002／T1127.001"), td("Spearphishing via Service／Supply Chain／MSBuild")],
    [td("NuGet 假求職"), td("竊取 Chrome 資料，GitHub 上傳，Telegram 回報"), td("T1555.003／T1567.001／T1102"), td("Web Browsers Creds／Exfil to Code Repo／Web Service")],
  ], [1.7, 4.8, 2.9, 2.9], 0.55);
  s.addText("註：Technique 對應為依各報告描述之分析判斷，非原廠正式標註。", { x: 0.5, y: 6.75, w: 12, h: 0.3, fontFace: F, fontSize: 10, color: C.mute });
}

// ---------- 操作情資 ----------
{
  const s = base("操作情資：攻擊時間軸", "操作｜IR 團隊", C.red);
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 3.7, w: 11.8, h: 0.06, fill: { color: C.panel2 } });
  const t = [
    ["7 月", "NuGet 假求職活動起點；ARTEX 發布於 GitHub", C.cyan],
    ["9/04", "PolinRider 首個 C2 心跳（166.88.134.75）", C.red],
    ["10/16", "SYS010 惡意廣告首度被發現", C.accent],
    ["11/08–15", "MiCollab 攻擊者基礎設施啟用；11/15 利用漏洞", C.red],
    ["11/16", "Mitel 發布修補（利用早 1 天）", C.green],
    ["11/24–25", "SafeDep 揭露 PolinRider；CISA KEV 新增 10 個", C.cyan],
  ];
  t.forEach((e, i) => {
    const x = 0.8 + i * 2.1, up = i % 2 === 0;
    s.addShape(pres.shapes.OVAL, { x: x + 0.45, y: 3.55, w: 0.35, h: 0.35, fill: { color: e[2] } });
    s.addText(e[0], { x: x - 0.1, y: up ? 2.9 : 4.1, w: 1.5, h: 0.4, fontFace: F, fontSize: 16, bold: true, color: e[2], align: "center" });
    s.addText(e[1], { x: x - 0.4, y: up ? 1.5 : 4.5, w: 2.1, h: 1.4, fontFace: F, fontSize: 11, color: C.text, align: "center", valign: up ? "bottom" : "top" });
  });
  s.addText("IR 提示：MiCollab 請回溯 11/6 起對 204.76.203.204／.216 的 HTTPS 連線，不可僅憑「已修補」排除入侵。", { x: 0.5, y: 6.4, w: 12, h: 0.4, fontFace: F, fontSize: 12, color: C.accent });
}
{
  const s = base("操作情資：攻擊鏈拆解 — Mitel MiCollab", "操作｜IR 團隊", C.red);
  const steps = [
    ["1 初始入侵（T+0）", "利用 MiCollab 多個漏洞（CVE-2026-133275／133303／133311／133323／133324）"],
    ["2 Webshell（T+12 分）", "首次請求至執行第一個命令僅 12 分鐘"],
    ["3 提權（T+30 分）", "取得 MiCollab 伺服器 root 權限"],
    ["4 進入 AD（T+32 分）", "利用 LDAP 連接器儲存的憑證登入網域控制站，Kerberoasting 取得服務帳號"],
    ["5 橫向（約 T+20 小時）", "搜刮分享區明文密碼，入侵備份伺服器與企業資料庫"],
    ["6 外傳", "自製 Java 工具匯出資料，經 HTTPS 傳至 204.76.203.204；AI API 流量與攻擊請求同秒出現"],
  ];
  steps.forEach((e, i) => {
    const x = 0.5 + (i % 3) * 4.15, y = 1.4 + Math.floor(i / 3) * 2.4;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.8, h: 2.1, fill: { color: C.panel }, rectRadius: 0.1, line: { color: C.red, width: 1.5 } });
    s.addText(e[0], { x: x + 0.2, y: y + 0.15, w: 3.4, h: 0.6, fontFace: F, fontSize: 16, bold: true, color: C.red });
    s.addText(e[1], { x: x + 0.2, y: y + 0.8, w: 3.4, h: 1.2, fontFace: F, fontSize: 12, color: C.text, valign: "top" });
  });
  s.addText("應變建議：確認已套用 MISA-2026-0012；檢查 Webshell、LDAP 連接器帳號異常登入、Kerberoasting 事件（4769）；封鎖下頁 IP。", { x: 0.5, y: 6.3, w: 12.3, h: 0.6, fontFace: F, fontSize: 12, color: C.accent });
}
{
  const s = base("操作情資：攻擊鏈拆解 — PolinRider／SYS010／NuGet", "操作｜IR 團隊", C.red);
  const chain = (y, title, arr, col) => {
    s.addText(title, { x: 0.5, y, w: 12, h: 0.4, fontFace: F, fontSize: 15, bold: true, color: col });
    arr.forEach((a, i) => {
      const x = 0.5 + i * 3.1;
      s.addShape(pres.shapes.RECTANGLE, { x, y: y + 0.45, w: 2.8, h: 1.1, fill: { color: C.panel }, line: { color: col, width: 1 } });
      s.addText(a, { x: x + 0.1, y: y + 0.45, w: 2.6, h: 1.1, fontFace: F, fontSize: 11, color: C.text, align: "center", valign: "middle" });
      if (i < arr.length - 1) s.addText("▶", { x: x + 2.8, y: y + 0.75, w: 0.3, h: 0.5, fontFace: F, fontSize: 14, color: col, align: "center" });
    });
  };
  chain(1.15, "PolinRider（北韓）", ["篡改 GitHub 專案（session.py、conftest.py 等）", "開發者啟動程式／pytest 觸發 58 行載入器", "Ethplorer＋RPC 讀取錢包 calldata 還原 JS", "Node.js 執行，連 C2 取後續碼"], C.red);
  chain(2.95, "SYS010（Bitdefender）", ["Meta 廣告→假動態桌布軟體", "Electron 載入器；篩選受害者", "企業管理功能強制安裝擴充套件", "竊 Cookie、郵件、Graph API 企業帳號資料"], C.accent);
  chain(4.75, "假求職測驗（Socket）", ["假 WinUI 3 測驗專案要求用 VS 建置", "惡意 NuGet 套件（FileButton）執行", "GitHub 作 C2，竊 Chrome 資料", "Telegram 回報執行狀態"], C.cyan);
  s.addText("偵測重點：Python 啟動檔對以太坊 API 的連線；非預期的瀏覽器強制安裝擴充套件；專案引入未知 NuGet 套件。", { x: 0.5, y: 6.55, w: 12.3, h: 0.4, fontFace: F, fontSize: 12, color: C.accent });
}

// ---------- 技術情資 ----------
{
  const s = base("技術情資：IoC 彙整（IP、基礎設施）", "技術｜SOC 分析師", C.accent);
  const rows = [[th("類型"), th("指標（已去敏 defang）"), th("說明"), th("來源")]];
  rows.push([td("IPv4"), td("204.76.203[.]204\n204.76.203[.]216", mono), td("MiCollab 攻擊者伺服器（HTTPS 外傳、同一 TLS 憑證）"), td("Accenture")]);
  rows.push([td("IPv4"), td("166.88.134[.]75\n103.179.143[.]219\n23.27.13[.]72\n95.135.181[.]151\n95.135.181[.]84", mono), td("PolinRider 5 台 C2（9/4–11/24 依序啟用）"), td("SafeDep")]);
  rows.push([td("IPv4"), td("172.86.119[.]233", mono), td("假求職 NuGet 活動 VPS（2026/8/29 解析）"), td("Socket")]);
  rows.push([td("Domain"), td("204-76-203-204[.]sslip[.]io\nfreeware-peter-desktop-parker[.]trycloudflare[.]com\ncloudservicebase[.]ddns[.]net", mono), td("MiCollab 憑證名稱／Cloudflare quick tunnel／NuGet 活動 C2 域名"), td("Accenture／Socket")]);
  rows.push([td("URL 路徑"), td("hxxps://204[.]76[.]203[.]204/bkup/\nhxxps://204[.]76[.]203[.]204/bkdl/", mono), td("資料上傳與工具下載路徑"), td("Accenture")]);
  table(s, rows, [1.4, 5.3, 4.0, 1.6], [0.4, 0.8, 1.5, 0.8, 1.2, 0.8], 1.1);
  s.addText("已排除：api.ipify.org、ifconfig.me、repo1.maven.org、api.ethplorer.io、eth.blockscout.com、ethereum.publicnode.com 等被濫用的合法服務；ithome.com.tw 等新聞站。", { x: 0.5, y: 6.65, w: 12.3, h: 0.35, fontFace: F, fontSize: 9, color: C.mute });
}
{
  const s = base("技術情資：SYS010 域名與擴充套件（Bitdefender）", "技術｜SOC 分析師", C.accent);
  table(s, [
    [th("類型"), th("指標"), th("說明")],
    [td("惡意軟體託管／廣告"), td("wallpapersengine[.]com, wallpapers[.]top, gover[.]top, upfiles[.]top, 4kwallpapers[.]top, wallpaper-engine[.]pro, pcsofts[.]site, best-pc-softs[.]top, scontent[.]storys[.]top, content[.]document-hub[.]top, static[.]docs-helper[.]top", mono), td("下載與誘餌基礎設施")],
    [td("C2（PHP 載入器）"), td("shashen[.]top, okara[.]top, pitanie[.]top, volosy[.]top, geliang[.]top, sybase[.]top, avela[.]top, bmap[.]top, keshen[.]top, grosir[.]top", mono), td("載入器 C2")],
    [td("C2（安裝／MDM）"), td("rarer[.]top, svc[.]workplace-local[.]com, schools-account[.]com", mono), td("安裝模組與裝置管理")],
    [td("C2（擴充套件）"), td("lelebag[.]com, porugo[.]com, openmagic[.]net, esora[.]top, merio[.]top, dnow[.]top", mono), td("竊資回傳")],
    [td("擴充套件 ID"), td("Chrome ikpkhjechdnnfjedponpfmigmgcjgabi（Docs Helper 1.0.25）\nEdge pmhmgkohdaacioooendcjcibkefifjja\nFirefox {8819e3bb-599d-4c03-a958-402237346b01}", mono), td("惡意擴充套件")],
  ], [2.0, 7.6, 2.7], [0.4, 1.2, 1.0, 0.7, 0.8, 1.2], 1.1);
}
{
  const s = base("技術情資：雜湊值與錢包地址", "技術｜SOC 分析師", C.accent);
  table(s, [
    [th("類型"), th("指標"), th("說明")],
    [td("SHA-256"), td("419F95A427116725E8EB691A53AFACAF71CA023139B3F78D51EDF66D332B5EC9\n3D155FB874CBEF9BF44CFF125520A437E791E6FAF33EFB9F5937097A99F6D31E\nA1E3C512E1B8036D3C2FD2CC7BBEFAD7B2919000BE169DB110F1E32E8A085201", { fontFace: "Consolas", fontSize: 8 }), td("SYS010：Wallpaper_Engine.zip ×2／Live_Wallpapers.zip")],
    [td("SHA-256"), td("92686BAC718B5853BC26ABEAFE3BD0D5A542060C94A8715E76DC1A62834F6691\n5f5f2d9a34e03dc59530173a1315c344dc690acee3cd7a65c3ff72da65ca68a9", { fontFace: "Consolas", fontSize: 8 }), td("SYS010：docs-helper-1.0.25.crx／document-hub-2.1.20.xpi")],
    [td("SHA-256"), td("45f1e5c405d1253b0014a17619581d31e1b94fdca8733519d84b9795a460f53a\nadf94e02b0dea9efbf0c02c522fd39d7b833adc41067e747c3eb0843e36a1f91\n623daf99f3bba7ac590025b46d7d7e3fc8d8917629548d3c6e28cfb5aa1b6328", { fontFace: "Consolas", fontSize: 8 }), td("PolinRider：載入器（LF／CRLF）與以太坊上的 JS 階段")],
    [td("SHA-256"), td("ccf299e23471cd79b2f40f91ee6f48293893e6c626ef84b10ef0b3ba86a89770（winui.button.1.0.0.nupkg）\n9e58baccd25b009b80f093bbcaf007b1ca3ac763c9826e05e1352e64264d0d42（WinUI.Button.dll）\nd0a78aec3dd8dbce2e3fb0412b666a602fc0a71a800e24b99d735581795e11dc（VS_Builder.MSBuildAnalyzer）", { fontFace: "Consolas", fontSize: 8 }), td("Socket：惡意 NuGet 套件與 DLL（節錄，完整見原報告）")],
    [td("TLS／JA3S"), td("df2184dda5ca97d0c8589640ac1eb9392dfab8cc990f51949099ce757f47397f（憑證 SHA-256）\nJA3S 475c9302dc42b2751db9edcac3b74891（輔助，誤報多）", { fontFace: "Consolas", fontSize: 8 }), td("MiCollab 攻擊者伺服器憑證")],
    [td("Ethereum"), td("0x3b1574417524c11a7403c4b232CAcBb320CceBC6\n0xa56f613D8E5339F799B38E2b2c4B2D07f811e019\n0x1eEf0849EDa15d87f64e51C73C8442Cf3c8bCEF3\n0x6e82b409a357be8d8e88e7d4fcb588ded3de104f（資金來源）", { fontFace: "Consolas", fontSize: 8 }), td("PolinRider 死投遞錢包")],
  ], [1.3, 8.0, 3.0], [0.4, 0.85, 0.65, 0.85, 1.0, 0.75, 0.95], 1.1);
  s.addText("SHA-1／MD5：本週來源報告未提供檔案雜湊（SafeDep 之 SHA-1 為 git blob ID，未列入）。", { x: 0.5, y: 6.7, w: 12, h: 0.3, fontFace: F, fontSize: 9, color: C.mute });
}
{
  const s = base("技術情資：CVE 與惡意軟體／工具名稱", "技術｜SOC 分析師", C.accent);
  table(s, [
    [th("CVE"), th("產品／影響"), th("狀態")],
    [td("CVE-2026-133275／133303／133311／133323／133324"), td("Mitel MiCollab 漏洞組合（iThome 引述 Accenture），可植入 Webshell 並提權"), td("修補前遭利用；CISA KEV（11/25）")],
    [td("CVE-2024-41713／CVE-2024-55550"), td("MiCollab 舊漏洞，先前已列 KEV（Accenture 引述）"), td("歷史關聯")],
    [td("CVE-2026-44747（誘餌檔名）"), td("Socket 報告中 C2 路徑 CVE-2026-44747_patch.dat，為偽裝修補檔，非真實漏洞利用"), td("僅作偽裝名稱")],
  ], [3.6, 5.6, 3.1], 0.65);
  s.addText("惡意軟體／活動／工具名稱", { x: 0.5, y: 4.2, w: 6, h: 0.4, fontFace: F, fontSize: 15, bold: true, color: C.accent });
  const tags = ["ARTEX（含 AntiFox 衍生）", "PolinRider", "SYS010／SYS01", "Docs Helper／Document Hub", "WeapF", "WinUI.Button", "VS_Builder.MSBuildAnalyzer", "Crypto Wallet Analyzer"];
  tags.forEach((g, i) => {
    const x = 0.5 + (i % 4) * 3.1, y = 4.75 + Math.floor(i / 4) * 0.8;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.9, h: 0.6, fill: { color: C.panel2 }, rectRadius: 0.15 });
    s.addText(g, { x, y, w: 2.9, h: 0.6, fontFace: F, fontSize: 11, color: C.text, align: "center", valign: "middle" });
  });
}

// ---------- 結語 ----------
{
  const s = base("優先行動清單", "ACTION ITEMS", C.accent);
  const items = [
    ["立即（24h）", "MiCollab 確認修補並回溯入侵；封鎖 204.76.203.204／.216 與 PolinRider 5 個 C2 IP；搜尋瀏覽器強制安裝的惡意擴充套件", C.red],
    ["本週", "盤點內部 GitHub 專案是否含 PolinRider 載入器；檢查 NuGet 來源與 Azure Key Vault 存取；憑證輪替", C.accent],
    ["持續", "縮短對外系統修補 SLA（24 小時）；限制瀏覽器企業管理與擴充套件；追蹤 ARTEX 與 CISA KEV 更新", C.cyan],
  ];
  items.forEach((e, i) => {
    const y = 1.5 + i * 1.7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 12.3, h: 1.4, fill: { color: C.panel }, rectRadius: 0.1 });
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.35, w: 0.7, h: 0.7, fill: { color: e[2] } });
    s.addText(String(i + 1), { x: 0.8, y: y + 0.35, w: 0.7, h: 0.7, fontFace: F, fontSize: 20, bold: true, color: C.bg, align: "center", valign: "middle" });
    s.addText(e[0], { x: 1.8, y: y + 0.1, w: 3, h: 0.5, fontFace: F, fontSize: 17, bold: true, color: e[2] });
    s.addText(e[1], { x: 1.8, y: y + 0.6, w: 10.7, h: 0.7, fontFace: F, fontSize: 13, color: C.text });
  });
}

pres.writeFile({ fileName: "threat_intel_report_202611.pptx" }).then((f) => console.log("written", f));
