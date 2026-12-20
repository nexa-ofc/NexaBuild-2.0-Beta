/* NexaBuild · home.js — Beranda. Tiap widget = satu fungsi yang mengembalikan satu elemen HTML.
   Urutan & visibilitas widget diatur pengguna lewat Pengaturan → Tampilan → Widget beranda. */
async function loadProfile(){
 if(!S.t)return home();
 P.loading=!P.name;home();
 const [u,r,l]=await Promise.allSettled([api("/user"),api("/repos/"+S.r),api("/rate_limit")]);
 P.ok=u.status==="fulfilled"||l.status==="fulfilled";
 if(u.status==="fulfilled"){const v=u.value;P.name=v.name||v.login;P.email=v.email||v.login;P.av=v.avatar_url;P.plan=v.plan?.name||"free"}else{toast(u.reason.message);if(/Token/.test(u.reason.message))drawer(true)}
 if(r.status==="fulfilled"){P.priv=r.value.private;S.repoPrivate=!!r.value.private;sv("s",S);ui()}
 if(l.status==="fulfilled")P.rate=l.value.resources.core;
 if(!P.name)P.name=S.u;P.loading=false;home();
}
function avatar(){P.av=(P.av||"").split("&t=")[0];loadProfile().then(()=>{P.av+="&t="+Date.now();home();toast("Avatar diperbarui")})}

const WID_DEFAULT=["status","guide","hero","frame","next","quick","pipeline","activity","recent","link"];
const WID_FN=()=>({status:wStatus,guide:wGuide,hero:wHero,frame:wFrame,next:wNext,quick:wQuick,pipeline:wPipeline,activity:wActivity,recent:wRecent,link:wLink});
const WIDGETS=()=>{const m=WID_FN(),ord=(window.NXT&&NXT.widgetOrder)?NXT.widgetOrder():WID_DEFAULT;return ord.map(id=>m[id]).filter(Boolean)};
const CUBE='<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,3 28,10 16,17 4,10" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="round"/><polygon points="4,10 16,17 16,30 4,23" fill="#FFD600" stroke="#111" stroke-width="2" stroke-linejoin="round"/><polygon points="28,10 16,17 16,30 28,23" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>';
const sec=(t,b,i)=>`<div class="sec"><b>${i?ico(i,"sm"):""}${t}</b>${b?`<span class="tag">${b}</span>`:""}</div>`;

/* ── video hero: satu elemen <video> dipakai ulang agar tidak restart saat beranda dirender ulang ── */
let HV=null;
function heroSrc(){return (window.NXT&&NXT.heroUrl&&NXT.heroUrl())||"video/hero.mp4"}
function heroVideo(){
 if(HV)return HV;
 const v=document.createElement("video");
 v.muted=true;v.defaultMuted=true;v.volume=0;v.loop=true;v.autoplay=true;v.playsInline=true;v.preload="auto";
 v.poster="video/hero-poster.jpg";v.disableRemotePlayback=true;
 ["muted","playsinline","disablepictureinpicture","loop"].forEach(a=>v.setAttribute(a,""));
 v.setAttribute("aria-hidden","true");v.tabIndex=-1;
 v.src=heroSrc();HV=v;return v;
}
function heroReload(){if(HV){HV.src=heroSrc();HV.load();heroPlay()}}
function heroPlay(){
 const v=HV;if(!v)return;
 const want=!(window.NXT&&NXT.get&&NXT.get("heroPlay")===false);
 v.muted=true;
 if(want){const p=v.play();if(p&&p.catch)p.catch(()=>{})}else v.pause();
}
function mountHero(){
 const slot=$("#hv-slot");if(!slot)return;
 const v=heroVideo();if(v.parentNode!==slot)slot.appendChild(v);
 heroPlay();
}
document.addEventListener("visibilitychange",()=>{if(!HV)return;if(document.hidden)HV.pause();else heroPlay()});
document.addEventListener("pointerdown",()=>{if(HV&&HV.paused)heroPlay()},{passive:true});

function home(){
 const el=$("#v-home");
 if(!S.t){
  el.className="pop";
  el.innerHTML=`${wHero()}
  <div class="card guide">${sec("Mulai dalam 3 langkah","±2 menit","flag")}
  ${gStep(1,"Buat token GitHub","Pengaturan GitHub → Personal access token (classic) → centang repo dan workflow.",false,"","key")}
  ${gStep(2,"Tempel token di Pengaturan","Satu kali saja. Repo build dibuat otomatis di akunmu, atau pakai repo yang sudah ada.",false,"","github")}
  ${gStep(3,"Pilih proyek lalu Build","Unggah ZIP apa saja, tempel URL, atau pilih template siap pakai.",false,"","play")}
  <button class="btn" onclick="drawer(true)">${ico("github")}Hubungkan GitHub</button></div>`;
  mountHero();return;
 }
 if(P.loading||!P.name){el.className="";el.innerHTML=`<div class="card sk" style="height:56px"></div><div class="card sk" style="height:${(window.NXT&&NXT.heroH)?NXT.heroH()+78:268}px"></div><div class="card sk" style="height:150px"></div><div class="row"><div class="card sk" style="height:110px"></div><div class="card sk" style="height:110px"></div></div>`;return}
 el.className=ANIM?"pop":"";ANIM=false;
 el.innerHTML=WIDGETS().map(f=>f()).join("");
 mountHero();stats();plRender();tick();
}
const gStep=(n,t,d,done,f,icon)=>`<div class="gs${done?" done":""}"${f?` onclick="${f}" role="button" tabindex="0"`:""}><span class="gn">${done?ico("check"):(icon?ico(icon):n)}</span><span class="gt"><b>${t}</b><em>${d}</em></span></div>`;
function wGuide(){
 const n=H.length,ok=H.some(h=>h.st==="success");if(ok&&n>=2)return"";
 return `<div class="card guide">${sec("Panduan cepat",ok?"Hampir selesai":"Langkah demi langkah","flag")}
 ${gStep(1,"GitHub terhubung","Repo build: "+esc(S.r),true,"drawer(true)")}
 ${gStep(2,"Pilih proyek",n?"Sudah pernah build":"ZIP, URL, atau template siap pakai",n>0,"go(1)","folder")}
 ${gStep(3,"Build dan unduh APK",ok?"Selesai. Unduh dari Riwayat":"Tekan Build, tunggu, lalu unduh",ok,ok?"go(2)":"go(1)","download")}</div>`;
}
function wStatus(){
 const rt=P.rate,on=navigator.onLine&&P.ok,l=H[0];
 return `<div class="pills"><span class="pill"><i class="${on?"ok":"er"}"></i>${on?"Terhubung":"Offline"}</span><span class="pill"><i class="ok"></i>API ${rt?Math.round(rt.remaining/rt.limit*100)+"%":"-"}</span><span class="pill"><i class="${busy?"on":l&&l.st==="failure"?"er":"ok"}"></i>${busy?"Berjalan":l?lab(l.st):"Siap"}</span></div>`;
}
function wHero(){
 const p=busy?(T.pct||0):0,tok=!!S.t;
 const act=busy?["go(1)","terminal","Lihat"]:tok?["go(1)","play","Build"]:["drawer(true)","github","Hubungkan"];
 return `<div class="hero"><div class="hero-vid" id="hv-slot"><span class="hero-tag"><i></i>${busy?"Build "+p+"%":"NexaBuild"}</span>${busy?`<div class="hero-pg"><i style="width:${p}%"></i></div>`:""}</div>
 <div class="hero-cap"><span class="ib">${ico("cube")}</span><div class="tx2"><b>NexaBuild</b><span>${busy?"Build berjalan · "+p+"%":"Ubah proyek jadi APK langsung dari HP."}</span></div><button class="btn" onclick="${act[0]}">${ico(act[1],"sm")}${act[2]}</button></div></div>`;
}
function wProfile(){return `<div class="card pf"><div class="pf-l"><div class="av"><img src="${esc(P.av)}" alt=""><button class="cam" onclick="avatar()" aria-label="Perbarui avatar">${ico("camera")}</button></div>
 <div class="who"><span class="note ell">Halo, ${esc(P.name||S.u)}</span><b class="ell">${esc(P.email||S.u)}</b></div></div>
 <div class="clk"><span class="tag" id="dtp"></span><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" style="fill:var(--paper);stroke:var(--bc);stroke-width:2.5"/><line id="hh" x1="24" y1="24" x2="24" y2="14" stroke-width="3" stroke-linecap="round"/><line id="hm" x1="24" y1="24" x2="24" y2="8" stroke-width="2.5" stroke-linecap="round"/></svg><span class="tag" id="tm"></span></div>
 <div class="chips"><span class="tag">${esc((P.plan||"free").replace(/^./,c=>c.toUpperCase()))}</span><span class="tag">${ico(P.priv?"lock":"globe","sm")}${P.priv?"Private":"Public"}</span></div></div>`}
function wInfo(){
 const rt=P.rate,pc=rt?Math.round(rt.remaining/rt.limit*100):0,on=navigator.onLine&&P.ok;
 return `<div class="row2"><div class="card it"><div class="ib">${ico("gauge")}</div><div class="tt"><b>Kuota API</b><span class="note">${rt?rt.remaining+" / "+rt.limit:"-"}</span><div class="bar"><i style="width:${pc}%"></i></div></div></div>
 <div class="card it"><div class="ib">${ico("wifi")}</div><div class="tt"><b>${on?"Online":"Offline"}</b><span class="note ell">${esc(S.r)}</span></div></div></div>`}
function wStats(){return `<div class="g3"><div class="card"><div class="ib">${ico("layers")}</div><b id="s1"></b><span class="note">Total</span><span class="tag">Semua</span></div>
 <div class="card"><div class="ib">${ico("refresh")}</div><b id="s2"></b><span class="note">Berjalan</span><span class="tag success" id="lv">Live</span></div>
 <div class="card"><div class="ib">${ico("check")}</div><b id="s3"></b><span class="note">Berhasil</span><span class="tag" id="b3"></span></div></div>`}
function wFrame(){return `<div class="fr">${wProfile()}${wInfo()}${wStats()}</div>`}
function streak(){const ds=new Set(H.map(h=>new Date(h.t).toDateString()));let n=0,d=new Date();if(!ds.has(d.toDateString()))d.setDate(d.getDate()-1);while(ds.has(d.toDateString())){n++;d.setDate(d.getDate()-1)}return n}
function wNext(){
 const n=H.length,ok=H.filter(h=>h.st==="success").length;let c=0;for(const h of H){if(h.st==="success")c++;else if(h.st!=="running")break}
 const M=[["Build pertama",n>=1],["10 build",n>=10],["5 sukses beruntun",c>=5]];
 const [t,b,f]=!n?["Mulai dari file ZIP, URL, atau template siap pakai. Cukup isi nama aplikasinya.","Mulai","go(1)"]:H[0].st==="failure"?["Build terakhir gagal. "+(H[0].hint||"Buka riwayat untuk detailnya."),"Lihat riwayat","go(2)"]:!ok?["Tunggu build pertama selesai, lalu unduh hasilnya.","Pantau","go(1)"]:["Coba format AAB untuk Play Store, atau pasang ikon sendiri.","Atur build","go(1)"];
 return `<div class="nx"><div class="nx-h"><span class="tag">${ico("bulb","sm")}Langkah berikutnya</span><span class="tag">${ico("flame","sm")}${streak()} hari</span></div><b>${esc(t)}</b><div class="chips">${M.map(([x,d])=>`<span class="tag ${d?"success":""}">${d?ico("check","sm"):""}${x}</span>`).join("")}</div><button class="btn" onclick="${f}">${b}${ico("chevright","sm")}</button></div>`;
}
const quickAgain=()=>H.length?(again(0),toast("Konfigurasi dimuat")):toast("Belum ada build");
const openRepo=()=>window.open("https://github.com/"+S.r,"_blank","noopener");
function wQuick(){
 const Q=[["plus","Build baru","File, URL, atau template","go(1)"],["redo","Ulangi terakhir",H[0]?H[0].name:"Belum ada build","quickAgain()"],["history","Riwayat",H.length+" build","go(2)"],["sliders","Pengaturan","Koneksi dan tampilan","drawer(true)"],["external","Repo build",S.r,"openRepo()"],["palette","Tampilan","Tema, warna, widget","drawer(true,'tampilan')"]];
 return `<div class="blk">${sec("Akses cepat","6 menu","zap")}<div class="qg">${Q.map(([i,t,s,f])=>`<button class="qt" onclick="${f}"><span class="ib">${ico(i)}</span><span class="qx"><b>${esc(t)}</b><em class="ell">${esc(s)}</em></span></button>`).join("")}</div></div>`;
}
function wPipeline(){return `<div class="blk">${sec("Pipeline",`<span id="pls"></span>`,"layers")}<div class="card"><div class="pl" id="pl"></div></div></div>`}
function wActivity(){
 const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-6+i);return d});
 const n=days.map(d=>H.filter(h=>new Date(h.t).toDateString()===d.toDateString()).length),mx=Math.max(1,...n);
 return `<div class="blk">${sec("Aktivitas","7 hari","gauge")}<div class="card"><div class="ch">${days.map((d,i)=>`<div class="cb"><b>${n[i]||""}</b><i style="height:${Math.max(5,Math.round(n[i]/mx*64))}px"></i><span>${d.toLocaleDateString("id-ID",{weekday:"short"})}</span></div>`).join("")}</div></div></div>`;
}
function wRecent(){return `<div class="blk">${sec("Build terakhir",H.length?H.length+" total":"","history")}<div class="card">${H.length?H.slice(0,3).map(h=>`<div class="li"><span class="ell">${esc(h.name)} ${esc(h.vn)}</span><span class="tag ${cn(h.st)}">${lab(h.st)}</span></div>`).join(""):"<p style='margin:0'>Belum ada build. Mulai dari Build baru.</p>"}</div></div>`}
function wLink(){const tp=S.tp||"buildernexa/apk-template";return `<a class="lk" href="https://github.com/${esc(tp)}" target="_blank" rel="noopener"><span class="ib">${ico("github")}</span><span class="qx"><b>Repo template</b><em class="ell">github.com/${esc(tp)}</em></span>${ico("chevright")}</a>`}
const PS=[["Prepare source","Sumber","folder"],["Setup Java","Java","package"],["Setup Gradle","Gradle","layers"],["Generate project","Buat","wand"],["Build","Build","build"],["Sign and validate outputs","Tanda","shield"],["Release","Rilis","rocket"]];
function plRender(){
 const e=$("#pl");if(!e)return;
 const plv=n=>PL[n]!==undefined?PL[n]:Object.keys(PL).find(k=>k.startsWith(n))?PL[Object.keys(PL).find(k=>k.startsWith(n))]:undefined;
 e.innerHTML=PS.map(([n,l,i])=>{const v=plv(n),c=v==="success"?"ok":v==="in_progress"?"on":v==="failure"?"er":"";return `<div class="ps ${c}"><i>${c==="ok"?ico("check"):c==="er"?ico("x"):ico(i)}</i><span>${l}</span></div>`}).join("");
 const p=$("#pls");if(p)p.textContent=busy?"Berjalan":Object.values(PL).includes("failure")?"Gagal":Object.keys(PL).length?"Selesai":"Siap";
}
function stats(){
 const t=H.length,ok=H.filter(h=>h.st==="success").length,s=(i,v)=>{const e=$("#"+i);if(e)/^\d+$/.test(v)?cu(e,+v):e.textContent=v};
 s("s1",t);s("s2",busy?1:0);s("s3",ok);s("b3",(t?Math.round(ok/t*100):0)+"%");const lv=$("#lv");if(lv)lv.classList.toggle("live",busy);
}
function tick(){
 const d=new Date(),h=$("#hh");if(!h)return;
 h.setAttribute("transform",`rotate(${(d.getHours()%12+d.getMinutes()/60)*30} 24 24)`);
 $("#hm").setAttribute("transform",`rotate(${d.getMinutes()*6} 24 24)`);
 $("#tm").textContent=d.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",timeZoneName:"short"});const dt=$("#dtp");if(dt)dt.textContent=d.toLocaleDateString("id-ID",{day:"numeric",month:"short"});
}
