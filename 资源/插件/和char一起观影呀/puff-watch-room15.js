const DB_NAME = "puff_watch_room_videos";
const STORE = "videos";
const LIB_KEY = "watchroom.library";
const STATE_KEY = "watchroom.state";
const ACTIVE_KEY = "watchroom.activeSession";
const CHAT_KEY = "watchroom.roomChats";
const HISTORY_KEY = "watchroom.history";
const LAST_ITEM_KEY = "watchroom.lastItem";
const PARTNER_KEY = "watchroom.partnerKey";
const PARTNER_MULTI_KEY = "watchroom.partnerMulti";
const MASK_KEY = "watchroom.maskId";
const MASK_NAMES_KEY = "watchroom.maskNames";
const INVITED_KEY = "watchroom.invited";
const LEFT_KEY = "watchroom.leftSet";
const RATE_KEY = "watchroom.rate";
const WB_SELECTED_KEY = "watchroom.wbSelected";
const WB_CAPTURED_KEY = "watchroom.wbCapturedV2";
const MANUAL_WB_KEY = "watchroom.manualWb";

let memoryVideos = new Map();
let dbPromise = null;

function uid() { return "v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9); }
function fmt(sec) {
  sec = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(sec / 60), s = sec % 60, h = Math.floor(m / 60);
  return h ? h + ":" + String(m % 60).padStart(2, "0") + ":" + String(s).padStart(2, "0")
           : String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function cleanTitle(name) {
  const base = String(name || "").replace(/\.[^.]+$/, "").trim();
  if (!base) return "未命名视频";
  if (/^(lv_0_|VID_|mmexport|wx_camera_|video_)/i.test(base)) {
    const m = base.match(/(20\d{6}|20\d{2}[01]\d[0-3]\d)/);
    if (m && m[1].length === 8) return "相册视频 " + m[1].slice(4, 6) + "-" + m[1].slice(6, 8);
    return "相册视频";
  }
  return base;
}
function naturalCompare(a, b) {
  try { return new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }).compare(a, b); }
  catch (e) { return String(a).localeCompare(String(b)); }
}
function hashHue(str) {
  let h = 0; str = String(str || "");
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
  return h;
}
function kvGet(ctx, key, fb) {
  try {
    const v = ctx.kit.kv.get(key);
    if (v == null) return fb;
    if (typeof v === "string") { try { return JSON.parse(v); } catch (e) { return fb; } }
    return v;
  } catch (e) { return fb; }
}
function kvSet(ctx, key, val) { try { ctx.kit.kv.set(key, val); } catch (e) {} }
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
function safeOn(el, fn) { try { if (el) el.onclick = fn; } catch (e) {} }

function cnToNum(str) {
  const s = String(str || "").trim();
  if (!s) return NaN;
  if (/^\d+(\.\d+)?$/.test(s)) return Number(s);
  if (s === "半") return 0.5;
  const map = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (s.indexOf("十") >= 0) {
    const parts = s.split("十");
    const a = parts[0] ? map[parts[0]] : 1;
    const b = parts[1] ? map[parts[1]] : 0;
    if (a == null || b == null) return NaN;
    return a * 10 + b;
  }
  let n = 0;
  for (const ch of s) {
    if (ch === "点") break;
    if (map[ch] == null) return NaN;
    n = n * 10 + map[ch];
  }
  return n;
}

function isPlotRelated(text) {
  const s = String(text || "");
  if (!s.trim()) return false;
  return /剧情|演到|画面|字幕|这段|这里|刚才|谁|为什么|接下来|在播|看到|视频|电影|电视剧|剧集|第[一二三四五六七八九十\d]+集|好看|笑死|吓人|男主|女主|演员|反派|结局|看得到|看不清|讲了什么|暂停|快进|快退|往后拉|往前拉|倒回|拉进度|拉到|跳到|倍速|怎么样|喜欢吗|电视剧/i.test(s);
}
function isCoaxText(text) {
  return /回来|别走|哄|一起看|对不起|我错了|别生气|快回来|回来吧/i.test(String(text || ""));
}
function looksTruncated(txt) {
  const s = String(txt || "").trim();
  if (!s) return false;
  if (/[，,、：:；;“"‘'（(【\[—\-]$/.test(s)) return true;
  if (/(看着就|然后|但是|所以|因为|而且|不过|就是|可是|觉得|感觉|打算|准备|正在|一边)$/.test(s)) return true;
  if (s.length >= 6 && !/[。！？!?…~”"’'）)】\]]$/.test(s)) {
    if (/(看着|觉得|感觉|想着|准备|打算|因为|所以|但是|不过|而且|然后|就是|可是)$/.test(s)) return true;
  }
  return false;
}
function getMaskIdFromSession(sid) {
  const parts = String(sid || "").split(":");
  return parts.length >= 2 && parts[0] ? parts[0] : "";
}
function stripOurInjectedBlocks(text) {
  let s = String(text || "");
  s = s.replace(/\n{0,2}【连麦影视房 · 当前播放状态】[\s\S]*?(?=\n{2,}【|$)/g, "");
  s = s.replace(/\n{0,2}【已选择的Puff世界书】[\s\S]*?(?=\n{2,}【|$)/g, "");
  s = s.replace(/\n{0,2}【手动添加世界书】[\s\S]*?(?=\n{2,}【|$)/g, "");
  s = s.replace(/\n{0,2}【线上观影记忆（之后聊天问起要答得出来）】[\s\S]*?(?=\n{2,}【|$)/g, "");
  return s.trim();
}
function makeCleanBookTitle(rawTitle, idx) {
  let s = String(rawTitle || "");
  s = s.replace(/^[【\[\(（\s]+/, "").replace(/[】\]\)）\s]+$/, "").trim();
  s = s.replace(/^记忆[:：]?/, "").trim();
  if (!s || /^(以下是|记忆以下|以下是你|你记得的|自然地)/.test(s)) return "对话设定/记忆 " + (idx + 1);
  if (/【记忆】/.test(s)) return "对话设定/记忆 " + (idx + 1);
  if (s.length > 18) s = s.slice(0, 18) + "…";
  return s || ("对话设定/记忆 " + (idx + 1));
}

function makeTitleCover(title, category, doc) {
  try {
    const d = doc || document;
    const c = d.createElement("canvas");
    c.width = 600; c.height = 850;
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = "rgba(0,0,0,.08)"; g.lineWidth = 4; g.strokeRect(12, 12, c.width - 24, c.height - 24);
    const t = String(title || "未命名");
    g.fillStyle = "#16181d"; g.textAlign = "center"; g.textBaseline = "middle";
    let fs = 64;
    if (t.length > 4) fs = 54;
    if (t.length > 7) fs = 44;
    if (t.length > 12) fs = 34;
    g.font = "900 " + fs + "px system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
    const maxW = c.width - 96, lines = []; let cur = "";
    for (const ch of t) {
      if (g.measureText(cur + ch).width > maxW && cur) { lines.push(cur); cur = ch; } else cur += ch;
    }
    if (cur) lines.push(cur);
    const lineH = fs * 1.35, startY = c.height / 2 - (lines.length - 1) * lineH / 2;
    lines.forEach((ln, i) => g.fillText(ln, c.width / 2, startY + i * lineH));
    if (category) {
      g.font = "600 24px system-ui,sans-serif"; g.fillStyle = "#8a8f98";
      g.fillText(String(category), c.width / 2, c.height - 70);
    }
    return c.toDataURL("image/jpeg", 0.9);
  } catch (e) { return ""; }
}

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise(resolve => {
    try {
      if (!globalThis.indexedDB) return resolve(null);
      const req = globalThis.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
  return dbPromise;
}
async function idbPut(rec) {
  const db = await openDB();
  if (!db) { memoryVideos.set(rec.id, rec); return; }
  await new Promise((res, rej) => {
    try {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(rec);
      tx.oncomplete = res; tx.onerror = () => rej(tx.error);
    } catch (e) { rej(e); }
  });
}
async function idbGet(id) {
  const db = await openDB();
  if (!db) return memoryVideos.get(id) || null;
  return new Promise(res => {
    try {
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).get(id);
      req.onsuccess = () => res(req.result || null);
      req.onerror = () => res(null);
    } catch (e) { res(null); }
  });
}
async function idbDel(id) {
  const db = await openDB();
  if (!db) { memoryVideos.delete(id); return; }
  await new Promise(res => {
    try {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = res; tx.onerror = () => res();
    } catch (e) { res(); }
  });
}
function getDuration(file, doc) {
  return new Promise(resolve => {
    try {
      const v = (doc || document).createElement("video");
      v.preload = "metadata";
      const url = URL.createObjectURL(file);
      v.onloadedmetadata = () => { const d = isFinite(v.duration) ? v.duration : 0; try { URL.revokeObjectURL(url); } catch (e) {} resolve(d); };
      v.onerror = () => { try { URL.revokeObjectURL(url); } catch (e) {} resolve(0); };
      v.src = url;
    } catch (e) { resolve(0); }
  });
}
function readLibrary(ctx) {
  const arr = kvGet(ctx, LIB_KEY, []);
  if (!Array.isArray(arr)) return [];
  return arr.filter(x => x && typeof x === "object").map(it => {
    if (!Array.isArray(it.episodes)) it.episodes = [];
    if (!it.category) it.category = it.episodes.length > 1 ? "剧集" : "电影";
    if (!it.owner) it.owner = "我";
    return it;
  });
}
function saveLibrary(ctx, arr) { kvSet(ctx, LIB_KEY, arr); }
function readChats(ctx) { const o = kvGet(ctx, CHAT_KEY, {}); return o && typeof o === "object" ? o : {}; }
function saveChats(ctx, o) { kvSet(ctx, CHAT_KEY, o); }
function readHistory(ctx) { const a = kvGet(ctx, HISTORY_KEY, []); return Array.isArray(a) ? a : []; }
function saveHistory(ctx, a) { kvSet(ctx, HISTORY_KEY, a.slice(0, 60)); }

export default {
  manifest: {
    id: "puff-watch-room",
    name: "连麦影视房",
    engine: "puff",
    apiVersion: 1,
    version: "15.1.0",
    author: "Puff",
    description: "修复复制失败（插件内复制框/execCommand兜底）、公开视频直链跨用户观看、按面具世界书与记忆、续播、人设聊天",
    permissions: ["文件选择", "本地存储", "模型直连"],
    settings: [
      { key: "autoInject", label: "把当前播放状态与观影记忆注入聊天提示词", type: "boolean", default: true },
      { key: "autoComment", label: "自动连播切集时角色主动说一句", type: "boolean", default: false },
      { key: "proactiveSpeak", label: "观影时角色主动开口评论（约25秒一次）", type: "boolean", default: false },
      { key: "multiWatch", label: "允许多人一起看（关闭=仅1位最稳；开启最多2位）", type: "boolean", default: false },
      { key: "charTone", label: "角色观影语气", type: "text", default: "严格按角色人设说话，不要官方僵硬：毒舌就毒舌，话少就字少，温柔就体贴。" },
      { key: "visionInject", label: "把当前帧+字幕条注入主聊天（需视觉模型）", type: "boolean", default: true },
      { key: "autoLiveGrab", label: "播放时实时自动抓帧与底部字幕条", type: "boolean", default: true },
      { key: "autoOcrSubtitle", label: "自动裁剪底部硬字幕条", type: "boolean", default: true },
      { key: "ocrEndpoint", label: "可选OCR接口地址", type: "text", default: "" },
      { key: "worldbookMain", label: "选中的世界书也注入主聊天提示词", type: "boolean", default: true }
    ],
    app: { name: "连麦影视房", letter: "影" }
  },

  setup(ctx) {
    let activeSessionId = "";

    try {
      ctx.ui.css(`
        .pw-root{min-height:100vh;box-sizing:border-box;background:#f5f3ef;color:#1c1b19;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;padding-bottom:72px;position:relative}
        .pw-topbar{display:flex;align-items:center;justify-content:space-between;padding:calc(6px + env(safe-area-inset-top,0px)) 14px 6px;background:linear-gradient(180deg,#f7f5f1 60%,rgba(247,245,241,0))}
        .pw-topbar .title{font-size:20px;font-weight:900}
        .pw-topbar .sub{font-size:11px;color:#888}
        .pw-topbar-right{display:flex;gap:8px;align-items:center}
        .pw-icon-btn{width:38px;height:38px;border-radius:12px;border:0;background:#2b2825;color:#fff;font-size:17px;display:flex;align-items:center;justify-content:center;pointer-events:auto;touch-action:manipulation}
        .pw-page{padding:6px 14px 10px}
        .pw-mask-row{display:flex;align-items:center;gap:8px;padding:2px 0 8px}
        .pw-mask-bar{display:flex;gap:8px;overflow-x:auto;padding:2px 0;scrollbar-width:none;flex:1}
        .pw-mask-bar::-webkit-scrollbar{display:none}
        .pw-mask-chip{flex:0 0 auto;border:1px solid rgba(0,0,0,.12);background:#fff;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:800;color:#444;touch-action:manipulation}
        .pw-mask-chip.active{background:#2b2825;color:#fff;border-color:#2b2825}
        .pw-mask-rename{flex:0 0 auto;border:1px solid rgba(0,0,0,.12);background:#f0ece5;border-radius:999px;padding:7px 11px;font-size:11px;font-weight:800;color:#555;touch-action:manipulation}
        .pw-partner-title{display:flex;align-items:flex-end;justify-content:space-between;margin:6px 0 10px}
        .pw-partner-title h2{margin:0;font-size:24px;font-weight:900}
        .pw-partner-title span{font-size:12px;color:#8b857e}
        .pw-hero-partner{background:linear-gradient(135deg,#3a3734,#211f1d);color:#fff;border-radius:20px;padding:16px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 12px 28px rgba(25,22,18,.22);margin-bottom:12px}
        .pw-hero-partner h3{margin:0 0 4px;font-size:20px;font-weight:900}
        .pw-hero-partner p{margin:0 0 12px;font-size:12px;opacity:.78}
        .pw-hero-avatar{width:88px;height:88px;border-radius:50%;overflow:hidden;border:3px solid rgba(255,255,255,.45);background:#777;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;flex:0 0 auto}
        .pw-hero-avatar img{width:100%;height:100%;object-fit:cover}
        .pw-enter-btn{border:0;border-radius:12px;padding:10px 16px;background:#fff;color:#1d1b19;font-weight:900;font-size:13px;touch-action:manipulation}
        .pw-partner-row{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 12px;scrollbar-width:none}
        .pw-partner-row::-webkit-scrollbar{display:none}
        .pw-partner{flex:0 0 66px;text-align:center;cursor:pointer;position:relative}
        .pw-partner .ava{width:56px;height:56px;border-radius:50%;overflow:hidden;margin:0 auto 4px;background:#ddd;border:2px solid transparent;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#333}
        .pw-partner.active .ava{border-color:#c14924;box-shadow:0 0 0 3px rgba(193,73,36,.2)}
        .pw-partner .check{position:absolute;right:4px;top:0;background:#c14924;color:#fff;width:18px;height:18px;border-radius:50%;font-size:11px;display:flex;align-items:center;justify-content:center;font-weight:900}
        .pw-partner .ava img{width:100%;height:100%;object-fit:cover}
        .pw-partner .nm{font-size:11px;color:#4a4641;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .pw-note{text-align:center;font-size:11px;color:#999;margin:2px 0 14px;line-height:1.45}
        .pw-section-title{font-size:15px;font-weight:900;margin:10px 0 8px}
        .pw-recent-card{background:#fff;border-radius:16px;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 14px rgba(0,0,0,.05)}
        .pw-recent-thumb{width:54px;height:54px;border-radius:12px;background:#fff;border:1px solid rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#222;overflow:hidden;flex:0 0 auto;padding:3px;text-align:center;box-sizing:border-box}
        .pw-recent-thumb img{width:100%;height:100%;object-fit:cover}
        .pw-recent-card b{display:block;font-size:13px}
        .pw-recent-card span{font-size:11px;color:#888}
        .pw-bottom-tabs{position:fixed;left:0;right:0;bottom:0;z-index:45;background:rgba(250,248,244,.98);backdrop-filter:blur(8px);border-top:1px solid rgba(0,0,0,.06);display:flex;justify-content:space-around;padding:6px 0 calc(6px + env(safe-area-inset-bottom,0px))}
        .pw-bottom-tab{border:0;background:transparent;font-size:11px;color:#8b857e;display:flex;flex-direction:column;align-items:center;gap:2px;font-weight:700;padding:6px 12px;touch-action:manipulation}
        .pw-bottom-tab.active{color:#c14924}
        .pw-search{display:flex;align-items:center;gap:6px;background:#fff;border-radius:999px;padding:8px 12px;box-shadow:0 2px 8px rgba(0,0,0,.05);margin-bottom:10px}
        .pw-search input{flex:1;border:0;outline:0;background:transparent;font-size:13px;min-width:0}
        .pw-tabs{display:flex;gap:14px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}
        .pw-tabs::-webkit-scrollbar{display:none}
        .pw-tab{border:0;background:transparent;font-size:13px;font-weight:700;color:#7c766f;white-space:nowrap;touch-action:manipulation}
        .pw-tab.active{color:#c14924;font-size:14px}
        .pw-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:4px 0 12px}
        .pw-card{cursor:pointer;min-width:0;position:relative}
        .pw-poster{position:relative;width:100%;aspect-ratio:2/2.85;border-radius:10px;overflow:hidden;background:#fff;border:1px solid rgba(0,0,0,.07)}
        .pw-poster img{width:100%;height:100%;object-fit:cover;display:block}
        .pw-poster-fallback{width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#fff;color:#16181d;font-weight:900;font-size:18px;padding:10px;text-align:center;box-sizing:border-box;line-height:1.35}
        .pw-badge-tl{position:absolute;top:0;left:0;background:#c62828;color:#fff;font-size:9px;font-weight:700;padding:2px 5px;border-bottom-right-radius:6px}
        .pw-badge-tr{position:absolute;top:5px;right:5px;background:rgba(255,255,255,.92);color:#1f2328;font-size:9px;font-weight:800;padding:1px 4px;border-radius:4px}
        .pw-badge-tr.pub{background:#2e7d32;color:#fff}
        .pw-badge-tr.gold{background:#ffd43b;color:#332600}
        .pw-card-title{font-size:12px;font-weight:800;margin-top:5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        .pw-card-sub{font-size:10px;color:#7a8088;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .pw-owner-actions{display:flex;gap:4px;margin-top:5px}
        .pw-mini-btn{border:0;border-radius:999px;padding:4px 9px;font-size:10px;font-weight:800;background:#eee;color:#333;touch-action:manipulation}
        .pw-mini-btn.red{background:rgba(198,40,40,.86);color:#fff}
        .pw-mini-btn.blue{background:rgba(25,118,210,.86);color:#fff}
        .pw-mini-btn.green{background:rgba(35,122,59,.86);color:#fff}
        .pw-btn{border:0;border-radius:999px;padding:8px 13px;background:#eceae5;color:#1c1b19;font:inherit;font-size:12px;font-weight:800;touch-action:manipulation}
        .pw-btn.primary{background:#222;color:#fff}
        .pw-btn.red{background:#d32f2f;color:#fff}
        .pw-btn.green{background:#237a3b;color:#fff}
        .pw-btn.small{padding:6px 10px;font-size:11px}
        .pw-empty{background:#fff;border-radius:16px;padding:20px 14px;text-align:center;color:#777;font-size:13px}
        .pw-modal-host{position:fixed;inset:0;z-index:88000;pointer-events:auto}
        .pw-overlay{position:fixed;inset:0;z-index:88001;background:rgba(10,12,16,.76);display:flex;flex-direction:column;justify-content:flex-end}
        .pw-sheet{background:#fff;border-radius:18px 18px 0 0;max-height:92vh;overflow-y:auto;padding:14px 14px calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box;position:relative;z-index:88002}
        .pw-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
        .pw-sheet-title{font-size:16px;font-weight:900;flex:1}
        .pw-head-back{border:0;background:#eee9e1;color:#222;font-size:12px;font-weight:800;padding:7px 11px;border-radius:999px;touch-action:manipulation}
        .pw-close-x{border:0;background:rgba(0,0,0,.08);width:34px;height:34px;border-radius:50%;font-size:17px;touch-action:manipulation}
        .pw-field{margin:9px 0}
        .pw-field label{display:block;font-size:12px;color:#666;margin-bottom:4px;font-weight:700}
        .pw-input,.pw-select,.pw-textarea{width:100%;box-sizing:border-box;border:1px solid rgba(0,0,0,.12);border-radius:10px;padding:10px 11px;background:#fafafa;color:#16181d;font:inherit;font-size:13px}
        .pw-textarea{min-height:90px}
        .pw-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
        .pw-small{font-size:11px;color:#666;margin:3px 0;line-height:1.45}
        .pw-ep-edit-row{display:flex;align-items:center;gap:6px;margin:6px 0;padding:6px;border:1px solid rgba(0,0,0,.08);border-radius:10px;flex-wrap:wrap}
        .pw-ep-edit-row input{flex:1;min-width:0}
        .pw-ep-edit-row .ep-url{width:100%;margin-top:4px}
        .pw-mem-group{margin:10px 0 6px;padding:6px 10px;background:#ece8e1;border-radius:10px;font-size:13px;font-weight:900;color:#333;display:flex;justify-content:space-between;align-items:center}
        .pw-mem-card{background:#fff;border-radius:16px;padding:12px;margin-bottom:10px;box-shadow:0 3px 12px rgba(0,0,0,.05);border:1px solid rgba(0,0,0,.05)}
        .pw-mem-card.selected{border:2px solid #c14924;background:#fff9f5}
        .pw-mem-top{display:flex;align-items:center;gap:8px;margin-bottom:4px}
        .pw-mem-top input[type=checkbox]{width:18px;height:18px}
        .pw-mem-title{font-size:13px;font-weight:900;flex:1;min-width:0}
        .pw-mem-sub{font-size:11px;color:#888;margin:2px 0 6px}
        .pw-mem-body{font-size:12px;color:#333;line-height:1.5;white-space:pre-wrap;word-break:break-word;max-height:120px;overflow:hidden}
        .pw-mem-actions{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
        .pw-merge-bar{position:sticky;bottom:64px;z-index:50;background:#2b2825;color:#fff;border-radius:14px;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0;box-shadow:0 6px 18px rgba(0,0,0,.25)}
        .pw-room{min-height:100vh;background:#f7f5f1;display:flex;flex-direction:column;padding-bottom:24px;box-sizing:border-box;position:relative}
        .pw-room-top{position:sticky;top:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 10px 5px;background:#fff;border-bottom:1px solid rgba(0,0,0,.06);min-height:42px;box-sizing:border-box}
        .pw-room-top .mid{font-size:13px;font-weight:900;color:#2a2724;text-align:center;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
        .pw-sync-dot{font-size:11px;color:#2e7d32;font-weight:800;white-space:nowrap}
        .pw-room-back{border:1px solid rgba(0,0,0,.14);background:#fff;border-radius:10px;padding:5px 11px;font-size:12px;font-weight:800;min-width:66px;min-height:32px;position:relative;z-index:61;pointer-events:auto;touch-action:manipulation}
        .pw-stage{position:relative;background:#000;width:100%;overflow:hidden;touch-action:pan-y;z-index:1}
        .pw-stage video{width:100%;max-height:44vh;display:block;background:#000;object-fit:contain}
        .pw-stage-float{position:absolute;left:8px;top:8px;max-width:64%;background:rgba(20,20,22,.68);color:#fff;font-size:11px;padding:4px 8px;border-radius:9px;pointer-events:none;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .pw-stage-float.typing{background:rgba(193,73,36,.88)}
        .pw-stage-top-right{position:absolute;right:6px;top:6px;display:flex;gap:5px;z-index:3}
        .pw-stage-btn{border:0;background:rgba(20,20,22,.72);color:#fff;font-size:11px;font-weight:700;padding:6px 10px;border-radius:999px;touch-action:manipulation}
        .pw-seek-wrap{padding:6px 10px 5px;background:#111;color:#fff;position:relative;z-index:4}
        .pw-seek-track{position:relative;height:24px;display:flex;align-items:center;touch-action:none;cursor:pointer}
        .pw-seek-bar{position:relative;width:100%;height:5px;border-radius:999px;background:rgba(255,255,255,.26)}
        .pw-seek-fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:999px;background:#ff5a1f}
        .pw-seek-thumb{position:absolute;top:50%;width:15px;height:15px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);box-shadow:0 1px 5px rgba(0,0,0,.5);left:0}
        .pw-seek-meta{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#ddd;padding-bottom:2px;gap:8px}
        .pw-seek-meta span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .pw-swipe-tip{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.72);color:#fff;font-size:14px;font-weight:900;padding:7px 12px;border-radius:10px;display:none;pointer-events:none;z-index:5}
        .pw-room-mediabar{padding:7px 10px;background:#fff;border-bottom:1px solid rgba(0,0,0,.06);position:relative;z-index:8;pointer-events:auto}
        .pw-url-row{display:flex;gap:6px;align-items:center}
        .pw-url-row .pw-input{flex:1;padding:8px 9px;font-size:12px;min-width:0}
        .pw-room-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
        .pw-ep-strip{display:flex;gap:5px;overflow-x:auto;padding:5px 10px 2px;background:#fff;scrollbar-width:none;position:relative;z-index:7}
        .pw-ep-strip::-webkit-scrollbar{display:none}
        .pw-ep-chip{flex:0 0 auto;border:1px solid rgba(0,0,0,.12);background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:800;color:#333;touch-action:manipulation}
        .pw-ep-chip.active{background:#222;color:#fff;border-color:#222}
        .pw-ep-chip.watched{border-color:#2e7d32;color:#2e7d32}
        .pw-room-chat{flex:1;overflow-y:auto;padding:8px 10px 14px;background:#f7f5f1;min-height:110px;max-height:34vh;position:relative;z-index:6}
        .pw-chat-toggle{display:block;margin:0 auto 6px;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.92);color:#666;font-size:11px;font-weight:700;padding:5px 11px;border-radius:999px}
        .pw-chat-head{text-align:center;margin-bottom:4px}
        .pw-chat-avatar{width:32px;height:32px;border-radius:50%;overflow:hidden;margin:0 auto 2px;background:#333;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px}
        .pw-chat-avatar img{width:100%;height:100%;object-fit:cover}
        .pw-chat-name{font-size:11px;font-weight:900;text-align:center}
        .pw-bubble{width:fit-content;max-width:78%;padding:6px 9px;border-radius:11px;background:#fff;border:1px solid rgba(0,0,0,.07);margin:5px 0;font-size:12px;line-height:1.45;white-space:pre-wrap;word-break:break-word;box-sizing:border-box;cursor:pointer}
        .pw-bubble.me{margin-left:auto;background:#2b2825;color:#fff;border-color:#2b2825}
        .pw-bubble.sys{opacity:.86;font-size:11px;padding:4px 8px}
        .pw-bubble .imgbox{max-width:150px;max-height:105px;border-radius:7px;overflow:hidden;margin-bottom:4px;background:#111}
        .pw-bubble img{width:100%;height:100%;object-fit:cover;display:block}
        .pw-bubble-sub{font-size:10px;opacity:.68;margin-top:3px}
        .pw-bubble-name{font-size:10px;font-weight:800;opacity:.65;margin-bottom:2px}
        .pw-msg-more{float:right;margin-left:6px;border:0;background:transparent;color:inherit;opacity:.65;font-size:13px;font-weight:900;padding:0 2px}
        .pw-room-inputbar{position:sticky;bottom:0;z-index:50;background:#fff;border-top:1px solid rgba(0,0,0,.07);padding:9px 8px calc(14px + env(safe-area-inset-bottom,0px));display:flex;gap:6px;align-items:center;box-sizing:border-box}
        .pw-room-inputbar input{flex:1;border:1px solid rgba(0,0,0,.12);border-radius:10px;padding:9px 8px;font:inherit;font-size:12px;background:#fafafa;min-width:0}
        .pw-round-btn{width:38px;height:38px;border-radius:10px;border:0;background:#2f2d2b;color:#fff;font-size:12px;flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-weight:800;touch-action:manipulation}
        .pw-round-btn.light{background:#eee9e1;color:#222}
        .pw-chat-target{max-width:96px;width:96px;border:1px solid rgba(0,0,0,.12);border-radius:10px;padding:9px 4px;background:#fafafa;color:#222;font-size:11px;font-weight:700;flex:0 0 auto}
        .pw-hint{position:fixed;left:50%;top:calc(52px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:999999;background:rgba(20,20,22,.86);color:#fff;font-size:12px;font-weight:700;padding:7px 13px;border-radius:999px;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.28);max-width:86%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .18s}
        .pw-hint.show{opacity:1}
        .pw-fs{position:fixed;inset:0;width:100vw;height:100vh;z-index:99990;background:#000;overflow:hidden;user-select:none}
        .pw-fs-box{position:absolute;inset:0;background:#000;display:flex;align-items:center;justify-content:center}
        .pw-fs.pw-fs-rot .pw-fs-box{width:100vh;height:100vw;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%) rotate(90deg);transform-origin:center center}
        .pw-fs-box video{width:100%;height:100%;object-fit:contain;background:#000;display:block}
        .pw-fs-tip{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.72);color:#fff;font-size:14px;font-weight:900;padding:6px 12px;border-radius:10px;display:none;pointer-events:none;z-index:6}
        .pw-fs-ui{position:absolute;inset:0;pointer-events:none;transition:opacity .16s;z-index:4}
        .pw-fs-ui.hidden{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important}
        .pw-fs-ui .top{position:absolute;top:10px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;gap:8px}
        .pw-fs-ui .top button{pointer-events:auto}
        .pw-fs-exit-btn{border:0;background:rgba(20,20,22,.9);color:#fff;font-size:16px;font-weight:900;padding:12px 20px;border-radius:999px;box-shadow:0 3px 12px rgba(0,0,0,.45);touch-action:manipulation}
        .pw-fs-ui .bottom{position:absolute;left:0;right:0;bottom:0;padding:8px 12px calc(12px + env(safe-area-inset-bottom,0px));background:linear-gradient(0deg,rgba(0,0,0,.82),rgba(0,0,0,0));pointer-events:none}
        .pw-fs-bottom-row{display:flex;align-items:center;gap:10px;pointer-events:auto;width:100%}
        .pw-fs-play-btn{width:54px;height:54px;min-width:54px;border-radius:50%;border:0;background:rgba(20,20,22,.88);color:#fff;font-size:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(0,0,0,.5);pointer-events:auto;touch-action:manipulation}
        .pw-fs-title{color:#fff;font-size:12px;font-weight:800;max-width:44%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .pw-fs-chat{position:absolute;left:10px;top:64px;bottom:86px;width:31%;max-width:290px;overflow-y:auto;padding:4px;display:flex;flex-direction:column;gap:4px;pointer-events:auto;background:rgba(0,0,0,.24);border-radius:10px}
        .pw-fs-chat .pw-bubble{max-width:100%;font-size:11px;padding:4px 7px;margin:0;background:rgba(255,255,255,.92);color:#111}
        .pw-fs-chat .pw-bubble.me{background:rgba(43,40,37,.92);color:#fff}
        .pw-fs-chat .pw-bubble.sys{background:rgba(255,255,255,.75);color:#222}
        .pw-fs-chat .pw-bubble .imgbox{max-width:100px;max-height:64px}
        .pw-fs-sub{position:absolute;left:12%;right:12%;bottom:96px;text-align:center;color:#fff;font-size:13px;text-shadow:0 1px 4px #000;pointer-events:none;z-index:3;display:none}
      `);
    } catch (e) {}

    const stateRef = { latestFrame: "", latestSubImg: "", latestSub: "", latestDesc: "" };

    function discoverWorldbooks(maskId) {
      const books = [], seen = {};
      function addBook(id, title, text) {
        if (!text) return;
        const t = String(text).trim();
        if (!t || t.length < 4) return;
        const key = id || t.slice(0, 30);
        if (seen[key]) return;
        seen[key] = true;
        books.push({ id: String(key), title: String(title || ("设定 " + (books.length + 1))), text: t.slice(0, 3000) });
      }
      function harvest(obj, prefix) {
        if (!obj) return;
        if (Array.isArray(obj)) {
          obj.forEach((x, i) => {
            if (!x) return;
            if (typeof x === "string") addBook(prefix + "_" + i, makeCleanBookTitle("", i), x);
            else if (typeof x === "object") {
              const t = x.content || x.text || x.body || x.desc || x.description || x.value || "";
              const nm = x.name || x.title || x.label || "";
              if (t) addBook(x.id || x.key || (prefix + "_" + i), makeCleanBookTitle(nm, i), typeof t === "string" ? t : JSON.stringify(t));
              else if (Array.isArray(x.entries)) harvest(x.entries, (x.id || x.name || prefix) + "");
            }
          });
          return;
        }
        if (typeof obj === "object") {
          if (obj.content || obj.text || obj.body) {
            addBook(obj.id || obj.key || prefix, makeCleanBookTitle(obj.name || obj.title || "", 0), obj.content || obj.text || obj.body);
            return;
          }
          Object.keys(obj).forEach(k => {
            const v = obj[k];
            if (!v) return;
            if (typeof v === "string" && v.length >= 8) addBook(prefix + "_" + k, k, v);
            else if (typeof v === "object") harvest(v, prefix + "_" + k);
          });
        }
      }
      const candidates = [ctx.worldbook, ctx.worldbooks, ctx.worldBook, ctx.worldBooks, ctx.worldInfo, ctx.worldInfos, ctx.lore, ctx.lores];
      candidates.forEach((c, idx) => { if (c) harvest(c, "ctx_" + idx); });
      const capturedMap = kvGet(ctx, WB_CAPTURED_KEY, {});
      if (capturedMap && typeof capturedMap === "object" && !Array.isArray(capturedMap)) {
        const key = maskId || "default";
        const entry = capturedMap[key];
        const items = entry && Array.isArray(entry.items) ? entry.items : [];
        items.forEach((item, i) => {
          if (item && item.text) addBook(item.id || ("cap_" + key + "_" + i), makeCleanBookTitle(item.title, i), item.text);
        });
      }
      return books;
    }

    function getSelectedWorldbookText(maskId) {
      const sel = kvGet(ctx, WB_SELECTED_KEY, {});
      const books = discoverWorldbooks(maskId);
      const parts = [];
      Object.keys(sel || {}).forEach(k => {
        if (!sel[k]) return;
        const f = books.find(b => b.id === k);
        if (f && f.text) parts.push("【" + f.title + "】\n" + f.text);
      });
      const manual = String(kvGet(ctx, MANUAL_WB_KEY, "") || "").trim();
      if (manual) parts.push("【手动添加设定】\n" + manual.slice(0, 3000));
      return parts.join("\n\n").slice(0, 3500);
    }

    try {
      ctx.watch("thread.open", p => {
        if (!p) return;
        activeSessionId = p.sessionId || "";
        kvSet(ctx, ACTIVE_KEY, activeSessionId);
      });
    } catch (e) {}

    try {
      ctx.pipe.rewrite("prompt.hint", p => {
        try {
          if (!p) return p;
          const baseHint = String(p.hint || "");
          const sid = p.sessionId || activeSessionId || kvGet(ctx, ACTIVE_KEY, "") || "";
          const maskId = getMaskIdFromSession(sid) || "default";

          if (baseHint && baseHint.length > 12) {
            const clean = stripOurInjectedBlocks(baseHint);
            if (clean && clean.length > 12) {
              const cmRaw = kvGet(ctx, WB_CAPTURED_KEY, {});
              const cm = (cmRaw && typeof cmRaw === "object" && !Array.isArray(cmRaw)) ? cmRaw : {};
              const prev = cm[maskId];
              const arr = prev && Array.isArray(prev.items) ? prev.items.slice(0, 30) : [];
              function pushBook(title, text) {
                if (!text) return;
                const t = String(text).trim();
                if (!t || t.length < 8) return;
                if (/【连麦影视房|【线上观影记忆|【已选择的Puff世界书|【手动添加设定/.test(t)) return;
                if (!arr.some(x => x && x.text === t)) {
                  const idx = arr.length;
                  arr.push({ id: "cap_" + maskId + "_" + t.slice(0, 16), title: makeCleanBookTitle(title, idx), text: t.slice(0, 3000) });
                }
              }
              const blocks = clean.split(/\n{2,}/).map(s => s.trim()).filter(s => s.length > 12);
              blocks.forEach((b, i) => {
                const firstLine = b.split("\n")[0].slice(0, 32).replace(/[【】\[\]#]/g, "").trim();
                pushBook(makeCleanBookTitle(firstLine, i), b);
              });
              if (!blocks.length) pushBook("对话设定", clean);
              cm[maskId] = { updatedAt: Date.now(), items: arr.slice(-30) };
              kvSet(ctx, WB_CAPTURED_KEY, cm);
            }
          }

          if (ctx.kit.prefs.get("autoInject") === false) return p;
          const st = kvGet(ctx, STATE_KEY, null);
          const hist = readHistory(ctx);
          const lines = [];
          if (st && typeof st === "object" && st.title && (!st.sessionId || !p.sessionId || st.sessionId === p.sessionId)) {
            lines.push("【连麦影视房 · 当前播放状态】");
            lines.push("片名：" + (st.title || "") + "（" + (st.visibility === "public" ? "公开" : "不公开") + "）");
            lines.push("一起看的人：" + (st.partnerNames || st.partnerName || "自己") + (st.maskName ? ("；用户当前面具：" + st.maskName) : ""));
            lines.push("集数：第 " + (Number(st.epIndex || 0) + 1) + "/" + (st.epTotal || 0) + " 集" + (st.epName ? " " + st.epName : ""));
            lines.push("进度：" + (st.timeText || "") + "，状态：" + (st.status || "待机") + "，自动连播：" + (st.autoNext ? "开" : "关"));
            const sub = stateRef.latestSub || st.subtitle || "";
            if (sub) lines.push("当前字幕/OCR：" + sub);
            lines.push("说话规则：严格按角色人设自然回复，完整说完一两句，不要半截断句；只有用户聊剧情、画面、字幕、演到哪时才结合影片；日常话题不要强行提剧情。");
          }
          const wb = getSelectedWorldbookText(maskId);
          if (wb && ctx.kit.prefs.get("worldbookMain") !== false) lines.push("【已选择的Puff世界书】\n" + wb);
          if (hist.length) {
            const rel = hist.filter(h => {
              if (!p.sessionId) return true;
              if (Array.isArray(h.sessionIds) && h.sessionIds.includes(p.sessionId)) return true;
              return false;
            }).slice(0, 3);
            if (rel.length) {
              const mem = rel.map(h => {
                let txt = h.summary || h.lastChat || "";
                if (h.privateNotes && p.sessionId && h.privateNotes[p.sessionId]) txt += "\n（你与用户的私聊片段：" + h.privateNotes[p.sessionId].join(" / ").slice(0, 500) + "）";
                return "- " + txt;
              }).join("\n");
              lines.push("【线上观影记忆（之后聊天问起要答得出来）】\n" + mem);
            }
          }
          if (lines.length) p.hint = baseHint + "\n\n" + lines.join("\n");
        } catch (e) {}
        return p;
      }, { order: 160 });
    } catch (e) {}

    try {
      ctx.pipe.rewrite("model.payload", p => {
        try {
          if (!p || !Array.isArray(p.messages) || !p.messages.length) return p;
          const st = kvGet(ctx, STATE_KEY, null);
          if (!st || typeof st !== "object" || !st.title) return p;
          const visionOn = ctx.kit.prefs.get("visionInject") !== false;
          const sub = stateRef.latestSub || st.subtitle || "";
          const frame = stateRef.latestFrame || st.frameData || "";
          const subImg = stateRef.latestSubImg || st.subtitleData || "";
          if (!visionOn && !sub) return p;
          let lastUserIdx = -1;
          for (let i = p.messages.length - 1; i >= 0; i--) {
            if (p.messages[i] && p.messages[i].role === "user") { lastUserIdx = i; break; }
          }
          if (lastUserIdx < 0) return p;
          const m = p.messages[lastUserIdx];
          const rawText = typeof m.content === "string" ? m.content : "";
          if (!isPlotRelated(rawText)) return p;
          let extra = "";
          if (sub) extra += "\n[当前字幕] " + sub;
          if (frame && visionOn) extra += "\n[附件：当前视频帧+底部字幕条，仅视觉模型可读]";
          if (Array.isArray(m.content)) {
            if (m.content[0] && m.content[0].type === "text") m.content[0].text = (m.content[0].text || "") + extra;
            if (visionOn && frame && !m.content.some(x => x.type === "image_url")) {
              m.content.push({ type: "image_url", image_url: { url: frame } });
              if (subImg) m.content.push({ type: "image_url", image_url: { url: subImg } });
            }
          } else {
            const next = [{ type: "text", text: String(m.content || "") + extra }];
            if (visionOn && frame) {
              next.push({ type: "image_url", image_url: { url: frame } });
              if (subImg) next.push({ type: "image_url", image_url: { url: subImg } });
            }
            m.content = next;
          }
        } catch (e) {}
        return p;
      }, { order: 170, waitMs: 8000 });
    } catch (e) {}

    ctx.ui.appPage(async (el, helpers) => {
      if (!el) return;
      const doc = el.ownerDocument || globalThis.document || document;
      const close = (helpers && typeof helpers.close === "function") ? (() => { try { helpers.close(); } catch (e) {} }) : (() => {});

      let library = readLibrary(ctx);
      let chats = readChats(ctx);
      let activeTab = "放映";
      let activeLibTab = "全部";
      let searchText = "";
      let view = "home";
      let selectedPartners = [];
      let room = { itemId: kvGet(ctx, LAST_ITEM_KEY, null), epIndex: 0, status: "待机", remoteUrl: "" };
      let chatExpanded = false;
      let currentMaskId = kvGet(ctx, MASK_KEY, "");
      let currentMaskName = "";
      let currentRate = Number(kvGet(ctx, RATE_KEY, 1)) || 1;
      let partnerScrollLeft = 0, maskScrollLeft = 0;
      let lastProactiveAt = 0, lastProgressSave = 0, lastLongPressEnd = 0;
      let sessionStartTime = 0, sessionStartEp = 0, sessionFinalized = false;
      let sessionPartnersMap = {};
      let reviewMergeMode = false;
      let reviewSelectedIdx = new Set();

      let objUrl = null, videoEl = null, seekFillEl = null, seekThumbEl = null, seekTimeEl = null;
      let roomStatusEl = null, roomChatEl = null, roomSubEl = null, roomFrameEl = null, stageFloatEl = null, roomMidEl = null;
      let lastStateWrite = 0, charBusy = false, isSeeking = false;
      let swipeStartX = 0, swipeStartY = 0, swipeStartT = 0, swipeActive = false;
      let lastAutoGrab = 0;

      let fsEl = null, fsBoxEl = null, fsVideoEl = null, fsUiEl = null, fsChatEl = null, fsSeekFill = null, fsSeekThumb = null, fsTimeEl = null, fsTipEl = null, fsSubEl = null;
      let fsControlsOn = true, fsRotated = false;
      let fsSwipe = false, fsSwipeX = 0, fsSwipeY = 0, fsSwipeT = 0;
      let fsTapX = 0, fsTapY = 0, fsTapTime = 0;
      let lastTapToggle = 0;
      let hintEl = null, hintTimer = null;

      function showHint(text) {
        try {
          if (!hintEl) {
            hintEl = doc.createElement("div");
            hintEl.className = "pw-hint";
            el.appendChild(hintEl);
          }
          hintEl.textContent = text;
          hintEl.classList.add("show");
          if (hintTimer) clearTimeout(hintTimer);
          hintTimer = setTimeout(() => { try { if (hintEl) hintEl.classList.remove("show"); } catch (e) {} }, 2200);
        } catch (e) {}
      }

      function maxPartners() { return ctx.kit.prefs.get("multiWatch") === true ? 2 : 1; }

      function closeModal() {
        try {
          const old = el.querySelector("#pwModalHost");
          if (old) { old.innerHTML = ""; old.remove(); }
          doc.querySelectorAll(".pw-modal-host").forEach(n => { try { n.innerHTML = ""; n.remove(); } catch (e) {} });
        } catch (e) {}
      }

      // 插件内复制弹窗：彻底避免空白 prompt / clipboard 失败
      function openCopySheet(title, text, tip) {
        closeModal();
        const host = doc.createElement("div");
        host.id = "pwModalHost";
        host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head">
              <button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">${esc(title || "复制内容")}</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-small">${esc(tip || "自动复制失败时，请点击下方文本框，长按全选后复制。")}</div>
            <div class="pw-field">
              <textarea class="pw-textarea" id="pwCopyArea" readonly style="min-height:180px;font-size:12px"></textarea>
            </div>
            <div class="pw-row">
              <button class="pw-btn primary" id="pwCopyRetry">再试一次自动复制</button>
              <button class="pw-btn" id="pwCopySelect">全选文本</button>
              <button class="pw-btn green" id="pwCopyClose" style="margin-left:auto">完成</button>
            </div>
          </div></div>`;
        el.appendChild(host);
        const area = host.querySelector("#pwCopyArea");
        if (area) area.value = String(text || "");
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        safeOn(host.querySelector("#pwCopyClose"), ev => { if (ev) ev.stopPropagation(); closeModal(); });
        safeOn(host.querySelector("#pwCopySelect"), ev => {
          if (ev) ev.stopPropagation();
          if (area) {
            area.focus();
            area.select();
            try { area.setSelectionRange(0, area.value.length); } catch (e) {}
          }
        });
        safeOn(host.querySelector("#pwCopyRetry"), async ev => {
          if (ev) ev.stopPropagation();
          const ok = await tryCopyText(text);
          showHint(ok ? "已复制到剪贴板" : "仍被系统限制，请长按文本框全选复制");
        });
        setTimeout(() => {
          try {
            if (area) {
              area.focus();
              area.select();
              try { area.setSelectionRange(0, area.value.length); } catch (e) {}
            }
          } catch (e) {}
        }, 120);
      }

      async function tryCopyText(text) {
        const s = String(text || "");
        if (!s) return false;
        // 1) 现代 Clipboard API
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(s);
            return true;
          }
        } catch (e) {}
        // 2) 传统 execCommand
        try {
          const ta = doc.createElement("textarea");
          ta.value = s;
          ta.setAttribute("readonly", "readonly");
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          ta.style.top = "0";
          doc.body.appendChild(ta);
          ta.focus();
          ta.select();
          try { ta.setSelectionRange(0, ta.value.length); } catch (e) {}
          const ok = doc.execCommand("copy");
          ta.remove();
          if (ok) return true;
        } catch (e) {}
        return false;
      }

      async function copyTextWithFallback(title, text, okMsg, tip) {
        const ok = await tryCopyText(text);
        if (ok) {
          showHint(okMsg || "已复制");
          return true;
        }
        openCopySheet(title || "复制内容", text, tip);
        return false;
      }

      function openConfirmSheet(title, message, onOk) {
        closeModal();
        const host = doc.createElement("div");
        host.id = "pwModalHost";
        host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head">
              <button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">${esc(title || "确认")}</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-small" style="font-size:13px;color:#333;line-height:1.6;margin:8px 0 14px">${esc(message || "")}</div>
            <div class="pw-row">
              <button class="pw-btn" id="pwConfirmCancel">取消</button>
              <button class="pw-btn red" id="pwConfirmOk" style="margin-left:auto">确定</button>
            </div>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        safeOn(host.querySelector("#pwConfirmCancel"), ev => { if (ev) ev.stopPropagation(); closeModal(); });
        safeOn(host.querySelector("#pwConfirmOk"), ev => {
          if (ev) ev.stopPropagation();
          closeModal();
          try { if (typeof onOk === "function") onOk(); } catch (e) {}
        });
      }

      function lookupMaskName(maskId, thread) {
        const custom = kvGet(ctx, MASK_NAMES_KEY, {});
        if (custom && custom[maskId]) return String(custom[maskId]);
        const cds = [];
        try { const g = ctx.personas && ctx.personas.get ? ctx.personas.get(maskId) : null; if (g) cds.push(g); } catch (e) {}
        try { (ctx.personas && ctx.personas.list ? ctx.personas.list() : []).forEach(p => { if (p && String(p.id) === String(maskId)) cds.push(p); }); } catch (e) {}
        if (thread) cds.push({ name: thread.personaName || thread.userName || thread.maskName || thread.userTitle || thread.userNickname || "" });
        for (const c of cds) {
          if (!c) continue;
          const n = c.name || c.title || c.nickname || c.label || c.displayName || c.personaName || c.userName || "";
          if (n && String(n).trim()) return String(n).trim();
        }
        return "";
      }

      function resolveHistoryMaskName(h) {
        if (!h) return "未分面具";
        const custom = kvGet(ctx, MASK_NAMES_KEY, {});
        if (h.maskId && custom && custom[h.maskId]) return String(custom[h.maskId]);
        const nm = String(h.maskName || "").trim();
        if (nm && !/^[a-z0-9_-]{6,}$/i.test(nm)) return nm;
        if (h.maskId) {
          const lk = lookupMaskName(h.maskId, null);
          if (lk && !/^[a-z0-9_-]{6,}$/i.test(lk)) return lk;
        }
        return nm || "未分面具";
      }

      function getMaskAndPartners() {
        const tl = [], pl = [];
        try { const a = (ctx.threads && ctx.threads.list && ctx.threads.list()) || []; if (Array.isArray(a)) a.forEach(x => tl.push(x)); } catch (e) {}
        try { const b = (ctx.personas && ctx.personas.list && ctx.personas.list()) || []; if (Array.isArray(b)) b.forEach(x => pl.push(x)); } catch (e) {}
        const pmap = {}; pl.forEach(p => { if (p && p.id) pmap[p.id] = p; });
        const mm = {}, order = [];
        tl.forEach(t => {
          if (!t || !t.id || t.isGroup) return;
          const parts = String(t.id).split(":");
          if (parts.length < 2) return;
          const maskId = parts[0], charId = t.characterId || parts[1];
          if (!maskId || !charId) return;
          if (!mm[maskId]) { mm[maskId] = { id: maskId, rawName: lookupMaskName(maskId, t), chars: [] }; order.push(maskId); }
          if (!mm[maskId].chars.some(c => c.characterId === charId)) {
            const p = pmap[charId] || {};
            let cname = (p && p.name) || t.title || "角色";
            let csum = (p && (p.summary || p.description || p.persona || p.prompt)) || "";
            let cav = (p && p.avatar) || "";
            try {
              const got = ctx.personas && ctx.personas.get ? ctx.personas.get(charId) : null;
              if (got) {
                cname = got.name || cname;
                csum = got.summary || got.description || got.persona || got.personality || got.prompt || csum;
                cav = got.avatar || cav;
              }
            } catch (e) {}
            mm[maskId].chars.push({ key: t.id, sessionId: t.id, characterId: charId, isGroup: false, name: cname, summary: csum, avatar: cav });
          }
        });
        let masks = order.map(id => mm[id]);
        if (!masks.length) masks = [{ id: "default", rawName: "", chars: [] }];
        masks.forEach((m, idx) => {
          const custom = (kvGet(ctx, MASK_NAMES_KEY, {}) || {})[m.id];
          let nm = custom || m.rawName || "";
          if (!nm || /^[a-z0-9_-]{6,}$/i.test(String(nm))) nm = "面具 " + (idx + 1);
          m.name = nm;
        });
        if (!currentMaskId || !masks.some(m => m.id === currentMaskId)) {
          currentMaskId = masks[0].id;
          kvSet(ctx, MASK_KEY, currentMaskId);
        }
        const mask = masks.find(m => m.id === currentMaskId) || masks[0];
        currentMaskName = mask.name || "面具";
        const allowed = mask.chars.slice();
        const validKeys = allowed.map(x => x.key);
        selectedPartners = selectedPartners.filter(x => validKeys.includes(x.key));
        const maxN = maxPartners();
        if (selectedPartners.length > maxN) selectedPartners = selectedPartners.slice(0, maxN);
        if (!selectedPartners.length && allowed.length) selectedPartners = [allowed[0]];
        return { masks, mask, allowed, maskName: currentMaskName };
      }

      function getActivePartners() {
        const leftSet = kvGet(ctx, LEFT_KEY, {});
        return selectedPartners.filter(p => !leftSet[p.key]);
      }
      function selectedNames() {
        const act = getActivePartners();
        return act.length ? act.map(x => x.name).join("、") : "自己";
      }
      function getRoomHeaderText() {
        const act = getActivePartners();
        if (!act.length) return "当前是自己观看";
        const userName = currentMaskName && !/^面具\s*\d+$/.test(currentMaskName) ? currentMaskName : "你";
        return "当前" + act.map(p => p.name).join("、") + "和" + userName + "正在陪伴观影";
      }
      function updateRoomMidTitle() { try { if (roomMidEl) roomMidEl.textContent = getRoomHeaderText(); } catch (e) {} }

      function resolveSidForPartner(p) {
        if (p.sessionId) return p.sessionId;
        if (p.characterId) {
          try {
            const ths = (ctx.threads && ctx.threads.list && ctx.threads.list()) || [];
            const f = ths.find(t => t && !t.isGroup && t.characterId === p.characterId);
            if (f && f.id) return f.id;
          } catch (e) {}
        }
        return "";
      }
      function resolveSessionIds() {
        const ids = [];
        selectedPartners.forEach(p => { const sid = resolveSidForPartner(p); if (sid) ids.push(sid); });
        if (!ids.length) { const s = kvGet(ctx, ACTIVE_KEY, "") || activeSessionId; if (s) ids.push(s); }
        return ids.filter((v, i, a) => v && a.indexOf(v) === i);
      }
      function currentItem() { return library.find(x => x.id === room.itemId) || null; }
      function saveLib() { saveLibrary(ctx, library); }
      function canEditItem(it) { return !!(it && (it.owner === "我" || it.creator === "me")); }

      function avatarHtml(p) {
        if (p && p.avatar) return `<img src="${esc(p.avatar)}" alt="">`;
        const ch = esc(String((p && p.name) || "角").slice(0, 1));
        const hue = hashHue((p && p.name) || "角");
        return `<span style="background:linear-gradient(135deg,hsl(${hue},45%,42%),hsl(${(hue + 50) % 360},45%,28%));color:#fff;width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${ch}</span>`;
      }
      function posterHtml(it) {
        if (it && it.poster) return `<img src="${esc(it.poster)}" alt="">`;
        return `<div class="pw-poster-fallback">${esc((it && it.title) || "未命名")}</div>`;
      }
      function saveStatePatch(patch) {
        try {
          const prev = kvGet(ctx, STATE_KEY, {});
          const st = Object.assign({}, prev && typeof prev === "object" ? prev : {}, patch || {});
          kvSet(ctx, STATE_KEY, st);
          return st;
        } catch (e) { return {}; }
      }
      function clearState() {
        try {
          const st = { title: "", status: "待机", updatedAt: Date.now(), sessionId: kvGet(ctx, ACTIVE_KEY, "") || "" };
          kvSet(ctx, STATE_KEY, st);
          stateRef.latestFrame = ""; stateRef.latestSubImg = ""; stateRef.latestSub = ""; stateRef.latestDesc = "";
        } catch (e) {}
      }

      function getRoomChatKey() {
        const sid = resolveSessionIds()[0] || "default";
        const it = currentItem();
        return (it && it.id ? it.id : "general") + "|" + sid + "|" + (currentMaskId || "m");
      }
      function addMsg(role, content, extra) {
        const key = getRoomChatKey();
        if (!Array.isArray(chats[key])) chats[key] = [];
        chats[key].push(Object.assign({ t: Date.now(), role, content, _id: uid() }, extra || {}));
        if (chats[key].length > 200) chats[key] = chats[key].slice(-200);
        saveChats(ctx, chats);
        renderRoomChat();
      }
      function getMsgList() { const key = getRoomChatKey(); if (!Array.isArray(chats[key])) chats[key] = []; return chats[key]; }
      function saveMsgList(list) {
        const key = getRoomChatKey();
        chats[key] = list;
        saveChats(ctx, chats);
        renderRoomChat();
      }

      function finalizeWatchSession() {
        if (sessionFinalized) return;
        const it = currentItem();
        if (!it) { sessionFinalized = true; return; }
        sessionFinalized = true;
        try {
          if (videoEl) {
            const ep = it.episodes[room.epIndex];
            if (ep) ep.lastTime = Number(videoEl.currentTime) || 0;
            it.lastEp = room.epIndex;
            saveLib();
          }
        } catch (e) {}

        const key = getRoomChatKey();
        const list = Array.isArray(chats[key]) ? chats[key] : [];
        const publicLines = [], privateNotes = {};
        selectedPartners.forEach(p => { if (!sessionPartnersMap[p.key]) sessionPartnersMap[p.key] = p; });
        list.forEach(m => {
          const who = m.role === "user" ? "你" : (m.name || "角色");
          const content = String(m.content || "").replace(/\[WATCH_FRAME\][^\n]*/g, "[画面帧]").slice(0, 220);
          const line = who + "：" + content;
          if (m.private) {
            const tk = m.targetKey || (m.fromKey && m.fromKey !== "user" ? m.fromKey : "");
            const partner = sessionPartnersMap[tk] || selectedPartners.find(x => x.key === tk) || selectedPartners.find(x => x.name === m.name);
            const sid = partner ? resolveSidForPartner(partner) : "";
            if (sid) {
              if (!privateNotes[sid]) privateNotes[sid] = [];
              privateNotes[sid].push("[" + (m.pairText || "私聊") + "] " + line);
            }
          } else publicLines.push(line);
        });
        const sessionIds = [];
        Object.values(sessionPartnersMap).forEach(p => { const sid = resolveSidForPartner(p); if (sid) sessionIds.push(sid); });
        const partnerNames = Object.values(sessionPartnersMap).map(p => p.name).join("、") || "自己";
        const startT = new Date(sessionStartTime || Date.now()).toLocaleString();
        const endT = new Date().toLocaleString();
        const progress = videoEl ? fmt(videoEl.currentTime) : "";
        const summary = "【观影记忆】" + startT + " ~ " + endT + "；用户面具：" + (currentMaskName || "我") + "；和" + partnerNames +
          "一起看了《" + it.title + "》第" + ((sessionStartEp || 0) + 1) + "-" + (room.epIndex + 1) + "集，结束进度 " + progress + "；公开聊天：" + publicLines.join(" / ").slice(0, 1000);
        const hist = readHistory(ctx);
        hist.unshift({
          ts: Date.now(), timeText: startT + " ~ " + endT,
          title: it.title || "", epIndex: room.epIndex, epTotal: it.episodes.length,
          status: room.status || "结束", partners: partnerNames, maskId: currentMaskId,
          maskName: resolveHistoryMaskName({ maskId: currentMaskId, maskName: currentMaskName }),
          sessionIds: sessionIds, summary: summary, privateNotes: privateNotes,
          fullChat: list.map(m => {
            const who = m.role === "user" ? "你" : (m.name || "角色");
            const pv = m.private ? ("[" + (m.pairText || "私聊") + "] ") : "[公开] ";
            return pv + who + "：" + String(m.content || "").replace(/\[WATCH_FRAME\][^\n]*/g, "[画面帧]").slice(0, 200);
          }).join("\n").slice(0, 3500),
          startedAt: sessionStartTime || Date.now(), endedAt: Date.now(), progress: progress
        });
        saveHistory(ctx, hist);
      }

      function buildVisibleChatContext(p) {
        const list = getMsgList();
        const vis = list.filter(m => !m.private || m.targetKey === p.key || m.fromKey === p.key).slice(-10);
        return vis.map(m => {
          const who = m.role === "user" ? "你" : (m.name || "角色");
          const tag = m.private ? ("[私聊 " + (m.pairText || "") + "] ") : "[公开] ";
          return tag + who + "：" + String(m.content || "").replace(/\s+/g, " ").slice(0, 100);
        }).join("\n");
      }

      function openMsgAction(idx) {
        const list = getMsgList(), m = list[idx];
        if (!m) return;
        closeModal();
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        const isUser = m.role === "user";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">${isUser ? "编辑我的消息" : "编辑角色消息"}</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-field"><label>消息内容</label><textarea class="pw-textarea" id="pwMsgEditText">${esc(m.content || "")}</textarea></div>
            <div class="pw-row" style="margin-top:8px">
              <button class="pw-btn primary" id="pwMsgSave">保存修改</button>
              ${isUser ? '<button class="pw-btn green" id="pwMsgResend">保存并让角色重新回复</button>' : ""}
              <button class="pw-btn" id="pwMsgRegen">让角色重答这条</button>
              <button class="pw-btn red" id="pwMsgDel">删除这条</button>
            </div>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const $ = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        const saveEdit = resend => {
          const ta = $("#pwMsgEditText"); if (!ta) return;
          const txt = ta.value.trim();
          if (!txt) { showHint("内容不能为空"); return; }
          const l = getMsgList(); if (!l[idx]) return;
          l[idx].content = txt; saveMsgList(l); closeModal();
          if (resend) {
            const targetKey = l[idx].targetKey;
            const targetPartner = targetKey ? selectedPartners.find(p => p.key === targetKey) : null;
            sayCurrent("回复用户编辑后的消息", txt, { targetPartner, privateMsg: !!targetPartner }).catch(() => {});
          }
        };
        safeOn($("#pwMsgSave"), ev => { if (ev) ev.stopPropagation(); saveEdit(false); });
        safeOn($("#pwMsgResend"), ev => { if (ev) ev.stopPropagation(); saveEdit(true); });
        safeOn($("#pwMsgRegen"), ev => {
          if (ev) ev.stopPropagation();
          const l = getMsgList();
          let userIdx = -1;
          for (let i = idx; i >= 0; i--) { if (l[i] && l[i].role === "user") { userIdx = i; break; } }
          if (userIdx < 0) { showHint("前面没有用户消息"); return; }
          const userMsg = l[userIdx];
          if (m.role === "assistant" && idx > userIdx) l.splice(idx, 1);
          const targetKey = m.targetKey || userMsg.targetKey;
          const targetPartner = targetKey ? selectedPartners.find(p => p.key === targetKey) : null;
          saveMsgList(l); closeModal();
          sayCurrent("重新回复用户消息", userMsg.content, { targetPartner, privateMsg: !!targetPartner }).catch(() => {});
        });
        safeOn($("#pwMsgDel"), ev => {
          if (ev) ev.stopPropagation();
          closeModal();
          openConfirmSheet("删除消息", "确定删除这条消息吗？", () => {
            const l = getMsgList(); l.splice(idx, 1); saveMsgList(l); showHint("已删除");
          });
        });
      }

      function renderRoomChat() {
        const renderInto = (box, compact) => {
          if (!box) return;
          try {
            const list = getMsgList(), act = getActivePartners(), p = act[0] || { name: selectedNames(), avatar: "" };
            const COLLAPSED = 3;
            const startIdx = chatExpanded ? 0 : Math.max(0, list.length - COLLAPSED);
            const showList = list.slice(startIdx), hiddenCount = startIdx;
            const toggleHtml = compact ? "" : `<button class="pw-chat-toggle" id="pwChatToggle">${chatExpanded ? "▾ 收起聊天记录" : (hiddenCount ? ("▸ 展开之前 " + hiddenCount + " 条聊天记录") : "聊天记录")}</button>`;
            const headHtml = (!compact && !chatExpanded && act.length) ? `
              <div class="pw-chat-head"><div class="pw-chat-avatar">${avatarHtml(p)}</div>
              <div class="pw-chat-name">${esc(act.map(x => x.name).join("、"))}</div></div>` : "";
            box.innerHTML = toggleHtml + headHtml + showList.map((m, i) => {
              const realIdx = startIdx + i;
              const cls = m.role === "user" ? "me" : (m.role === "system" ? "sys" : "");
              const nm = m.name ? `<div class="pw-bubble-name">${esc(m.name)}</div>` : "";
              const img = m.image ? `<div class="imgbox"><img src="${esc(m.image)}" alt=""></div>` : "";
              const vis = m.private ? ("私聊 · " + (m.pairText || ("你 & " + (m.targetName || m.name || "")))) : "公开 · 所有人";
              const visHtml = (m.role === "system") ? "" : `<div class="pw-bubble-sub">${esc(vis)}</div>`;
              const more = (m.role === "system") ? "" : `<button class="pw-msg-more" data-msg-idx="${realIdx}">⋯</button>`;
              return `<div class="pw-bubble ${cls}" data-msg-idx="${realIdx}">${more}${nm}${img}<div>${esc(m.content)}</div>${visHtml}</div>`;
            }).join("");
            const tbtn = box.querySelector("#pwChatToggle");
            safeOn(tbtn, () => { chatExpanded = !chatExpanded; renderRoomChat(); });
            box.querySelectorAll("[data-msg-idx]").forEach(node => safeOn(node, ev => { if (ev) ev.stopPropagation(); openMsgAction(Number(node.getAttribute("data-msg-idx"))); }));
            requestAnimationFrame(() => { try { box.scrollTop = box.scrollHeight; } catch (e) {} });
          } catch (e) {}
        };
        renderInto(roomChatEl, false);
        if (fsChatEl) renderInto(fsChatEl, true);
      }

      function renderRoot() {
        try {
          closeModal();
          el.innerHTML = `<div class="pw-root" id="pwRoot"></div>`;
          const root = el.querySelector("#pwRoot");
          if (!root) return;
          if (view === "room") renderRoom(root);
          else if (view === "library" || activeTab === "片单") renderLibrary(root);
          else if (activeTab === "影评") renderReview(root);
          else renderHome(root);
          if (view !== "room") renderBottomTabs(root);
        } catch (e) {}
      }

      function renderBottomTabs(root) {
        try {
          if (!root) return;
          const old = root.querySelector("#pwBottomTabs"); if (old) old.remove();
          const bar = doc.createElement("div"); bar.id = "pwBottomTabs"; bar.className = "pw-bottom-tabs";
          const items = [{ id: "放映", ic: "▦" }, { id: "片单", ic: "🔖" }, { id: "影评", ic: "💬" }];
          bar.innerHTML = items.map(x => `<button class="pw-bottom-tab ${activeTab === x.id ? "active" : ""}" data-tab="${x.id}">${x.ic}<span>${x.id}</span></button>`).join("");
          bar.querySelectorAll("[data-tab]").forEach(b => safeOn(b, () => {
            activeTab = b.getAttribute("data-tab");
            view = activeTab === "片单" ? "library" : "home";
            if (activeTab === "影评") { reviewMergeMode = false; reviewSelectedIdx.clear(); }
            renderRoot();
          }));
          root.appendChild(bar);
        } catch (e) {}
      }

      function openRenameMaskSheet() {
        closeModal();
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        const curName = currentMaskName || "";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">给当前面具改名</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-field"><label>面具名字</label><input class="pw-input" id="pwMaskNameInput" value="${esc(curName)}" placeholder="输入显示名称"></div>
            <button class="pw-btn primary" id="pwMaskNameSave" style="width:100%;padding:12px">保存</button>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        safeOn(m("#pwMaskNameSave"), ev => {
          if (ev) ev.stopPropagation();
          const inp = m("#pwMaskNameInput"); if (!inp) return;
          const v = inp.value.trim();
          if (!v) { showHint("名字不能为空"); return; }
          const map = kvGet(ctx, MASK_NAMES_KEY, {});
          map[currentMaskId] = v; kvSet(ctx, MASK_NAMES_KEY, map);
          currentMaskName = v; closeModal(); renderRoot(); showHint("名称已保存");
        });
      }

      function renderHome(root) {
        if (!root) return;
        try {
          const { masks, mask, allowed } = getMaskAndPartners();
          const p = selectedPartners[0] || { name: "还没有角色", avatar: "" };
          const lastItem = library.find(x => x.id === room.itemId) || library[0];
          root.innerHTML = `
            <div class="pw-topbar">
              <div><div class="title">思观</div><div class="sub">先选面具，再选该面具绑定单聊的角色</div></div>
              <div class="pw-topbar-right">
                <button class="pw-icon-btn" id="pwOpenSettings" title="设置">⚙</button>
                <button class="pw-icon-btn" id="pwExitApp" title="退出插件">↩</button>
              </div>
            </div>
            <div class="pw-page">
              <div class="pw-section-title" style="margin-top:0">选择面具（用户身份）</div>
              <div class="pw-mask-row">
                <div class="pw-mask-bar" id="pwMaskBar">
                  ${masks.map(m => `<button class="pw-mask-chip ${m.id === currentMaskId ? "active" : ""}" data-mask="${esc(m.id)}">${esc(m.name)} (${m.chars.length})</button>`).join("")}
                </div>
                <button class="pw-mask-rename" id="pwRenameMaskBtn">✎ 改面具名</button>
              </div>
              <div class="pw-partner-title"><h2>选择搭档</h2><span id="pwSelCount">已选 ${selectedPartners.length} 位 / 本面具可邀 ${allowed.length} 位</span></div>
              <div class="pw-hero-partner">
                <div>
                  <h3 id="pwHeroName">${esc(selectedPartners.length ? selectedPartners.map(x => x.name).join("、") : "自己")}</h3>
                  <p id="pwHeroSub">${lastItem ? "上次看到《" + esc(lastItem.title) + "》" : "等你选好片子"}</p>
                  <button class="pw-enter-btn" id="pwEnterRoom">进入放映室</button>
                </div>
                <div class="pw-hero-avatar" id="pwHeroAva">${avatarHtml(p)}</div>
              </div>
              <div class="pw-partner-row" id="pwPartnerRow">
                ${allowed.length ? allowed.map(x => {
                  const active = selectedPartners.some(s => s.key === x.key) ? "active" : "";
                  return `<div class="pw-partner ${active}" data-partner="${esc(x.key)}">
                    <div class="ava">${avatarHtml(x)}</div>${active ? '<div class="check">✓</div>' : ""}
                    <div class="nm">${esc(x.name)}</div></div>`;
                }).join("") : '<div class="pw-small">当前面具没有绑定单聊角色。先去和角色开一个单聊再回来。</div>'}
              </div>
              <div class="pw-note">只显示当前面具绑定单聊的角色；当前最多选 ${maxPartners()} 位</div>
              <div class="pw-section-title">最近放映</div>
              ${lastItem ? `
                <div class="pw-recent-card">
                  <div class="pw-recent-thumb">${posterHtml(lastItem)}</div>
                  <div style="flex:1;min-width:0"><b>${esc(lastItem.title)}</b><span>第 ${Number(lastItem.lastEp ?? lastItem.currentEp ?? 0) + 1}/${lastItem.episodes.length} 集 · ${esc(lastItem.status || "未看")}</span></div>
                  <button class="pw-btn primary small" id="pwRecentEnter">继续</button>
                </div>` : `
                <div class="pw-recent-card"><div class="pw-recent-thumb">▷</div><div><b>还没有一起看过</b><span>第一次放映会留在这里</span></div></div>`}
              <div class="pw-row" style="margin-top:12px">
                <button class="pw-btn red" id="pwQuickAdd">＋ 从相册/链接存视频</button>
                <button class="pw-btn" id="pwQuickLib">打开片库</button>
                <button class="pw-btn" id="pwQuickWb">世界书</button>
              </div>
            </div>`;

          const maskBar = root.querySelector("#pwMaskBar");
          if (maskBar) {
            if (maskScrollLeft) { try { maskBar.scrollLeft = maskScrollLeft; } catch (e) {} }
            maskBar.querySelectorAll("[data-mask]").forEach(btn => safeOn(btn, () => {
              maskScrollLeft = maskBar.scrollLeft; partnerScrollLeft = 0;
              currentMaskId = btn.getAttribute("data-mask"); kvSet(ctx, MASK_KEY, currentMaskId);
              selectedPartners = []; renderRoot();
            }));
          }
          safeOn(root.querySelector("#pwRenameMaskBtn"), openRenameMaskSheet);
          const row = root.querySelector("#pwPartnerRow");
          if (row) {
            if (partnerScrollLeft) { try { row.scrollLeft = partnerScrollLeft; } catch (e) {} }
            const selCount = root.querySelector("#pwSelCount"), heroName = root.querySelector("#pwHeroName"), heroAva = root.querySelector("#pwHeroAva");
            row.querySelectorAll("[data-partner]").forEach(node => safeOn(node, () => {
              const prevScroll = row.scrollLeft, key = node.getAttribute("data-partner");
              const found = allowed.find(x => x.key === key); if (!found) return;
              const idx = selectedPartners.findIndex(s => s.key === key);
              if (idx >= 0) { if (selectedPartners.length > 1) selectedPartners.splice(idx, 1); }
              else { if (selectedPartners.length >= maxPartners()) showHint("当前最多选 " + maxPartners() + " 位"); else selectedPartners.push(found); }
              kvSet(ctx, PARTNER_MULTI_KEY, selectedPartners.map(x => x.key));
              row.querySelectorAll("[data-partner]").forEach(n => {
                const k = n.getAttribute("data-partner"), on = selectedPartners.some(s => s.key === k);
                n.classList.toggle("active", on);
                const oc = n.querySelector(".check");
                if (on && !oc) { const d = doc.createElement("div"); d.className = "check"; d.textContent = "✓"; n.appendChild(d); }
                else if (!on && oc) oc.remove();
              });
              partnerScrollLeft = prevScroll; try { row.scrollLeft = prevScroll; } catch (e) {}
              if (selCount) selCount.textContent = "已选 " + selectedPartners.length + " 位 / 本面具可邀 " + allowed.length + " 位";
              if (heroName) heroName.textContent = selectedPartners.length ? selectedPartners.map(x => x.name).join("、") : "自己";
              const first = selectedPartners[0] || {}; if (heroAva) heroAva.innerHTML = avatarHtml(first);
            }));
          }
          function enterRoomWithLast(lastItemArg) {
            if (!selectedPartners.length && allowed[0]) selectedPartners = [allowed[0]];
            kvSet(ctx, PARTNER_MULTI_KEY, selectedPartners.map(x => x.key));
            const inv = kvGet(ctx, INVITED_KEY, {}); selectedPartners.forEach(p => inv[p.key] = true); kvSet(ctx, INVITED_KEY, inv);
            const left = kvGet(ctx, LEFT_KEY, {}); selectedPartners.forEach(p => { delete left[p.key]; }); kvSet(ctx, LEFT_KEY, left);
            if (lastItemArg && !room.itemId) { room.itemId = lastItemArg.id; room.epIndex = Number(lastItemArg.lastEp ?? lastItemArg.currentEp ?? 0); }
            sessionStartTime = 0; sessionFinalized = false; sessionPartnersMap = {};
            view = "room"; renderRoot();
          }
          safeOn(root.querySelector("#pwEnterRoom"), () => enterRoomWithLast(lastItem));
          safeOn(root.querySelector("#pwRecentEnter"), () => { if (lastItem) enterRoomWithLast(lastItem); });
          safeOn(root.querySelector("#pwOpenSettings"), openSettingsSheet);
          safeOn(root.querySelector("#pwExitApp"), () => { cleanupAll(); close(); });
          safeOn(root.querySelector("#pwQuickAdd"), () => openAddSheet());
          safeOn(root.querySelector("#pwQuickLib"), () => { activeTab = "片单"; view = "library"; renderRoot(); });
          safeOn(root.querySelector("#pwQuickWb"), openWorldbookSheet);
        } catch (e) {}
      }

      function exitFullscreen() {
        try { doc.querySelectorAll(".pw-fs").forEach(n => { try { n.remove(); } catch (e) {} }); } catch (e) {}
        if (fsEl) {
          const t = fsVideoEl ? fsVideoEl.currentTime : 0;
          if (videoEl && fsVideoEl) { try { videoEl.currentTime = t; videoEl.playbackRate = currentRate; } catch (e) {} }
          try { fsEl.remove(); } catch (e) {}
        }
        fsEl = null; fsBoxEl = null; fsVideoEl = null; fsUiEl = null; fsChatEl = null; fsSeekFill = null; fsSeekThumb = null; fsTimeEl = null; fsTipEl = null; fsSubEl = null;
      }
      function cleanupAll() {
        try { closeModal(); } catch (e) {}
        try { if (videoEl) videoEl.pause(); } catch (e) {}
        try { exitFullscreen(); } catch (e) {}
        try { finalizeWatchSession(); } catch (e) {}
        try { clearState(); } catch (e) {}
        try { if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; } } catch (e) {}
        try { if (hintEl) { hintEl.remove(); hintEl = null; } } catch (e) {}
        try { doc.querySelectorAll(".pw-modal-host").forEach(n => { try { n.remove(); } catch (e) {} }); } catch (e) {}
        try { el.innerHTML = ""; el.style.cssText = ""; } catch (e) {}
      }
      function goBackHomeFromRoom() {
        try { closeModal(); } catch (e) {}
        try { if (videoEl) videoEl.pause(); } catch (e) {}
        try { exitFullscreen(); } catch (e) {}
        try { finalizeWatchSession(); } catch (e) {}
        try { clearState(); } catch (e) {}
        view = "home"; activeTab = "放映"; renderRoot();
      }

      function deleteItemById(id) {
        const it = library.find(x => x.id === id); if (!it) return;
        if (!canEditItem(it)) { showHint("只有发布者可以删除此片"); return; }
        openConfirmSheet("删除此片", "确定删除《" + (it.title || "未命名") + "》？视频文件也会从本机片库移除。", async () => {
          for (const ep of it.episodes || []) { if (ep.videoId) { try { await idbDel(ep.videoId); } catch (e) {} } }
          library = library.filter(x => x.id !== id); saveLib();
          if (room.itemId === id) {
            try { if (videoEl) videoEl.pause(); } catch (e) {}
            try { exitFullscreen(); } catch (e) {}
            sessionFinalized = true; clearState(); room.itemId = null; room.epIndex = 0; view = "home"; activeTab = "放映";
          }
          renderRoot(); showHint("已删除");
        });
      }

      function openEditItemSheet(itemId) {
        const it = library.find(x => x.id === itemId); if (!it) return;
        if (!canEditItem(it)) { showHint("只有发布者可以修改此片"); return; }
        closeModal();
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">编辑发布内容</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-field"><label>片名</label><input class="pw-input" id="pwEditTitle" value="${esc(it.title || "")}"></div>
            <div class="pw-row">
              <div class="pw-field" style="flex:1"><label>分类</label>
                <select class="pw-select" id="pwEditCat">${["剧集", "电影", "综艺", "动漫", "短剧"].map(c => `<option value="${c}" ${it.category === c ? "selected" : ""}>${c}</option>`).join("")}</select>
              </div>
              <div class="pw-field" style="flex:1"><label>可见性</label>
                <select class="pw-select" id="pwEditVis">
                  <option value="private" ${it.visibility !== "public" ? "selected" : ""}>不公开</option>
                  <option value="public" ${it.visibility === "public" ? "selected" : ""}>公开</option>
                </select>
              </div>
            </div>
            <div class="pw-field"><label>自定义封面（不选则按片名生成白底文字封面）</label><input type="file" id="pwEditCover" accept="image/*"></div>
            <div class="pw-section-title">集数管理</div>
            <div id="pwEditEps"></div>
            <div class="pw-field"><label>批量粘贴直链（每行一集，公开后别人可直接在线看）</label>
              <textarea class="pw-textarea" id="pwEditUrlBatch" placeholder="https://.../01.mp4&#10;https://.../02.mp4"></textarea>
              <button class="pw-btn small green" id="pwEditApplyUrls" style="margin-top:4px">应用直链到各集</button>
            </div>
            <div class="pw-row" style="margin-top:8px">
              <button class="pw-btn green small" id="pwEditAppendEp">＋追加剧集</button>
              <input type="file" id="pwEditAppendFile" accept="video/*" multiple hidden>
              <button class="pw-btn primary" id="pwEditSave" style="margin-left:auto">保存修改</button>
            </div>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));

        const eps = it.episodes || [];
        let pendingAppend = [];
        function renderEpsEdit() {
          try {
            const box = m("#pwEditEps"); if (!box) return;
            box.innerHTML = eps.map((ep, i) => `
              <div class="pw-ep-edit-row">
                <span style="font-size:11px;font-weight:800">第${i + 1}集</span>
                <input class="pw-input" data-ep-name="${i}" value="${esc(ep.name || ("第" + (i + 1) + "集"))}">
                <button class="pw-mini-btn" data-ep-up="${i}">↑</button>
                <button class="pw-mini-btn" data-ep-down="${i}">↓</button>
                <button class="pw-mini-btn red" data-ep-del="${i}">删集</button>
                <input class="pw-input ep-url" data-ep-url="${i}" value="${esc(ep.remoteUrl || "")}" placeholder="本集视频直链(.mp4)，可留空">
              </div>`).join("") + (pendingAppend.length ? `<div class="pw-small">待追加 ${pendingAppend.length} 个新视频（保存后加入）</div>` : "");
            box.querySelectorAll("[data-ep-name]").forEach(inp => inp.oninput = () => { const idx = Number(inp.getAttribute("data-ep-name")); if (eps[idx]) eps[idx].name = inp.value.trim() || ("第" + (idx + 1) + "集"); });
            box.querySelectorAll("[data-ep-url]").forEach(inp => inp.oninput = () => { const idx = Number(inp.getAttribute("data-ep-url")); if (eps[idx]) eps[idx].remoteUrl = inp.value.trim(); });
            box.querySelectorAll("[data-ep-up]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); const i = Number(b.getAttribute("data-ep-up")); if (i > 0) { const t = eps[i - 1]; eps[i - 1] = eps[i]; eps[i] = t; renderEpsEdit(); } }));
            box.querySelectorAll("[data-ep-down]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); const i = Number(b.getAttribute("data-ep-down")); if (i < eps.length - 1) { const t = eps[i + 1]; eps[i + 1] = eps[i]; eps[i] = t; renderEpsEdit(); } }));
            box.querySelectorAll("[data-ep-del]").forEach(b => safeOn(b, ev => {
              if (ev) ev.stopPropagation();
              const i = Number(b.getAttribute("data-ep-del"));
              openConfirmSheet("删除集数", "确定删除第" + (i + 1) + "集？", async () => {
                const ep = eps[i]; if (ep && ep.videoId) { try { await idbDel(ep.videoId); } catch (e) {} }
                eps.splice(i, 1); closeModal(); openEditItemSheet(itemId);
              });
            }));
          } catch (e) {}
        }
        renderEpsEdit();
        safeOn(m("#pwEditApplyUrls"), ev => {
          if (ev) ev.stopPropagation();
          const urls = (m("#pwEditUrlBatch").value || "").split(/\n+/).map(s => s.trim()).filter(s => /^https?:\/\//i.test(s));
          if (!urls.length) { showHint("没有识别到 http(s) 直链"); return; }
          for (let i = 0; i < eps.length && i < urls.length; i++) eps[i].remoteUrl = urls[i];
          renderEpsEdit(); showHint("已应用直链到前 " + Math.min(eps.length, urls.length) + " 集");
        });
        const appendFile = m("#pwEditAppendFile"), appendBtn = m("#pwEditAppendEp");
        if (appendBtn && appendFile) appendBtn.onclick = () => appendFile.click();
        if (appendFile) appendFile.onchange = () => {
          const fs = Array.from(appendFile.files || []); appendFile.value = "";
          if (fs.length) { pendingAppend = pendingAppend.concat(fs); renderEpsEdit(); }
        };
        safeOn(m("#pwEditSave"), async ev => {
          if (ev) ev.stopPropagation();
          const saveBtn = m("#pwEditSave"); if (saveBtn) saveBtn.disabled = true;
          try {
            const titleInp = m("#pwEditTitle"), catSel = m("#pwEditCat"), visSel = m("#pwEditVis");
            it.title = (titleInp && titleInp.value.trim()) || it.title;
            if (catSel) it.category = catSel.value;
            if (visSel) it.visibility = visSel.value;
            const coverInp = m("#pwEditCover"), coverFile = coverInp && coverInp.files && coverInp.files[0];
            if (coverFile) {
              const du = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result || ""); r.onerror = () => res(""); r.readAsDataURL(coverFile); });
              if (du) it.poster = du;
            } else it.poster = makeTitleCover(it.title, it.category, doc);
            for (const f of pendingAppend) {
              const vid = uid(); await idbPut({ id: vid, blob: f, name: f.name });
              it.episodes.push({ id: uid(), videoId: vid, remoteUrl: "", name: f.name, duration: await getDuration(f, doc), watched: false, lastTime: 0 });
            }
            it.episodes = eps.filter(Boolean);
            if (it.episodes.length > 1) it.category = "剧集";
            saveLib(); closeModal(); showHint("已保存修改"); renderRoot();
          } catch (e) { showHint("保存失败：" + (e && e.message ? e.message : e)); }
          finally { if (saveBtn) saveBtn.disabled = false; }
        });
      }

      function filteredLibrary() {
        let list = library.slice();
        if (activeLibTab === "公开") list = list.filter(x => x.visibility === "public");
        else if (activeLibTab === "不公开") list = list.filter(x => x.visibility !== "public");
        else if (activeLibTab !== "全部") list = list.filter(x => (x.category || "电影") === activeLibTab);
        const kw = searchText.trim().toLowerCase();
        if (kw) list = list.filter(x => String(x.title || "").toLowerCase().includes(kw) || String(x.category || "").toLowerCase().includes(kw) || String(x.status || "").toLowerCase().includes(kw));
        return list;
      }

      function renderLibrary(root) {
        if (!root) return;
        try {
          const tabs = ["全部", "剧集", "电影", "综艺", "动漫", "短剧", "公开", "不公开"];
          root.innerHTML = `
            <div class="pw-topbar"><div><div class="title">片单</div><div class="sub" id="pwLibSub">共 ${library.length} 部</div></div><button class="pw-icon-btn" id="pwAddTop">＋</button></div>
            <div class="pw-page">
              <div class="pw-search"><span>🔍</span><input id="pwSearchInput" placeholder="搜片名 / 分类" value="${esc(searchText)}"><button class="pw-btn small" id="pwPublicBtn">公开片单</button></div>
              <div class="pw-tabs">${tabs.map(t => `<button class="pw-tab ${activeLibTab === t ? "active" : ""}" data-libtab="${t}">${t}</button>`).join("")}</div>
              <div id="pwLibGridHost"></div>
            </div>`;
          renderBottomTabs(root);
          const searchInput = root.querySelector("#pwSearchInput"), gridHost = root.querySelector("#pwLibGridHost"), libSub = root.querySelector("#pwLibSub");
          function updateGrid() {
            try {
              if (!gridHost) return;
              const list = filteredLibrary();
              if (libSub) libSub.textContent = searchText.trim() ? ("找到 " + list.length + " 部 · 共 " + library.length + " 部") : ("共 " + library.length + " 部");
              if (!list.length) gridHost.innerHTML = `<div class="pw-empty"><b>没有匹配的片子</b><br>${searchText.trim() ? "换个关键词试试" : "点右上角「＋」从相册或直链入库。"}</div>`;
              else gridHost.innerHTML = `<div class="pw-grid">${list.map(it => {
                const pub = it.visibility === "public", editable = canEditItem(it);
                const hasUrl = (it.episodes || []).some(e => e && e.remoteUrl);
                return `<div class="pw-card" data-open-item="${esc(it.id)}">
                  <div class="pw-poster">${posterHtml(it)}<span class="pw-badge-tl">${esc(it.category || "电影")}</span><span class="pw-badge-tr ${pub ? "pub" : "gold"}">${pub ? "公开" : it.episodes.length + "集"}</span></div>
                  <div class="pw-card-title">${esc(it.title)}</div>
                  <div class="pw-card-sub">${esc(it.status || "未看")} · ${it.episodes.length}集${hasUrl ? " · 直链" : ""}${editable ? " · 发布者" : ""}</div>
                  <div class="pw-owner-actions">
                    ${editable ? `<button class="pw-mini-btn blue" data-edit-item="${esc(it.id)}">编辑</button><button class="pw-mini-btn red" data-del-item="${esc(it.id)}">删除</button>` : `<span class="pw-mini-btn">仅发布者可删改</span>`}
                  </div></div>`;
              }).join("")}</div>`;
              gridHost.querySelectorAll("[data-edit-item]").forEach(btn => safeOn(btn, ev => { if (ev) ev.stopPropagation(); openEditItemSheet(btn.getAttribute("data-edit-item")); }));
              gridHost.querySelectorAll("[data-del-item]").forEach(btn => safeOn(btn, ev => { if (ev) ev.stopPropagation(); deleteItemById(btn.getAttribute("data-del-item")); }));
              gridHost.querySelectorAll("[data-open-item]").forEach(card => safeOn(card, () => {
                const id = card.getAttribute("data-open-item"), it = library.find(x => x.id === id); if (!it) return;
                finalizeWatchSession(); room.itemId = id;
                room.epIndex = Math.max(0, Math.min(Number(it.lastEp ?? it.currentEp ?? 0), Math.max(0, it.episodes.length - 1)));
                kvSet(ctx, LAST_ITEM_KEY, id); sessionStartTime = 0; sessionFinalized = false; sessionPartnersMap = {};
                view = "room"; renderRoot();
              }));
            } catch (e) {}
          }
          if (searchInput) searchInput.oninput = () => { searchText = searchInput.value || ""; updateGrid(); };
          safeOn(root.querySelector("#pwAddTop"), () => openAddSheet());
          safeOn(root.querySelector("#pwPublicBtn"), openPublicSheet);
          root.querySelectorAll("[data-libtab]").forEach(b => safeOn(b, () => {
            activeLibTab = b.getAttribute("data-libtab");
            root.querySelectorAll("[data-libtab]").forEach(x => x.classList.toggle("active", x === b));
            updateGrid();
          }));
          updateGrid();
        } catch (e) {}
      }

      function openEditHistorySheet(idx) {
        const hist = readHistory(ctx), h = hist[idx];
        if (!h) { showHint("记忆不存在"); return; }
        closeModal();
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">编辑放映记忆</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-field"><label>标题/片名</label><input class="pw-input" id="pwHistTitle" value="${esc(h.title || "")}"></div>
            <div class="pw-field"><label>参与角色</label><input class="pw-input" id="pwHistPartners" value="${esc(h.partners || "")}"></div>
            <div class="pw-field"><label>时间</label><input class="pw-input" id="pwHistTime" value="${esc(h.timeText || "")}"></div>
            <div class="pw-field"><label>记忆内容（摘要）</label><textarea class="pw-textarea" id="pwHistSummary">${esc(h.summary || h.fullChat || "")}</textarea></div>
            <button class="pw-btn primary" id="pwHistSave" style="width:100%;padding:12px;margin-top:6px">保存修改</button>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        safeOn(m("#pwHistSave"), ev => {
          if (ev) ev.stopPropagation();
          const all = readHistory(ctx); if (!all[idx]) { closeModal(); return; }
          all[idx].title = (m("#pwHistTitle") && m("#pwHistTitle").value.trim()) || all[idx].title;
          all[idx].partners = (m("#pwHistPartners") && m("#pwHistPartners").value.trim()) || all[idx].partners;
          all[idx].timeText = (m("#pwHistTime") && m("#pwHistTime").value.trim()) || all[idx].timeText;
          all[idx].summary = (m("#pwHistSummary") && m("#pwHistSummary").value.trim()) || "";
          saveHistory(ctx, all); closeModal(); renderRoot(); showHint("记忆已更新");
        });
      }

      function copyHistoryByIdx(idx) {
        const h = readHistory(ctx)[idx]; if (!h) return;
        const txt = ((h.summary || h.fullChat || "") + "\n" + ((h.privateNotes && Object.values(h.privateNotes).flat().join("\n")) || "")).trim();
        copyTextWithFallback("复制放映记忆", txt, "已复制该条记忆", "系统未允许自动复制，请长按文本框全选后复制。");
      }

      function deleteHistoryByIdx(idx) {
        openConfirmSheet("删除记忆", "确定删除这条放映记忆吗？", () => {
          const all = readHistory(ctx); all.splice(idx, 1); saveHistory(ctx, all);
          reviewSelectedIdx.clear(); renderRoot(); showHint("已删除记忆");
        });
      }

      function mergeSelectedHistory() {
        if (reviewSelectedIdx.size < 2) { showHint("至少选择2条记忆才能合并"); return; }
        const all = readHistory(ctx);
        const chosen = [...reviewSelectedIdx].filter(i => all[i]).sort((a, b) => (all[a].startedAt || all[a].ts || 0) - (all[b].startedAt || all[b].ts || 0));
        if (chosen.length < 2) { showHint("至少选择2条有效记忆"); return; }
        const items = chosen.map(i => all[i]);
        const titles = [...new Set(items.map(x => x.title || "未命名"))];
        const partners = [...new Set(items.map(x => x.partners || "自己"))].join("、");
        const maskNames = [...new Set(items.map(x => resolveHistoryMaskName(x)))].join(" / ");
        const starts = items.map(x => x.startedAt || x.ts || Date.now());
        const ends = items.map(x => x.endedAt || x.ts || Date.now());
        const timeText = new Date(Math.min(...starts)).toLocaleString() + " ~ " + new Date(Math.max(...ends)).toLocaleString();
        const mergedChat = items.map(x => x.fullChat || "").filter(Boolean).join("\n---\n").slice(0, 4000);
        const mergedSum = "【合并观影记忆（共" + items.length + "条）】" + timeText + "；面具：" + maskNames + "；参与：" + partners + "；片名：" + titles.join(" / ") + "\n" + items.map(x => (x.summary || "").slice(0, 400)).join("\n");
        const mergedPrivate = {};
        items.forEach(x => {
          if (x.privateNotes && typeof x.privateNotes === "object") {
            Object.keys(x.privateNotes).forEach(k => {
              if (!mergedPrivate[k]) mergedPrivate[k] = [];
              mergedPrivate[k] = mergedPrivate[k].concat(x.privateNotes[k] || []);
            });
          }
        });
        const latest = items[items.length - 1];
        const merged = {
          ts: Date.now(), timeText, title: titles.join(" / "),
          epIndex: latest.epIndex || 0, epTotal: latest.epTotal || 1,
          status: "合并记忆", partners, maskId: latest.maskId || currentMaskId, maskName: maskNames,
          sessionIds: [...new Set(items.flatMap(x => x.sessionIds || []))],
          summary: mergedSum, privateNotes: mergedPrivate, fullChat: mergedChat,
          startedAt: Math.min(...starts), endedAt: Math.max(...ends),
          progress: latest.progress || "", mergedCount: items.length
        };
        chosen.sort((a, b) => b - a).forEach(i => all.splice(i, 1));
        all.unshift(merged); saveHistory(ctx, all);
        reviewSelectedIdx.clear(); reviewMergeMode = false; renderRoot(); showHint("已合并 " + items.length + " 条记忆");
      }

      function renderReview(root) {
        if (!root) return;
        try {
          const hist = readHistory(ctx).slice(0, 40), groups = {}, groupOrder = [];
          hist.forEach((h, idx) => {
            const key = resolveHistoryMaskName(h) || "未分面具";
            if (!groups[key]) { groups[key] = []; groupOrder.push(key); }
            groups[key].push({ h, idx });
          });
          const selectedCount = reviewSelectedIdx.size;
          root.innerHTML = `
            <div class="pw-topbar"><div><div class="title">影评 / 放映记录</div><div class="sub">线上观影记忆 · 按面具分组</div></div>
              <div class="pw-topbar-right">
                <button class="pw-icon-btn" id="pwReviewMergeToggle" title="选择合并">${reviewMergeMode ? "取消" : "合并"}</button>
                <button class="pw-icon-btn" id="pwReviewPublic">⇄</button>
              </div>
            </div>
            <div class="pw-page">
              ${reviewMergeMode ? `<div class="pw-merge-bar"><span>已选 ${selectedCount} 条</span><div style="display:flex;gap:6px"><button class="pw-btn small" id="pwMergeClearSel">清空选择</button><button class="pw-btn small green" id="pwMergeDo">合并所选</button></div></div>` : ""}
              ${hist.length ? groupOrder.map(gname => {
                const arr = groups[gname] || [];
                return `
                  <div class="pw-mem-group"><span>${esc(gname)}</span><span style="font-size:11px;opacity:.7;font-weight:700">${arr.length} 条</span></div>
                  ${arr.map(item => {
                    const { h, idx } = item, isSel = reviewSelectedIdx.has(idx);
                    return `<div class="pw-mem-card ${isSel ? "selected" : ""}" data-mem-card="${idx}">
                      <div class="pw-mem-top">${reviewMergeMode ? `<input type="checkbox" data-mem-check="${idx}" ${isSel ? "checked" : ""}>` : ""}<div class="pw-mem-title">${esc(h.title || "未命名")} · 第${Number(h.epIndex || 0) + 1}集</div></div>
                      <div class="pw-mem-sub">${esc(h.timeText || "")} · ${esc(h.partners || "")}${h.status ? " · " + esc(h.status) : ""}</div>
                      <div class="pw-mem-body">${esc((h.summary || h.fullChat || "").slice(0, 600))}</div>
                      <div class="pw-mem-actions">
                        <button class="pw-mini-btn" data-mem-copy="${idx}">复制</button>
                        <button class="pw-mini-btn blue" data-mem-edit="${idx}">编辑</button>
                        <button class="pw-mini-btn red" data-mem-del="${idx}">删除</button>
                      </div></div>`;
                  }).join("")}`;
              }).join("") : '<div class="pw-empty">还没有放映记忆。</div>'}
            </div>`;
          renderBottomTabs(root);
          safeOn(root.querySelector("#pwReviewPublic"), openPublicSheet);
          safeOn(root.querySelector("#pwReviewMergeToggle"), () => { reviewMergeMode = !reviewMergeMode; reviewSelectedIdx.clear(); renderRoot(); });
          safeOn(root.querySelector("#pwMergeClearSel"), () => { reviewSelectedIdx.clear(); renderRoot(); });
          safeOn(root.querySelector("#pwMergeDo"), mergeSelectedHistory);
          root.querySelectorAll("[data-mem-check]").forEach(chk => chk.onchange = () => {
            const idx = Number(chk.getAttribute("data-mem-check"));
            if (chk.checked) reviewSelectedIdx.add(idx); else reviewSelectedIdx.delete(idx);
            renderRoot();
          });
          root.querySelectorAll("[data-mem-copy]").forEach(btn => safeOn(btn, ev => { if (ev) ev.stopPropagation(); copyHistoryByIdx(Number(btn.getAttribute("data-mem-copy"))); }));
          root.querySelectorAll("[data-mem-edit]").forEach(btn => safeOn(btn, ev => { if (ev) ev.stopPropagation(); openEditHistorySheet(Number(btn.getAttribute("data-mem-edit"))); }));
          root.querySelectorAll("[data-mem-del]").forEach(btn => safeOn(btn, ev => { if (ev) ev.stopPropagation(); deleteHistoryByIdx(Number(btn.getAttribute("data-mem-del"))); }));
          root.querySelectorAll("[data-mem-card]").forEach(card => safeOn(card, ev => {
            if (ev && ev.target && ev.target.closest && ev.target.closest("button")) return;
            if (!reviewMergeMode) return;
            const idx = Number(card.getAttribute("data-mem-card"));
            if (reviewSelectedIdx.has(idx)) reviewSelectedIdx.delete(idx); else reviewSelectedIdx.add(idx);
            renderRoot();
          }));
        } catch (e) {}
      }

      function openAddSheet(preFiles) {
        closeModal();
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">存入片库</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-row">
              <button class="pw-btn red" id="pwPick">从相册选视频（可连续选）</button>
              <input type="file" id="pwFile" accept="video/*" multiple hidden>
              <button class="pw-btn small" id="pwClearPending">清空已选</button>
            </div>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwMerge" checked> 多选自动合并为同一部多集</label>
            <div class="pw-small" id="pwPending">尚未选择视频。</div>
            <div class="pw-field"><label>或粘贴视频直链（每行一集；公开后其他用户可直接在线看）</label>
              <textarea class="pw-textarea" id="pwUrlList" placeholder="https://.../01.mp4&#10;https://.../02.mp4"></textarea>
            </div>
            <div class="pw-field"><label>片名（默认取文件名，可改成剧名）</label><input class="pw-input" id="pwTitle" placeholder="例如：爱情公寓3"></div>
            <div class="pw-field"><label>自定义封面（不选则自动生成白底文字封面）</label><input type="file" id="pwCoverFile" accept="image/*"></div>
            <div class="pw-row">
              <div class="pw-field" style="flex:1"><label>分类</label>
                <select class="pw-select" id="pwCat"><option value="剧集">剧集</option><option value="电影">电影</option><option value="综艺">综艺</option><option value="动漫">动漫</option><option value="短剧">短剧</option></select>
              </div>
              <div class="pw-field" style="flex:1"><label>可见性</label>
                <select class="pw-select" id="pwVis"><option value="private">不公开</option><option value="public">公开</option></select>
              </div>
            </div>
            <button class="pw-btn primary" id="pwSave" style="width:100%;padding:12px">入库</button>
            <div class="pw-small">提示：本地相册视频只保存在本机；如要其他用户直接在线观看，请填公网视频直链（.mp4 等）并公开，再把公开片单发给对方导入。</div>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        const fileInput = m("#pwFile"), pendingEl = m("#pwPending");
        let pendingFiles = Array.isArray(preFiles) ? preFiles.slice() : [];
        function updatePending() {
          try {
            const mergeCheck = m("#pwMerge"), merge = mergeCheck ? mergeCheck.checked : true;
            if (!pendingEl) return;
            if (!pendingFiles.length) { pendingEl.textContent = "尚未选择本地视频（也可只填下方直链）。"; return; }
            const names = pendingFiles.map(f => f.name).join("、");
            pendingEl.textContent = "已选 " + pendingFiles.length + " 个：" + names + (pendingFiles.length > 1 ? (merge ? "（将合并为同一部多集）" : "（将各自独立成片）") : "");
          } catch (e) {}
        }
        updatePending();
        const mergeCheck = m("#pwMerge"); if (mergeCheck) mergeCheck.onchange = updatePending;
        const pickBtn = m("#pwPick"); if (pickBtn && fileInput) pickBtn.onclick = () => fileInput.click();
        if (fileInput) fileInput.onchange = () => {
          const fs = Array.from(fileInput.files || []);
          fs.forEach(f => { if (!pendingFiles.some(x => x.name === f.name && x.size === f.size && x.lastModified === f.lastModified)) pendingFiles.push(f); });
          fileInput.value = ""; updatePending();
        };
        safeOn(m("#pwClearPending"), () => { pendingFiles = []; updatePending(); });
        safeOn(m("#pwSave"), async () => {
          const files = pendingFiles.slice();
          const urlText = (m("#pwUrlList") && m("#pwUrlList").value) || "";
          const urls = urlText.split(/\n+/).map(s => s.trim()).filter(s => /^https?:\/\//i.test(s));
          if (!files.length && !urls.length) { showHint("先选视频或填视频直链"); return; }
          const saveBtn = m("#pwSave"); if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = "正在入库…"; }
          try {
            const titleInp = m("#pwTitle"), visSel = m("#pwVis"), catSel = m("#pwCat"), mergeChk = m("#pwMerge");
            const title = titleInp ? titleInp.value.trim() : "";
            const visibility = visSel ? visSel.value : "private";
            const category = catSel ? catSel.value : "剧集";
            const merge = mergeChk ? mergeChk.checked : true;
            const coverInp = m("#pwCoverFile"), coverFile = coverInp && coverInp.files && coverInp.files[0];
            let customCover = "";
            if (coverFile) customCover = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result || ""); r.onerror = () => res(""); r.readAsDataURL(coverFile); });
            const makeCover = t => customCover || makeTitleCover(t || "未命名", category, doc);
            if (merge || files.length + urls.length === 1) {
              const eps = [];
              for (let i = 0; i < files.length; i++) {
                const f = files[i], vid = uid(); await idbPut({ id: vid, blob: f, name: f.name });
                eps.push({ id: uid(), videoId: vid, remoteUrl: "", name: f.name, duration: await getDuration(f, doc), watched: false, lastTime: 0 });
              }
              urls.forEach(u => eps.push({ id: uid(), videoId: "", remoteUrl: u, name: "第" + (eps.length + 1) + "集", duration: 0, watched: false, lastTime: 0 }));
              const finalTitle = title || (files.length ? cleanTitle(files[0].name) : "直链视频");
              const item = { id: uid(), title: finalTitle, category: eps.length > 1 ? "剧集" : category, owner: "我", visibility, status: "未看", currentEp: 0, lastEp: 0, autoNext: true, note: "", poster: makeCover(finalTitle), createdAt: Date.now(), episodes: eps };
              library.unshift(item); room.itemId = item.id; room.epIndex = 0; kvSet(ctx, LAST_ITEM_KEY, item.id);
            } else {
              let firstId = "";
              for (const f of files) {
                const vid = uid(); await idbPut({ id: vid, blob: f, name: f.name });
                const finalTitle = title || cleanTitle(f.name);
                const item = { id: uid(), title: finalTitle, category, owner: "我", visibility, status: "未看", currentEp: 0, lastEp: 0, autoNext: true, note: "", poster: makeCover(finalTitle), createdAt: Date.now(), episodes: [{ id: uid(), videoId: vid, remoteUrl: "", name: f.name, duration: await getDuration(f, doc), watched: false, lastTime: 0 }] };
                library.unshift(item); if (!firstId) firstId = item.id;
              }
              urls.forEach((u, i) => {
                const finalTitle = (title ? title + " " : "") + "直链" + (i + 1);
                const item = { id: uid(), title: finalTitle, category, owner: "我", visibility, status: "未看", currentEp: 0, lastEp: 0, autoNext: true, note: "", poster: makeCover(finalTitle), createdAt: Date.now(), episodes: [{ id: uid(), videoId: "", remoteUrl: u, name: "第1集", duration: 0, watched: false, lastTime: 0 }] };
                library.unshift(item); if (!firstId) firstId = item.id;
              });
              room.itemId = firstId; room.epIndex = 0; if (firstId) kvSet(ctx, LAST_ITEM_KEY, firstId);
            }
            saveLib(); closeModal(); showHint("已入库"); renderRoot();
          } catch (e) { showHint("入库失败：" + (e && e.message ? e.message : e)); }
          finally { if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = "入库"; } }
        });
      }

      function openSettingsSheet() {
        closeModal();
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        const curItem = currentItem();
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">连麦影视房设置</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-row" style="margin-bottom:8px">
              <button class="pw-btn small primary" id="pwSetOpenWb">选择世界书</button>
              ${curItem && canEditItem(curItem) ? '<button class="pw-btn small" id="pwSetEditItem">编辑当前影片</button>' : ""}
            </div>
            <div class="pw-field"><label>角色观影语气</label><input class="pw-input" id="pwToneInput" value="${esc(ctx.kit.prefs.get("charTone") || "")}"></div>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwVisionSet" ${ctx.kit.prefs.get("visionInject") !== false ? "checked" : ""}> 自动把当前帧/字幕条注入主聊天（需视觉模型）</label>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwLiveSet" ${ctx.kit.prefs.get("autoLiveGrab") !== false ? "checked" : ""}> 播放时实时自动抓帧与字幕条</label>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwOcrSet" ${ctx.kit.prefs.get("autoOcrSubtitle") !== false ? "checked" : ""}> 自动裁剪底部硬字幕条</label>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwProactiveSet" ${ctx.kit.prefs.get("proactiveSpeak") === true ? "checked" : ""}> 角色主动开口评论（约25秒一次）</label>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwMultiSet" ${ctx.kit.prefs.get("multiWatch") === true ? "checked" : ""}> 允许多人一起看（关闭=仅1位最稳；开启最多2位）</label>
            <div class="pw-field"><label>可选 OCR 接口地址</label><input class="pw-input" id="pwOcrEndpoint" value="${esc(ctx.kit.prefs.get("ocrEndpoint") || "")}"></div>
            <label class="pw-small" style="display:block;margin:6px 0"><input type="checkbox" id="pwWbMainSet" ${ctx.kit.prefs.get("worldbookMain") !== false ? "checked" : ""}> 选中的世界书也注入主聊天提示词</label>
            <button class="pw-btn primary" id="pwSaveSet" style="width:100%;padding:12px;margin-top:8px">保存设置</button>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        safeOn(m("#pwSetOpenWb"), ev => { if (ev) ev.stopPropagation(); closeModal(); openWorldbookSheet(); });
        safeOn(m("#pwSetEditItem"), ev => { if (ev) ev.stopPropagation(); closeModal(); if (curItem) openEditItemSheet(curItem.id); });
        safeOn(m("#pwSaveSet"), ev => {
          if (ev) ev.stopPropagation();
          try {
            ctx.kit.prefs.set("charTone", m("#pwToneInput").value.trim());
            ctx.kit.prefs.set("visionInject", !!m("#pwVisionSet").checked);
            ctx.kit.prefs.set("autoLiveGrab", !!m("#pwLiveSet").checked);
            ctx.kit.prefs.set("autoOcrSubtitle", !!m("#pwOcrSet").checked);
            ctx.kit.prefs.set("proactiveSpeak", !!m("#pwProactiveSet").checked);
            ctx.kit.prefs.set("multiWatch", !!m("#pwMultiSet").checked);
            ctx.kit.prefs.set("ocrEndpoint", m("#pwOcrEndpoint").value.trim());
            ctx.kit.prefs.set("worldbookMain", !!m("#pwWbMainSet").checked);
          } catch (e) {}
          closeModal(); showHint("设置已保存");
        });
      }

      function openWorldbookSheet() {
        closeModal();
        getMaskAndPartners();
        const maskId = currentMaskId || "default";
        const selected = kvGet(ctx, WB_SELECTED_KEY, {});
        const manual = String(kvGet(ctx, MANUAL_WB_KEY, "") || "");
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">选择世界书</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-small">勾选要带入本次观影的世界书内容（仅显示当前身份相关设定）。</div>
            <div class="pw-row" style="margin:6px 0">
              <button class="pw-btn small primary" id="pwWbRefresh">刷新</button>
              <button class="pw-btn small" id="pwWbClear">全部取消</button>
              <span class="pw-small" id="pwWbCount"></span>
            </div>
            <div id="pwWbList"></div>
            <div class="pw-field">
              <label>手动添加世界书（可选）</label>
              <textarea class="pw-textarea" id="pwManualWb" placeholder="在这里粘贴世界书或设定内容…">${esc(manual)}</textarea>
            </div>
            <button class="pw-btn primary" id="pwWbSave" style="width:100%;padding:12px;margin-top:8px">保存选择</button>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        let localSelected = Object.assign({}, selected || {});
        function renderWbList() {
          try {
            const books = discoverWorldbooks(maskId), listEl = m("#pwWbList"), countEl = m("#pwWbCount");
            if (countEl) countEl.textContent = "可用 " + books.length + " 条";
            if (!listEl) return;
            if (!books.length) { listEl.innerHTML = '<div class="pw-empty">暂无可选世界书。可先在主聊天与当前角色对话触发一次，再点「刷新」。</div>'; return; }
            listEl.innerHTML = books.map((b, idx) => `
              <div class="pw-recent-card" style="margin-bottom:8px;align-items:flex-start;padding:10px">
                <input type="checkbox" data-wb-id="${esc(b.id)}" ${localSelected[b.id] ? "checked" : ""} style="margin-top:3px">
                <div style="flex:1;min-width:0"><b>${esc(b.title || ("设定 " + (idx + 1)))}</b>
                  <div class="pw-small">${esc(b.text.slice(0, 160))}${b.text.length > 160 ? "…" : ""}</div></div>
              </div>`).join("");
            listEl.querySelectorAll("[data-wb-id]").forEach(inp => inp.onchange = () => {
              const id = inp.getAttribute("data-wb-id");
              if (inp.checked) localSelected[id] = true; else delete localSelected[id];
            });
          } catch (e) {}
        }
        renderWbList();
        safeOn(m("#pwWbRefresh"), ev => { if (ev) ev.stopPropagation(); renderWbList(); showHint("已刷新：当前身份找到 " + discoverWorldbooks(maskId).length + " 条"); });
        safeOn(m("#pwWbClear"), ev => { if (ev) ev.stopPropagation(); localSelected = {}; renderWbList(); showHint("已清空选择"); });
        safeOn(m("#pwWbSave"), ev => {
          if (ev) ev.stopPropagation();
          const map = {};
          host.querySelectorAll("[data-wb-id]").forEach(inp => { if (inp.checked) map[inp.getAttribute("data-wb-id")] = true; });
          kvSet(ctx, WB_SELECTED_KEY, map);
          const ta = m("#pwManualWb"); kvSet(ctx, MANUAL_WB_KEY, ta ? ta.value.trim() : "");
          closeModal(); showHint("已保存 " + (Object.keys(map).length + (ta && ta.value.trim() ? 1 : 0)) + " 项设定");
        });
      }

      function openPublicSheet() {
        closeModal();
        const pubs = library.filter(x => x.visibility === "public");
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">公开片单</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-small">导出 JSON 包含片名/分类/封面/集数以及每集直链；对方导入后，有直链的集可直接在线播放。没有直链的本地视频仍需对方本机补视频。</div>
            <div style="margin:8px 0">
              ${pubs.length ? pubs.map(it => {
                const eps = it.episodes || [], hasAll = eps.length && eps.every(e => e && e.remoteUrl), hasAny = eps.some(e => e && e.remoteUrl);
                return `<div class="pw-recent-card" style="margin-bottom:7px"><div class="pw-recent-thumb">${posterHtml(it)}</div><div><b>${esc(it.title)}</b><span>${eps.length}集 · ${esc(it.category || "电影")} · ${hasAll ? "直链可播" : hasAny ? "部分直链" : "需补视频"}</span></div></div>`;
              }).join("") : '<div class="pw-small">还没有公开片。</div>'}
            </div>
            <div class="pw-row"><button class="pw-btn primary" id="pwCopyPublic">复制公开片单 JSON</button></div>
            <div class="pw-field"><label>导入公开片单</label><textarea class="pw-textarea" id="pwImportBox"></textarea></div>
            <button class="pw-btn red" id="pwImportPublic">导入公开片单</button>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        const m = s => host.querySelector(s);
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        safeOn(m("#pwCopyPublic"), async ev => {
          if (ev) ev.stopPropagation();
          const payload = {
            kind: "puff-watch-room-public", version: 4,
            items: pubs.map(it => ({
              title: it.title, category: it.category || "电影", poster: it.poster || "",
              episodes: it.episodes.map(ep => ({ name: ep.name || "", duration: Number(ep.duration) || 0, remoteUrl: ep.remoteUrl || "" }))
            }))
          };
          const text = JSON.stringify(payload, null, 2);
          const ok = await copyTextWithFallback("复制公开片单 JSON", text, "公开片单已复制（含直链）", "系统未允许自动复制，请长按文本框全选后复制。");
          if (ok) {
            const box = m("#pwImportBox");
            if (box) box.value = text;
          }
        });
        safeOn(m("#pwImportPublic"), ev => {
          if (ev) ev.stopPropagation();
          const box = m("#pwImportBox");
          let data; try { data = JSON.parse((box && box.value) || ""); } catch (e) { showHint("JSON 解析失败"); return; }
          const items = Array.isArray(data) ? data : (data && Array.isArray(data.items) ? data.items : []);
          if (!items.length) { showHint("没有可导入的片"); return; }
          items.forEach(it => {
            const eps = Array.isArray(it && it.episodes) && it.episodes.length ? it.episodes : [{ name: "第1集", duration: 0 }];
            const title = String((it && it.title) || "未命名");
            const allUrl = eps.every(e => e && /^https?:\/\//i.test(e.remoteUrl || ""));
            const anyUrl = eps.some(e => e && /^https?:\/\//i.test(e.remoteUrl || ""));
            library.unshift({
              id: uid(), title, category: String((it && it.category) || (eps.length > 1 ? "剧集" : "电影")),
              owner: "共享", visibility: "public",
              status: allUrl ? "未看" : (anyUrl ? "部分缺视频" : "待补视频"),
              currentEp: 0, lastEp: 0, autoNext: true, note: "导入",
              poster: (it && it.poster) || makeTitleCover(title, it && it.category, doc),
              createdAt: Date.now(),
              episodes: eps.map((ep, i) => ({
                id: uid(), videoId: "", remoteUrl: String((ep && ep.remoteUrl) || ""),
                name: String((ep && ep.name) || ("第" + (i + 1) + "集")),
                duration: Number((ep && ep.duration) || 0) || 0, watched: false, lastTime: 0
              }))
            });
          });
          saveLib(); closeModal(); showHint("已导入 " + items.length + " 部，有直链可直接播放"); renderRoot();
        });
      }

      function openManageCharsSheet() {
        closeModal();
        const { allowed } = getMaskAndPartners(), leftSet = kvGet(ctx, LEFT_KEY, {});
        const host = doc.createElement("div"); host.id = "pwModalHost"; host.className = "pw-modal-host";
        host.innerHTML = `
          <div class="pw-overlay"><div class="pw-sheet">
            <div class="pw-sheet-head"><button class="pw-head-back" data-close="1">← 返回</button>
              <div class="pw-sheet-title">邀请 / 踢出角色</div>
              <button class="pw-close-x" data-close="1">✕</button>
            </div>
            <div class="pw-small">当前最多 ${maxPartners()} 位角色同时在场。只有被邀请过的角色可以进入或自己回来。</div>
            <div style="margin-top:8px">
              ${allowed.length ? allowed.map(p => {
                const isSelected = selectedPartners.some(s => s.key === p.key), isLeft = !!leftSet[p.key], inRoom = isSelected && !isLeft;
                return `<div class="pw-recent-card" style="margin-bottom:8px;padding:10px">
                  <div class="pw-chat-avatar" style="margin:0;width:36px;height:36px">${avatarHtml(p)}</div>
                  <div style="flex:1;min-width:0"><b>${esc(p.name)}</b><span>${inRoom ? "在场观影中" : (isSelected && isLeft ? "暂时离开" : "未邀请")}</span></div>
                  ${inRoom ? `<button class="pw-btn red small" data-kick="${esc(p.key)}">踢出</button>` : `<button class="pw-btn green small" data-invite="${esc(p.key)}">邀请</button>`}
                </div>`;
              }).join("") : '<div class="pw-small">当前面具没有可邀请的私聊角色。</div>'}
            </div>
          </div></div>`;
        el.appendChild(host);
        const ov = host.querySelector(".pw-overlay");
        if (ov) ov.onclick = ev => { if (ev.target === ov) closeModal(); };
        host.querySelectorAll("[data-close]").forEach(b => safeOn(b, ev => { if (ev) ev.stopPropagation(); closeModal(); }));
        host.querySelectorAll("[data-kick]").forEach(btn => safeOn(btn, ev => {
          if (ev) ev.stopPropagation();
          const key = btn.getAttribute("data-kick"), p = selectedPartners.find(x => x.key === key) || allowed.find(x => x.key === key);
          selectedPartners = selectedPartners.filter(x => x.key !== key);
          const ls = kvGet(ctx, LEFT_KEY, {}); ls[key] = true; kvSet(ctx, LEFT_KEY, ls);
          kvSet(ctx, PARTNER_MULTI_KEY, selectedPartners.map(x => x.key));
          if (p) addMsg("system", p.name + " 已被踢出观影。");
          closeModal(); updateRoomMidTitle(); renderRoomChat(); updateChatTargetOptions(); updateRoomState();
          showHint("已踢出 " + (p ? p.name : "角色"));
        }));
        host.querySelectorAll("[data-invite]").forEach(btn => safeOn(btn, ev => {
          if (ev) ev.stopPropagation();
          const key = btn.getAttribute("data-invite"), p = allowed.find(x => x.key === key); if (!p) return;
          if (selectedPartners.length >= maxPartners() && !selectedPartners.some(s => s.key === key)) { showHint("当前最多 " + maxPartners() + " 位"); return; }
          if (!selectedPartners.some(s => s.key === key)) selectedPartners.push(p);
          sessionPartnersMap[p.key] = p;
          const inv = kvGet(ctx, INVITED_KEY, {}); inv[key] = true; kvSet(ctx, INVITED_KEY, inv);
          const ls = kvGet(ctx, LEFT_KEY, {}); delete ls[key]; kvSet(ctx, LEFT_KEY, ls);
          kvSet(ctx, PARTNER_MULTI_KEY, selectedPartners.map(x => x.key));
          addMsg("system", p.name + " 加入了观影。");
          closeModal(); updateRoomMidTitle(); renderRoomChat(); updateChatTargetOptions(); updateRoomState();
          showHint("已邀请 " + p.name);
        }));
      }

      function updateChatTargetOptions() {
        const sel = el.querySelector("#pwChatTarget"); if (!sel) return;
        const cur = sel.value || "public", act = getActivePartners();
        sel.innerHTML = `<option value="public">公开</option>` + act.map(p => `<option value="${esc(p.key)}">私聊·${esc(p.name)}</option>`).join("");
        if (Array.from(sel.options).some(o => o.value === cur)) sel.value = cur; else sel.value = "public";
      }

      function renderRoom(root) {
        if (!root) return;
        try {
          getMaskAndPartners();
          const item = currentItem();
          chatExpanded = false;
          if (item && item.episodes.length) {
            if (typeof item.lastEp === "number") room.epIndex = Math.max(0, Math.min(item.lastEp, item.episodes.length - 1));
            else if (typeof item.currentEp === "number") room.epIndex = Math.max(0, Math.min(item.currentEp, item.episodes.length - 1));
          }
          if (!sessionStartTime || sessionFinalized) {
            sessionStartTime = Date.now(); sessionStartEp = room.epIndex; sessionFinalized = false;
            sessionPartnersMap = {}; selectedPartners.forEach(p => sessionPartnersMap[p.key] = p);
          }
          const editable = canEditItem(item);
          root.innerHTML = `
            <div class="pw-room" id="pwRoom">
              <div class="pw-room-top">
                <button class="pw-room-back" id="pwRoomBack">← 返回</button>
                <div class="mid" id="pwRoomMid">${esc(getRoomHeaderText())}</div>
                <div class="pw-sync-dot" id="pwSyncDot">● 已同步</div>
              </div>
              <div class="pw-stage" id="pwStage">
                <video id="pwRoomVideo" controls playsinline webkit-playsinline preload="metadata"></video>
                <div class="pw-stage-float" id="pwStageFloat">${esc(selectedNames())} 已上线。陪你一起看。</div>
                <div class="pw-stage-top-right">
                  <button class="pw-stage-btn" id="pwFsBtn">全屏/横屏</button>
                  <button class="pw-stage-btn" id="pwPickLibBtn">换片</button>
                </div>
                <div class="pw-swipe-tip" id="pwSwipeTip"></div>
              </div>
              <div class="pw-seek-wrap">
                <div class="pw-seek-meta"><span id="pwRoomNowTitle">${item ? esc(item.title) + " · 第 " + (room.epIndex + 1) + "/" + item.episodes.length + " 集" : "未选片"}</span><span id="pwRoomTime">00:00 / 00:00</span></div>
                <div class="pw-seek-track" id="pwSeekTrack"><div class="pw-seek-bar"><div class="pw-seek-fill" id="pwSeekFill"></div><div class="pw-seek-thumb" id="pwSeekThumb"></div></div></div>
              </div>
              <div class="pw-ep-strip" id="pwEpStrip"></div>
              <div class="pw-room-mediabar">
                <div class="pw-url-row"><input class="pw-input" id="pwUrlInput" placeholder="输入视频直链 (.mp4)"><button class="pw-btn small primary" id="pwLoadUrl">加载并保存为当前集</button></div>
                <div class="pw-room-actions">
                  <button class="pw-btn small red" id="pwLocalUpload">本地上传</button><input type="file" id="pwLocalFile" accept="video/*" multiple hidden>
                  <button class="pw-btn small green" id="pwAppendEp">＋追加下一集</button><input type="file" id="pwAppendFile" accept="video/*" multiple hidden>
                  <button class="pw-btn small" id="pwManageCharsBtn">邀请/踢出角色</button>
                  <button class="pw-btn small" id="pwWorldbookBtn">世界书</button>
                  <button class="pw-btn small" id="pwGrabFrame">抓当前帧</button>
                  <button class="pw-btn small" id="pwSendFrame">发帧给角色</button>
                  <button class="pw-btn small" id="pwCharSay">让角色说一句</button>
                  <button class="pw-btn small" id="pwNextEp">下一集</button>
                  <button class="pw-btn small" id="pwAutoBtn">自动连播:开</button>
                  <button class="pw-btn small" id="pwProactiveBtn">主动开口:${ctx.kit.prefs.get("proactiveSpeak") === true ? "开" : "关"}</button>
                  <select class="pw-select" id="pwRateSelect" style="width:74px;padding:5px 6px;font-size:11px;border-radius:999px">
                    <option value="1">1x</option><option value="1.5">1.5x</option><option value="2">2x</option><option value="2.5">2.5x</option><option value="3">3x</option>
                  </select>
                  <button class="pw-btn small" id="pwVisBtn">${item && item.visibility === "public" ? "改成不公开" : "改成公开"}</button>
                  ${editable ? '<button class="pw-btn small" id="pwEditItemBtn">编辑此片</button>' : ""}
                  <button class="pw-btn small" id="pwPatchBtn">补视频</button><input type="file" id="pwPatchFile" accept="video/*" multiple hidden>
                  ${editable ? '<button class="pw-btn small red" id="pwDeleteItem">删除此片</button>' : ""}
                </div>
                <div class="pw-small" id="pwSubtitleInfo">字幕：等待自动抓取</div>
                <div class="pw-small" id="pwFrameInfo">当前帧：等待自动抓取</div>
              </div>
              <div class="pw-room-chat" id="pwRoomChat"></div>
              <div class="pw-room-inputbar">
                <button class="pw-round-btn light" id="pwChatGrabBtn">◎</button>
                <select class="pw-chat-target" id="pwChatTarget"></select>
                <input id="pwChatInput" placeholder="聊天 / 让角色暂停、拉到20分钟…">
                <button class="pw-round-btn" id="pwChatSendBtn">发送</button>
              </div>
            </div>`;
          const $r = s => root.querySelector(s);
          videoEl = $r("#pwRoomVideo"); seekFillEl = $r("#pwSeekFill"); seekThumbEl = $r("#pwSeekThumb"); seekTimeEl = $r("#pwRoomTime");
          roomStatusEl = $r("#pwSyncDot"); roomChatEl = $r("#pwRoomChat"); roomSubEl = $r("#pwSubtitleInfo"); roomFrameEl = $r("#pwFrameInfo"); stageFloatEl = $r("#pwStageFloat"); roomMidEl = $r("#pwRoomMid");
          const rateSel = $r("#pwRateSelect"); if (rateSel) { rateSel.value = String(currentRate); rateSel.onchange = () => setRate(rateSel.value); }
          updateChatTargetOptions();
          safeOn($r("#pwRoomBack"), ev => { if (ev) ev.stopPropagation(); goBackHomeFromRoom(); });
          safeOn($r("#pwPickLibBtn"), ev => {
            if (ev) ev.stopPropagation();
            closeModal(); try { if (videoEl) videoEl.pause(); } catch (e) {} exitFullscreen();
            try { finalizeWatchSession(); } catch (e) {} try { clearState(); } catch (e) {}
            activeTab = "片单"; view = "library"; renderRoot();
          });
          safeOn($r("#pwFsBtn"), enterFullscreen);
          safeOn($r("#pwManageCharsBtn"), openManageCharsSheet);
          safeOn($r("#pwWorldbookBtn"), openWorldbookSheet);
          safeOn($r("#pwProactiveBtn"), () => {
            const on = !ctx.kit.prefs.get("proactiveSpeak"); ctx.kit.prefs.set("proactiveSpeak", on);
            const b = $r("#pwProactiveBtn"); if (b) b.textContent = "主动开口:" + (on ? "开" : "关");
            showHint("角色主动开口已" + (on ? "开启" : "关闭"));
          });
          safeOn($r("#pwEditItemBtn"), () => { if (item) openEditItemSheet(item.id); });
          safeOn($r("#pwDeleteItem"), ev => { if (ev) ev.stopPropagation(); if (item) deleteItemById(item.id); });
          bindSeekTrack($r("#pwSeekTrack"));
          bindVideoSwipe($r("#pwStage"));
          attachLongPress3x($r("#pwStage"), $r("#pwSwipeTip"));
          safeOn($r("#pwLoadUrl"), () => {
            const inp = $r("#pwUrlInput"), url = inp ? inp.value.trim() : "";
            if (!url) { showHint("先输入视频直链"); return; }
            room.remoteUrl = url;
            const it = currentItem();
            if (it && it.episodes[room.epIndex]) { it.episodes[room.epIndex].remoteUrl = url; saveLib(); }
            if (videoEl) { videoEl.src = url; videoEl.load(); videoEl.playbackRate = currentRate; videoEl.play().catch(() => {}); }
            setRoomStatus("播放中"); addMsg("system", "已加载并保存为当前集直链。"); showHint("直链已加载并保存到当前集");
          });
          const localFile = $r("#pwLocalFile");
          safeOn($r("#pwLocalUpload"), () => { if (localFile) localFile.click(); });
          if (localFile) localFile.onchange = () => {
            const fs = Array.from(localFile.files || []); localFile.value = "";
            if (fs.length) openAddSheet(fs);
          };
          const appendFile = $r("#pwAppendFile");
          safeOn($r("#pwAppendEp"), () => { if (!currentItem()) { showHint("先入库一部片再追加"); return; } if (appendFile) appendFile.click(); });
          if (appendFile) appendFile.onchange = async () => {
            const fs = Array.from(appendFile.files || []); appendFile.value = "";
            const it = currentItem(); if (!it || !fs.length) return;
            await appendEpisodes(it, fs); renderRoom(root);
          };
          safeOn($r("#pwNextEp"), () => {
            const it = currentItem(); if (!it) return;
            if (room.epIndex < it.episodes.length - 1) { loadEpisode(it, room.epIndex + 1, false); renderEpStrip(root, it); }
            else showHint("已是最后一集；可点「＋追加下一集」或编辑填直链");
          });
          safeOn($r("#pwAutoBtn"), () => {
            const it = currentItem(); if (!it) return;
            it.autoNext = it.autoNext === false; saveLib();
            const b = $r("#pwAutoBtn"); if (b) b.textContent = "自动连播:" + (it.autoNext ? "开" : "关");
          });
          safeOn($r("#pwVisBtn"), () => {
            const it = currentItem(); if (!it) return;
            it.visibility = it.visibility === "public" ? "private" : "public"; saveLib();
            const b = $r("#pwVisBtn"); if (b) b.textContent = it.visibility === "public" ? "改成不公开" : "改成公开";
            showHint(it.visibility === "public" ? "已改成公开" : "已改成不公开");
          });
          const patchFile = $r("#pwPatchFile");
          safeOn($r("#pwPatchBtn"), () => { if (patchFile) patchFile.click(); });
          if (patchFile) patchFile.onchange = async () => {
            const fs = Array.from(patchFile.files || []); patchFile.value = "";
            const it = currentItem(); if (!it || !fs.length) return;
            fs.sort((a, b) => naturalCompare(a.name, b.name));
            for (let i = 0; i < it.episodes.length && i < fs.length; i++) {
              const f = fs[i], vid = uid(); await idbPut({ id: vid, blob: f, name: f.name });
              it.episodes[i].videoId = vid; it.episodes[i].duration = await getDuration(f, doc);
              it.episodes[i].name = it.episodes[i].name || f.name;
            }
            if (!it.episodes.length) await appendEpisodes(it, fs);
            saveLib(); await loadEpisode(it, room.epIndex, false); renderRoom(root); showHint("已补视频");
          };
          safeOn($r("#pwGrabFrame"), () => grabFrameAndSubtitle(true));
          safeOn($r("#pwSendFrame"), () => sendFrameToChar());
          safeOn($r("#pwCharSay"), () => sayCurrent("手动让角色说一句", ""));
          const chatInput = $r("#pwChatInput");
          safeOn($r("#pwChatGrabBtn"), async () => { const f = await grabFrameAndSubtitle(true); if (f) await sendFrameToChar(); });
          safeOn($r("#pwChatSendBtn"), () => sendChatMessage(chatInput));
          if (chatInput) chatInput.onkeydown = ev => { if (ev && ev.key === "Enter") sendChatMessage(chatInput); };
          if (videoEl) {
            videoEl.onloadedmetadata = () => {
              const rt = Number(videoEl.dataset.resume || 0), shouldPlay = videoEl.dataset.autoplay === "1";
              if (rt > 1 && isFinite(videoEl.duration)) {
                try { videoEl.currentTime = Math.min(rt, Math.max(0, videoEl.duration - 1)); } catch (e) {}
                showHint("已从上次进度 " + fmt(rt) + " 继续播放");
              }
              delete videoEl.dataset.resume; delete videoEl.dataset.autoplay;
              try { videoEl.playbackRate = currentRate; } catch (e) {}
              if (shouldPlay) videoEl.play().catch(() => {});
              updateSeekUi(); updateRoomState(); grabSoftSub();
            };
            videoEl.ontimeupdate = () => {
              if (!isSeeking) updateSeekUi();
              grabSoftSub();
              const now = Date.now();
              if (ctx.kit.prefs.get("autoLiveGrab") !== false && now - lastAutoGrab > 2000 && !videoEl.paused) { lastAutoGrab = now; grabFrameAndSubtitle(true, true); }
              if (now - lastStateWrite > 1200) { lastStateWrite = now; updateRoomState(); }
              if (now - lastProgressSave > 3000) {
                lastProgressSave = now; const it = currentItem();
                if (it) { const ep = it.episodes[room.epIndex]; if (ep) { ep.lastTime = Number(videoEl.currentTime) || 0; it.lastEp = room.epIndex; saveLib(); } }
              }
              if (ctx.kit.prefs.get("proactiveSpeak") === true && !charBusy && !videoEl.paused && now - lastProactiveAt > 25000) {
                const act = getActivePartners();
                if (act.length) { lastProactiveAt = now; const p = act[Math.floor(Math.random() * act.length)]; sayCurrent("主动评论当前剧情", "", { targetPartner: p, proactive: true, privateMsg: false }).catch(() => {}); }
              }
            };
            videoEl.onplay = () => { setRoomStatus("播放中"); updateRoomState({ paused: false }); };
            videoEl.onpause = () => {
              if (videoEl.ended) return;
              setRoomStatus("已暂停"); updateRoomState({ paused: true });
              const it = currentItem(); if (it) { const ep = it.episodes[room.epIndex]; if (ep) { ep.lastTime = Number(videoEl.currentTime) || 0; it.lastEp = room.epIndex; saveLib(); } }
            };
            videoEl.onseeked = () => { updateSeekUi(); updateRoomState(); grabSoftSub(); };
            videoEl.onended = async () => {
              const it = currentItem(); if (!it) return;
              const ep = it.episodes[room.epIndex]; if (ep) { ep.watched = true; ep.lastTime = 0; } saveLib();
              const hasNext = room.epIndex < it.episodes.length - 1, auto = it.autoNext !== false;
              if (hasNext && auto) {
                setRoomStatus("播放中（自动连播）");
                const ok = await loadEpisode(it, room.epIndex + 1, true);
                if (ok) { addMsg("system", "自动连播：第 " + (room.epIndex + 1) + " 集开始。"); if (ctx.kit.prefs.get("autoComment") === true) sayCurrent("自动连播切到下一集", ""); }
              } else {
                it.status = hasNext ? "在看" : "已看完"; saveLib();
                setRoomStatus(hasNext ? "已暂停" : "已看完");
                if (ctx.kit.prefs.get("autoComment") === true) sayCurrent(hasNext ? "本集看完，自动连播关着" : "全部看完", "");
              }
              renderEpStrip(root, it);
            };
          }
          const key = getRoomChatKey();
          if (!Array.isArray(chats[key]) || !chats[key].length) {
            addMsg("system", selectedNames() + " 已上线。");
            addMsg("system", "聊剧情会自动抓当前画面与字幕；点击气泡可编辑/删除/让角色重答。");
          } else renderRoomChat();
          renderEpStrip(root, item);
          if (item && item.episodes.length) {
            const ep = item.episodes[room.epIndex], hasResume = ep && Number(ep.lastTime || 0) > 1;
            loadEpisode(item, room.epIndex, hasResume);
          } else if (room.remoteUrl && videoEl) videoEl.src = room.remoteUrl;
          updateRoomMidTitle();
        } catch (e) {}
      }

      function setRoomStatus(s) { try { room.status = s; if (roomStatusEl) roomStatusEl.textContent = "● " + s; } catch (e) {} }
      function updateSeekUi() {
        try {
          const v = fsVideoEl || videoEl; if (!v) return;
          const dur = isFinite(v.duration) ? v.duration : 0, cur = Number(v.currentTime) || 0;
          const ratio = dur > 0 ? Math.max(0, Math.min(1, cur / dur)) : 0;
          if (seekFillEl) seekFillEl.style.width = (ratio * 100) + "%";
          if (seekThumbEl) seekThumbEl.style.left = (ratio * 100) + "%";
          if (seekTimeEl) seekTimeEl.textContent = fmt(cur) + " / " + fmt(dur);
          if (fsSeekFill) fsSeekFill.style.width = (ratio * 100) + "%";
          if (fsSeekThumb) fsSeekThumb.style.left = (ratio * 100) + "%";
          if (fsTimeEl) fsTimeEl.textContent = fmt(cur) + " / " + fmt(dur);
        } catch (e) {}
      }
      function updateRoomState(extra) {
        try {
          const it = currentItem(); if (!it || !videoEl) { clearState(); return; }
          const ep = it.episodes[room.epIndex] || {}, dur = isFinite(videoEl.duration) ? videoEl.duration : (ep.duration || 0);
          const base = {
            title: it.title || "", visibility: it.visibility || "private", epIndex: room.epIndex, epTotal: it.episodes.length, epName: ep.name || "",
            time: Number(videoEl.currentTime) || 0, duration: Number(dur) || 0, timeText: fmt(videoEl.currentTime) + " / " + fmt(dur),
            paused: !!videoEl.paused, autoNext: it.autoNext !== false, status: room.status || "待机",
            subtitle: (stateRef.latestSub || "").slice(-240),
            partnerNames: selectedNames(), partnerName: selectedNames(), maskName: currentMaskName || "",
            sessionId: resolveSessionIds()[0] || "", updatedAt: Date.now()
          };
          saveStatePatch(Object.assign(base, extra || {}));
        } catch (e) {}
      }
      function renderEpStrip(root, item) {
        try {
          const strip = root.querySelector("#pwEpStrip"); if (!strip) return;
          if (!item || !item.episodes.length) { strip.innerHTML = `<span class="pw-small">未选片</span>`; return; }
          strip.innerHTML = item.episodes.map((ep, i) => {
            const active = i === room.epIndex ? "active" : "", watched = ep.watched ? "watched" : "", miss = (!ep.videoId && !ep.remoteUrl) ? " (缺)" : "";
            return `<button class="pw-ep-chip ${active} ${watched}" data-ep="${i}">第${i + 1}集${miss}</button>`;
          }).join("");
          strip.querySelectorAll("[data-ep]").forEach(b => safeOn(b, () => { loadEpisode(item, Number(b.getAttribute("data-ep")), false); renderEpStrip(root, item); }));
        } catch (e) {}
      }
      async function appendEpisodes(item, files) {
        files.sort((a, b) => naturalCompare(a.name, b.name));
        for (const f of files) {
          const vid = uid(); await idbPut({ id: vid, blob: f, name: f.name });
          item.episodes.push({ id: uid(), videoId: vid, remoteUrl: "", name: f.name, duration: await getDuration(f, doc), watched: false, lastTime: 0 });
        }
        if (item.episodes.length > 1) item.category = "剧集";
        if (item.status === "已看完" || item.status === "待补视频") item.status = "在看";
        saveLib(); showHint("已追加，现在共 " + item.episodes.length + " 集");
      }
      async function loadEpisode(item, idx, autoplay) {
        if (!item || !videoEl) return false;
        try {
          const prevIt = currentItem();
          if (prevIt && prevIt.id === item.id && videoEl && prevIt.episodes[room.epIndex]) {
            const curT = Number(videoEl.currentTime) || 0;
            if (curT > 0) prevIt.episodes[room.epIndex].lastTime = curT;
          }
          idx = Math.max(0, Math.min(idx, item.episodes.length - 1));
          room.epIndex = idx;
          const ep = item.episodes[idx], nowTitle = el.querySelector("#pwRoomNowTitle");
          if (nowTitle) nowTitle.textContent = item.title + " · 第 " + (idx + 1) + "/" + item.episodes.length + " 集";
          if (!ep) return false;
          const saved = Number(ep.lastTime || 0), shouldResume = saved > 1, shouldAutoplay = !!autoplay || shouldResume;
          if (ep.remoteUrl) {
            room.remoteUrl = ep.remoteUrl;
            videoEl.dataset.resume = String(shouldResume ? saved : 0);
            videoEl.dataset.autoplay = shouldAutoplay ? "1" : "0";
            videoEl.src = ep.remoteUrl; videoEl.load(); videoEl.playbackRate = currentRate;
            item.currentEp = idx; item.lastEp = idx; saveLib(); updateSeekUi(); updateRoomState();
            setRoomStatus(shouldAutoplay ? "播放中" : "已暂停");
            return true;
          }
          if (!ep.videoId) { setRoomStatus("缺视频"); updateSeekUi(); showHint("第 " + (idx + 1) + " 集缺视频，点补视频或填直链"); return false; }
          const rec = await idbGet(ep.videoId);
          if (!rec || !rec.blob) { setRoomStatus("缺视频"); showHint("找不到本地文件，请补视频或填直链"); return false; }
          if (objUrl) { try { URL.revokeObjectURL(objUrl); } catch (e) {} }
          objUrl = URL.createObjectURL(rec.blob); room.remoteUrl = "";
          videoEl.dataset.resume = String(shouldResume ? saved : 0);
          videoEl.dataset.autoplay = shouldAutoplay ? "1" : "0";
          videoEl.src = objUrl; videoEl.load(); videoEl.playbackRate = currentRate;
          stateRef.latestFrame = ""; stateRef.latestSubImg = ""; stateRef.latestSub = ""; stateRef.latestDesc = "";
          if (roomSubEl) roomSubEl.textContent = "字幕：等待自动抓取";
          if (roomFrameEl) roomFrameEl.textContent = "当前帧：等待自动抓取";
          item.currentEp = idx; item.lastEp = idx; saveLib(); updateSeekUi(); updateRoomState();
          setRoomStatus(shouldAutoplay ? "播放中" : "已暂停");
          const autoBtn = el.querySelector("#pwAutoBtn"); if (autoBtn) autoBtn.textContent = "自动连播:" + (item.autoNext !== false ? "开" : "关");
          return true;
        } catch (e) { return false; }
      }

      function bindSeekTrack(track) {
        if (!track) return;
        const calc = ev => { const r = track.getBoundingClientRect(); const x = (ev.touches && ev.touches.length ? ev.touches[0].clientX : ev.clientX); return Math.max(0, Math.min(1, (x - r.left) / Math.max(1, r.width))); };
        const apply = ev => { if (!videoEl || !isFinite(videoEl.duration)) return; const ratio = calc(ev); videoEl.currentTime = ratio * videoEl.duration; if (seekFillEl) seekFillEl.style.width = ratio * 100 + "%"; if (seekThumbEl) seekThumbEl.style.left = ratio * 100 + "%"; if (seekTimeEl) seekTimeEl.textContent = fmt(videoEl.currentTime) + " / " + fmt(videoEl.duration); };
        track.addEventListener("pointerdown", ev => { isSeeking = true; try { track.setPointerCapture(ev.pointerId); } catch (e) {} apply(ev); ev.preventDefault(); });
        track.addEventListener("pointermove", ev => { if (!isSeeking) return; apply(ev); ev.preventDefault(); });
        const end = () => { if (!isSeeking) return; isSeeking = false; updateSeekUi(); updateRoomState(); };
        track.addEventListener("pointerup", end); track.addEventListener("pointercancel", end);
        track.addEventListener("touchstart", ev => { isSeeking = true; apply(ev); }, { passive: true });
        track.addEventListener("touchmove", ev => { if (!isSeeking) return; apply(ev); }, { passive: true });
        track.addEventListener("touchend", end, { passive: true });
      }
      function bindVideoSwipe(stage) {
        if (!stage) return;
        const tip = stage.querySelector("#pwSwipeTip");
        stage.addEventListener("touchstart", ev => { if (!videoEl) return; const t = ev.touches && ev.touches.length ? ev.touches[0] : ev; swipeStartX = t.clientX; swipeStartY = t.clientY; swipeStartT = videoEl.currentTime || 0; swipeActive = true; }, { passive: true });
        stage.addEventListener("touchmove", ev => {
          if (!swipeActive || !videoEl) return;
          const t = ev.touches && ev.touches.length ? ev.touches[0] : ev, dx = t.clientX - swipeStartX, dy = t.clientY - swipeStartY;
          if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            const delta = dx * .15, dur = isFinite(videoEl.duration) ? videoEl.duration : 0, next = Math.max(0, Math.min(dur || swipeStartT + delta, swipeStartT + delta));
            if (tip) { tip.style.display = "block"; tip.textContent = (delta >= 0 ? "+" : "") + Math.round(delta) + "s  " + fmt(next); }
            if (ev.cancelable) ev.preventDefault();
          }
        }, { passive: false });
        const end = () => {
          if (!swipeActive || !videoEl) return; swipeActive = false;
          if (tip && tip.style.display === "block") {
            const m = (tip.textContent || "").match(/([+-]?\d+)s/), ds = m ? Number(m[1]) : 0;
            if (ds && isFinite(videoEl.duration)) { videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, videoEl.currentTime + ds)); updateSeekUi(); updateRoomState(); }
            tip.style.display = "none";
          }
        };
        stage.addEventListener("touchend", end, { passive: true });
        stage.addEventListener("touchcancel", end, { passive: true });
      }
      function attachLongPress3x(stage, tipEl) {
        if (!stage) return;
        let timer = null, active = false, triggered = false, sx = 0, sy = 0;
        stage.addEventListener("touchstart", ev => {
          if (ev.target && ev.target.closest && ev.target.closest("button")) return;
          const t = ev.touches && ev.touches.length ? ev.touches[0] : ev, vw = globalThis.innerWidth || globalThis.document?.documentElement?.clientWidth || 400;
          if (t.clientX > vw * .42) return;
          active = true; triggered = false; sx = t.clientX; sy = t.clientY;
          timer = setTimeout(() => { if (!active) return; const v = fsVideoEl || videoEl; if (!v) return; triggered = true; try { v.playbackRate = 3; } catch (e) {} if (tipEl) { tipEl.style.display = "block"; tipEl.textContent = "3倍速播放中（松手恢复）"; } }, 550);
        }, { passive: true });
        stage.addEventListener("touchmove", ev => { if (!active) return; const t = ev.touches && ev.touches.length ? ev.touches[0] : ev; if (Math.abs(t.clientX - sx) > 12 || Math.abs(t.clientY - sy) > 12) { active = false; if (timer) { clearTimeout(timer); timer = null; } } }, { passive: true });
        const end = () => { active = false; if (timer) { clearTimeout(timer); timer = null; } if (triggered) { const v = fsVideoEl || videoEl; if (v) { try { v.playbackRate = currentRate; } catch (e) {} } if (tipEl) tipEl.style.display = "none"; lastLongPressEnd = Date.now(); triggered = false; } };
        stage.addEventListener("touchend", end, { passive: true });
        stage.addEventListener("touchcancel", end, { passive: true });
      }
      function setRate(r) {
        currentRate = Number(r) || 1; kvSet(ctx, RATE_KEY, currentRate);
        try { if (videoEl) videoEl.playbackRate = currentRate; } catch (e) {}
        try { if (fsVideoEl) fsVideoEl.playbackRate = currentRate; } catch (e) {}
        const sel = el.querySelector("#pwRateSelect"); if (sel) sel.value = String(currentRate);
        const fb = fsEl && fsEl.querySelector("#pwFsRateBtn"); if (fb) fb.textContent = currentRate + "x";
      }
      function applyFsRotation() { if (!fsEl) return; const p = (globalThis.innerHeight || 0) > (globalThis.innerWidth || 0); if (p) { fsRotated = true; fsEl.classList.add("pw-fs-rot"); } else { fsRotated = false; fsEl.classList.remove("pw-fs-rot"); } }
      function toggleFsUi() { if (!fsUiEl) return; fsControlsOn = !fsControlsOn; fsUiEl.classList.toggle("hidden", !fsControlsOn); }

      function enterFullscreen() {
        if (!videoEl || fsEl) return;
        closeModal(); fsControlsOn = true;
        fsEl = doc.createElement("div"); fsEl.className = "pw-fs";
        fsEl.innerHTML = `
          <div class="pw-fs-box" id="pwFsBox">
            <video id="pwFsVideo" playsinline webkit-playsinline></video>
            <div class="pw-fs-tip" id="pwFsTip"></div>
            <div class="pw-fs-sub" id="pwFsSub"></div>
            <div class="pw-fs-ui" id="pwFsUi">
              <div class="top">
                <button class="pw-fs-exit-btn" id="pwFsExit">退出横屏</button>
                <div class="pw-fs-title">${esc(currentItem() ? currentItem().title : "")} · ${esc(getRoomHeaderText())}</div>
                <div style="display:flex;gap:6px;align-items:center">
                  <button class="pw-stage-btn" id="pwFsRateBtn">${esc(String(currentRate))}x</button>
                  <button class="pw-stage-btn" id="pwFsToggleRot">转屏</button>
                  <button class="pw-stage-btn" id="pwFsGrab">抓帧+字幕</button>
                </div>
              </div>
              <div class="pw-fs-chat" id="pwFsChat"></div>
              <div class="bottom">
                <div class="pw-fs-bottom-row">
                  <button class="pw-fs-play-btn" id="pwFsPlayBtn">${videoEl.paused ? "▶" : "⏸"}</button>
                  <div style="flex:1;min-width:0">
                    <div class="pw-seek-track" id="pwFsSeekTrack"><div class="pw-seek-bar"><div class="pw-seek-fill" id="pwFsSeekFill"></div><div class="pw-seek-thumb" id="pwFsSeekThumb"></div></div></div>
                    <div class="pw-seek-meta"><span id="pwFsNowTitle">${esc(currentItem() ? currentItem().title : "")}</span><span id="pwFsTime">00:00 / 00:00</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
        el.appendChild(fsEl);
        const $f = s => fsEl.querySelector(s);
        fsBoxEl = $f("#pwFsBox"); fsVideoEl = $f("#pwFsVideo"); fsUiEl = $f("#pwFsUi"); fsChatEl = $f("#pwFsChat");
        fsSeekFill = $f("#pwFsSeekFill"); fsSeekThumb = $f("#pwFsSeekThumb"); fsTimeEl = $f("#pwFsTime");
        fsTipEl = $f("#pwFsTip"); fsSubEl = $f("#pwFsSub");
        const curSrc = videoEl.currentSrc || videoEl.src;
        if (curSrc && fsVideoEl) { try { fsVideoEl.src = curSrc; fsVideoEl.currentTime = videoEl.currentTime || 0; } catch (e) {} }
        try { videoEl.pause(); } catch (e) {}
        if (fsVideoEl) {
          try { fsVideoEl.playbackRate = currentRate; } catch (e) {}
          fsVideoEl.play().catch(() => {});
          fsVideoEl.ontimeupdate = updateSeekUi;
          fsVideoEl.onended = () => { if (videoEl) { videoEl.currentTime = fsVideoEl.currentTime; try { videoEl.dispatchEvent(new Event("ended")); } catch (e) {} } };
          const playBtn = $f("#pwFsPlayBtn");
          if (playBtn) { const sync = () => { playBtn.textContent = fsVideoEl.paused ? "▶" : "⏸"; }; fsVideoEl.onplay = sync; fsVideoEl.onpause = sync; sync(); }
        }
        safeOn($f("#pwFsExit"), ev => { if (ev) ev.stopPropagation(); exitFullscreen(); });
        safeOn($f("#pwFsGrab"), async ev => { if (ev) ev.stopPropagation(); await grabFrameAndSubtitle(true); });
        safeOn($f("#pwFsToggleRot"), ev => { if (ev) ev.stopPropagation(); if (!fsEl) return; fsRotated = !fsRotated; fsEl.classList.toggle("pw-fs-rot", fsRotated); });
        safeOn($f("#pwFsRateBtn"), ev => { if (ev) ev.stopPropagation(); const rates = [1, 1.5, 2, 2.5, 3]; let idx = rates.indexOf(currentRate); if (idx < 0) idx = 0; setRate(rates[(idx + 1) % rates.length]); });
        safeOn($f("#pwFsPlayBtn"), ev => { if (ev) ev.stopPropagation(); if (fsVideoEl) { fsVideoEl.paused ? fsVideoEl.play().catch(() => {}) : fsVideoEl.pause(); } });
        if (fsBoxEl) {
          fsBoxEl.addEventListener("touchstart", ev => {
            if (ev.target && ev.target.closest && ev.target.closest("button")) return;
            if (ev.target && ev.target.closest && ev.target.closest(".pw-fs-chat")) return;
            const t = ev.touches && ev.touches.length ? ev.touches[0] : ev;
            fsSwipeX = t.clientX; fsSwipeY = t.clientY; fsSwipeT = fsVideoEl ? fsVideoEl.currentTime || 0 : 0; fsSwipe = true;
            fsTapX = t.clientX; fsTapY = t.clientY; fsTapTime = Date.now();
          }, { passive: true });
          fsBoxEl.addEventListener("touchmove", ev => {
            if (!fsSwipe || !fsVideoEl) return;
            const t = ev.touches && ev.touches.length ? ev.touches[0] : ev, dx = t.clientX - fsSwipeX, dy = t.clientY - fsSwipeY, raw = fsRotated ? dy : dx, delta = raw * .16;
            if (Math.abs(delta) > 1) {
              const dur = isFinite(fsVideoEl.duration) ? fsVideoEl.duration : 0, next = Math.max(0, Math.min(dur || fsSwipeT + delta, fsSwipeT + delta));
              fsVideoEl.currentTime = next; updateSeekUi();
              if (fsTipEl) { fsTipEl.style.display = "block"; fsTipEl.textContent = (delta >= 0 ? "快进 " : "快退 ") + Math.round(Math.abs(delta)) + "s  " + fmt(next); }
              if (ev.cancelable) ev.preventDefault();
            }
          }, { passive: false });
          const fsEnd = ev => {
            if (!fsSwipe) return; fsSwipe = false;
            if (fsTipEl) fsTipEl.style.display = "none";
            if (Date.now() - lastLongPressEnd < 350) return;
            if (ev && ev.changedTouches && ev.changedTouches.length) {
              const t = ev.changedTouches[0], moved = Math.abs(t.clientX - fsTapX) + Math.abs(t.clientY - fsTapY);
              if (moved < 12 && Date.now() - fsTapTime < 350) { const now = Date.now(); if (now - lastTapToggle > 250) { lastTapToggle = now; toggleFsUi(); } }
            }
          };
          fsBoxEl.addEventListener("touchend", fsEnd, { passive: true });
          fsBoxEl.addEventListener("touchcancel", fsEnd, { passive: true });
          fsBoxEl.addEventListener("click", ev => {
            if (ev.target && ev.target.closest && ev.target.closest("button")) return;
            if (ev.target && ev.target.closest && ev.target.closest(".pw-fs-chat")) return;
            if (Date.now() - lastLongPressEnd < 350) return;
            const now = Date.now(); if (now - lastTapToggle > 300) { lastTapToggle = now; toggleFsUi(); }
          });
        }
        const fsTrack = $f("#pwFsSeekTrack");
        if (fsTrack) {
          const seek = ev => {
            const r = fsTrack.getBoundingClientRect(), x = ev.touches && ev.touches.length ? ev.touches[0].clientX : ev.clientX;
            const ratio = Math.max(0, Math.min(1, (x - r.left) / Math.max(1, r.width)));
            if (fsVideoEl && isFinite(fsVideoEl.duration)) { fsVideoEl.currentTime = ratio * fsVideoEl.duration; updateSeekUi(); }
          };
          fsTrack.addEventListener("pointerdown", ev => { ev.stopPropagation(); seek(ev); });
          fsTrack.addEventListener("pointermove", ev => { if (ev.buttons) seek(ev); });
        }
        attachLongPress3x(fsBoxEl, fsTipEl);
        updateSeekUi(); renderRoomChat();
        if (fsSubEl && stateRef.latestSub) { fsSubEl.style.display = "block"; fsSubEl.textContent = stateRef.latestSub; }
        setTimeout(() => { applyFsRotation(); updateSeekUi(); }, 200);
      }

      function grabSoftSub() {
        if (!videoEl) return;
        try {
          const tracks = videoEl.textTracks; if (!tracks) return;
          for (let i = 0; i < tracks.length; i++) {
            const tr = tracks[i]; try { tr.mode = "hidden"; } catch (e) {}
            const cues = tr.activeCues;
            if (cues && cues.length) {
              const txt = Array.prototype.map.call(cues, c => c.text).join(" ").trim();
              if (txt) { stateRef.latestSub = txt; if (roomSubEl) roomSubEl.textContent = "字幕：" + txt.slice(-120); if (fsSubEl) { fsSubEl.style.display = "block"; fsSubEl.textContent = txt; } }
            }
          }
        } catch (e) {}
      }
      async function grabFrameAndSubtitle(silent, silentState) {
        const v = fsVideoEl || videoEl;
        if (!v || !v.videoWidth || !v.videoHeight) { if (!silent) showHint("视频还没画面"); return ""; }
        try {
          const maxW = 960, scale = Math.min(1, maxW / v.videoWidth), w = Math.round(v.videoWidth * scale), h = Math.round(v.videoHeight * scale);
          const c = doc.createElement("canvas"); c.width = w; c.height = h;
          const g = c.getContext("2d"); g.drawImage(v, 0, 0, w, h);
          const frame = c.toDataURL("image/jpeg", .9); stateRef.latestFrame = frame;
          let subImg = "";
          if (ctx.kit.prefs.get("autoOcrSubtitle") !== false) {
            const sh = Math.max(48, Math.round(h * .22)), sc = doc.createElement("canvas"); sc.width = w; sc.height = sh;
            sc.getContext("2d").drawImage(c, 0, h - sh, w, sh, 0, 0, w, sh);
            subImg = sc.toDataURL("image/jpeg", .9); stateRef.latestSubImg = subImg;
          }
          const ep = String(ctx.kit.prefs.get("ocrEndpoint") || "").trim();
          if (ep && subImg) {
            try {
              const res = await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: subImg }) });
              const j = await res.json(), txt = j && (j.text || j.result || (j.words_result && j.words_result.map(x => x.words).join("")));
              if (txt) stateRef.latestSub = String(txt).trim();
            } catch (e) {}
          }
          if (roomSubEl) roomSubEl.textContent = stateRef.latestSub ? ("字幕：" + stateRef.latestSub.slice(-120)) : "字幕：已抓底部字幕条（硬字幕需视觉/OCR）";
          if (roomFrameEl) roomFrameEl.textContent = "当前帧：已自动抓取 @" + fmt(v.currentTime);
          if (fsSubEl && stateRef.latestSub) { fsSubEl.style.display = "block"; fsSubEl.textContent = stateRef.latestSub; }
          if (!silentState) updateRoomState();
          if (!silent) showHint("已抓当前帧+底部字幕条");
          return frame;
        } catch (e) { if (!silent) showHint("抓帧失败：" + e.message); return ""; }
      }
      async function sendFrameToChar() {
        const data = stateRef.latestFrame || await grabFrameAndSubtitle(true);
        if (!data) { showHint("当前没有画面"); return; }
        const it = currentItem(), t = videoEl ? fmt(videoEl.currentTime) : "";
        const content = "[WATCH_FRAME] 《" + (it ? it.title : "视频") + "》第" + (room.epIndex + 1) + "集 @" + t + (stateRef.latestSub ? " 字幕：" + stateRef.latestSub : " 底部字幕条已附带") + " 请查看画面。";
        addMsg("user", content, { image: data, subtitle: stateRef.latestSub });
        showHint("已发到观影聊天");
      }

      function getPersonaFull(id) {
        const out = { name: "", summary: "", description: "", personality: "", prompt: "", avatar: "" };
        if (!id) return out;
        let p = null; try { p = ctx.personas && ctx.personas.get ? ctx.personas.get(id) : null; } catch (e) {}
        if (!p) { try { const list = (ctx.personas && ctx.personas.list ? ctx.personas.list() : []) || []; p = list.find(x => x && String(x.id) === String(id)) || null; } catch (e) {} }
        if (p) {
          out.name = p.name || p.title || ""; out.summary = p.summary || p.desc || p.description || "";
          out.description = p.description || p.desc || p.persona || p.prompt || "";
          out.personality = p.personality || p.traits || ""; out.prompt = p.systemPrompt || p.prompt || p.bio || ""; out.avatar = p.avatar || "";
        }
        return out;
      }
      function getCharProfile(p) {
        const per = getPersonaFull(p.characterId);
        const summary = [p.summary, per.summary, per.description, per.personality, per.prompt].filter(Boolean).join("；").slice(0, 600);
        const sid = resolveSidForPartner(p);
        let memory = "";
        if (sid) {
          try {
            const rows = (ctx.rows && ctx.rows.list ? ctx.rows.list(sid) : []) || [];
            const realRows = rows.filter(m => String(m.content || "").indexOf("[WATCH_FRAME]") < 0).slice(-8);
            memory = realRows.map(m => (m.role === "user" ? "用户" : "角色") + ":" + String(m.content || "").replace(/\s+/g, " ").slice(0, 70)).join(" | ");
          } catch (e) {}
        }
        return { name: (p.name || per.name || "角色"), summary, avatar: (p.avatar || per.avatar || ""), memory, sid };
      }

      function applyActionTag(p, rawText) {
        let text = String(rawText || ""); let left = false, joined = false;
        const leftSet = kvGet(ctx, LEFT_KEY, {}), invited = kvGet(ctx, INVITED_KEY, {});
        if (/\[\[PAUSE\]\]|【暂停】/i.test(text)) { try { if (videoEl && !videoEl.paused) videoEl.pause(); } catch (e) {} setRoomStatus("已暂停"); text = text.replace(/\[\[PAUSE\]\]|【暂停】/ig, "").trim(); }
        if (/\[\[RESUME\]\]|【继续】/i.test(text)) { try { if (videoEl && videoEl.paused) videoEl.play().catch(() => {}); } catch (e) {} setRoomStatus("播放中"); text = text.replace(/\[\[RESUME\]\]|【继续】/ig, "").trim(); }
        const seekMatch = text.match(/\[\[SEEK:([+-]?\d+)\]\]|【拉进度([+-]?\d+)】/i);
        if (seekMatch && videoEl && isFinite(videoEl.duration)) { const ds = Number(seekMatch[1] || seekMatch[2] || 0); videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, videoEl.currentTime + ds)); updateSeekUi(); updateRoomState(); text = text.replace(/\[\[SEEK:[+-]?\d+\]\]|【拉进度[+-]?\d+】/ig, "").trim(); }
        if (/\[\[LEAVE\]\]|【离开】/i.test(text)) { leftSet[p.key] = true; kvSet(ctx, LEFT_KEY, leftSet); left = true; text = text.replace(/\[\[LEAVE\]\]|【离开】/ig, "").trim(); }
        if (/\[\[JOIN\]\]|【回来】/i.test(text)) { if (invited[p.key]) { delete leftSet[p.key]; kvSet(ctx, LEFT_KEY, leftSet); joined = true; } text = text.replace(/\[\[JOIN\]\]|【回来】/ig, "").trim(); }
        if (/\[\[NO_REPLY\]\]|【不回】/i.test(text)) return { text: "", skip: true, left, joined };
        return { text, skip: false, left, joined };
      }

      function executeUserCommand(text) {
        if (!videoEl) return null;
        const s = String(text || ""); let desc = "", did = false;
        if (/暂停一下|暂停|停一下|别放了/i.test(s)) { try { videoEl.pause(); } catch (e) {} setRoomStatus("已暂停"); did = true; desc = "已暂停"; }
        if (/继续播放|继续放|接着放|播放吧/i.test(s)) { videoEl.play().catch(() => {}); setRoomStatus("播放中"); did = true; desc = "已继续播放"; }
        if (isFinite(videoEl.duration)) {
          const tm = s.match(/(?:拉|跳|调|转|进度).{0,8}(?:到|至|为)\s*([0-9一二三四五六七八九十两半]+)\s*(小时|分钟|分|秒)?/);
          const cm = s.match(/(?:拉到|跳到|到|至)\s*(\d{1,2}):(\d{2})/);
          if (cm) { const sec = Number(cm[1]) * 60 + Number(cm[2]); videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, sec)); updateSeekUi(); updateRoomState(); did = true; desc = "已拉到 " + fmt(videoEl.currentTime); }
          else if (tm) {
            let n = cnToNum(tm[1]); const unit = tm[2] || "分钟";
            if (!isNaN(n)) { if (unit === "小时") n *= 3600; else if (unit === "秒") n = n; else n *= 60; videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, n)); updateSeekUi(); updateRoomState(); did = true; desc = "已拉到 " + fmt(videoEl.currentTime); }
          } else {
            const mb = s.match(/(?:往后拉|快进|前进)\s*([0-9一二三四五六七八九十两半]+)\s*(小时|分钟|分|秒)?/);
            if (mb) { let n = cnToNum(mb[1]); const u = mb[2] || "秒"; if (!isNaN(n)) { let sec = u === "小时" ? n * 3600 : (u === "秒" ? n : n * 60); videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, videoEl.currentTime + sec)); updateSeekUi(); updateRoomState(); did = true; desc = "已快进到 " + fmt(videoEl.currentTime); } }
            const mf = s.match(/(?:往前拉|快退|倒回|后退)\s*([0-9一二三四五六七八九十两半]+)\s*(小时|分钟|分|秒)?/);
            if (mf) { let n = cnToNum(mf[1]); const u = mf[2] || "秒"; if (!isNaN(n)) { let sec = u === "小时" ? n * 3600 : (u === "秒" ? n : n * 60); videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, videoEl.currentTime - sec)); updateSeekUi(); updateRoomState(); did = true; desc = "已快退到 " + fmt(videoEl.currentTime); } }
          }
        }
        return did ? desc : null;
      }

      function buildSysPrompt(p, active, spoken, plot, sub) {
        const prof = getCharProfile(p), userPer = getPersonaFull(currentMaskId);
        const otherProfiles = active.filter(x => x.key !== p.key).map(x => { const pr = getCharProfile(x); return pr.name + "（" + (pr.summary || "性格/关系见设定") + "）"; }).join("；");
        const visibleCtx = buildVisibleChatContext(p);
        const tone = String(ctx.kit.prefs.get("charTone") || "").trim();
        const wb = getSelectedWorldbookText(currentMaskId);
        const histMem = readHistory(ctx).filter(h => (h.sessionIds || []).includes(prof.sid) || String(h.partners || "").includes(prof.name)).slice(0, 2).map(h => h.summary).join("\n");
        return [
          "你现在扮演「" + prof.name + "」。",
          prof.summary ? ("角色人设/性格/背景：" + prof.summary) : "请严格按照该角色的既有性格与说话习惯扮演。",
          prof.memory ? ("你和用户之前的真实聊天/线下记忆：" + prof.memory) : "",
          histMem ? ("你们之前的线上观影记忆：" + histMem) : "",
          "用户当前面具身份：" + (userPer.name || currentMaskName || "我") + (userPer.summary ? ("（" + userPer.summary.slice(0, 300) + "）") : "") + "。",
          "在场其他角色及人设：" + (otherProfiles || "无") + "。请根据你和他们的关系自然互动（互怼/修罗场/亲人关心/冷淡/不回话等，完全按人设）。",
          tone,
          "回复要求：必须说符合人设的完整自然台词，控制在1～2句话内，句末必须有标点，不要半截断句，禁止机械敷衍“嗯。”“我在听，你说。”。不要解释规则，不要出戏。",
          "只有聊到剧情/画面/字幕/进度时才结合影片；日常闲聊不要强行提剧情。",
          wb ? ("【当前身份世界书】\n" + wb.slice(0, 1800)) : "",
          visibleCtx ? ("最近观影聊天记录（[私聊]只有相关两人知道）：\n" + visibleCtx) : "",
          spoken.length ? ("刚才其他人已说：" + spoken.join(" / ")) : "",
          "如不想回复，只输出[[NO_REPLY]]。",
          "如角色要主动操作播放/离开/回来，可在台词末尾附带隐藏标签：[[PAUSE]] [[RESUME]] [[SEEK:+30]] [[LEAVE]] [[JOIN]]，标签不会显示给用户。"
        ].filter(Boolean).join("\n");
      }
      function extractAskText(out) {
        if (out == null) return "";
        if (typeof out === "string") return out.trim();
        if (typeof out === "object") {
          const cand = out.text || out.content || out.message || out.reply || out.answer;
          if (typeof cand === "string") return cand.trim();
          if (Array.isArray(cand)) return cand.map(x => typeof x === "string" ? x : (x && x.text) || "").join("").trim();
          if (out.choices && out.choices[0] && out.choices[0].message && typeof out.choices[0].message.content === "string") return out.choices[0].message.content.trim();
          if (out.data && typeof out.data.text === "string") return out.data.text.trim();
        }
        return "";
      }
      function extractFinishReason(out) {
        try {
          if (out && typeof out === "object") {
            if (out.finish_reason) return String(out.finish_reason);
            if (out.choices && out.choices[0] && out.choices[0].finish_reason) return String(out.choices[0].finish_reason);
            if (out.raw && out.raw.choices && out.raw.choices[0] && out.raw.choices[0].finish_reason) return String(out.raw.choices[0].finish_reason);
          }
        } catch (e) {}
        return "";
      }
      async function callRoleAsk(p, prompt, plot, sub) {
        const prof = getCharProfile(p), active = getActivePartners(), sys = buildSysPrompt(p, active, [], plot, sub);
        const basePrompt = prompt + (sub ? ("\n[当前字幕/OCR] " + sub.slice(0, 200)) : "") + "\n请直接输出" + prof.name + "要说的完整1～2句话（符合人设、带句末标点、绝不要半截停住）：";
        let lastText = "";
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const out = await ctx.model.ask({ system: sys, prompt: basePrompt, temperature: .85 });
            const txt = extractAskText(out), fr = extractFinishReason(out);
            if (txt) {
              lastText = txt;
              if (fr !== "length" && !looksTruncated(txt)) return txt;
              try {
                const contOut = await ctx.model.ask({ system: "你是" + prof.name + "。请紧接上句续写完，只输出接续部分（不超过40字），句末带标点，不要重复前文。", prompt: "上文：" + txt + "\n请直接输出接续的后半句：", temperature: .7 });
                const cont = extractAskText(contOut);
                if (cont) {
                  const merged = /[。！？!?…~]$/.test(txt) ? txt : (txt + cont.replace(/^[，,。.!！?？\s]+/, ""));
                  if (merged.length > txt.length) return merged;
                }
              } catch (e) {}
              if (!looksTruncated(txt)) return txt;
            }
          } catch (e) {}
          await delay(300);
        }
        return lastText;
      }
      function buildFallbackReply(prof, userText, plot, opts) {
        const s = String(userText || ""), persona = String(prof.summary || "");
        if (opts && opts.userCommandDesc) return "行，" + opts.userCommandDesc + "。";
        if (isCoaxText(s)) return "……行吧，就再陪你一会儿。";
        if (/怎么样|好看|评价|觉得|喜欢吗/i.test(s)) {
          if (/毒舌|傲娇|嘴硬/.test(persona)) return "也就那样，别指望我夸它，不过陪你看看还行。";
          if (/高冷|冷漠|寡言|话少|沉默/.test(persona)) return "还行，你喜欢就看。";
          if (/温柔|体贴|软/.test(persona)) return "我觉得挺好看的，只要是你喜欢的，我都愿意陪你一起看。";
          return "这一集看起来还不错，你选的我当然喜欢。";
        }
        if (plot) {
          if (/高冷|冷漠|寡言|话少|沉默/.test(persona)) return "……继续看吧。";
          if (/毒舌|傲娇|嘴硬/.test(persona)) return "这剧情也就这样，凑合看吧。";
          return "刚才这一段挺有意思的，继续看吧。";
        }
        if (/高冷|冷漠|寡言|话少|沉默/.test(persona)) return "嗯，有事说。";
        return "我在，你说吧。";
      }

      async function sayCurrent(reason, userText, opts) {
        opts = opts || {}; if (charBusy) return;
        const leftSet = kvGet(ctx, LEFT_KEY, {}), invited = kvGet(ctx, INVITED_KEY, {});
        const active = selectedPartners.filter(p => !leftSet[p.key]);
        let targets = [];
        if (opts.targetPartner) targets = [opts.targetPartner];
        else if (opts.proactive) { if (!active.length) return; targets = [active[Math.floor(Math.random() * active.length)]]; }
        else {
          const coax = isCoaxText(userText || "");
          targets = active.slice();
          if (coax) selectedPartners.forEach(p => { if (leftSet[p.key] && invited[p.key] && !targets.some(x => x.key === p.key)) targets.push(p); });
        }
        if (!targets.length) { addMsg("system", "当前只有你自己在观看。"); return; }
        targets = targets.slice(0, maxPartners());
        charBusy = true; setFloatText("正在输入…", true);
        try {
          const it = currentItem();
          const plot = !!opts.proactive || isPlotRelated(userText || "") || isPlotRelated(reason || "") || !!opts.userCommandDesc;
          if (plot && ctx.kit.prefs.get("autoLiveGrab") !== false && videoEl && videoEl.videoWidth) await grabFrameAndSubtitle(true, true);
          const sub = stateRef.latestSub || "", spoken = [];
          for (let ti = 0; ti < targets.length; ti++) {
            const p = targets[ti], prof = getCharProfile(p);
            let prompt;
            if (opts.userCommandDesc) prompt = "用户刚才要求：" + (userText || reason || "") + "。你已执行：" + opts.userCommandDesc + "。请以" + prof.name + "的人设自然回应一句，确认已操作，不要机械只说嗯。";
            else if (opts.proactive) prompt = "当前正在一起看《" + (it ? it.title : "视频") + "》第" + (room.epIndex + 1) + "/" + (it ? it.episodes.length : 1) + "集，进度" + (videoEl ? fmt(videoEl.currentTime) : "") + "，状态：" + (room.status || "") + "。请以" + prof.name + "的人设主动自然开口说一句完整观影评论/吐槽/互动，不要公式化。";
            else if (plot) prompt = "当前正在一起看《" + (it ? it.title : "视频") + "》第" + (room.epIndex + 1) + "/" + (it ? it.episodes.length : 1) + "集，进度" + (videoEl ? fmt(videoEl.currentTime) : "") + "。用户说：" + (userText || reason || "陪看") + "。请以" + prof.name + "的人设结合当前剧情/字幕自然回应。";
            else prompt = "用户说：" + (userText || reason || "你好") + "。这是日常聊天，不要提正在看的视频/剧情/字幕，请严格以" + prof.name + "的人设、语气和记忆自然回复。";
            let text = await callRoleAsk(p, prompt, plot, sub);
            if (!text) text = buildFallbackReply(prof, userText, plot, opts);
            const act = applyActionTag(p, text);
            if (!act.joined && act.text && !act.skip && isCoaxText(userText || "") && invited[p.key] && leftSet[p.key]) { delete leftSet[p.key]; kvSet(ctx, LEFT_KEY, leftSet); act.joined = true; }
            if (act.left) { addMsg("system", prof.name + " 暂时离开了观影。"); updateRoomMidTitle(); updateChatTargetOptions(); }
            if (act.joined) { addMsg("system", prof.name + " 回到了观影。"); updateRoomMidTitle(); updateChatTargetOptions(); }
            if (act.skip || !act.text) { if (targets.length > 1) await delay(400); continue; }
            const extra = { name: prof.name };
            if (opts.privateMsg) { extra.private = true; extra.pairText = "你 & " + prof.name; extra.targetKey = p.key; extra.targetName = prof.name; extra.fromName = prof.name; }
            addMsg("assistant", act.text, extra); spoken.push(prof.name + "：" + act.text);
            if (targets.length > 1) await delay(1200);
          }
        } catch (e) { showHint("生成失败：" + (e && e.message ? e.message : e)); }
        finally { charBusy = false; setFloatText(selectedNames() + " 已上线。陪你一起看。", false); }
      }

      function setFloatText(txt, typing) { try { if (stageFloatEl) { stageFloatEl.textContent = txt; stageFloatEl.classList.toggle("typing", !!typing); } } catch (e) {} }

      async function sendChatMessage(inputEl) {
        const text = (inputEl && inputEl.value || "").trim(); if (!text) return; inputEl.value = "";
        const sel = el.querySelector("#pwChatTarget"), targetKey = sel ? sel.value : "public";
        let targetPartner = null;
        if (targetKey && targetKey !== "public") {
          targetPartner = getActivePartners().find(p => p.key === targetKey) || null;
          if (!targetPartner) { showHint("该角色已不在场"); return; }
        }
        const extra = {};
        if (targetPartner) { extra.private = true; extra.pairText = "你 & " + targetPartner.name; extra.targetKey = targetPartner.key; extra.targetName = targetPartner.name; extra.fromKey = "user"; extra.fromName = currentMaskName || "你"; }
        addMsg("user", text, extra);
        const cmdDesc = executeUserCommand(text);
        if (cmdDesc) addMsg("system", "已按你的要求调整播放：" + cmdDesc);
        if (isPlotRelated(text) && videoEl && videoEl.videoWidth) await grabFrameAndSubtitle(true, true);
        await sayCurrent("回复用户：" + text, text, { targetPartner, privateMsg: !!targetPartner, userCommandDesc: cmdDesc });
      }

      try { await openDB(); } catch (e) {}
      library = readLibrary(ctx); chats = readChats(ctx);
      renderRoot();

      let cleaned = false, stopCheck = null;
      const beforeUnload = () => { try { finalizeWatchSession(); } catch (e) {} };
      try { globalThis.addEventListener("beforeunload", beforeUnload, { once: true }); } catch (e) {}
      try {
        doc.addEventListener("visibilitychange", () => {
          if (doc.visibilityState === "hidden") { try { finalizeWatchSession(); } catch (e) {} }
        });
      } catch (e) {}
      try {
        stopCheck = ctx.kit.every(() => {
          if (!cleaned && el && !el.isConnected) {
            cleaned = true; cleanupAll();
            if (typeof stopCheck === "function") stopCheck();
          }
        }, 800);
      } catch (e) {}

      return () => {
        try { globalThis.removeEventListener("beforeunload", beforeUnload); } catch (e) {}
        cleanupAll();
      };
    });
  }
};