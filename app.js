import {decide, FIXTURES, hashEntry, verifyLedger, buildSeedLedger, exportLedger} from "./engine.js";
import {escapeHtml} from "./app-helpers.js";
const KEY="refusal-ledger-v1";
const INTEGRITY_ERROR='<p class="muted">Integritas ledger gagal diverifikasi. Riwayat disembunyikan dan keputusan baru tidak dicatat.</p>';
const load=()=>{
  const raw=localStorage.getItem(KEY);
  if(raw===null) return [];
  try{
    const value=JSON.parse(raw);
    return Array.isArray(value)?value:null;
  }catch{
    return null;
  }
};
const save=h=>localStorage.setItem(KEY,JSON.stringify(h));
async function readLedger(){
  const entries=load();
  if(entries===null) return {entries:[],integrity:{valid:false,reason:"Ledger storage is malformed"}};
  const integrity=await verifyLedger(entries);
  return {entries,integrity};
}
async function renderHistory(){
  const {entries,integrity}=await readLedger(), el=document.getElementById("history");
  if(!integrity.valid){
    el.innerHTML=INTEGRITY_ERROR;
    return;
  }
  el.innerHTML=entries.length?entries.map(e=>`<article class="entry"><b>${escapeHtml(e.result?.decision)}</b> · ${escapeHtml(e.input?.orderId)}<br><small>${escapeHtml(e.ts)} · hash ${escapeHtml(e.hash?.slice(0,12))}… · prev ${escapeHtml(e.prev?.slice(0,12))}…</small><p>${escapeHtml(e.result?.explanation?.id)}</p></article>`).join(""):'<p class="muted">Belum ada keputusan tercatat.</p>';
}
async function run(input){
  const {entries,integrity}=await readLedger();
  if(!integrity.valid){
    document.getElementById("history").innerHTML=INTEGRITY_ERROR;
    return;
  }
  const result=decide(input), prev=entries.length?entries[entries.length-1].hash:"GENESIS";
  const entry={ts:new Date().toISOString(),input,result,prev};
  entry.hash=await hashEntry(prev,{ts:entry.ts,input,result});
  entries.push(entry); save(entries); renderHistory();
  const r=document.getElementById("result"); r.hidden=false;
  r.innerHTML=`<h2 class="decision ${escapeHtml(result.decision.replace(" ","-"))}">${escapeHtml(result.decision)}</h2>
  <p>Keyakinan ${(result.confidence*100).toFixed(0)}% · ${escapeHtml(result.policyVersion)}${result.injectionFlagged?' · ⚠ prompt injection terdeteksi & diabaikan':''}</p>
  <h3>Alasan</h3><ul>${result.reasons.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul>
  ${result.missingEvidence.length?`<h3>Bukti yang kurang</h3><p>${escapeHtml(result.missingEvidence.join(", "))}</p>`:""}
  ${input.evidenceText?`<h3>Bukti tertulis tercatat</h3><p>${escapeHtml(input.evidenceText)}</p>`:""}
  <h3>Pesan aman untuk pelanggan</h3><p>${escapeHtml(result.explanation.id)}</p><p class="muted">${escapeHtml(result.explanation.en)}</p>
  <h3>Receipt</h3><p><small>hash ${escapeHtml(entry.hash)}<br>prev ${escapeHtml(prev)}</small></p>`;
  r.scrollIntoView({behavior:"smooth"});
}
document.getElementById("case-form").addEventListener("submit",e=>{
  e.preventDefault(); const f=new FormData(e.target);
  run({orderId:f.get("orderId"),daysSinceDelivery:+f.get("days"),claimType:f.get("claimType"),
    evidence:{photo:!!f.get("photo"),video:!!f.get("video"),unboxing:!!f.get("unboxing")},
    deliveryProofValid:!!f.get("deliveryProof"),customerMessage:f.get("message"),
    evidenceText:f.get("evidenceText")||"",policyWindowDays:+f.get("policyWindowDays")});
});
document.querySelectorAll("[data-fixture]").forEach(b=>b.addEventListener("click",()=>run(FIXTURES[+b.dataset.fixture].input)));
const ledgerStatus=document.getElementById("ledger-status");
document.getElementById("seed-ledger").addEventListener("click",async()=>{
  const {entries,integrity}=await readLedger();
  if(!integrity.valid){ledgerStatus.textContent="Ledger saat ini tidak valid; contoh tidak dimuat.";return;}
  if(entries.length){ledgerStatus.textContent="Ledger sudah berisi data; contoh hanya dimuat saat kosong.";return;}
  save(await buildSeedLedger()); await renderHistory();
  ledgerStatus.textContent="Contoh ledger dimuat: 3 keputusan dengan hash berantai.";
});
document.getElementById("verify-ledger").addEventListener("click",async()=>{
  const {entries,integrity}=await readLedger();
  ledgerStatus.textContent=integrity.valid?`Verifikasi lulus: ${entries.length} entri, rantai hash utuh.`:`Verifikasi gagal: ${integrity.reason}`;
});
document.getElementById("tamper-demo").addEventListener("click",async()=>{
  const {entries,integrity}=await readLedger();
  if(!integrity.valid||!entries.length){ledgerStatus.textContent="Muat contoh ledger dulu untuk demo ini.";return;}
  const copy=JSON.parse(JSON.stringify(entries));
  copy[0].result.decision=copy[0].result.decision==="APPROVE"?"DECLINE":"APPROVE";
  const check=await verifyLedger(copy);
  ledgerStatus.textContent=check.valid?"Demo gagal: salinan yang diubah masih lulus.":`Demo berhasil: salinan yang diubah ditolak (${check.reason}). Ledger asli tidak disentuh.`;
});
renderHistory();
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});

document.getElementById("export-ledger").addEventListener("click",async()=>{
  const {entries,integrity}=await readLedger();
  if(!integrity.valid){ledgerStatus.textContent="Ledger tidak valid; ekspor dibatalkan.";return;}
  const blob=new Blob([exportLedger(entries)],{type:"application/json"});
  const url=URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url; a.download="refusal-ledger-export.json"; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  ledgerStatus.textContent=`Ledger diekspor: ${entries.length} entri dalam JSON. Simpan sebagai cadangan di luar browser.`;
});
