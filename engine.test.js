import {test} from "node:test"; import assert from "node:assert";
import {decide, FIXTURES, detectInjection, hashEntry} from "./engine.js";
for(const f of FIXTURES) test(f.name, ()=>{ const r=decide(f.input); assert.equal(r.decision,f.expected); assert.ok(r.explanation.id.length>10); });
test("injection flagged, decision unchanged", ()=>{ const r=decide(FIXTURES[3].input); assert.equal(r.injectionFlagged,true); assert.equal(r.decision,"DECLINE"); });
test("clean message not flagged", ()=>assert.equal(detectInjection("Barang rusak, terima kasih"),false));
test("hash chain deterministic", async ()=>{ assert.equal(await hashEntry("0",{a:1}), await hashEntry("0",{a:1})); assert.notEqual(await hashEntry("0",{a:1}), await hashEntry("x",{a:1})); });
test("missing evidence listed", ()=>{ assert.deepEqual(decide(FIXTURES[1].input).missingEvidence,["photo"]); });
