const { test } = require("node:test");
const assert = require("node:assert/strict");
const { run, spec, csv, select } = require("./ordenacao.js");

test("cenário inicial e exportação do recorte", () => {
  const data=run();
  assert.equal(Object.keys(data.metrics).length,6);
  assert.ok(data.rows.some(row=>typeof row[spec.measure]==="number"));
  const original=structuredClone(data.rows);
  const sorted=select(data.rows,"",0,-1);
  assert.deepEqual(data.rows,original);
  assert.equal(sorted.length,original.length);
  assert.ok(csv(data.cols,sorted).startsWith("\uFEFF"));
  assert.match(csv(["A"],[["=teste"]]), /'=teste/);
  assert.deepEqual(select([["Árvore"],["Lago"]],"arvo"),[["Árvore"]]);
  assert.throws(()=>run(""));
});
test("entrada ordenada favorece bolha e inserção",()=>{
  const r=run("4 3 2 1",{source:"Crescente"}).rows;
  assert.deepEqual(r.find(x=>x[0]==="Bolha").slice(1,4),[3,0,0]);
  assert.equal(r.find(x=>x[0]==="Seleção")[1],6);
});
test("estabilidade e inversão",()=>{
  const r=run("3 3 1").rows;
  assert.equal(r.find(x=>x[0]==="Seleção")[6],"Não");
  assert.equal(r.find(x=>x[0]==="Merge")[6],"Sim");
  for(const row of run("1 2 3",{order:"Decrescente"}).rows) assert.equal(row[7],"2 1 0");
  assert.throws(()=>run("3 x"));
});
