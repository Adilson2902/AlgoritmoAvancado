// Núcleo independente para uso local no navegador ou Node.js.
"use strict";
const laboratorio = (() => {
  const spec = {
    "id": "ordenacao",
    "example": "8 3 10 3 1 6 12 11 9 2 8",
    "params": [
      [
        "source",
        "Entrada",
        "Original",
        [
          "Original",
          "Crescente",
          "Decrescente"
        ]
      ],
      [
        "order",
        "Saída",
        "Crescente",
        [
          "Crescente",
          "Decrescente"
        ]
      ],
      [
        "weight",
        "Peso da escrita",
        1,
        0,
        100,
        0.1
      ]
    ],
    "measure": 5,
    "max": 200000
  };
  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function number(x, min=-1e9, max=1e9, integer=false) {
    const text=String(x).trim().replace(",",".");
    const n=Number(text);
    check(/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && n>=min && n<=max && (!integer || Number.isInteger(n)),
      "Informe "+(integer?"um inteiro":"um número")+" de "+min+" a "+max+".");
    return n;
  }

  function compute(input, p) {
    const numbers=input.split(/[,\s]+/).map(v=>number(v,-1e9,1e9,true));
    check(numbers.length<=500,"Use até 500 inteiros.");
    if(p.source!=="Original") numbers.sort((a,b)=>p.source==="Crescente"?a-b:b-a);
    const sign=p.order==="Crescente"?1:-1;
    const sorted=[...numbers].sort((a,b)=>sign*(a-b));
    function trial(name) {
      const a=numbers.map((v,i)=>({v,i})), n=a.length;
      let comparisons=0,writes=0,swaps=0,depth=0;
      function cmp(x,y) { comparisons++; return sign*(x.v-y.v); }
      function swap(i,j) {
        if(i!==j) { [a[i],a[j]]=[a[j],a[i]]; swaps++; writes+=2; }
      }
      function split(l,r,d) {
        depth=Math.max(depth,d);
        if(l>=r) return;
        if(name==="Quick") {
          let i=l;
          for(let j=l;j<r;j++) if(cmp(a[j],a[r])<0) swap(i++,j);
          swap(i,r);
          split(l,i-1,d+1); split(i+1,r,d+1);
        } else {
          const m=(l+r)>>1;
          split(l,m,d+1); split(m+1,r,d+1);
          const b=a.slice(l,r+1); writes+=b.length;
          let i=0,j=m-l+1;
          for(let k=l;k<=r;k++) {
            a[k]=(j===b.length || (i<=m-l && cmp(b[i],b[j])<=0))?b[i++]:b[j++];
            writes++;
          }
        }
      }
      if(name==="Merge"||name==="Quick") split(0,n-1,1);
      if(name==="Seleção") for(let i=0;i<n-1;i++) {
        let best=i;
        for(let j=i+1;j<n;j++) if(cmp(a[j],a[best])<0) best=j;
        swap(i,best);
      }
      if(name==="Inserção") for(let i=1;i<n;i++) {
        const key=a[i]; let j=i;
        while(j && cmp(key,a[j-1])<0) { a[j]=a[j-1];writes++;j--; }
        if(j!==i) {a[j]=key;writes++;}
      }
      if(name==="Bolha") for(let end=n-1;end>0;end--) {
        let changed=false;
        for(let j=0;j<end;j++) if(cmp(a[j],a[j+1])>0) {swap(j,j+1);changed=true;}
        if(!changed) break;
      }
      check(a.every((x,i)=>x.v===sorted[i]),"Saída inconsistente.");
      const stable=a.every((x,i)=>!i||x.v!==a[i-1].v||x.i>a[i-1].i);
      return [name,comparisons,writes,swaps,depth,round(comparisons+p.weight*writes),stable?"Sim":"Não",a.map(x=>x.i).join(" ")];
    }
    const rows=["Merge","Quick","Seleção","Inserção","Bolha"].map(trial).sort((a,b)=>a[5]-b[5]);
    return {metrics:{"Menor custo":rows[0][5],"Primeiro":rows[0][0],"Itens":numbers.length,"Distintos":new Set(numbers).size,
      "Maior custo":rows.at(-1)[5],"Estáveis no caso":rows.filter(r=>r[6]==="Sim").length},
      cols:["Método","Comparações","Escritas","Trocas","Profundidade","Custo","Estável no caso","Índices de origem"],rows,
      note:"Saída conferida para os cinco métodos. "+sorted.join(" · ")+". O custo soma comparações e escritas ponderadas."};
  }

  function run(input=spec.example, options={}) {
    check(typeof input==="string" && input.trim().length>0 && input.length<=spec.max,
      "Informe dados de entrada dentro do limite indicado.");
    const p={};
    for (const [key,label,value,lo,hi,step] of spec.params) {
      const raw=options[key] ?? value;
      if (Array.isArray(lo)) {
        check(lo.includes(raw),"Escolha uma opção para "+label+".");
        p[key]=raw;
      } else if (typeof value==="number") {
        p[key]=number(raw,lo,hi,step===1);
      } else {
        p[key]=String(raw).trim();
        check(p[key].length<=100,"Reduza o campo "+label+".");
      }
    }
    const output=compute(input.trim(),p);
    check(output.rows.length && output.rows.length<=5000,"A análise deve produzir de 1 a 5000 linhas.");
    check(output.rows.every(row=>row.length===output.cols.length),"A tabela tem dimensões inconsistentes.");
    check([...Object.values(output.metrics), ...output.rows.flat()].every(v=>typeof v!=="number" || Number.isFinite(v)),
      "Os valores ultrapassaram a precisão disponível.");
    return output;
  }
  function csv(cols,rows) {
    const cell=v=>{
      let s=String(v);
      if(typeof v==="string" && /^[\s\uFEFF]*[=+@-]/u.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    return "\uFEFF"+[cols,...rows].map(row=>row.map(cell).join(";")).join("\r\n");
  }
  function select(rows,term="",column=-1,direction=1) {
    const wanted=fold(term.trim());
    const filtered=rows.filter(row=>row.some(value=>fold(value).includes(wanted)));
    if(column>=0) filtered.sort((a,b)=>direction * (typeof a[column]==="number" && typeof b[column]==="number"
      ? a[column]-b[column] : String(a[column]).localeCompare(String(b[column]),"pt-BR",{numeric:true})));
    return filtered;
  }
  return {spec,run,csv,select};
})();
if (typeof module !== "undefined") module.exports=laboratorio;
