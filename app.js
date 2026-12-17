import {decide, FIXTURES, hashEntry} from "./engine.js";
const KEY="refusal-ledger-v1";
const load=()=>JSON.parse(localStorage.getItem(KEY)||"[]");
const save=h=>localStorage.setItem(KEY,JSON.stringify(h));
function renderHistory(){
  const h=load(), el=document.getElementById("history");
  el.innerHTML=h.length?h.map(e=>`<article class="entry"><b>${e.result.decision}</b> · ${e.input.orderId}<br><small>${e.ts} · hash ${e.hash.slice(0,12)}… · prev ${e.prev.slice(0,12)}…</small><p>${e.result.explanation.id}</p></article>`).join(""):'<p class="muted">Belum ada keputusan tercatat.</p>';
}
async function run(input){
  const result=decide(input), h=load(), prev=h.length?h[h.length-1].hash:"GENESIS";
  const entry={ts:new Date().toISOString(),input,result,prev};
  entry.hash=await hashEntry(prev,{ts:entry.ts,input,result});
  h.push(entry); save(h); renderHistory();
  const r=document.getElementById("result"); r.hidden=false;
  r.innerHTML=`<h2 class="decision ${result.decision.replace(" ","-")}">${result.decision}</h2>
  <p>Keyakinan ${(result.confidence*100).toFixed(0)}% · ${result.policyVersion}${result.injectionFlagged?' · ⚠ prompt injection terdeteksi & diabaikan':''}</p>
  <h3>Alasan</h3><ul>${result.reasons.map(x=>`<li>${x}</li>`).join("")}</ul>
  ${result.missingEvidence.length?`<h3>Bukti yang kurang</h3><p>${result.missingEvidence.join(", ")}</p>`:""}
  <h3>Pesan aman untuk pelanggan</h3><p>${result.explanation.id}</p><p class="muted">${result.explanation.en}</p>
  <h3>Receipt</h3><p><small>hash ${entry.hash}<br>prev ${prev}</small></p>`;
  r.scrollIntoView({behavior:"smooth"});
}
document.getElementById("case-form").addEventListener("submit",e=>{
  e.preventDefault(); const f=new FormData(e.target);
  run({orderId:f.get("orderId"),daysSinceDelivery:+f.get("days"),claimType:f.get("claimType"),
    evidence:{photo:!!f.get("photo"),video:!!f.get("video"),unboxing:!!f.get("unboxing")},
    deliveryProofValid:!!f.get("deliveryProof"),customerMessage:f.get("message")});
});
document.querySelectorAll("[data-fixture]").forEach(b=>b.addEventListener("click",()=>run(FIXTURES[+b.dataset.fixture].input)));
renderHistory();
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
