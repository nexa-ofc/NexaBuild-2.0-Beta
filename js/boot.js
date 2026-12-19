/* NexaBuild · boot.js — pemasangan event dan urutan nyala. Dimuat paling akhir. */
/* ── event ── */
$("#mn").onclick=()=>drawer(true);$("#dx").onclick=$("#sc").onclick=()=>drawer(false);
$("#te").onclick=()=>{const i=$("#tk"),h=i.type==="password";i.type=h?"text":"password";$("#te").innerHTML=ico(h?"eyeoff":"eye")};
$("#te").innerHTML=ico("eye");
$("#tu").oninput=$("#tr").oninput=()=>{const v=($("#tu").value.includes("/")?$("#tu").value:$("#tu").value+"/"+$("#tr").value).toLowerCase().replace(/^https?:\/\/github\.com\//,"");$("#cm").checked=!!$("#tu").value.trim()&&v!=="buildernexa/apk-template"};
$("#lb").onclick=connect;$("#tt").onclick=test;$("#lo").onclick=disc;$("#priv").onclick=makeBuildRepoPrivate;
$("#go").onclick=build;$("#cn").onclick=cancel;
$("#cp").onclick=()=>navigator.clipboard.writeText(termTxt()).then(()=>toast("Log disalin"));
$("#dt").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([termTxt()],{type:"text/plain"}));a.download="nexabuild-log.txt";a.click()};
$("#as").onclick=e=>{T.as=!T.as;e.currentTarget.setAttribute("aria-pressed",!!T.as)};
document.querySelectorAll("#mu [data-f]").forEach(b=>b.onclick=()=>{T.f=b.dataset.f;document.querySelectorAll("#mu [data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));logDraw()});
$("#sq").oninput=logDraw;document.querySelectorAll("#srcs button").forEach(b=>b.onclick=()=>setSrc(b.dataset.v));
$("#zf").onchange=e=>e.target.files[0]&&onFile(e.target.files[0]);
$("#dzx").onclick=e=>{e.preventDefault();e.stopPropagation();PF=null;FZ=null;A=null;AUTO={};$("#zf").value="";$("#an").innerHTML="";$("#kdw").hidden=true;dzUI();auUI();idleDraw()};
$("#anb").onclick=readUrl;$("#su").onchange=()=>{URLOK=false};$("#ksb").onclick=saveKs;$("#fkb").onclick=enableFixed;
$("#sb").onchange=()=>{if($("#sr").value==="zip"&&FZ)onFile(FZ);else if($("#sr").value==="url"&&$("#su").value.trim())readUrl()};
$("#kd").onchange=()=>{idleDraw()};
$("#name").oninput=$("#vn").oninput=auUI;
document.addEventListener("click",e=>{const r=e.target.closest("[data-r]");if(r){$("#"+r.dataset.r).value=AUTO[r.dataset.r];auUI();val()}});
$("#mm").onclick=e=>{const m=$("#mu");m.hidden=!m.hidden;e.currentTarget.setAttribute("aria-expanded",!m.hidden)};
document.addEventListener("click",e=>{if(!e.target.closest("#mu,#mm"))$("#mu").hidden=true});
$("#ex").onclick=()=>{try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(cfg(true),null,2)],{type:"application/json"}));a.download="nexabuild-config.json";a.click()}catch(e){toast(e.message)}};
$("#im2").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const c=JSON.parse(await f.text());if(!c||typeof c!=="object"||!c.name)throw Error("Format tidak dikenali");fill(c);toast("Konfigurasi diimpor")}catch(x){toast(x.message)}e.target.value=""};
let ipr;addEventListener("beforeinstallprompt",e=>{e.preventDefault();ipr=e;$("#ib").hidden=false});
$("#ib").onclick=async()=>{if(!ipr)return;ipr.prompt();await ipr.userChoice;$("#ib").hidden=true};$("#pkg").oninput=$("#vc").oninput=val;
$("#ic").onchange=e=>e.target.files[0]&&upIcon(e.target.files[0]);
$("#psv").onclick=()=>{const n=prompt("Nama preset");if(!n)return;try{PR[n]=cfg(true);sv("p",PR);presets();$("#ps").value=n;toast("Preset disimpan")}catch(e){toast(e.message)}};
$("#ps").onchange=e=>{const c=PR[e.target.value];if(c){fill(c);toast("Preset dimuat")}};
$("#hq").oninput=$("#hf").onchange=hist;
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>go(+b.dataset.t));
document.addEventListener("click",e=>{if(e.target.id==="sheet")sheetClose()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("#sheet").hidden)sheetClose();else if(document.body.classList.contains("open"))drawer(false)}});
let sx=0;$("#dr").addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
$("#dr").addEventListener("touchend",e=>{if(e.changedTouches[0].clientX-sx<-80)drawer(false)},{passive:true});
let py=null;
addEventListener("touchstart",e=>{py=scrollY===0&&!document.body.classList.contains("open")&&tab!==1&&$("#sheet").hidden?e.touches[0].clientY:null},{passive:true});
addEventListener("touchmove",e=>{if(py==null)return;const d=e.touches[0].clientY-py;$("#pt").style.transform=`translateY(${Math.max(0,Math.min(d,80))-70}px)`;$("#pt").textContent=d>70?"Lepas untuk muat ulang":"Tarik untuk muat ulang"},{passive:true});
addEventListener("touchend",e=>{if(py==null)return;const d=e.changedTouches[0].clientY-py;py=null;$("#pt").style.transform="";if(d>70){loadProfile();if(tab===2)hist();toast("Dimuat ulang")}},{passive:true});
addEventListener("touchcancel",()=>{py=null;$("#pt").style.transform=""},{passive:true});
addEventListener("online",()=>tab===0&&home());addEventListener("offline",()=>tab===0&&home());

/* ── tab pengaturan ── */
function dtab(name){
 document.querySelectorAll(".dtabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.dt===name));
 document.querySelectorAll(".dpanel").forEach(p=>p.classList.toggle("on",p.id==="dp-"+name));
 const b=$(".dbody");if(b)b.scrollTop=0;
 if(name==="tampilan"&&window.NXT)NXT.renderStudio();
 if(name==="build")pfRender();
}
document.querySelectorAll(".dtabs button").forEach(b=>b.onclick=()=>dtab(b.dataset.dt));

/* ── bawaan form build (disimpan terpisah dari token) ── */
const PF_DEF={fmt:"apk",var:"release",min:26,ai:true,mf:false,compat:true,rp:true,perms:["internet"]};
let PFS={...PF_DEF,...ld("nx_prefs",{})};if(!Array.isArray(PFS.perms))PFS.perms=["internet"];
const pfSave=()=>sv("nx_prefs",PFS);
function pfApplyForm(){
 const g=id=>$("#"+id);
 g("fmt").value=PFS.fmt;g("var").value=PFS.var;g("min").value=PFS.min;g("ai").checked=!!PFS.ai;g("mf").checked=!!PFS.mf;
 g("compat").checked=PFS.compat!==false;g("rp").checked=PFS.rp!==false;
 document.querySelectorAll("#v-build .pm").forEach(x=>x.checked=PFS.perms.includes(x.value));
}
function pfRender(){
 const g=id=>$("#"+id);
 g("pf-fmt").value=PFS.fmt;g("pf-var").value=PFS.var;g("pf-min").value=PFS.min;g("pf-ai").checked=!!PFS.ai;g("pf-mf").checked=!!PFS.mf;g("pf-compat").checked=PFS.compat!==false;g("pf-rp").checked=PFS.rp!==false;
 const box=$("#pf-perms");
 if(!box.children.length){
  document.querySelectorAll("#v-build .pm").forEach(src=>{
   const l=src.closest("label").cloneNode(true),i=l.querySelector("input");i.classList.remove("pm");i.removeAttribute("id");i.dataset.pp=src.value;box.appendChild(l);
  });
  box.addEventListener("change",e=>{const v=e.target.dataset.pp;if(!v)return;PFS.perms=[...document.querySelectorAll("#pf-perms [data-pp]")].filter(x=>x.checked).map(x=>x.dataset.pp);pfSave()});
 }
 box.querySelectorAll("[data-pp]").forEach(x=>x.checked=PFS.perms.includes(x.dataset.pp));
}
$("#pf-fmt").onchange=e=>{PFS.fmt=e.target.value;pfSave()};$("#pf-var").onchange=e=>{PFS.var=e.target.value;pfSave()};
$("#pf-min").onchange=e=>{PFS.min=Math.min(34,Math.max(26,+e.target.value||26));e.target.value=PFS.min;pfSave()};
["ai","mf","compat","rp"].forEach(k=>$("#pf-"+k).onchange=e=>{PFS[k]=e.target.checked;pfSave()});
$("#pf-apply").onclick=()=>{pfApplyForm();toast("Bawaan diterapkan ke form build")};

/* ── data ── */
const nxDownload=(name,obj)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:"application/json"}));a.download=name;a.click()};
$("#dd-exp").onclick=()=>nxDownload("nexabuild-data.json",{app:"nexabuild",v:NEXA_VER,history:H,presets:PR,prefs:PFS,theme:ld("nx_theme",{})});
$("#dd-imp").onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{const j=JSON.parse(await f.text());if(!j||j.app!=="nexabuild")throw Error("Bukan berkas ekspor NexaBuild");
  if(Array.isArray(j.history))sv("h",j.history);if(j.presets&&typeof j.presets==="object")sv("p",j.presets);if(j.prefs)sv("nx_prefs",j.prefs);if(j.theme)sv("nx_theme",j.theme);
  toast("Data diimpor, memuat ulang…");setTimeout(()=>location.reload(),700)}catch(x){toast(x.message)}e.target.value="";
};
$("#dd-hist").onclick=()=>{if(!H.length)return toast("Riwayat sudah kosong");if(confirm("Hapus semua riwayat build di perangkat ini? Berkas di GitHub tidak terhapus.")){H.length=0;sv("h",H);hist();home();toast("Riwayat dihapus")}};
$("#dd-cache").onclick=async()=>{try{if(navigator.serviceWorker){const r=await navigator.serviceWorker.getRegistrations();await Promise.all(r.map(x=>x.unregister()))}if(window.caches){const k=await caches.keys();await Promise.all(k.map(x=>caches.delete(x)))}}catch(e){}toast("Cache dibersihkan, memuat ulang…");setTimeout(()=>location.reload(),600)};
$("#dd-all").onclick=()=>{if(confirm("Reset aplikasi? Token, riwayat, preset, dan tampilan di perangkat ini akan dihapus.")){try{localStorage.clear()}catch(e){}location.reload()}};

/* ── nyala ── */
addEventListener("error",e=>{if(e.message&&!/ResizeObserver|Script error/.test(e.message))toast("Galat: "+e.message)});
addEventListener("unhandledrejection",e=>toast("Galat: "+((e.reason&&e.reason.message)||e.reason)));
setInterval(stats,3000);setInterval(tick,1000);
NXT.init();pfApplyForm();
presets();ui();go(0);tplInit();val();idleDraw();termDraw();logDraw();if(S.t){loadProfile();reconcile()}
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
{const v=$("#ver");if(v)v.textContent="v"+NEXA_VER}
{const q=new URLSearchParams(location.search).get("go");if(q==="build")go(1);else if(q==="history")go(2)}
