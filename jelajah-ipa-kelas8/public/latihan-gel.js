/* Menu LATIHAN · bab Gelombang. Data soal ada di latihan-gel-data.js.
   Alur sama seperti menu Uji bab Energi: soal HITUNGAN dikerjakan bertahap
   (1 Diketahui → 2 Ditanya → 3 Jawaban), soal KONSEP langsung ke jawaban.
   Jenis jawaban: pilihan ganda (pg), pilih beberapa (multi), dan benar/salah (bs).
   Gaya tombol simbol, daftar soal, dan kotak pembahasan memakai CSS yang sudah dimuat uji.js. */
(function(){
const SHOW=true; /* true = tampilkan nama besaran di bawah simbol */
const A='ABCD',N=()=>LG_DATA.length;
const css=document.createElement('style');
css.textContent=
'.op button.on{background:#ffb81c;color:#3a2a00;border-color:#ffd978}.op button.on i{background:#3a2a0026}.op button.ms{border:2px dashed #6af0a0}'+
'.lgt{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.lgt span{font-size:12px;padding:3px 10px;border-radius:99px;background:#ffffff1f;color:#ffd978}'+
'.bs{display:grid;gap:10px;margin:14px 0}.bsr{background:#ffffff14;border:2px solid #ffffff30;border-radius:14px;padding:12px 14px}.bsr p{margin:0 0 10px;font-size:17px;line-height:1.45}.bsr div{display:flex;gap:10px}'+
'.bsr button{flex:1;border:2px solid #ffffff40;border-radius:12px;padding:10px;background:#ffffff10;color:#fff;font:inherit;font-weight:800;font-size:16px;cursor:pointer}.bsr button.on{background:#ffb81c;color:#3a2a00;border-color:#ffd978}.bsr button.ok{background:#1b8a46;border-color:#6af0a0}.bsr button.no{background:#c62f2f;border-color:#ff9a9a}.bsr button.ms{border:2px dashed #6af0a0}.bsr button:disabled{cursor:default}'+
'.q table{margin:10px 0;font-size:16px}.q small{opacity:.85}';
document.head.append(css);

let U={nm:null,i:0,a:{},l:0};
const kk=()=>'jipa-latgel:'+NM.toLowerCase();
const save=()=>{try{localStorage.setItem(kk(),JSON.stringify(U.a))}catch(e){}};
const done=a=>a&&a.d;
function ld(){
  if(U.nm===NM)return;
  U.nm=NM;
  try{U.a=JSON.parse(localStorage.getItem(kk()))||{}}catch(e){U.a={}}
  let i=0;while(i<N()&&done(U.a[i]))i++;
  let p=-1;try{p=parseInt(localStorage.getItem(kk()+':i'))}catch(e){}
  U.i=role=='guru'?0:(p>=0&&p<=N()?p:i);U.l=1;
}
/* status satu soal: g = langkah (0 diketahui, 1 ditanya, 2 jawaban), s = simbol terpilih, c = sudah diperiksa, r = jawaban, d = selesai */
const gs=i=>U.a[i]||(U.a[i]={g:LG_DATA[i].st?0:2,s:[[],[]],c:[0,0],r:LG_DATA[i].ty=='pg'?-1:LG_DATA[i].ty=='multi'?[]:[null,null,null].slice(0,LG_DATA[i].it.length),d:0});
const benar=(q,a)=>q.ty=='pg'?a.r==q.k:q.ty=='multi'?a.d&&a.r.length==q.k.length&&q.k.every(x=>a.r.includes(x)):a.d&&q.it.every((x,j)=>a.r[j]===x.k);
const kunci=q=>q.ty=='pg'?A[q.k]+' · '+q.o[q.k]:q.ty=='multi'?q.k.map(x=>A[x]).join(', '):q.it.map(x=>x.k?'Benar':'Salah').join(' – ');

/* ---------- langkah Diketahui dan Ditanya (simbol besaran) ---------- */
const tk=t=>{const[y,n]=t.split('|');return{y,n:n||''}};
const nm=(d,y)=>{const t=d.o.map(tk).find(x=>x.y==y);return t?t.y+' ('+t.n+')':y};
const ttl=['DIKETAHUI','DITANYA'],ask=['Pilih semua besaran yang <b>diketahui</b> dari soal (ketuk simbolnya, boleh lebih dari satu).','Sekarang pilih besaran yang <b>ditanya</b> pada soal.'];
const kl=d=>d.k.map(y=>nm(d,y)).join(' · ')+(d.p.length?' <small>(boleh juga: '+d.p.map(y=>nm(d,y)).join(', ')+')</small>':'');
const good=(d,s)=>d.k.every(y=>s.includes(y))&&s.every(y=>d.k.includes(y)||d.p.includes(y));
const fb=(d,j,ok)=>'<div class="an '+(ok?'good':'bad')+'">'+(ok?'✔ Tepat! ':'✘ Belum tepat. ')+(j?'Yang ditanya: ':'Yang diketahui: ')+kl(d)+'</div><div class="ub"><b>PEMBAHASAN</b>'+d.n+'</div>';
function chips(d,sel,m){
  return'<div class="sg">'+d.o.map((t,x)=>{
    const{y,n}=tk(t),on=sel.includes(y),rq=d.k.includes(y),op=d.p.includes(y);
    const c=m==0?(on?'on':''):m==1?(on?(rq||op?'ok':'no'):(rq?'ms':'')):(rq?'ok':op?'op':'');
    return'<button class="sb '+c+'" data-a="g_t'+x+'"'+(m?' disabled':'')+'><b>'+y+'</b>'+(SHOW?'<small>'+n+'</small>':'')+'</button>';
  }).join('')+'</div>';
}

/* ---------- langkah Jawaban: m = 0 mengerjakan, 1 sudah diperiksa, 2 kunci (mode pengajar) ---------- */
function answer(q,a,m){
  if(q.ty=='bs')return'<div class="bs">'+q.it.map((x,j)=>'<div class="bsr"><p>'+(j+1)+'. '+x.s+'</p><div>'+[1,0].map(v=>{
    const on=a.r[j]===v;let c='';
    if(m==0)c=on?'on':'';else if(m==1)c=on?(v==x.k?'ok':'no'):(v==x.k?'ms':'');else c=v==x.k?'ok':'';
    return'<button class="'+c+'" data-a="g_b'+j+v+'"'+(m?' disabled':'')+'>'+(v?'Benar':'Salah')+'</button>';
  }).join('')+'</div></div>').join('')+'</div>';
  const ks=q.ty=='pg'?[q.k]:q.k;
  return'<div class="op">'+q.o.map((t,k)=>{
    const on=q.ty=='pg'?a.r==k:a.r.includes(k),ok=ks.includes(k);let c='';
    if(m==0)c=on?'on':'';else if(m==1)c=on?(ok?'ok':'no'):(ok?(q.ty=='pg'?'ok':'ms'):'');else c=ok?'ok':'';
    return'<button class="'+c+'" data-a="g_o'+k+'"'+(m?' disabled':'')+'><i>'+A[k]+'</i><span>'+t+'</span></button>';
  }).join('')+'</div>';
}
/* petunjuk dan tombol periksa untuk soal multi dan benar/salah */
function checker(q,a){
  if(q.ty=='multi')return a.r.length==q.need?'<button class="pr" data-a="g_mc">Periksa jawaban</button>':'<p class="lm" style="color:#ffffffb0">Pilih '+q.need+' pernyataan yang benar (dipilih '+a.r.length+' dari '+q.need+'). Ketuk lagi untuk membatalkan.</p>';
  if(q.ty=='bs')return a.r.every(x=>x!==null)?'<button class="pr" data-a="g_bc">Periksa jawaban</button>':'<p class="lm" style="color:#ffffffb0">Tentukan Benar atau Salah untuk setiap pernyataan.</p>';
  return'';
}
const result=(q,a)=>{const ok=benar(q,a);return'<div class="an '+(ok?'good':'bad')+'">'+(ok?'✔ Benar! Jawabannya: ':'✘ Belum tepat. Jawaban yang benar: ')+kunci(q)+'</div>'};
const body=(q,g)=>'<div class="rc mi"><h2>Pembahasan</h2>'+q.pb+'</div>'+(g&&q.ct?'<div class="ub"><b>CATATAN PENGAJAR</b>'+q.ct+'</div>':'');
const instr=q=>q.ty=='multi'?'<p class="q" style="margin:8px 0">Pilih <b>'+q.need+' pernyataan</b> yang benar.</p>':q.ty=='bs'?'':'';

/* ---------- tampilan ---------- */
function view(keep){
  ld();
  const g=role=='guru',n=N(),y=VW.scrollTop;
  base();
  try{localStorage.setItem(kk()+':i',U.i)}catch(e){}
  if(U.l)return list();
  if(U.i>=n)return fin();
  const i=U.i,q=LG_DATA[i],a=gs(i),H=q.st;
  let o='<div class="nv" style="margin:0 0 10px"><button data-a="g_l">☰ Daftar soal</button></div><div class="pg"><i style="width:'+(i/n*100)+'%"></i></div>'+
    '<div class="pill">'+(g?'MODE PENGAJAR':'MODE SISWA')+(H?' · SOAL HITUNGAN':' · SOAL KONSEP')+'</div><h2>Soal '+(i+1)+' · '+q.t+'</h2>'+
    '<div class="lgt"><span>'+q.bab+'</span><span>'+q.jenis+'</span><span>Sumber: '+q.src+'</span></div><div class="q">'+q.q+'</div>'+(q.img?'<img class="si" src="/latihan-gel/'+q.img+'" alt="Gambar soal '+(i+1)+'">':'');
  if(g){
    if(H)o+=[0,1].map(j=>'<h3 class="ut">'+(j+1)+' · '+ttl[j]+'</h3>'+chips(H[j],[],2)+'<div class="ub"><b>KUNCI</b>'+kl(H[j])+'<p>'+H[j].n+'</p></div>').join('');
    o+=(H?'<h3 class="ut">3 · JAWABAN</h3>':'')+instr(q)+answer(q,{r:q.ty=='pg'?-1:[],d:1},2)+'<div class="an good">✅ KUNCI: '+kunci(q)+'</div>'+body(q,1);
  }else if(a.g<2){
    const s=a.g,d=H[s],sel=a.s[s],ck=a.c[s];
    o+='<h3 class="ut">Langkah '+(s+1)+' dari 3 · '+ttl[s]+'</h3><p class="q">'+ask[s]+'</p>'+chips(d,sel,ck?1:0)+
      (ck?fb(d,s,good(d,sel))+'<button class="pr" data-a="g_g">'+(s?'Lanjut: pilih jawaban ▶':'Lanjut: apa yang ditanya? ▶')+'</button>':(sel.length?'<button class="pr" data-a="g_c">Periksa</button>':'<p class="lm" style="color:#ffffffb0">Pilih minimal satu simbol.</p>'));
  }else{
    o+=(H?'<h3 class="ut">Langkah 3 dari 3 · JAWABAN</h3>':'')+instr(q)+answer(q,a,a.d?1:0)+(a.d?result(q,a)+body(q,0):checker(q,a));
  }
  o+='<div class="nv">'+(i?'<button data-a="g_p">◀ Sebelumnya</button>':'')+'<button data-a="g_l">☰ Daftar soal</button><button class="pr" data-a="g_n">'+(i==n-1?'Selesai':'Berikutnya ▶')+'</button></div>';
  vw(hd('Latihan · Soal '+(i+1)+' dari '+n,'b0')+'<div class="bd">'+o+'</div>');
  if(keep)VW.scrollTop=y;
}
function fin(){
  const n=N(),ok=LG_DATA.filter((q,i)=>U.a[i]&&benar(q,U.a[i])).length;
  vw(hd('Latihan · Selesai','b0')+'<div class="bd"><h2>🎉 Latihan selesai!</h2><p class="q">'+(role=='guru'?'Semua soal dan pembahasan sudah dibahas.':'Jawaban akhirmu benar '+ok+' dari '+n+' soal.')+'</p><div class="nv"><button data-a="g_l">☰ Daftar soal</button><button class="pr" data-a="g_r">Ulangi latihan</button></div></div>');
}
function list(){
  const n=N(),g=role=='guru';let ok=0,dj=0;
  const t=LG_DATA.map((q,i)=>{
    const a=U.a[i];let c='',l='Belum';
    if(done(a)){dj++;if(benar(q,a)){ok++;c='ok';l='Benar'}else{c='no';l='Salah'}}
    else if(q.st&&a&&(a.g>0||a.s[0].length||a.s[1].length)){c='on';l='Dikerjakan'}
    return'<button class="sb '+c+(i==U.i?' cur':'')+'" data-a="g_j'+i+'"><b>'+(i+1)+'</b><small>'+(g?(q.st?'Hitungan':'Konsep'):l)+'</small></button>';
  }).join('');
  vw(hd('Latihan · Daftar soal','b0')+'<div class="bd"><h2>Latihan · '+n+' soal</h2><p class="q">'+(g?'Ketuk nomor untuk membuka soal dan pembahasannya.':'Dijawab '+dj+' dari '+n+' soal, benar '+ok+'. Soal hitungan dikerjakan bertahap: diketahui, ditanya, lalu jawaban. Pekerjaanmu tersimpan otomatis di perangkat ini.')+'</p><div class="sg nl">'+t+'</div>'+
    (g?'':'<p class="lm" style="color:#ffffffb0">Hijau = benar · Merah = salah · Kuning = sedang dikerjakan</p>')+
    '<div class="nv"><button class="pr" data-a="g_k">'+(dj?'Lanjut ke soal '+Math.min(U.i+1,n):'Mulai dari soal '+Math.min(U.i+1,n))+' ▶</button></div>'+
    '<h3 class="ut">Latihan lain</h3><div class="nv"><button data-a="g_w">🎮 Latihan di wahana 3D · 3 soal (Bank Soal No. 20, 24, 28)</button></div></div>');
}

/* ---------- penghubung ke index.html ---------- */
window.lgView=()=>{U.l=1;view()};
window.lgProg=()=>{ld();const n=N(),d=Object.values(U.a).filter(done).length;return role=='guru'?[n+' soal + pembahasan',0]:[d+' dari '+n+' soal dijawab',d/n*100]};
window.lgAct=a=>{
  if(a=='lat'&&BAB==1){go('latihan');return 1}           /* kartu Latihan di menu Gelombang */
  if(a=='g_x'){go('latihan');return 1}                    /* kembali dari latihan wahana ke daftar soal */
  if(a.slice(0,2)!='g_')return 0;
  if(a=='g_w'){LI=LV>=LAT.length?0:LV;RV=0;go('wlatihan');return 1}   /* latihan wahana 3D (3 soal lama) */
  ld();
  const i=U.i,q=LG_DATA[i]||{},c=a.slice(2),s=q.st&&gs(i);
  if(c[0]=='t'){const l=s.s[s.g],y=tk(q.st[s.g].o[+c.slice(1)]).y,x=l.indexOf(y);x<0?l.push(y):l.splice(x,1);save();view(1)}
  else if(c=='c'){s.c[s.g]=1;save();view(1)}
  else if(c=='g'){s.g++;save();view()}
  else if(c[0]=='o'){const r=gs(i),k=+c.slice(1);
    if(!r.d){if(q.ty=='pg'){r.r=k;r.d=1}else{const x=r.r.indexOf(k);x<0?r.r.push(k):r.r.splice(x,1)}save();view(1)}}
  else if(c=='mc'){const r=gs(i);if(r.r.length==q.need){r.d=1;save();view(1)}}
  else if(c[0]=='b'&&c.length==3){const r=gs(i);if(!r.d){r.r[+c[1]]=+c[2];save();view(1)}}
  else if(c=='bc'){const r=gs(i);if(r.r.every(x=>x!==null)){r.d=1;save();view(1)}}
  else if(c=='p'){U.i--;view()}else if(c=='n'){U.i++;view()}
  else if(c=='l'){U.l=1;view()}else if(c=='k'){U.l=0;view()}
  else if(c[0]=='j'){U.i=+c.slice(1);U.l=0;view()}
  else if(c=='r'){U.a={};U.i=0;U.l=1;save();view()}
  return 1;
};
})();
