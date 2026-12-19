/* NexaBuild · theme.js — Studio Tampilan.
   Semua kostumisasi dashboard ada di sini dan hanya mengubah variabel CSS / atribut data-* pada <html>.
   Status disimpan di localStorage ("nx_theme"). Tidak ada variabel global selain window.NXT. */
(function () {
  var KEY = "nx_theme";
  var $q = function (s) { return document.querySelector(s); };
  var R = document.documentElement;

  /* ── daftar pilihan ── */
  var PAPERS = [
    { id: "krem", nm: "Krem", bg: "#F3F1EA", paper: "#FFFFFF", p2: "#F8F6EF", p3: "#ECE8DC" },
    { id: "putih", nm: "Putih", bg: "#F6F6F4", paper: "#FFFFFF", p2: "#F3F3F1", p3: "#E7E7E3" },
    { id: "mint", nm: "Mint", bg: "#E4F6EC", paper: "#FFFFFF", p2: "#F0FAF4", p3: "#D3EDDF" },
    { id: "langit", nm: "Langit", bg: "#E3F0FB", paper: "#FFFFFF", p2: "#EFF6FD", p3: "#D0E4F6" },
    { id: "pink", nm: "Pink", bg: "#FCE8EF", paper: "#FFFFFF", p2: "#FEF1F5", p3: "#F6D4E0" },
    { id: "lemon", nm: "Lemon", bg: "#FBF6D2", paper: "#FFFFFF", p2: "#FDFAE3", p3: "#F3EBB0" },
    { id: "lavender", nm: "Lavender", bg: "#EBE6FA", paper: "#FFFFFF", p2: "#F4F1FD", p3: "#DDD5F4" },
    { id: "peach", nm: "Peach", bg: "#FDE9DC", paper: "#FFFFFF", p2: "#FEF3EB", p3: "#F6D6C0" },
    { id: "sepia", nm: "Sepia", bg: "#EEE4CC", paper: "#FBF6E8", p2: "#F5EDD8", p3: "#E3D6B6" },
    { id: "abu", nm: "Abu", bg: "#E6E7EA", paper: "#FFFFFF", p2: "#F1F2F4", p3: "#D9DBDF" },
    { id: "malam", nm: "Malam", dark: 1, bg: "#151514", paper: "#222220", p2: "#2B2B28", p3: "#343431", ink: "#F3F1E8", bc: "#F3F1E8" },
    { id: "void", nm: "Void", dark: 1, bg: "#000000", paper: "#141414", p2: "#1D1D1D", p3: "#272727", ink: "#F5F5F5", bc: "#F5F5F5" },
    { id: "samudra", nm: "Samudra", dark: 1, bg: "#08142B", paper: "#0F2147", p2: "#162C58", p3: "#1D386B", ink: "#E8F0FF", bc: "#BFD4FF" },
    { id: "rimba", nm: "Rimba", dark: 1, bg: "#0A1A12", paper: "#12281C", p2: "#193524", p3: "#20432E", ink: "#E6F5EA", bc: "#BFE6CC" },
    { id: "anggur", nm: "Anggur", dark: 1, bg: "#170D26", paper: "#221338", p2: "#2C1A48", p3: "#372259", ink: "#F0E8FF", bc: "#D4C2FF" }
  ];
  var ACCENTS = [
    ["kuning", "Kuning", "#FFD600"], ["lemon", "Lemon", "#E6FF3D"], ["oranye", "Oranye", "#FF8A00"], ["merah", "Merah", "#FF4D4D"],
    ["pink", "Pink", "#FF6FB5"], ["ungu", "Ungu", "#A78BFA"], ["biru", "Biru", "#3B82F6"], ["langit", "Langit", "#38BDF8"],
    ["tosca", "Tosca", "#14B8A6"], ["hijau", "Hijau", "#22C55E"], ["lime", "Lime", "#A3E635"], ["coklat", "Coklat", "#C2762B"],
    ["hitam", "Hitam", "#111111"], ["putih", "Putih", "#FFFFFF"]
  ];
  var INKS = [["hitam", "Hitam", "#111111"], ["biru", "Biru tua", "#0B1B3A"], ["coklat", "Coklat tua", "#2B1B10"], ["hijau", "Hijau tua", "#0E2A1A"], ["ungu", "Ungu tua", "#1E1038"], ["merah", "Merah tua", "#3A0D0D"]];
  var BWS = ["1.5", "2", "2.5", "3", "4", "5"];
  var RADII = [["0", "Kotak", 0, 0, 2], ["1", "Tipis", 3, 5, 8], ["2", "Kecil", 6, 9, 14], ["3", "Sedang", 10, 14, 22], ["4", "Besar", 14, 18, 26], ["5", "Bulat", 18, 24, 32], ["6", "Kapsul", 24, 30, 40]];
  var SHADOWS = ["0", "2", "3", "4", "6", "8", "10"];
  var DIRS = [["br", "Kanan-bawah", 1, 1], ["bl", "Kiri-bawah", -1, 1], ["tr", "Kanan-atas", 1, -1], ["tl", "Kiri-atas", -1, -1]];
  var SHCS = [["ink", "Tinta"], ["aksen", "Aksen"], ["abu", "Abu"], ["merah", "Merah"], ["biru", "Biru"]];
  var FONTS = [
    ["grotesk", "Space Grotesk", '"Space Grotesk"', "Space+Grotesk:wght@400;500;700"], ["dmsans", "DM Sans", '"DM Sans"', "DM+Sans:wght@400;500;700"],
    ["outfit", "Outfit", '"Outfit"', "Outfit:wght@400;500;700"], ["sora", "Sora", '"Sora"', "Sora:wght@400;500;700"],
    ["manrope", "Manrope", '"Manrope"', "Manrope:wght@400;500;700"], ["mono", "JetBrains Mono", '"JetBrains Mono"', "JetBrains+Mono:wght@400;500;700"],
    ["plex", "IBM Plex Mono", '"IBM Plex Mono"', "IBM+Plex+Mono:wght@400;500;700"], ["fraunces", "Fraunces", '"Fraunces"', "Fraunces:wght@400;600;700"], ["sistem", "Sistem", "", ""]
  ];
  var SIZES = ["12", "13", "14", "15", "16", "18"];
  var DENS = [["padat", "Padat", 3, 6, 9, 12, 18, 24], ["normal", "Normal", 4, 8, 12, 16, 24, 32], ["lega", "Lega", 5, 10, 15, 20, 30, 40], ["sangat", "Sangat lega", 6, 12, 18, 24, 36, 48]];
  var PATS = [["none", "Polos"], ["grid", "Blueprint"], ["graph", "Milimeter"], ["dots", "Titik"], ["diag", "Diagonal"], ["check", "Papan"], ["lines", "Garis"]];
  var CARDFX = [["solid", "Standar"], ["flat", "Datar"], ["double", "Bingkai ganda"], ["lift", "Terangkat"], ["tilt", "Miring ringan"]];
  var BTNS = [["solid", "Solid"], ["outline", "Garis"], ["soft", "Lembut"], ["flat", "Tanpa bayangan"], ["pill", "Kapsul"]];
  var NAVS = [["pill", "Kapsul"], ["bar", "Bar penuh"], ["dock", "Dock"], ["mini", "Mengambang"]];
  var HDRS = [["white", "Putih"], ["plain", "Tanpa bayangan"], ["accent", "Warna aksen"]];
  var SWS = [["pill", "Kapsul"], ["square", "Kotak"]];
  var WIDTHS = [["sempit", "Sempit", "440px"], ["normal", "Normal", "560px"], ["lebar", "Lebar", "700px"], ["penuh", "Penuh", "100%"]];
  var ANIMS = [["full", "Penuh"], ["soft", "Lembut"], ["min", "Minimal"], ["off", "Mati"]];
  var HEROH = [["xs", "Tipis", 130], ["sm", "Pendek", 160], ["md", "Sedang", 190], ["lg", "Tinggi", 230], ["xl", "Sangat tinggi", 280]];
  var ICWS = ["1.5", "2", "2.5", "3"];
  var WIDGETS = [["status", "Status", "wifi"], ["guide", "Panduan cepat", "flag"], ["hero", "Video hero", "film"], ["frame", "Profil dan statistik", "person"], ["next", "Langkah berikutnya", "bulb"], ["quick", "Akses cepat", "zap"], ["pipeline", "Pipeline", "layers"], ["activity", "Aktivitas 7 hari", "gauge"], ["recent", "Build terakhir", "history"], ["link", "Repo template", "github"]];

  /* ── gaya siap pakai ── */
  var PRESETS = [
    { id: "klasik", nm: "Klasik", v: {} },
    { id: "blueprint", nm: "Blueprint", v: { paper: "langit", accent: "biru", ink: "biru", pattern: "grid", font: "mono", radius: "1", bw: "2" } },
    { id: "mintpop", nm: "Mint Pop", v: { paper: "mint", accent: "pink", ink: "hijau", radius: "4", shadow: "6", btn: "solid" } },
    { id: "sunset", nm: "Sunset", v: { paper: "peach", accent: "oranye", ink: "coklat", font: "outfit", radius: "5", shadow: "4", pattern: "dots" } },
    { id: "neon", nm: "Neon Malam", v: { paper: "malam", accent: "lime", shadowColor: "aksen", font: "sora", radius: "3", shadow: "4", pattern: "grid" } },
    { id: "terminal", nm: "Terminal", v: { paper: "void", accent: "hijau", shadowColor: "aksen", font: "plex", radius: "0", bw: "2", shadow: "3", cardfx: "double" } },
    { id: "pastel", nm: "Pastel", v: { paper: "lavender", accent: "pink", ink: "ungu", font: "dmsans", radius: "5", shadow: "4", btn: "pill", cardfx: "lift" } },
    { id: "kontras", nm: "Kontras Tinggi", v: { paper: "putih", accent: "kuning", bw: "4", shadow: "8", radius: "2", size: "16", icw: "3" } },
    { id: "kertas", nm: "Kertas Tua", v: { paper: "sepia", accent: "coklat", ink: "coklat", font: "fraunces", radius: "2", shadow: "3", pattern: "lines" } },
    { id: "minimal", nm: "Minimal", v: { paper: "putih", accent: "hitam", bw: "1.5", shadow: "0", radius: "4", cardfx: "flat", anim: "soft" } },
    { id: "samudra", nm: "Samudra", v: { paper: "samudra", accent: "langit", shadowColor: "aksen", font: "manrope", radius: "4", pattern: "graph" } },
    { id: "rimba", nm: "Rimba", v: { paper: "rimba", accent: "hijau", shadowColor: "aksen", radius: "3", shadow: "4" } }
  ];

  var DEF = { preset: "klasik", paper: "krem", accent: "kuning", accentHex: "#FFD600", ink: "hitam", bw: "2.5", radius: "3", shadow: "4", dir: "br", shadowColor: "ink", font: "grotesk", size: "14", icw: "2", density: "normal", pattern: "none", cardfx: "solid", btn: "solid", nav: "pill", hdr: "white", sw: "pill", width: "normal", anim: "full", hero: "show", heroH: "md", heroPlay: true, order: WIDGETS.map(function (w) { return w[0]; }), hidden: [] };
  var ST = {};
  function load() { var s = {}; try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} ST = Object.assign({}, DEF, s); if (!Array.isArray(ST.order)) ST.order = DEF.order.slice(); WIDGETS.forEach(function (w) { if (ST.order.indexOf(w[0]) < 0) ST.order.push(w[0]); }); ST.order = ST.order.filter(function (id) { return WIDGETS.some(function (w) { return w[0] === id; }); }); if (!Array.isArray(ST.hidden)) ST.hidden = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  var find = function (arr, id, i) { i = i || 0; for (var k = 0; k < arr.length; k++) if (arr[k][i] === id || arr[k].id === id) return arr[k]; return arr[0]; };

  /* kontras otomatis: teks di atas warna aksen */
  function lum(hex) { var n = parseInt(hex.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  var inkOn = function (hex) { var l = lum(hex), onDark = (l + .05) / (lum("#111111") + .05), onWhite = 1.05 / (l + .05); return onDark >= onWhite ? "#111111" : "#FFFFFF"; };
  var rgba = function (hex, a) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; };
  var okHex = function (h) { return /^#[0-9a-fA-F]{6}$/.test(h || ""); };

  function loadFont(f) {
    if (!f[3]) return;
    var id = "nxf-" + f[0]; if (document.getElementById(id)) return;
    var l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + f[3] + "&display=swap"; document.head.appendChild(l);
  }

  function apply() {
    var P = find(PAPERS, ST.paper), dark = !!P.dark;
    var acHex = ST.accent === "custom" ? (okHex(ST.accentHex) ? ST.accentHex : "#FFD600") : find(ACCENTS, ST.accent)[2];
    var inkHex = dark ? P.ink : find(INKS, ST.ink)[2];
    var bc = dark ? P.bc : inkHex;
    var set = function (k, v) { R.style.setProperty(k, v); };
    set("--bg", P.bg); set("--paper", P.paper); set("--paper2", P.p2); set("--paper3", P.p3);
    set("--ink", dark ? P.ink : inkHex); set("--ink2", dark ? rgba(P.ink, .72) : rgba(inkHex, .72)); set("--ink3", dark ? rgba(P.ink, .5) : rgba(inkHex, .5));
    set("--bc", bc); set("--line", dark ? "rgba(255,255,255,.16)" : rgba(inkHex, .14));
    set("--ac", acHex); set("--ac-ink", inkOn(acHex)); set("--ac2", rgba(acHex, .26)); set("--ac3", rgba(acHex, .12));
    set("--bw", ST.bw + "px");
    var rr = find(RADII, ST.radius); set("--r", rr[2] + "px"); set("--rc", rr[3] + "px"); set("--rf", rr[4] + "px");
    var d = find(DIRS, ST.dir), off = +ST.shadow;
    set("--shx", d[2] * off + "px"); set("--shy", d[3] * off + "px");
    var shc = ST.shadowColor === "aksen" ? acHex : ST.shadowColor === "abu" ? "rgba(0,0,0,.35)" : ST.shadowColor === "merah" ? "#FF4D4D" : ST.shadowColor === "biru" ? "#3B82F6" : bc;
    set("--shc", shc);
    var f = find(FONTS, ST.font); loadFont(f);
    set("--f", (f[2] ? f[2] + ", " : "") + 'system-ui, -apple-system, "Segoe UI", sans-serif');
    set("--fz", ST.size + "px"); set("--icw", ST.icw);
    var dn = find(DENS, ST.density); ["--s1", "--s2", "--s3", "--s4", "--s5", "--s6"].forEach(function (k, i) { set(k, dn[2 + i] + "px"); });
    set("--maxw", find(WIDTHS, ST.width)[2]);
    set("--hero-h", find(HEROH, ST.heroH)[2] + "px");
    var tint = dark ? "255,255,255" : "17,17,17";
    var pats = {
      none: ["none", "auto"],
      grid: ["linear-gradient(rgba(" + tint + ",.07) 1px,transparent 1px),linear-gradient(90deg,rgba(" + tint + ",.07) 1px,transparent 1px)", "28px 28px"],
      graph: ["linear-gradient(rgba(" + tint + ",.09) 1px,transparent 1px),linear-gradient(90deg,rgba(" + tint + ",.09) 1px,transparent 1px),linear-gradient(rgba(" + tint + ",.04) 1px,transparent 1px),linear-gradient(90deg,rgba(" + tint + ",.04) 1px,transparent 1px)", "80px 80px,80px 80px,16px 16px,16px 16px"],
      dots: ["radial-gradient(rgba(" + tint + ",.18) 1.4px,transparent 1.6px)", "18px 18px"],
      diag: ["repeating-linear-gradient(45deg,rgba(" + tint + ",.06) 0 2px,transparent 2px 14px)", "auto"],
      check: ["conic-gradient(rgba(" + tint + ",.05) 25%,transparent 0 50%,rgba(" + tint + ",.05) 0 75%,transparent 0)", "32px 32px"],
      lines: ["repeating-linear-gradient(0deg,rgba(" + tint + ",.07) 0 1px,transparent 1px 26px)", "auto"]
    };
    var pt = pats[ST.pattern] || pats.none; set("--pat", pt[0]); set("--pat-size", pt[1]);
    R.setAttribute("data-btn", ST.btn); R.setAttribute("data-nav", ST.nav); R.setAttribute("data-card", ST.cardfx);
    R.setAttribute("data-hdr", ST.hdr); R.setAttribute("data-sw", ST.sw); R.setAttribute("data-anim", ST.anim);
    R.setAttribute("data-hero", ST.hero); R.setAttribute("data-dark", dark ? "1" : "0");
    R.style.colorScheme = dark ? "dark" : "light";
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", P.paper);
  }

  /* ── video hero kustom (disimpan di IndexedDB) ── */
  var heroObj = null;
  function idb(mode, fn) {
    return new Promise(function (ok, no) {
      var q; try { q = indexedDB.open("nx_media", 1); } catch (e) { return no(e); }
      q.onupgradeneeded = function () { q.result.createObjectStore("m"); };
      q.onerror = function () { no(q.error); };
      q.onsuccess = function () { var db = q.result, tx = db.transaction("m", mode), r = fn(tx.objectStore("m")); tx.oncomplete = function () { db.close(); ok(r && r.result); }; tx.onerror = function () { db.close(); no(tx.error); }; };
    });
  }
  function heroLoad() { return idb("readonly", function (s) { return s.get("hero"); }).then(function (b) { if (b) { if (heroObj) URL.revokeObjectURL(heroObj); heroObj = URL.createObjectURL(b); } return !!b; }).catch(function () { return false; }); }
  function heroPick(file) {
    if (!file) return;
    if (!/^video\//.test(file.type)) { toast("Pilih berkas video (MP4, WebM)."); return; }
    if (file.size > 60 * 1048576) { toast("Video maksimal 60 MB agar tetap ringan."); return; }
    idb("readwrite", function (s) { return s.put(file, "hero"); }).then(heroLoad).then(function () { if (window.heroReload) heroReload(); toast("Video hero diganti"); render(); }).catch(function () { toast("Penyimpanan video tidak tersedia di browser ini."); });
  }
  function heroReset() { idb("readwrite", function (s) { return s.delete("hero"); }).then(function () { if (heroObj) URL.revokeObjectURL(heroObj); heroObj = null; if (window.heroReload) heroReload(); toast("Video bawaan dipulihkan"); render(); }).catch(function () {}); }

  /* ── antarmuka studio ── */
  var opt = function (axis, val, label, prev, on) { return '<button class="cu-o" data-axis="' + axis + '" data-val="' + val + '" aria-pressed="' + on + '">' + prev + '<span>' + label + '</span></button>'; };
  var grid = function (html, c) { return '<div class="cu-grid' + (c ? " " + c : "") + '">' + html + '</div>'; };
  var sub = function (t, i) { return '<div class="cu-sub">' + ico(i, "sm") + t + '</div>'; };
  var box = function (t, i, body) { return '<section class="dsec"><h3>' + ico(i) + t + '</h3>' + body + '</section>'; };
  var sw = function (c, s) { return '<div class="cu-p" style="background:' + c + (s || "") + '"></div>'; };

  function render() {
    var host = $q("#cu-area"); if (!host) return;
    var body = $q(".dbody"), top = body ? body.scrollTop : 0, S = ST, h = "";
    /* presets */
    h += box("Gaya siap pakai", "wand", '<div class="preset-row">' + PRESETS.map(function (p) {
      var v = Object.assign({}, DEF, p.v), P = find(PAPERS, v.paper), ac = v.accent === "custom" ? v.accentHex : find(ACCENTS, v.accent)[2];
      return '<button class="preset" data-preset="' + p.id + '" aria-pressed="' + (S.preset === p.id) + '"><div class="pv" style="background:' + P.bg + '"><i style="background:' + P.paper + '"></i><i style="background:' + ac + ';width:60%"></i></div>' + p.nm + '</button>';
    }).join("") + '</div><p style="margin:0">Pilih satu gaya lengkap, lalu ubah detailnya di bawah.</p>');
    /* warna */
    h += box("Warna", "palette",
      sub("Kertas dan latar", "layers") + grid(PAPERS.map(function (p) { return opt("paper", p.id, p.nm, sw(p.paper, ";box-shadow:inset 0 -9px 0 " + p.bg), S.paper === p.id); }).join("")) +
      sub("Warna aksen", "eyedrop") + grid(ACCENTS.map(function (a) { return opt("accent", a[0], a[1], sw(a[2]), S.accent === a[0]); }).join("") + opt("accent", "custom", "Kustom", sw("conic-gradient(#FF4D4D,#FFD600,#22C55E,#3B82F6,#A78BFA,#FF4D4D)"), S.accent === "custom"), "c4") +
      (S.accent === "custom" ? '<div class="rng" style="margin-top:10px"><input type="color" id="cu-hex" value="' + (okHex(S.accentHex) ? S.accentHex : "#FFD600") + '"><output>' + S.accentHex + '</output></div>' : "") +
      sub("Warna tinta (garis dan teks)", "type") + grid(INKS.map(function (a) { return opt("ink", a[0], a[1], sw(a[2]), S.ink === a[0]); }).join("")) +
      (find(PAPERS, S.paper).dark ? '<p style="margin-top:8px">Tema gelap memakai warna garis terang otomatis.</p>' : ""));
    /* bentuk */
    h += box("Bentuk", "corner",
      sub("Tebal garis", "ruler") + grid(BWS.map(function (b) { return opt("bw", b, b + " px", '<div class="cu-p" style="border-width:' + b + 'px"></div>', S.bw === b); }).join("")) +
      sub("Sudut", "corner") + grid(RADII.map(function (r) { return opt("radius", r[0], r[1], '<div class="cu-p" style="border-radius:' + r[3] + 'px"></div>', S.radius === r[0]); }).join("")) +
      sub("Ukuran bayangan", "shadow") + grid(SHADOWS.map(function (s) { return opt("shadow", s, s === "0" ? "Tanpa" : s + " px", '<div class="cu-p" style="box-shadow:' + (s === "0" ? "none" : (+s * .6) + "px " + (+s * .6) + "px 0 var(--bc)") + '"></div>', S.shadow === s); }).join("")) +
      sub("Arah bayangan", "arrowdown") + grid(DIRS.map(function (d) { return opt("dir", d[0], d[1], '<div class="cu-p" style="box-shadow:' + 3 * d[2] + 'px ' + 3 * d[3] + 'px 0 var(--bc)"></div>', S.dir === d[0]); }).join(""), "c2") +
      sub("Warna bayangan", "palette") + grid(SHCS.map(function (c) { var col = c[0] === "aksen" ? "var(--ac)" : c[0] === "abu" ? "rgba(0,0,0,.35)" : c[0] === "merah" ? "#FF4D4D" : c[0] === "biru" ? "#3B82F6" : "var(--bc)"; return opt("shadowColor", c[0], c[1], '<div class="cu-p" style="box-shadow:3px 3px 0 ' + col + '"></div>', S.shadowColor === c[0]); }).join("")));
    /* teks */
    h += box("Teks dan ikon", "type",
      sub("Font", "type") + grid(FONTS.map(function (f) { return opt("font", f[0], f[1], '<div class="cu-p" style="font-family:' + (f[2] || "system-ui") + '">Aa</div>', S.font === f[0]); }).join("")) +
      sub("Ukuran teks", "type") + grid(SIZES.map(function (s) { return opt("size", s, s + " px", '<div class="cu-p" style="font-size:' + s + 'px">Aa</div>', S.size === s); }).join("")) +
      sub("Tebal garis ikon", "pen") + grid(ICWS.map(function (s) { return opt("icw", s, s, '<div class="cu-p">' + ico("star").replace('class="ic', 'style="width:16px;height:16px;stroke-width:' + s + '" class="ic') + '</div>', S.icw === s); }).join(""), "c4"));
    /* tata letak */
    h += box("Tata letak", "grid",
      sub("Kepadatan spasi", "layers") + grid(DENS.map(function (d) { return opt("density", d[0], d[1], '<div class="cu-p" style="gap:' + (d[3] / 3) + 'px;display:flex;align-items:center;justify-content:center"><b style="width:7px;height:8px;background:var(--bc)"></b><b style="width:7px;height:8px;background:var(--bc)"></b></div>', S.density === d[0]); }).join(""), "c4") +
      sub("Lebar konten", "width") + grid(WIDTHS.map(function (w) { return opt("width", w[0], w[1], '<div class="cu-p"><b style="display:block;height:10px;background:var(--ac);border:1.5px solid var(--bc);width:' + ({ sempit: 10, normal: 16, lebar: 22, penuh: 28 })[w[0]] + 'px"></b></div>', S.width === w[0]); }).join(""), "c4") +
      sub("Header", "menu") + grid(HDRS.map(function (x) { return opt("hdr", x[0], x[1], '<div class="cu-p" style="background:' + (x[0] === "accent" ? "var(--ac)" : "var(--paper)") + ';border-width:0 0 3px"></div>', S.hdr === x[0]); }).join("")) +
      sub("Navigasi bawah", "home") + grid(NAVS.map(function (x) { return opt("nav", x[0], x[1], '<div class="cu-p" style="border-radius:' + (x[0] === "pill" || x[0] === "mini" ? "99px" : x[0] === "dock" ? "6px" : "0") + '"></div>', S.nav === x[0]); }).join(""), "c4") +
      sub("Gaya saklar", "sliders") + grid(SWS.map(function (x) { return opt("sw", x[0], x[1], '<div class="cu-p" style="border-radius:' + (x[0] === "pill" ? "99px" : "4px") + ';background:var(--ac)"></div>', S.sw === x[0]); }).join(""), "c2"));
    /* kartu, tombol, latar */
    h += box("Kartu, tombol, latar", "widget",
      sub("Efek kartu", "layers") + grid(CARDFX.map(function (x) { return opt("cardfx", x[0], x[1], '<div class="cu-p" style="' + (x[0] === "flat" ? "" : "box-shadow:3px 3px 0 var(--bc);") + (x[0] === "double" ? "outline:2px solid var(--bc);outline-offset:2px;" : "") + (x[0] === "tilt" ? "transform:rotate(-6deg)" : "") + '"></div>', S.cardfx === x[0]); }).join("")) +
      sub("Gaya tombol", "play") + grid(BTNS.map(function (x) { return opt("btn", x[0], x[1], '<div class="cu-p" style="' + (x[0] === "outline" ? "background:transparent" : x[0] === "soft" ? "background:var(--ac2)" : "background:var(--ac)") + ';' + (x[0] === "pill" ? "border-radius:99px" : "") + '"></div>', S.btn === x[0]); }).join("")) +
      sub("Pola latar", "texture") + grid(PATS.map(function (x) { return opt("pattern", x[0], x[1], '<div class="cu-p" style="background-color:var(--paper2);' + (x[0] === "none" ? "" : "background-image:" + ({ grid: "linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:6px 6px", graph: "linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:4px 4px", dots: "radial-gradient(var(--ink3) 1px,transparent 1.2px);background-size:5px 5px", diag: "repeating-linear-gradient(45deg,var(--ink3) 0 1px,transparent 1px 5px)", check: "conic-gradient(var(--line) 25%,transparent 0 50%,var(--line) 0 75%,transparent 0);background-size:8px 8px", lines: "repeating-linear-gradient(0deg,var(--ink3) 0 1px,transparent 1px 5px)" })[x[0]]) + '"></div>', S.pattern === x[0]); }).join("")));
    /* hero */
    h += box("Video hero", "film",
      '<label class="sw" style="border-top:0"><span class="sw-t">' + ico("film") + '<span>Tampilkan video<small>Bingkai di beranda</small></span></span><input type="checkbox" id="cu-hero" ' + (S.hero === "show" ? "checked" : "") + '></label>' +
      '<label class="sw"><span class="sw-t">' + ico("play") + '<span>Putar otomatis<small>Tanpa suara, berulang</small></span></span><input type="checkbox" id="cu-play" ' + (S.heroPlay ? "checked" : "") + '></label>' +
      sub("Tinggi video", "ruler") + grid(HEROH.map(function (x) { return opt("heroH", x[0], x[1], '<div class="cu-p"><b style="display:block;width:20px;height:' + Math.round(x[2] / 14) + 'px;background:var(--ac);border:1.5px solid var(--bc)"></b></div>', S.heroH === x[0]); }).join("")) +
      sub("Sumber video", "upload") + '<div class="g2c"><label class="btn w sm" style="margin:0;cursor:pointer;width:auto">' + ico("upload", "sm") + 'Ganti video<input type="file" id="cu-vid" accept="video/*" hidden></label><button class="btn w sm" id="cu-vreset">' + ico("reset", "sm") + 'Bawaan</button></div><p style="margin:8px 0 0">Video selalu dibisukan. Maksimal 60 MB, disimpan hanya di perangkat ini.</p>');
    /* widget beranda */
    h += box("Widget beranda", "widget", '<p>Atur urutan dan tampilkan atau sembunyikan bagian beranda.</p>' + S.order.map(function (id, i) {
      var w = find(WIDGETS, id), on = S.hidden.indexOf(id) < 0;
      return '<div class="wrow"><span class="ib sm w">' + ico(w[2]) + '</span><span class="wn">' + w[1] + '</span><button class="sq sm" data-mv="' + id + '" data-d="-1" ' + (i === 0 ? "disabled" : "") + ' aria-label="Naikkan">' + ico("arrowup") + '</button><button class="sq sm" data-mv="' + id + '" data-d="1" ' + (i === S.order.length - 1 ? "disabled" : "") + ' aria-label="Turunkan">' + ico("arrowdown") + '</button><input type="checkbox" data-wv="' + id + '" ' + (on ? "checked" : "") + ' aria-label="Tampilkan ' + w[1] + '"></div>';
    }).join(""));
    /* gerak */
    h += box("Gerak", "motion", grid(ANIMS.map(function (x) { return opt("anim", x[0], x[1], '<div class="cu-p">' + ico(x[0] === "off" ? "stop" : "motion").replace('class="ic', 'style="width:15px;height:15px" class="ic') + '</div>', S.anim === x[0]); }).join(""), "c4"));
    /* cadangan */
    h += box("Cadangan tampilan", "save", '<div class="g2c"><button class="btn w sm" id="cu-exp">' + ico("download", "sm") + 'Ekspor</button><label class="btn w sm" style="margin:0;cursor:pointer;width:auto">' + ico("upload", "sm") + 'Impor<input type="file" id="cu-imp" accept=".json" hidden></label></div><button class="btn dn sm" id="cu-rst" style="margin-top:10px;width:100%">' + ico("reset", "sm") + 'Reset ke bawaan</button>');
    host.innerHTML = h; if (body) body.scrollTop = top;
  }

  function set(k, v) {
    ST[k] = v;
    if (["paper", "accent", "ink", "bw", "radius", "shadow", "dir", "shadowColor", "font", "size", "icw", "density", "pattern", "cardfx", "btn", "nav", "hdr", "sw", "width", "anim", "heroH"].indexOf(k) >= 0 && k !== "preset") ST.preset = "kustom";
    save(); apply(); render();
  }
  function setPreset(id) {
    var p = PRESETS.filter(function (x) { return x.id === id; })[0] || PRESETS[0], keep = { order: ST.order, hidden: ST.hidden, hero: ST.hero, heroH: ST.heroH, heroPlay: ST.heroPlay, accentHex: ST.accentHex };
    ST = Object.assign({}, DEF, keep, p.v, { preset: p.id }); if (p.v.accent === undefined) ST.accent = DEF.accent;
    save(); apply(); render(); toast("Gaya " + p.nm + " dipakai");
  }

  function bind() {
    var host = $q("#cu-area"); if (!host || host._b) return; host._b = 1;
    host.addEventListener("click", function (e) {
      var o = e.target.closest(".cu-o"); if (o) { set(o.dataset.axis, o.dataset.val); return; }
      var p = e.target.closest(".preset"); if (p) { setPreset(p.dataset.preset); return; }
      var m = e.target.closest("[data-mv]");
      if (m) { var i = ST.order.indexOf(m.dataset.mv), j = i + +m.dataset.d; if (j >= 0 && j < ST.order.length) { var t = ST.order[i]; ST.order[i] = ST.order[j]; ST.order[j] = t; save(); render(); if (window.home && typeof tab !== "undefined" && tab === 0) home(); } return; }
      if (e.target.closest("#cu-vreset")) heroReset();
      if (e.target.closest("#cu-rst")) { if (confirm("Kembalikan semua pengaturan tampilan ke bawaan?")) { var k = { order: DEF.order.slice(), hidden: [] }; ST = Object.assign({}, DEF, k); save(); apply(); render(); if (window.home) home(); toast("Tampilan direset"); } }
      if (e.target.closest("#cu-exp")) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(ST, null, 2)], { type: "application/json" })); a.download = "nexabuild-tampilan.json"; a.click(); }
    });
    host.addEventListener("input", function (e) {
      if (e.target.id === "cu-hex") { ST.accent = "custom"; ST.accentHex = e.target.value; ST.preset = "kustom"; save(); apply(); var out = e.target.nextElementSibling; if (out) out.textContent = e.target.value; }
    });
    host.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "cu-hero") { set("hero", t.checked ? "show" : "hide"); if (window.home) home(); }
      else if (t.id === "cu-play") { ST.heroPlay = t.checked; save(); if (window.heroPlay) heroPlay(); }
      else if (t.dataset && t.dataset.wv) { var id = t.dataset.wv, i = ST.hidden.indexOf(id); if (t.checked && i >= 0) ST.hidden.splice(i, 1); if (!t.checked && i < 0) ST.hidden.push(id); save(); if (window.home) home(); }
      else if (t.id === "cu-vid") { heroPick(t.files[0]); t.value = ""; }
      else if (t.id === "cu-imp") {
        var f = t.files[0]; if (!f) return;
        f.text().then(function (x) { var j = JSON.parse(x); if (!j || typeof j !== "object") throw 0; ST = Object.assign({}, DEF, j); save(); load0(); apply(); render(); if (window.home) home(); toast("Tampilan diimpor"); }).catch(function () { toast("Berkas tampilan tidak valid."); }); t.value = "";
      }
    });
  }
  function load0() { if (!Array.isArray(ST.order)) ST.order = DEF.order.slice(); WIDGETS.forEach(function (w) { if (ST.order.indexOf(w[0]) < 0) ST.order.push(w[0]); }); if (!Array.isArray(ST.hidden)) ST.hidden = []; }

  window.NXT = {
    get: function (k) { return ST[k]; },
    widgetOrder: function () { return ST.order.filter(function (id) { return ST.hidden.indexOf(id) < 0 && !(id === "hero" && ST.hero === "hide"); }); },
    heroUrl: function () { return heroObj; },
    heroH: function () { return find(HEROH, ST.heroH)[2]; },
    renderStudio: function () { bind(); render(); },
    init: function () { load(); apply(); heroLoad().then(function (has) { if (has && window.heroReload) heroReload(); }); }
  };
  load(); apply();
})();
