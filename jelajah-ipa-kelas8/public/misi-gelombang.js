/* Materi menu Misi · bab Gelombang (Getaran, Gelombang & Bunyi, Cahaya, Alat Optik).
   Dimuat sebelum skrip utama di index.html. Mengisi BN1 (nama bagian) dan MQ1 (kartu materi).
   Kartu materi = {c: nomor bagian, t: judul, i: sub judul, b: isi HTML}; kartu "Coba sendiri" punya tambahan q (soal) dan a (jawaban).
   Gaya tampilan komponen materi (kelas .mg) ada di bagian CSS di bawah. */
const BN1=['Pengantar','Bab 1 · Getaran','Bab 2 · Gelombang','Bab 3 · Cahaya','Bab 4 · Alat Optik','Rumus & Glosarium'];
const MQ1=(function(){
/* ---------- CSS komponen materi ---------- */
const st=document.createElement('style');
st.textContent=`
.mg{font-size:16px;line-height:1.65;color:#1d2433}
.mg h3{font-size:18px;letter-spacing:0;text-transform:none;color:#1f4aa8;margin:24px 0 8px;padding-left:10px;border-left:4px solid #ffb81c;line-height:1.3}
.mg p{margin:8px 0}.mg ul,.mg ol{margin:8px 0;padding-left:22px}.mg li{margin:4px 0}.mg strong{color:#14233f}
.mg .tw{margin:12px 0;border:1px solid #e6e1d3;border-radius:12px}
.mg table{margin:0;font-size:14.5px}.mg th{white-space:normal}
.mg tbody tr:nth-child(even) td{background:#f5f2e9}.mg tbody tr:last-child td{border-bottom:0}
.mg td:first-child{font-weight:700}
.mg .co{padding:12px 16px;margin:14px 0;border-radius:12px;font-size:15.5px}.mg .co p{margin:6px 0}
.mg .ct{display:block;font-size:12.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;margin-bottom:4px;color:#1f4aa8}
.mg .co.g .ct{color:#136b36}.mg .co.w .ct{color:#8a5d00}.mg .co.r{background:#ffe8e3;border-color:#d9482f}.mg .co.r .ct{color:#a3281a}
.mg .fm{padding:14px 16px;font:700 21px/1.5 Consolas,"Courier New",monospace;box-shadow:0 3px 10px #1f5fd633}
.mg .fm small{display:block;font:500 13.5px/1.45 "Trebuchet MS","Segoe UI",sans-serif;margin-top:6px;color:#fff;opacity:.95}
.mg .fl{display:flex;align-items:stretch;gap:6px;margin:14px 0}
.mg .fs{flex:1 1 0;min-width:0;background:#eef3ff;border:1px solid #c9d8f7;border-radius:12px;padding:10px 8px;text-align:center}
.mg .fs b{display:block;font-size:14px;color:#1f4aa8;line-height:1.3}.mg .fs small{display:block;font-size:12.5px;color:#4a5570;margin-top:3px;line-height:1.35}
.mg .fl>i{flex:none;align-self:center;font-style:normal;font-weight:800;color:#a85f00;font-size:18px}
@media(max-width:760px){.mg .fl{flex-direction:column}.mg .fl>i{transform:rotate(90deg);margin:-2px 0}.mg .fs{flex:none}}
.mg .sv{margin:16px 0;background:#fff;border:1px solid #e6e1d3;border-radius:14px;padding:10px 8px 8px;text-align:center}
.mg .sv svg{max-width:100%;height:auto}.mg .sv figcaption{font-size:13px;color:#4a5570;margin-top:4px;line-height:1.4}
.mg .wx{background:#f1f5ff;border:1px solid #c9d8f7;border-radius:14px;padding:0;margin:16px 0;overflow:hidden}
.mg .wx .eh{background:#1f4aa8;color:#fff;font-weight:800;font-size:13px;letter-spacing:.05em;text-transform:uppercase;padding:8px 14px}
.mg .wx .es{margin:0;padding:12px 14px 4px;font-weight:600}
.mg .wx .er{display:flex;gap:10px;padding:8px 14px;margin:0;align-items:flex-start}
.mg .wx .et{flex:none;width:86px;text-align:center;font-size:12px;font-weight:800;border-radius:8px;padding:4px 2px;margin-top:2px}
.mg .wx .et.d{background:#fff2c9;color:#7a5600}.mg .wx .et.t{background:#e0ecff;color:#1f4aa8}.mg .wx .et.j{background:#e3f6ea;color:#136b36}.mg .wx .et.k{background:#ece6ff;color:#4b2fb0}
.mg .wx .er>div{flex:1;min-width:0}.mg .wx .er p{margin:2px 0}
.mg .wx .ea{margin:6px 14px 12px;padding:8px 12px;background:#e3f6ea;border-left:4px solid #1b8a46;border-radius:8px;font-weight:700}
@media(max-width:520px){.mg .wx .er{flex-direction:column;gap:4px}.mg .wx .et{width:auto;align-self:flex-start;padding:3px 12px}}
.mg .bc{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:14px 0}
.mg .bc div{border-radius:14px;padding:12px 14px;color:#fff}.mg .bc b{display:block;font-size:15px;margin-bottom:4px}.mg .bc small{display:block;font-size:13px;line-height:1.4;opacity:.95}
.mg .bc div:nth-child(1){background:linear-gradient(145deg,#e0932a,#c26d0a)}.mg .bc div:nth-child(2){background:linear-gradient(145deg,#2f6fe4,#1f4aa8)}.mg .bc div:nth-child(3){background:linear-gradient(145deg,#17a870,#0e7a50)}.mg .bc div:nth-child(4){background:linear-gradient(145deg,#8a5be0,#5a34b0)}
.mg .an{font-weight:500;background:#e3f6ea;border-left:4px solid #1b8a46;color:#14391f;line-height:1.6}
.mg .qs{font-weight:600}
.mg .kt{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}.mg .kt div{background:#f5f2e9;border-radius:12px;padding:10px 12px;border:1px solid #e6e1d3}.mg .kt b{display:block;color:#1f4aa8;font-size:14px}
`;
document.head.append(st);

/* ---------- Pembangun HTML ---------- */
const tb=(head,rows)=>'<div class="tw"><table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const co=(t,b,k)=>'<div class="co'+(k?' '+k:'')+'"><b class="ct">'+t+'</b>'+b+'</div>';
const fm=(f,n)=>'<div class="fm">'+f+(n?'<small>'+n+'</small>':'')+'</div>';
const fl=s=>'<div class="fl">'+s.map((x,i)=>(i?'<i>➜</i>':'')+'<div class="fs"><b>'+x[0]+'</b><small>'+x[1]+'</small></div>').join('')+'</div>';
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const ol=a=>'<ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const sv=(s,c)=>'<figure class="sv">'+s+'<figcaption>'+c+'</figcaption></figure>';
/* contoh hitungan: Diketahui → Ditanya → Jawab (sama seperti alur di menu Latihan) */
const hit=(j,soal,dik,dit,jwb,hasil)=>'<div class="wx"><div class="eh">'+(j[0]=='!'?j.slice(1):'✏️ Contoh soal · '+j)+'</div><p class="es">'+soal+'</p>'+
 '<div class="er"><span class="et d">Diketahui</span><div>'+dik.map(x=>'<p>'+x+'</p>').join('')+'</div></div>'+
 '<div class="er"><span class="et t">Ditanya</span><div>'+dit.map(x=>'<p>'+x+'</p>').join('')+'</div></div>'+
 '<div class="er"><span class="et j">Jawab</span><div>'+jwb.map(x=>'<p>'+x+'</p>').join('')+'</div></div>'+
 '<div class="ea">✔ '+hasil+'</div></div>';
/* contoh konsep (tanpa hitungan) */
const kon=(j,soal,langkah,hasil)=>'<div class="wx"><div class="eh">✏️ Contoh soal · '+j+'</div><p class="es">'+soal+'</p>'+
 '<div class="er"><span class="et k">Langkah</span><div>'+langkah.map(x=>'<p>'+x+'</p>').join('')+'</div></div><div class="ea">✔ '+hasil+'</div></div>';
/* jawaban ringkas untuk kartu "Coba sendiri" */
const jw=(dik,dit,jwb,hasil)=>'<p><strong>Diketahui:</strong> '+dik+'</p><p><strong>Ditanya:</strong> '+dit+'</p><p><strong>Jawab:</strong> '+jwb+'</p><p>✔ '+hasil+'</p>';
const K=(c,t,i,b)=>({c,t,i,b});
const Q=(c,n,q,a)=>({c,t:'Coba sendiri · Soal '+n,i:'Kerjakan dulu tanpa mengintip jawaban.',b:'',q:'<span class="qs">'+q+'</span>',a});
/* kartu berisi bagian-bagian: bungkus dengan .mg di sini supaya gaya komponen berlaku */
const W=x=>'<div class="mg">'+x+'</div>';

/* ---------- Ilustrasi SVG ---------- */
const r1=x=>Math.round(x*10)/10;
const sine=(x0,x1,y0,amp,lam,ph)=>{let d='';for(let x=x0;x<=x1+.1;x+=2){const y=y0-amp*Math.sin(2*Math.PI*(x-x0)/lam+(ph||0));d+=(d?'L':'M')+r1(x)+' '+r1(y)}return d};
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.s)||13)+'" fill="'+((o&&o.c)||'#1d2433')+'" text-anchor="'+((o&&o.a)||'middle')+'" font-weight="'+((o&&o.w)||600)+'" font-family="Trebuchet MS,Segoe UI,sans-serif">'+s+'</text>';
const AR=(x1,y1,x2,y2,c,one)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="2"'+(one?'':' marker-start="url(#ma'+c.slice(1)+'s)"')+' marker-end="url(#ma'+c.slice(1)+')"/>';
const MK=c=>'<marker id="ma'+c.slice(1)+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+c+'"/></marker><marker id="ma'+c.slice(1)+'s" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M10 0L0 5L10 10z" fill="'+c+'"/></marker>';
const SV=(w,h,t,inner)=>'<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="'+t+'" xmlns="http://www.w3.org/2000/svg"><title>'+t+'</title>'+inner+'</svg>';
const BL='#1f4aa8',OR='#e8870c',RD='#d9482f',GN='#1b8a46',GY='#6b7590';
const rad=d=>d*Math.PI/180;

/* ayunan: titik setimbang O, simpangan terjauh A dan B */
const SV_AYUNAN=(()=>{const px=260,py=24,L=130,a=rad(40),dx=L*Math.sin(a),dy=L*Math.cos(a),bx=r1(px-dx),by=r1(py+dy),cx=r1(px+dx),oy=py+L;
 let s='<defs>'+MK(RD)+'</defs><rect x="150" y="14" width="220" height="10" rx="4" fill="#47556e"/>';
 s+='<line x1="'+px+'" y1="'+py+'" x2="'+px+'" y2="'+(oy+20)+'" stroke="'+GY+'" stroke-dasharray="5 4"/>';
 s+='<path d="M'+bx+' '+by+' A'+L+' '+L+' 0 0 0 '+cx+' '+by+'" fill="none" stroke="'+GY+'" stroke-dasharray="3 5"/>';
 [[bx,by,.4],[cx,by,.4],[px,oy,1]].forEach(p=>{s+='<line x1="'+px+'" y1="'+py+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#1d2433" stroke-width="2" opacity="'+p[2]+'"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="13" fill="'+OR+'" opacity="'+(p[2]==1?1:.5)+'"/>'});
 s+=T(bx,by+34,'A',{s:17,w:800})+T(cx,by+34,'B',{s:17,w:800})+T(px,oy+36,'O = titik setimbang',{s:13,c:GY});
 s+='<line x1="'+cx+'" y1="'+(by+44)+'" x2="'+cx+'" y2="'+(oy+22)+'" stroke="'+RD+'" stroke-dasharray="2 3"/>'+AR(px,oy+22,cx,oy+22,RD)+T((px+cx)/2,oy+62,'amplitudo (A) = jarak O ke B',{s:13,c:RD});
 s+=T(80,by+4,'simpangan',{s:12.5,c:GY})+T(80,by+20,'terjauh kiri',{s:12.5,c:GY})+T(440,by+4,'simpangan',{s:12.5,c:GY})+T(440,by+20,'terjauh kanan',{s:12.5,c:GY});
 return SV(520,232,'Bandul berayun dari A melalui O ke B',s)})();

/* gelombang transversal berlabel */
const SV_TRANS=(()=>{const x0=40,y0=100,amp=48,lam=200;
 let s='<defs>'+MK(RD)+MK(BL)+MK(GN)+MK(OR)+'</defs>';
 s+='<line x1="'+x0+'" y1="'+y0+'" x2="450" y2="'+y0+'" stroke="'+GY+'" stroke-dasharray="5 4"/><path d="'+sine(x0,x0+2*lam,y0,amp,lam)+'" fill="none" stroke="'+BL+'" stroke-width="3"/>';
 s+='<circle cx="'+(x0+lam/4)+'" cy="'+(y0-amp)+'" r="4" fill="'+RD+'"/><circle cx="'+(x0+lam/4+lam)+'" cy="'+(y0-amp)+'" r="4" fill="'+RD+'"/><circle cx="'+(x0+3*lam/4)+'" cy="'+(y0+amp)+'" r="4" fill="'+GN+'"/>';
 s+=T(x0+lam/4,y0-amp-10,'puncak (bukit)',{s:12.5,c:RD})+T(x0+3*lam/4,y0+amp+20,'lembah',{s:12.5,c:GN})+T(456,y0+4,'garis',{s:11.5,c:GY,a:'start'})+T(456,y0+18,'setimbang',{s:11.5,c:GY,a:'start'});
 s+=AR(x0+lam/4,24,x0+lam/4+lam,24,OR)+T(x0+lam/4+lam/2,17,'1 panjang gelombang (λ)',{s:12.5,c:OR});
 s+='<line x1="'+(x0+lam/4)+'" y1="24" x2="'+(x0+lam/4)+'" y2="'+(y0-amp)+'" stroke="'+OR+'" stroke-dasharray="2 3"/><line x1="'+(x0+lam/4+lam)+'" y1="24" x2="'+(x0+lam/4+lam)+'" y2="'+(y0-amp)+'" stroke="'+OR+'" stroke-dasharray="2 3"/>';
 s+=AR(x0-14,y0,x0-14,y0-amp,BL)+T(x0-22,y0-amp/2+5,'A',{s:15,c:BL,a:'end',w:800});
 s+=AR(150,176,270,176,GN,1)+T(210,196,'arah rambat',{s:12.5,c:GN});
 return SV(560,206,'Gelombang transversal: puncak, lembah, amplitudo, panjang gelombang',s)})();

/* gelombang longitudinal: rapatan dan renggangan */
const SV_LONG=(()=>{const x0=50,lam=180,n=70,step=420/n;let s='<defs>'+MK(OR)+MK(GN)+MK(RD)+'</defs>';
 for(let i=0;i<=n;i++){const xi=x0+i*step,x=xi+14*Math.sin(2*Math.PI*(xi-x0)/lam);for(let k=0;k<5;k++)s+='<circle cx="'+r1(x)+'" cy="'+(44+k*16)+'" r="2.6" fill="#2f6fe4"/>'}
 const cm=k=>x0+lam/2+k*lam;
 s+=T(cm(0),24,'rapatan',{s:12.5,c:RD})+T(cm(1),24,'rapatan',{s:12.5,c:RD})+T(cm(0)+lam/2,24,'renggangan',{s:12.5,c:GN})+T(cm(1)+lam/2,24,'renggangan',{s:12.5,c:GN});
 s+=AR(cm(0),128,cm(1),128,OR)+T((cm(0)+cm(1))/2,148,'1 panjang gelombang (λ): rapatan ke rapatan',{s:12.5,c:OR});
 s+=AR(50,176,190,176,GN,1)+T(120,196,'arah rambat',{s:12.5,c:GN})+AR(290,176,430,176,RD)+T(360,196,'arah getar (searah rambatan)',{s:12.5,c:RD});
 return SV(520,208,'Gelombang longitudinal: rapatan dan renggangan',s)})();

/* bunyi pantul: sonar kapal */
const SV_GEMA=(()=>{let s='<defs>'+MK(BL)+MK(RD)+MK(GN)+'</defs><rect x="0" y="40" width="520" height="130" fill="#d7ecfb"/><rect x="0" y="170" width="520" height="30" fill="#9b7653"/>';
 s+='<path d="M170 40 L190 20 L270 20 L290 40z" fill="#d9482f"/><rect x="215" y="6" width="30" height="14" fill="#47556e"/>'+T(230,34,'kapal',{s:11.5,c:'#fff'});
 s+=AR(206,46,206,166,BL,1)+T(196,110,'pergi',{s:13,c:BL,a:'end'});
 s+='<line x1="254" y1="166" x2="254" y2="48" stroke="'+RD+'" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#ma'+RD.slice(1)+')"/>'+T(264,110,'pantul',{s:13,c:RD,a:'start'});
 s+=T(230,190,'dasar laut',{s:12.5,c:'#fff'});
 s+=AR(450,42,450,168,GN)+T(442,100,'s',{s:19,c:GN,a:'end',w:800})+T(442,120,'(kedalaman)',{s:11.5,c:GN,a:'end'});
 s+=T(100,100,'bunyi menempuh',{s:12.5,c:'#14233f'})+T(100,118,'2 × s (pergi-pulang)',{s:12.5,c:'#14233f'});
 return SV(520,208,'Sonar kapal: bunyi pergi ke dasar laut lalu kembali',s)})();

/* pemantulan cahaya pada cermin datar */
const SV_PANTUL=(()=>{const px=260,py=130,L=110,a=rad(40),ix=r1(px-L*Math.sin(a)),iy=r1(py-L*Math.cos(a)),rx=r1(px+L*Math.sin(a));
 let s='<defs>'+MK(OR)+'</defs><rect x="110" y="130" width="300" height="12" fill="#c5d3ea"/><line x1="110" y1="130" x2="410" y2="130" stroke="#47556e" stroke-width="3"/>';
 for(let x=118;x<410;x+=16)s+='<line x1="'+x+'" y1="142" x2="'+(x-8)+'" y2="152" stroke="#47556e"/>';
 s+='<line x1="'+px+'" y1="'+(py-120)+'" x2="'+px+'" y2="'+py+'" stroke="'+GY+'" stroke-dasharray="5 4"/>'+T(px+6,py-114,'garis normal',{s:12,c:GY,a:'start'});
 s+='<line x1="'+ix+'" y1="'+iy+'" x2="'+px+'" y2="'+py+'" stroke="'+OR+'" stroke-width="3" marker-end="url(#ma'+OR.slice(1)+')"/><line x1="'+px+'" y1="'+py+'" x2="'+rx+'" y2="'+iy+'" stroke="'+OR+'" stroke-width="3" marker-end="url(#ma'+OR.slice(1)+')"/>';
 s+=T(ix-4,iy-8,'sinar datang',{s:12.5,c:OR,a:'end'})+T(Number(rx)+4,iy-8,'sinar pantul',{s:12.5,c:OR,a:'start'});
 s+='<path d="M'+px+' '+(py-42)+' A42 42 0 0 0 '+r1(px-42*Math.sin(a))+' '+r1(py-42*Math.cos(a))+'" fill="none" stroke="'+BL+'" stroke-width="2"/><path d="M'+px+' '+(py-42)+' A42 42 0 0 1 '+r1(px+42*Math.sin(a))+' '+r1(py-42*Math.cos(a))+'" fill="none" stroke="'+RD+'" stroke-width="2"/>';
 s+=T(px-24,py-52,'i',{s:16,c:BL,w:800})+T(px+24,py-52,'r',{s:16,c:RD,w:800})+T(px,py+36,'cermin datar',{s:12.5,c:GY})+T(px,200,'i = r  (sudut datang = sudut pantul)',{s:13.5,c:'#14233f'});
 return SV(520,212,'Pemantulan cahaya: sudut datang sama dengan sudut pantul',s)})();

/* pembiasan: udara ke kaca (mendekati normal) */
const SV_BIAS=(()=>{const px=260,py=100,L=100,i=rad(58),r=rad(34),ix=r1(px-L*Math.sin(i)),iy=r1(py-L*Math.cos(i)),rx=r1(px+L*Math.sin(r)),ry=r1(py+L*Math.cos(r)),lx=r1(px+L*Math.sin(i)),ly=r1(py+L*Math.cos(i));
 let s='<defs>'+MK(OR)+MK(RD)+'</defs><rect x="70" y="100" width="380" height="100" fill="#bfe9df"/><rect x="70" y="0" width="380" height="100" fill="#e3f2fc"/>';
 s+=T(80,20,'udara (kurang rapat)',{s:12.5,c:BL,a:'start'})+T(80,192,'kaca atau air (lebih rapat)',{s:12.5,c:'#0e7a50',a:'start'});
 s+='<line x1="'+px+'" y1="8" x2="'+px+'" y2="196" stroke="'+GY+'" stroke-dasharray="5 4"/>'+T(px+6,20,'garis normal',{s:12,c:GY,a:'start'});
 s+='<line x1="'+lx+'" y1="'+ly+'" x2="'+px+'" y2="'+py+'" stroke="'+GY+'" stroke-dasharray="3 4"/>';
 s+='<line x1="'+ix+'" y1="'+iy+'" x2="'+px+'" y2="'+py+'" stroke="'+OR+'" stroke-width="3" marker-end="url(#ma'+OR.slice(1)+')"/><line x1="'+px+'" y1="'+py+'" x2="'+rx+'" y2="'+ry+'" stroke="'+RD+'" stroke-width="3" marker-end="url(#ma'+RD.slice(1)+')"/>';
 s+='<path d="M'+px+' '+(py-38)+' A38 38 0 0 0 '+r1(px-38*Math.sin(i))+' '+r1(py-38*Math.cos(i))+'" fill="none" stroke="'+OR+'" stroke-width="2"/><path d="M'+px+' '+(py+38)+' A38 38 0 0 0 '+r1(px+38*Math.sin(r))+' '+r1(py+38*Math.cos(r))+'" fill="none" stroke="'+RD+'" stroke-width="2"/>';
 s+=T(px-26,py-46,'i',{s:16,c:OR,w:800})+T(px+17,py+58,'r',{s:16,c:RD,w:800});
 s+=T(Number(ix)-4,Number(iy)+4,'sinar datang',{s:12.5,c:OR,a:'end'})+T(Number(rx)+10,Number(ry)-2,'sinar bias',{s:12.5,c:RD,a:'start'})+T(Number(lx)+8,Number(ly)+14,'kalau lurus saja',{s:11.5,c:GY,a:'start'});
 s+=T(260,224,'i = 58°  →  r = 34°: sinar membelok MENDEKATI garis normal',{s:13,c:'#14233f'});
 return SV(520,234,'Pembiasan cahaya dari udara ke kaca: sinar mendekati garis normal',s)})();

/* segitiga rumus: a di atas, b dan c di bawah */
const tri=(a,b,c)=>'<svg viewBox="0 0 200 130" width="190" role="img" aria-label="Segitiga rumus '+a+' '+b+' '+c+'" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:8px auto"><path d="M100 8 L192 122 L8 122z" fill="#eef3ff" stroke="#1f4aa8" stroke-width="3"/><line x1="40" y1="76" x2="160" y2="76" stroke="#1f4aa8" stroke-width="3"/><line x1="100" y1="76" x2="100" y2="122" stroke="#1f4aa8" stroke-width="3"/>'+T(100,62,a,{s:30,c:RD,w:800})+T(66,108,b,{s:28,c:BL,w:800})+T(134,108,c,{s:28,c:BL,w:800})+'</svg>';

/* pembangun HTML dipakai juga oleh latihan-gel-data.js */
window.MG={tb,co,fm,fl,ul,ol,sv,hit,kon,W};

/* =====================  ISI MATERI  ===================== */
return [
/* ---------------- PENGANTAR ---------------- */
K(0,'Selamat datang di ekspedisi Gelombang','Empat bab, satu cerita besar: dari getaran sampai alat optik',W(
 '<div class="bc"><div><b>🎸 Bab 1 · Getaran</b><small>Periode, frekuensi, bandul, dan pegas</small></div><div><b>🔊 Bab 2 · Gelombang &amp; Bunyi</b><small>Transversal, longitudinal, v = λ × f, gema, sonar, telinga</small></div><div><b>🌈 Bab 3 · Cahaya</b><small>Pemantulan, pembiasan, cermin, lensa, warna</small></div><div><b>🔭 Bab 4 · Alat Optik</b><small>Mata, kacamata, kamera, lup, mikroskop, teropong</small></div></div>'+
 co('🎯 Setelah belajar, kamu bisa…',ul(['menjelaskan <strong>getaran</strong> serta menghitung <strong>periode dan frekuensi</strong>, termasuk pada bandul;','membedakan <strong>gelombang transversal dan longitudinal</strong>, lalu memakai <strong>v = λ × f</strong>;','menjelaskan sifat <strong>bunyi</strong> (nada, gema, sonar, resonansi) dan cara kerja <strong>telinga</strong>;','menjelaskan <strong>pemantulan dan pembiasan cahaya</strong>, serta sifat bayangan pada <strong>cermin dan lensa</strong>;','menjelaskan cara kerja <strong>mata, kamera, lup, mikroskop, dan teropong</strong>, termasuk kacamata untuk kelainan mata.']))+
 co('📌 Cara belajar biar joss',ol(['Baca <strong>Peta Materi</strong> di bawah dulu.','Pahami rumus lewat <strong>gambar</strong> dan <strong>contoh soal</strong>. Contoh hitungan selalu berurutan: <strong>Diketahui → Ditanya → Jawab</strong>.','Kerjakan kartu <strong>Coba sendiri</strong> tanpa mengintip jawaban.','Hafalkan <strong>Trik Ingat</strong>, lalu coba kegiatan <strong>Coba di Rumah</strong>.','Setelah selesai, uji dirimu di menu <strong>Latihan</strong>: 11 soal beserta pembahasan, dan soal hitungan dikerjakan bertahap.']),'w')+
 '<h3>Peta materi</h3>'+fl([['Getaran','gerak bolak-balik'],['Gelombang','getaran yang merambat'],['Bunyi &amp; Cahaya','dua contoh gelombang'],['Alat Optik','memanfaatkan cahaya']])+
 '<p>Semuanya bermula dari <strong>getaran</strong>. Getaran yang merambat disebut <strong>gelombang</strong>. <strong>Bunyi</strong> adalah gelombang yang perlu medium, sedangkan <strong>cahaya</strong> adalah gelombang yang bisa menembus ruang hampa. Karena cahaya bisa dipantulkan dan dibiaskan, kita bisa membuat <strong>cermin, lensa, dan alat optik</strong> seperti kacamata, kamera, mikroskop, dan teropong.</p>'+
 co('🧭 Empat pertanyaan besar yang akan kita jawab',ul(['<strong>Bab 1 · Getaran:</strong> bagaimana mengukur kecepatan getaran, dan apa yang menentukan ayunan bandul?','<strong>Bab 2 · Gelombang &amp; Bunyi:</strong> bagaimana getaran bisa merambat, dan mengapa ada gema serta nada tinggi-rendah?','<strong>Bab 3 · Cahaya:</strong> bagaimana cahaya dipantulkan, dibiaskan, dan membentuk bayangan?','<strong>Bab 4 · Alat Optik:</strong> bagaimana mata dan alat optik bekerja, dan mengapa ada kacamata minus atau plus?']))
)),

/* ---------------- BAB 1 · GETARAN ---------------- */
K(1,'1.1 Apa Itu Getaran?','Gerak bolak-balik di sekitar titik setimbang',W(
 '<p><strong>Getaran adalah gerak bolak-balik suatu benda secara berulang melalui titik kesetimbangannya.</strong> Benda yang bergetar selalu “ditarik kembali” ke posisi setimbangnya, lalu melewatinya dan bergerak ke sisi lain.</p>'+
 sv(SV_AYUNAN,'Bandul bergetar bolak-balik melalui titik setimbang O di antara A dan B.')+
 '<h3>Tiga ciri getaran</h3>'+ol(['geraknya <strong>bolak-balik</strong> (ke kiri lalu ke kanan, atau naik lalu turun);','geraknya <strong>berulang</strong> secara teratur;','selalu <strong>melewati titik setimbang</strong>.'])+
 '<h3>Contoh getaran di sekitar kita</h3>'+tb(['Benda','Apa yang bergetar?'],[['Senar gitar dipetik','senar bergerak naik-turun di sekitar posisi diamnya'],['Bandul jam dan ayunan','benda berayun ke kanan dan ke kiri'],['Penggaris dijepit lalu disentil','ujung penggaris naik-turun'],['Pegas diberi beban lalu ditarik','beban bergerak naik-turun'],['Speaker dan garpu tala','membran atau kaki garpu bergetar cepat, menghasilkan bunyi']])
)),
K(1,'1.2 Istilah Penting dalam Getaran','Titik setimbang, simpangan, amplitudo, dan satu getaran',W(
 tb(['Istilah','Artinya','Satuan'],[['Titik setimbang (O)','posisi benda saat diam, sebelum digetarkan','—'],['Simpangan','jarak benda dari titik setimbang pada saat tertentu','meter (m)'],['Amplitudo (A)','simpangan terbesar (jarak titik setimbang ke ujung gerakan)','meter (m)'],['Satu getaran','gerak penuh sampai kembali ke titik awal dengan arah yang sama','—'],['Periode (T)','waktu yang diperlukan untuk <strong>1 getaran</strong>','sekon (s)'],['Frekuensi (f)','banyak getaran dalam <strong>1 sekon</strong>','hertz (Hz)']])+
 '<h3>Satu getaran penuh</h3>'+fl([['O','mulai dari titik setimbang'],['B','simpangan terjauh kanan'],['O','kembali ke titik setimbang'],['A','simpangan terjauh kiri'],['O','kembali ke awal = 1 getaran']])+
 co('⚠️ Awas salah kaprah!','<p><strong>Satu getaran bukan hanya dari A ke B!</strong> Perjalanan A → O → B baru <strong>setengah</strong> getaran. Satu getaran penuh adalah A → O → B → O → A.</p>','r')+
 kon('Menghitung banyak getaran','Sebuah bandul bergerak dari A → O → B → O → A → O → B. Berapa banyak getarannya?',['A → O → B → O → A = <strong>1 getaran</strong> (kembali ke A dengan arah gerak yang sama).','Sisanya A → O → B = <strong>½ getaran</strong>.'],'Total = 1½ getaran')
)),
K(1,'1.3 Periode dan Frekuensi','Dua cara menyatakan “seberapa cepat” benda bergetar',W(
 '<p>Periode dan frekuensi adalah dua cara menyatakan “seberapa cepat” benda bergetar. Keduanya <strong>saling berkebalikan</strong>.</p>'+
 fm('T = t ÷ n &nbsp;&nbsp;&nbsp; f = n ÷ t','T = periode (s) · f = frekuensi (Hz) · n = banyak getaran · t = waktu total (s)')+
 fm('f = 1 ÷ T &nbsp;&nbsp;&nbsp; T = 1 ÷ f','periode dan frekuensi saling kebalikan')+
 tb(['Simbol','Arti','Satuan'],[['n','banyak getaran','kali (tanpa satuan)'],['t','waktu total getaran','sekon (s)'],['T','periode','sekon (s)'],['f','frekuensi','hertz (Hz); 1 Hz = 1 getaran per sekon']])+
 hit('Bandul','Sebuah bandul melakukan <strong>20 getaran</strong> dalam waktu <strong>10 sekon</strong>. Tentukan periode dan frekuensinya!',['n = 20 getaran','t = 10 s'],['T = … ?','f = … ?'],['T = t ÷ n = 10 ÷ 20 = 0,5 s','f = n ÷ t = 20 ÷ 10 = 2 Hz','Cek: f = 1 ÷ T = 1 ÷ 0,5 = 2 ✔'],'T = 0,5 s dan f = 2 Hz')+
 hit('Garpu tala','Garpu tala bernada la bergetar dengan frekuensi <strong>440 Hz</strong>. Berapa periodenya?',['f = 440 Hz'],['T = … ?'],['T = 1 ÷ f = 1 ÷ 440','T ≈ 0,0023 s (sekitar 2,3 milisekon): getarannya sangat cepat!'],'T ≈ 0,0023 s')+
 hit('Detak jantung (ubah satuan dulu)','Jantung seorang anak berdetak <strong>72 kali dalam 1 menit</strong>. Berapa frekuensi (dalam Hz) dan periodenya?',['n = 72 detak','t = 1 menit = 60 s'],['f = … ?','T = … ?'],['f = n ÷ t = 72 ÷ 60 = 1,2 Hz','T = 1 ÷ f = 1 ÷ 1,2 ≈ 0,83 s'],'f = 1,2 Hz dan T ≈ 0,83 s')+
 '<h3>Contoh pasangan T dan f</h3>'+tb(['Periode (T)','Frekuensi (f)','Artinya'],[['2 s','0,5 Hz','getaran lambat (2 sekon sekali getar)'],['0,5 s','2 Hz','2 getaran tiap sekon'],['0,25 s','4 Hz','getaran cepat'],['0,01 s','100 Hz','getaran sangat cepat']])+
 co('🎯 Trik ingat','<p><strong>T dan f saling kebalikan:</strong> periode besar → frekuensi kecil (getaran lambat); periode kecil → frekuensi besar (getaran cepat). Satuan kelipatan: 1 kHz = 1.000 Hz, 1 MHz = 1.000.000 Hz (frekuensi radio FM memakai MHz).</p>','g')+
 co('🤔 Tahukah kamu?','<p>Satuan <strong>hertz (Hz)</strong> dinamai dari fisikawan Jerman, Heinrich Hertz. Jam tangan kuarsa memakai kristal yang bergetar <strong>32.768 kali per sekon</strong> untuk menghitung waktu dengan sangat teliti.</p>','w')
)),
K(1,'1.4 Bandul Sederhana dan Pegas (pembahasan Bank Soal No. 20)','Apa saja yang menentukan periode ayunan?',W(
 '<p>Bandul sederhana adalah beban yang digantung pada tali ringan lalu diayunkan dengan simpangan kecil. Periodenya bergantung pada <strong>panjang tali (l)</strong> dan <strong>percepatan gravitasi (g)</strong>:</p>'+
 fm('T = 2π √(l ÷ g)','l = panjang tali (m) · g = percepatan gravitasi (≈ 10 m/s²)')+
 tb(['Faktor','Memengaruhi periode bandul?','Penjelasan'],[['Panjang tali (l)','<strong>✔ Ya</strong>','Makin panjang tali, makin lambat ayunan (periode makin besar).'],['Percepatan gravitasi (g)','<strong>✔ Ya</strong>','Makin besar gravitasi, makin cepat ayunan.'],['Massa beban','<strong>✘ Tidak</strong>','Beban berat atau ringan berayun dengan ritme yang sama.'],['Sudut simpangan (kecil)','<strong>✘ Tidak</strong>','Selama sudut simpangan kecil, periodenya hampir sama.']])+
 hit('Soal No. 20: dua bandul','Bandul P bertali <strong>25 cm</strong> dan bandul Q bertali <strong>100 cm</strong> diayunkan di tempat yang sama. Bandingkan periode dan frekuensinya!',['l<sub>P</sub> = 25 cm','l<sub>Q</sub> = 100 cm','g sama (tempat yang sama)'],['perbandingan T<sub>Q</sub> : T<sub>P</sub>','perbandingan f<sub>Q</sub> : f<sub>P</sub>'],['l<sub>Q</sub> ÷ l<sub>P</sub> = 100 ÷ 25 = 4 kali','Periode sebanding dengan <strong>akar</strong> panjang tali: √4 = 2','Jadi T<sub>Q</sub> = 2 × T<sub>P</sub> (Q lebih lambat). Dengan g = 10 m/s²: T<sub>P</sub> ≈ 1 s dan T<sub>Q</sub> ≈ 2 s','f = 1 ÷ T, sehingga f<sub>Q</sub> = ½ × f<sub>P</sub>'],'Periode Q dua kali periode P, frekuensi Q setengah frekuensi P; massa beban tidak ikut menentukan')+
 '<h3>Mengurutkan periode beberapa ayunan</h3><p>Karena massa dan sudut tidak berpengaruh, <strong>cukup lihat panjang talinya saja</strong>: tali terpanjang → periode terbesar. Berikut nilai periode ayunan dengan g = 9,8 m/s²:</p>'+
 tb(['Ayunan','Panjang tali','Periode (±)','Urutan periode'],[['K','10 cm','0,63 s','4 (terkecil)'],['L','20 cm','0,90 s','3'],['M','25 cm','1,00 s','2'],['N','30 cm','1,10 s','1 (terbesar)']])+
 '<p>Urutan dari periode terbesar ke terkecil: <strong>N → M → L → K</strong>. Frekuensinya kebalikannya: tali panjang → frekuensi kecil.</p>'+
 co('⚠️ Awas salah kaprah!','<p><strong>Pada bandul, massa tidak berpengaruh. Pada pegas, massa berpengaruh!</strong> Untuk beban di ujung pegas: beban yang lebih berat membuat getaran <strong>lebih lambat</strong>, sedangkan pegas yang lebih kaku membuat getaran <strong>lebih cepat</strong> (T = 2π√(m ÷ k)). Jangan tertukar!</p>','r')+
 co('🎯 Trik ingat','<p><strong>PANJANG = LAMA.</strong> Bayangkan ayunan di taman: rantai panjang → ayunan pelan, rantai pendek → ayunan cepat. Berat anak yang duduk tidak mengubah ritme ayunannya.</p>','g')+
 co('🤔 Tahukah kamu?','<p>Jam bandul tua memakai bandul sepanjang sekitar <strong>1 meter</strong> yang periodenya ±2 sekon, sehingga satu ayunan ke satu arah memakan waktu ±1 sekon. Ayunan yang teratur itulah yang membuatnya menjadi pengukur waktu.</p>','w')
)),
K(1,'1.5 Getaran di Sekitar Kita','Getaran yang menguntungkan dan yang merugikan',W(
 tb(['Contoh','Peran getaran'],[['Alat musik (gitar, drum, seruling)','getaran senar, membran, atau udara menghasilkan bunyi'],['Speaker dan telepon genggam','membran bergetar menghasilkan suara'],['Pegas pada kendaraan (peredam kejut)','meredam getaran agar perjalanan nyaman'],['Gempa bumi','getaran tanah merambat sebagai gelombang gempa'],['Jam bandul dan jam kuarsa','getaran teratur dipakai mengukur waktu']])+
 '<h3>Menguntungkan atau merugikan?</h3>'+tb(['Getaran yang dimanfaatkan','Getaran yang perlu dikurangi'],[['getaran senar dan membran pada alat musik','getaran mesin yang membuat baut longgar'],['getaran garpu tala untuk menyetem nada','getaran kendaraan yang membuat penumpang tidak nyaman'],['getaran kristal kuarsa pada jam','getaran tanah saat gempa yang merusak bangunan']])+
 co('🔬 Coba di rumah','<p>Buat bandul dari benang dan sebuah mur atau baut. Hitung waktu <strong>20 ayunan</strong> dengan stopwatch HP, lalu bagi 20 untuk mendapat T. Ulangi dengan benang <strong>4 kali lebih panjang</strong>. Apakah periodenya menjadi <strong>2 kali</strong> lebih besar? Coba juga mengganti beban dengan yang lebih berat: apakah periodenya berubah?</p>','w')
)),
Q(1,1,'Sebuah ayunan melakukan 30 getaran dalam 15 sekon. Berapa periode dan frekuensinya?',jw('n = 30 getaran, t = 15 s','T dan f','T = t ÷ n = 15 ÷ 30 = 0,5 s; f = n ÷ t = 30 ÷ 15 = 2 Hz','<strong>T = 0,5 s</strong> dan <strong>f = 2 Hz</strong>')),
Q(1,2,'Sumber getar berfrekuensi 4 Hz bergetar selama 10 sekon. Berapa banyak getarannya, dan berapa periodenya?',jw('f = 4 Hz, t = 10 s','n dan T','n = f × t = 4 × 10 = 40; T = 1 ÷ f = 1 ÷ 4 = 0,25 s','<strong>n = 40 getaran</strong> dan <strong>T = 0,25 s</strong>')),
Q(1,3,'Bandul A bertali 1 m dan bandul B bertali 4 m. Berapa perbandingan periode B terhadap A?',jw('l<sub>A</sub> = 1 m, l<sub>B</sub> = 4 m','T<sub>B</sub> : T<sub>A</sub>','√(4 ÷ 1) = 2','periode B = <strong>2 × periode A</strong>')),
Q(1,4,'Benarkah bandul yang lebih berat berayun lebih lambat?','<p><strong>Tidak.</strong> Massa beban tidak memengaruhi periode bandul sederhana. Yang menentukan hanya panjang tali dan percepatan gravitasi.</p>'),
Q(1,5,'Jantung seorang pelari berdetak 90 kali dalam 1 menit. Berapa frekuensi (dalam Hz) dan periodenya?',jw('n = 90 detak, t = 1 menit = 60 s','f dan T','f = n ÷ t = 90 ÷ 60 = 1,5 Hz; T = 1 ÷ f = 1 ÷ 1,5 ≈ 0,67 s','<strong>f = 1,5 Hz</strong> dan <strong>T ≈ 0,67 s</strong>')),
Q(1,6,'Empat ayunan bertali 15 cm, 40 cm, 5 cm, dan 25 cm (massa bebannya berbeda-beda). Urutkan dari periode terbesar ke terkecil!','<p>Massa tidak berpengaruh, jadi cukup urutkan panjang tali dari yang terpanjang: <strong>40 cm → 25 cm → 15 cm → 5 cm</strong>.</p>'),

/* ---------------- BAB 2 · GELOMBANG & BUNYI ---------------- */
K(2,'2.1 Apa Itu Gelombang?','Getaran yang merambat dan membawa energi',W(
 '<p><strong>Gelombang adalah getaran yang merambat.</strong> Ketika sumber bergetar, getarannya diteruskan ke bagian di sekitarnya, lalu ke bagian berikutnya, sehingga gangguan itu “berjalan” menjauhi sumber.</p>'+
 fl([['Sumber bergetar','tangan menggoyang ujung tali'],['Getaran diteruskan','bagian tali di dekatnya ikut bergetar'],['Gangguan merambat','gelombang berjalan sepanjang tali']])+
 co('🌊 Kunci penting','<p>Gelombang <strong>memindahkan energi</strong>, bukan memindahkan materi (zat). Daun yang mengapung di air hanya <strong>naik-turun di tempatnya</strong> ketika gelombang lewat; daun itu tidak ikut terbawa jauh oleh gelombangnya.</p>')+
 '<h3>Dua kelompok gelombang</h3>'+tb(['Aspek','Gelombang mekanik','Gelombang elektromagnetik'],[['Perlu medium?','<strong>✔ Ya</strong> — butuh zat perantara','<strong>✘ Tidak</strong> — bisa merambat di ruang hampa'],['Contoh','bunyi, gelombang tali, gelombang air, gelombang gempa','cahaya, gelombang radio, gelombang mikro, sinar-X'],['Cepat rambat','bergantung pada mediumnya','3 × 10⁸ m/s di ruang hampa']])+
 co('🎯 Trik ingat','<p><strong>Mekanik = Medium.</strong> Gelombang mekanik selalu butuh medium (zat perantara), seperti udara untuk bunyi atau air untuk gelombang laut.</p>','g')
)),
K(2,'2.2 Gelombang Transversal dan Longitudinal','Dibedakan dari arah getar terhadap arah rambat',W(
 '<p>Gelombang dibedakan berdasarkan <strong>arah getar</strong> partikel terhadap <strong>arah rambat</strong> gelombang.</p>'+
 tb(['','Transversal','Longitudinal'],[['Arah getar','tegak lurus arah rambat','sejajar arah rambat'],['Bagian gelombang','puncak (bukit) dan lembah','rapatan dan renggangan'],['Satu gelombang','satu bukit + satu lembah','satu rapatan + satu renggangan'],['Contoh','gelombang pada tali, cahaya, gelombang S gempa','bunyi, pegas slinki yang didorong-tarik, gelombang P gempa']])+
 '<h3>Gelombang transversal</h3>'+sv(SV_TRANS,'Gelombang transversal pada tali: getaran naik-turun, gelombang merambat mendatar.')+
 '<h3>Gelombang longitudinal</h3>'+sv(SV_LONG,'Gelombang longitudinal (misalnya bunyi): bagian rapat dan renggang bergantian searah rambatan.')+
 co('🎯 Trik ingat','<p><strong>T</strong>ransversal = <strong>T</strong>egak lurus (sama-sama berawalan T). <strong>L</strong>ongitudinal = <strong>L</strong>urus sejajar (sama-sama berawalan L).</p>','g')+
 co('🔬 Coba di rumah','<p>Gunakan <strong>slinki</strong> atau pegas panjang. Dorong-tarik ujungnya untuk membuat gelombang <strong>longitudinal</strong>, lalu goyangkan ke kiri-kanan untuk membuat gelombang <strong>transversal</strong>. Tempelkan pita pada satu lilitan: pita itu hanya bergerak bolak-balik di tempatnya.</p>','w')
)),
K(2,'2.3 Besaran-Besaran Gelombang','Panjang gelombang, amplitudo, periode, frekuensi, dan cepat rambat',W(
 tb(['Besaran','Simbol','Artinya','Satuan'],[['Panjang gelombang','λ (lambda)','jarak satu gelombang penuh (puncak ke puncak atau rapatan ke rapatan)','m'],['Amplitudo','A','simpangan terbesar dari garis setimbang','m'],['Periode','T','waktu untuk satu gelombang','s'],['Frekuensi','f','banyak gelombang tiap sekon','Hz'],['Cepat rambat','v','jarak yang ditempuh gelombang tiap sekon','m/s']])+
 fm('v = λ × f = λ ÷ T','v = cepat rambat (m/s) · λ = panjang gelombang (m) · f = frekuensi (Hz) · T = periode (s)')+
 tri('v','λ','f')+'<p style="text-align:center">Tutup besaran yang dicari: tutup <strong>v</strong> → λ × f • tutup <strong>λ</strong> → v ÷ f • tutup <strong>f</strong> → v ÷ λ</p>'+
 hit('Gelombang tali','Gelombang pada tali memiliki panjang gelombang <strong>2 m</strong> dan frekuensi <strong>5 Hz</strong>. Berapa cepat rambatnya?',['λ = 2 m','f = 5 Hz'],['v = … ?'],['v = λ × f = 2 × 5 = 10 m/s'],'v = 10 m/s')+
 hit('Gelombang air','Jarak dua puncak gelombang air yang berurutan <strong>50 cm</strong>. Dalam <strong>4 sekon</strong> lewat <strong>8 gelombang</strong>. Berapa cepat rambat gelombang?',['λ = 50 cm = 0,5 m (ubah ke meter)','n = 8 gelombang, t = 4 s'],['v = … ?'],['f = n ÷ t = 8 ÷ 4 = 2 Hz','v = λ × f = 0,5 × 2 = 1 m/s'],'v = 1 m/s')+
 '<h3>Membaca grafik gelombang</h3>'+ul(['<strong>Panjang gelombang (λ)</strong> = jarak <strong>puncak ke puncak</strong> (atau lembah ke lembah) di sumbu mendatar.','<strong>Amplitudo (A)</strong> = tinggi puncak dari garis setimbang, di sumbu tegak.','Jika panjang tali L memuat <strong>N gelombang</strong>, maka λ = L ÷ N.'])+
 hit('Getaran pada tali (membaca grafik)','Seutas tali digetarkan sehingga dalam <strong>1 sekon</strong> terbentuk <strong>4 gelombang</strong>. Pada grafik, tali sepanjang <strong>3 m</strong> memuat puncak di 0,5 m dan 2,5 m serta lembah di 1,5 m. Tentukan periode, panjang gelombang, dan cepat rambat!',['n = 4 gelombang, t = 1 s','panjang tali 3 m memuat 1,5 gelombang (puncak di 0,5 m dan 2,5 m)'],['T = … ?','λ = … ?','v = … ?'],['f = n ÷ t = 4 ÷ 1 = 4 Hz, lalu T = 1 ÷ f = 0,25 s','λ = jarak puncak ke puncak = 2,5 − 0,5 = 2 m (cek: 3 ÷ 1,5 = 2 m ✔)','v = λ × f = 2 × 4 = 8 m/s'],'T = 0,25 s, λ = 2 m, v = 8 m/s')+
 co('🤔 Bagaimana kalau frekuensi sumber dijadikan dua kali?','<p>Pada <strong>tali yang sama</strong>, cepat rambat tetap 8 m/s (ditentukan oleh medium). Dengan f = 8 Hz maka λ = v ÷ f = 8 ÷ 8 = <strong>1 m</strong>. Jadi frekuensi naik dua kali → panjang gelombang menjadi setengahnya.</p>','w')+
 co('⚠️ Awas salah kaprah!','<p><strong>Panjang gelombang (λ) bukan tinggi gelombang!</strong> λ diukur <strong>mendatar</strong> sepanjang arah rambat, sedangkan tinggi diukur <strong>tegak</strong> (itu amplitudo). Ubah cm ke m sebelum menghitung. Dan periode bukan “4 gelombang” tetapi waktu <strong>satu</strong> gelombang: T = 1 ÷ f.</p>','r')+
 co('🤔 Tahukah kamu?','<p>Saat gelombang berpindah ke medium lain, <strong>frekuensinya tetap</strong> (ditentukan oleh sumber), tetapi <strong>cepat rambat dan panjang gelombangnya berubah</strong>. Itulah sebabnya suara terdengar berbeda ketika kamu menyelam.</p>','w')
)),
K(2,'2.4 Sifat-Sifat Gelombang','Pemantulan, pembiasan, lenturan, dan interferensi',W(
 tb(['Sifat','Artinya','Contoh dalam kehidupan'],[['Pemantulan (refleksi)','gelombang memantul ketika mengenai penghalang','gema di tebing, pantulan gelombang air di dinding kolam'],['Pembiasan (refraksi)','gelombang membelok saat berpindah medium','gelombang laut membelok mendekati pantai yang dangkal'],['Difraksi (lenturan)','gelombang melewati celah atau tepi lalu menyebar','suara orang terdengar dari balik tembok atau tikungan'],['Interferensi','dua gelombang bertemu lalu saling memperkuat atau melemahkan','headphone peredam bising (noise cancelling)']])+
 co('🎯 Trik ingat','<p>Bunyi bisa terdengar dari balik tembok karena <strong>difraksi</strong>, dan terdengar bergema karena <strong>pemantulan</strong>.</p>','g')
)),
K(2,'2.5 Bunyi dan Cara Merambatnya','Bunyi adalah gelombang longitudinal yang butuh medium',W(
 '<p><strong>Bunyi adalah gelombang longitudinal yang dihasilkan oleh benda yang bergetar</strong> dan merambat melalui medium (padat, cair, atau gas). Telinga menangkap rapatan dan renggangan udara itu sebagai bunyi.</p>'+
 co('🚀 Bunyi tidak bisa merambat di ruang hampa','<p>Bunyi butuh medium. Lonceng listrik di dalam toples yang udaranya dipompa keluar tidak terdengar bunyinya. Karena itulah di luar angkasa <strong>tidak ada suara</strong>, tetapi cahaya Matahari tetap sampai ke Bumi.</p>')+
 kon('Api di depan speaker','Nyala api korek diletakkan di depan speaker yang sedang berbunyi (speaker di kiri, api di kanan). Api tampak bergetar. Ke arah mana getaran api, dan mengapa?',['Bunyi merambat mendatar dari speaker menuju api.','Bunyi adalah gelombang <strong>longitudinal</strong>: udara bergetar <strong>sejajar</strong> arah rambat.','Udara bergerak kanan-kiri, sehingga api ikut bergoyang kanan-kiri.'],'Api bergoyang kanan-kiri karena bunyi adalah gelombang longitudinal')+
 co('🎯 Trik ingat','<p><strong>LONGITUDINAL = SEARAH</strong> (slinki didorong-tarik). <strong>TRANSVERSAL = MELINTANG</strong> (tali digoyang naik-turun).</p>','g')+
 '<h3>Cepat rambat bunyi</h3>'+tb(['Medium','Cepat rambat bunyi (±)'],[['Udara','340 m/s'],['Air','1.500 m/s'],['Besi / baja','5.000 m/s'],['Ruang hampa','tidak merambat']])+
 '<p>Pada umumnya bunyi merambat paling cepat di zat <strong>padat</strong>, lalu <strong>cair</strong>, lalu <strong>gas</strong>, karena partikel zat padat lebih rapat sehingga getaran lebih cepat diteruskan. Di udara, makin tinggi suhu, makin cepat bunyi merambat.</p>'
)),
K(2,'2.6 Nada, Kerasnya Bunyi, dan Warna Bunyi','Amplitudo menentukan keras-lemah, frekuensi menentukan tinggi-rendah',W(
 tb(['Ciri bunyi','Ditentukan oleh','Contoh'],[['Tinggi-rendah nada','<strong>frekuensi</strong> (makin besar f, makin tinggi nada)','senar yang pendek, tegang, atau tipis menghasilkan nada lebih tinggi'],['Kuat-lemah (keras)','<strong>amplitudo</strong> (makin besar A, makin keras)','memetik senar lebih kuat membuat bunyi lebih keras'],['Warna bunyi (timbre)','<strong>bentuk gelombang</strong> dari sumbernya','piano dan gitar memainkan nada sama, tetapi terdengar berbeda']])+
 '<p>Anggap bunyi punya dua “tombol”: <strong>amplitudo = tombol volume</strong> (keras atau pelan) dan <strong>frekuensi = tombol nada</strong> (melengking atau ngebas). Kata “rendah” pada nada artinya ngebas, bukan pelan.</p>'+
 kon('Sirine yang lemah dan rendah','Sirine kebakaran dinilai terlalu lemah dan terlalu rendah. Perubahan apa yang diperlukan pada gelombang bunyinya?',['“Terlalu lemah” = suaranya pelan → <strong>amplitudo diperbesar</strong>.','“Terlalu rendah” = nadanya ngebas → <strong>frekuensi diperbesar</strong>.','Gabungkan: keduanya harus diperbesar.'],'Amplitudo dan frekuensi sama-sama diperbesar')+
 co('🎯 Trik ingat','<p><strong>AMPLITUDO = VOLUME</strong> (lemah ↔ kuat). <strong>FREKUENSI = NADA</strong> (rendah ↔ tinggi).</p>','g')+
 '<h3>Tiga daerah frekuensi bunyi</h3>'+tb(['Daerah','Frekuensi','Keterangan'],[['Infrasonik','di bawah 20 Hz','tidak terdengar manusia; gajah memakainya untuk berkomunikasi jarak jauh, juga dihasilkan gempa'],['Audiosonik','20 Hz – 20.000 Hz','daerah pendengaran manusia'],['Ultrasonik','di atas 20.000 Hz','tidak terdengar manusia; dipakai kelelawar, lumba-lumba, sonar, dan USG']])
)),
K(2,'2.7 Bunyi Pantul: Gema, Gaung, dan Manfaatnya','Bunyi yang menabrak penghalang akan kembali',W(
 '<p>Bunyi yang mengenai penghalang dapat <strong>dipantulkan</strong>, seperti bola yang dilempar ke tembok lalu kembali. Jika bunyi pantul terdengar <strong>terpisah</strong> setelah bunyi asli, itu disebut <strong>gema</strong>. Jika bunyi pantul datang <strong>hampir bersamaan</strong> sehingga bunyi asli terdengar bergaung, itu disebut <strong>gaung (dengung)</strong>.</p>'+
 tb(['','Gema','Gaung (dengung)'],[['Bunyi pantul tiba','terpisah, setelah bunyi asli selesai','hampir bersamaan dengan bunyi asli'],['Penyebab','penghalang jauh (lebih dari ±17 m)','penghalang dekat, misalnya ruangan besar'],['Akibat','bunyi terdengar dua kali','bunyi terdengar bergaung dan kurang jelas']])+
 '<p>Gema baru terdengar jelas jika selang waktunya lebih dari 0,1 s, yaitu jarak penghalang minimal sekitar (340 × 0,1) ÷ 2 = <strong>17 m</strong>.</p>'+
 '<h3>Manfaat bunyi pantul</h3>'+tb(['Pemanfaatan','Cara kerja'],[['Mengukur kedalaman laut (sonar)','pulsa ultrasonik dikirim ke dasar laut, waktu pantulan diukur'],['Mengukur jarak dua tempat','bunyi dikirim ke tebing atau dinding, waktu gema diukur'],['Ekolokasi kelelawar dan lumba-lumba','hewan mendengar pantulan untuk menemukan mangsa dan rintangan'],['USG (ultrasonografi)','pantulan ultrasonik membentuk gambar organ atau janin'],['Memeriksa retak pada logam','pantulan berubah bila ada celah di dalam logam']])+
 co('⚠️ Awas salah kaprah!','<p>Manfaat bunyi pantul adalah <strong>mengukur jarak dan kedalaman</strong>. Bunyi pantul <strong>tidak</strong> menaikkan frekuensi dan <strong>tidak</strong> memperbesar amplitudo: benda diam tidak mengubah frekuensi bunyi, dan gema biasanya malah lebih lemah.</p>','r')+
 co('🎯 Trik ingat','<p><strong>BUNYI PANTUL = METERAN SUARA.</strong> Dipakai untuk mengukur jarak dan kedalaman tanpa meteran.</p>','g')
)),
K(2,'2.8 Menghitung Jarak dengan Bunyi Pantul','Bunyi pergi dan pulang, jadi hasilnya dibagi dua',W(
 sv(SV_GEMA,'Bunyi menempuh jarak pergi dan pulang, sehingga kedalaman hanya setengah dari jarak tempuh bunyi.')+
 fm('s = (v × t) ÷ 2','s = jarak ke penghalang (m) · v = cepat rambat bunyi (m/s) · t = waktu sampai bunyi pantul terdengar (s)')+
 '<p>Bunyi pergi <strong>dan</strong> pulang, sehingga jarak ke penghalang adalah <strong>setengah</strong> dari jarak tempuh bunyi. Hati-hati: untuk guntur dan kilat, bunyi hanya menempuh satu arah, jadi <strong>tidak</strong> dibagi dua.</p>'+
 hit('Sonar kapal','Kapal memancarkan bunyi ultrasonik ke dasar laut. Pantulannya diterima setelah <strong>0,4 s</strong>. Jika cepat rambat bunyi di air laut <strong>1.500 m/s</strong>, berapa kedalaman laut?',['t = 0,4 s','v = 1.500 m/s'],['s = … ? (kedalaman laut)'],['Bunyi pergi-pulang, maka s = (v × t) ÷ 2','s = (1.500 × 0,4) ÷ 2 = 600 ÷ 2 = 300 m'],'Kedalaman laut = 300 m')+
 hit('Sonar dengan dua gema','Sonar kapal merekam gema dari kawanan ikan setelah <strong>0,4 s</strong> dan gema dari dasar laut setelah <strong>1,0 s</strong>. Cepat rambat bunyi di air laut <strong>1.500 m/s</strong>. Berapa jarak vertikal antara ikan dan dasar laut? (Anggap gema ikan merambat lurus ke bawah.)',['t<sub>1</sub> = 0,4 s (gema ikan)','t<sub>2</sub> = 1,0 s (gema dasar laut)','v = 1.500 m/s'],['jarak vertikal ikan ke dasar laut = … ?'],['Kedalaman ikan: s<sub>1</sub> = (1.500 × 0,4) ÷ 2 = 300 m','Kedalaman dasar laut: s<sub>2</sub> = (1.500 × 1,0) ÷ 2 = 750 m','Jarak ikan ke dasar laut = s<sub>2</sub> − s<sub>1</sub> = 750 − 300 = 450 m'],'Jarak ikan ke dasar laut = 450 m (bukan 1.050 m: kedalaman tidak dijumlahkan!)')+
 hit('Beno di lorong','Beno berjalan di lorong sepanjang <strong>2.800 m</strong>, lalu berteriak. Teriakannya terdengar kembali setelah <strong>10 s</strong>. Cepat rambat bunyi <strong>330 m/s</strong>. Berapa jarak yang sudah ditempuh Beno dari pintu masuk?',['panjang lorong L = 2.800 m','t = 10 s','v = 330 m/s'],['jarak yang sudah ditempuh Beno = … ?'],['Jalan suara pergi-pulang: 330 × 10 = 3.300 m','Jarak Beno ke ujung lorong (sisa jalan): 3.300 ÷ 2 = 1.650 m','Jarak yang sudah ditempuh: 2.800 − 1.650 = 1.150 m','Cek: 1.150 + 1.650 = 2.800 ✔'],'Beno sudah menempuh 1.150 m')+
 hit('Petir','Kilat terlihat, lalu <strong>3 sekon</strong> kemudian guntur terdengar. Jika v = 340 m/s, berapa jauh petir dari kamu?',['t = 3 s','v = 340 m/s'],['s = … ?'],['Cahaya kilat sampai hampir seketika, jadi 3 s adalah waktu tempuh bunyi (satu arah, bukan pergi-pulang).','s = v × t = 340 × 3 = 1.020 m'],'Petir berjarak sekitar 1.020 m (±1 km)')+
 co('🎯 Trik ingat','<p><strong>GEMA = PP (pergi-pulang), jadi BAGI 2.</strong> Lalu baca lagi soalnya: yang ditanya <em>sisa jalan</em> atau jalan yang <em>sudah dilewati</em>?</p>','g')
)),
K(2,'2.9 Resonansi','Ikut bergetar karena frekuensinya sama',W(
 '<p><strong>Resonansi</strong> adalah peristiwa ikut bergetarnya suatu benda karena ada getaran lain yang <strong>berfrekuensi sama</strong> dengan frekuensi alaminya. Hasilnya, getaran menjadi besar dan bunyi terdengar lebih keras.</p>'+
 tb(['Contoh resonansi','Penjelasan'],[['Garpu tala di atas kotak kayu','kotak ikut bergetar sehingga bunyi lebih nyaring'],['Botol ditiup di bibirnya','kolom udara di dalam botol beresonansi dan berbunyi'],['Badan gitar akustik dan biola','rongga badan beresonansi dan menguatkan bunyi senar'],['Mendorong ayunan tepat sesuai ritmenya','dorongan kecil berulang membuat ayunan makin tinggi']])+
 co('🔬 Coba di rumah','<p>Tiup bibir botol kaca dengan isi air yang berbeda: botol dengan lebih banyak air menghasilkan nada <strong>lebih tinggi</strong> karena kolom udaranya lebih pendek.</p>','w')
)),
K(2,'2.10 Telinga dan Kebisingan','Bagaimana bunyi sampai ke otak',W(
 fl([['Daun telinga','menangkap bunyi'],['Liang telinga &amp; gendang','gendang telinga bergetar'],['Tulang pendengaran','martil, landasan, sanggurdi'],['Koklea (rumah siput)','getaran → sinyal saraf'],['Saraf → otak','bunyi dikenali']])+
 tb(['Bagian telinga','Letak','Fungsi'],[['Daun telinga dan liang telinga','telinga luar','menangkap bunyi dan menyalurkannya ke gendang telinga'],['Membran timpani (gendang telinga)','batas telinga luar dan tengah','selaput tipis yang bergetar saat terkena bunyi'],['Tulang pendengaran (martil, landasan, sanggurdi)','telinga tengah','memperkuat dan meneruskan getaran ke telinga dalam'],['Saluran Eustachius','telinga tengah','menyamakan tekanan udara telinga tengah dengan udara luar'],['Koklea (rumah siput)','telinga dalam','mengubah getaran menjadi sinyal saraf yang dikirim ke otak'],['Saluran setengah lingkaran','telinga dalam','menjaga keseimbangan tubuh']])+
 kon('Penyeimbang tekanan','Bagian telinga yang berfungsi menjaga keseimbangan tekanan udara antara telinga tengah dengan udara luar adalah …',['Kata kunci: “menjaga keseimbangan tekanan udara”.','Gendang telinga ditekan dari dua sisi: udara luar (lewat liang telinga) dan udara di telinga tengah.','Saluran Eustachius terbuka saat menelan atau menguap, udara masuk atau keluar, tekanan jadi seimbang.'],'Saluran Eustachius (bukan rumah siput, gendang telinga, atau tulang pendengaran)')+
 co('🎯 Trik ingat','<p>Telinga “plong” saat menelan atau menguap = <strong>EUSTACHIUS</strong> bekerja. Urutan jalan bunyi: liang telinga → gendang → tulang pendengaran → rumah siput → saraf → otak.</p>','g')+
 '<h3>Kebisingan dan kesehatan telinga</h3>'+tb(['Sumber bunyi','Tingkat kebisingan (±)'],[['Bisikan','30 dB'],['Percakapan biasa','60 dB'],['Jalan raya ramai','80 dB'],['Konser atau klakson sangat dekat','100 – 110 dB'],['Ambang rasa sakit','120 dB']])+
 '<p>Bunyi di atas sekitar <strong>85 dB</strong> yang terus-menerus dalam waktu lama dapat merusak pendengaran. Kecilkan volume earphone dan istirahatkan telinga.</p>'
)),
K(2,'2.11 Gelombang Gempa (pembahasan Bank Soal No. 28)','Gelombang P dan S membuka rahasia isi Bumi',W(
 '<p>Gempa bumi mengirim gelombang ke seluruh Bumi. Dua jenis yang utama:</p>'+
 tb(['Gelombang','Jenis','Merambat melalui','Kecepatan'],[['P (primer)','longitudinal','<strong>padat, cair, dan gas</strong>','lebih cepat, tiba lebih dulu'],['S (sekunder)','transversal','<strong>hanya zat padat</strong>','lebih lambat, tiba kemudian']])+
 '<p>Inti luar Bumi berwujud <strong>cair</strong>, sehingga <strong>gelombang S berhenti di inti luar</strong> (jawaban Soal No. 28). Dari fakta inilah ilmuwan mengetahui bahwa inti luar Bumi cair.</p>'+
 co('🎯 Trik ingat','<p><strong>S = Solid only</strong> (hanya padat). <strong>P</strong> boleh lewat semua wujud zat.</p>','g')+
 co('🤔 Tahukah kamu?','<p>Gelombang P tiba lebih dulu daripada gelombang S. Selisih waktu tibanya dipakai untuk memperkirakan <strong>jarak pusat gempa</strong> dari stasiun pencatat gempa (seismograf).</p>','w')
)),
Q(2,1,'Gelombang dengan panjang gelombang 0,5 m dan frekuensi 20 Hz. Berapa cepat rambatnya?',jw('λ = 0,5 m, f = 20 Hz','v','v = λ × f = 0,5 × 20','<strong>v = 10 m/s</strong>')),
Q(2,2,'Guntur terdengar 4 s setelah kilat terlihat (v = 340 m/s). Berapa jarak petir?',jw('t = 4 s, v = 340 m/s','s','bunyi satu arah: s = v × t = 340 × 4','<strong>s = 1.360 m</strong>')),
Q(2,3,'Sonar menerima pantulan setelah 0,6 s di air (v = 1.500 m/s). Berapa kedalamannya?',jw('t = 0,6 s, v = 1.500 m/s','s (kedalaman)','pergi-pulang: s = (v × t) ÷ 2 = (1.500 × 0,6) ÷ 2 = 900 ÷ 2','<strong>s = 450 m</strong>')),
Q(2,4,'Termasuk gelombang apakah bunyi, transversal atau longitudinal? Dapatkah ia merambat di ruang hampa?','<p><strong>Longitudinal.</strong> <strong>Tidak</strong> dapat merambat di ruang hampa karena butuh medium.</p>'),
Q(2,5,'Dalam 3 sekon terbentuk 6 gelombang pada tali. Panjang satu gelombang 1,5 m. Berapa frekuensi, periode, dan cepat rambat gelombangnya?',jw('n = 6, t = 3 s, λ = 1,5 m','f, T, dan v','f = n ÷ t = 6 ÷ 3 = 2 Hz; T = 1 ÷ 2 = 0,5 s; v = λ × f = 1,5 × 2 = 3 m/s','<strong>f = 2 Hz, T = 0,5 s, v = 3 m/s</strong>')),
Q(2,6,'Seseorang berteriak di depan tebing dan gemanya terdengar 2 s kemudian. Jika cepat rambat bunyi 340 m/s, berapa jarak tebing?',jw('t = 2 s, v = 340 m/s','s (jarak tebing)','pergi-pulang: s = (v × t) ÷ 2 = (340 × 2) ÷ 2 = 340 m','<strong>s = 340 m</strong>')),
Q(2,7,'Bagaimana cara membuat bunyi gitar menjadi lebih keras dan lebih tinggi?','<p><strong>Lebih keras:</strong> petik senar lebih kuat, supaya <strong>amplitudo</strong> membesar. <strong>Lebih tinggi:</strong> perpendek atau kencangkan senar, supaya <strong>frekuensi</strong> membesar.</p>'),

/* ---------------- BAB 3 · CAHAYA ---------------- */
K(3,'3.1 Sifat-Sifat Cahaya','Gelombang elektromagnetik yang bisa dilihat mata',W(
 '<p><strong>Cahaya adalah gelombang elektromagnetik</strong> yang dapat dilihat mata. Ia berasal dari <strong>sumber cahaya</strong> (Matahari, lampu, api) dan kita melihat benda lain karena benda itu <strong>memantulkan</strong> cahaya ke mata kita.</p>'+
 tb(['Sifat cahaya','Buktinya'],[['Merambat lurus','bayangan benda tajam; sinar senter di ruangan berdebu tampak lurus'],['Tidak butuh medium','cahaya Matahari menembus ruang hampa dan sampai ke Bumi'],['Sangat cepat','3 × 10⁸ m/s (300.000 km/s) di ruang hampa'],['Dapat dipantulkan','cermin, permukaan air yang tenang'],['Dapat dibiaskan','sedotan tampak patah di dalam gelas, kolam tampak dangkal'],['Dapat diuraikan (dispersi)','pelangi, prisma menguraikan cahaya putih'],['Gelombang transversal','dapat dipolarisasi (dipakai pada kacamata hitam polaroid)']])+
 '<h3>Bagaimana benda menanggapi cahaya?</h3>'+tb(['Jenis benda','Sifat','Contoh'],[['Bening (transparan)','meneruskan hampir semua cahaya, benda di baliknya tampak jelas','kaca bening, air jernih, udara'],['Tembus cahaya (translusen)','meneruskan sebagian cahaya, benda di baliknya tampak buram','kertas minyak, kaca susu, plastik buram'],['Gelap (opak)','tidak meneruskan cahaya','kayu, besi, tembok, buku']])+
 co('🤔 Tahukah kamu?','<p>Cahaya Matahari memerlukan waktu sekitar <strong>8 menit 20 detik</strong> untuk sampai ke Bumi (500 sekon), dan cahaya Bulan hanya sekitar <strong>1,3 sekon</strong>. Cahaya sekitar <strong>900 ribu kali</strong> lebih cepat dari bunyi, itulah sebabnya kilat terlihat lebih dulu daripada guntur terdengar.</p>','w')+
 co('🌓 Gerhana','<p><strong>Gerhana Matahari</strong> terjadi saat Bulan berada di antara Matahari dan Bumi (bayangan Bulan jatuh ke Bumi). <strong>Gerhana Bulan</strong> terjadi saat Bumi berada di antara Matahari dan Bulan. Keduanya tidak terjadi setiap bulan karena bidang edar Bulan sedikit miring terhadap bidang edar Bumi.</p>')
)),
K(3,'3.2 Pemantulan Cahaya dan Cermin Datar','Sudut datang sama dengan sudut pantul',W(
 sv(SV_PANTUL,'Pemantulan pada cermin datar. Sudut diukur dari garis normal, bukan dari permukaan cermin.')+
 co('📜 Hukum pemantulan cahaya',ol(['Sinar datang, sinar pantul, dan garis normal berada pada <strong>satu bidang</strong>.','Besar <strong>sudut datang (i) = sudut pantul (r)</strong>.']))+
 tb(['Jenis pemantulan','Permukaan','Akibat'],[['Teratur','rata dan halus (cermin, air tenang)','sinar pantul sejajar; terbentuk bayangan jelas'],['Baur (difus)','kasar (dinding, kertas, kain)','sinar pantul menyebar ke segala arah; kita bisa melihat benda dari berbagai sudut']])+
 '<h3>Sifat bayangan pada cermin datar</h3>'+co('🪞 Cermin datar',ul(['Bayangan <strong>maya</strong> (tidak dapat ditangkap layar, berada di belakang cermin).','<strong>Tegak</strong> dan <strong>sama besar</strong> dengan bendanya.','Jarak bayangan ke cermin <strong>sama</strong> dengan jarak benda ke cermin (s′ = s).','Tertukar kiri-kanan (tangan kananmu tampak sebagai tangan kiri bayangan).']))+
 fm('n = (360° ÷ θ) − 1','jumlah bayangan yang dibentuk dua cermin datar yang saling membentuk sudut θ')+
 hit('Dua cermin datar','Dua cermin datar diletakkan saling membentuk sudut <strong>60°</strong>. Berapa banyak bayangan yang terbentuk dari sebuah benda di antaranya?',['θ = 60°'],['n = … ? (jumlah bayangan)'],['n = (360° ÷ θ) − 1 = (360° ÷ 60°) − 1','n = 6 − 1 = 5'],'5 bayangan (kaleidoskop memakai prinsip ini)')+
 co('🤔 Tahukah kamu?','<p>Agar bisa melihat seluruh tubuh di cermin datar, tinggi cermin cukup <strong>setengah tinggi badan</strong>, berapa pun jarak berdirimu dari cermin.</p>','w')
)),
K(3,'3.3 Cermin Cekung dan Cembung','Cermin lengkung: mengumpulkan atau menyebarkan sinar',W(
 '<p>Cermin lengkung adalah cermin yang permukaannya melengkung seperti bagian bola. Hukum pemantulan tetap berlaku di setiap titiknya.</p>'+
 tb(['Istilah','Arti'],[['Titik pusat kelengkungan (M)','pusat bola tempat cermin merupakan bagiannya'],['Jari-jari kelengkungan (R)','jarak M ke cermin; <strong>R = 2f</strong>'],['Titik fokus (F)','titik tempat sinar sejajar sumbu utama berkumpul (cekung) atau seolah berasal (cembung); berada di tengah antara cermin dan M'],['Jarak fokus (f)','jarak F ke cermin; <strong>f = R ÷ 2</strong>'],['Sumbu utama','garis lurus melalui M, F, dan titik tengah cermin (O)']])+
 '<h3>Tiga sinar istimewa pada cermin cekung</h3>'+tb(['No.','Sinar datang','Sinar pantul'],[['1','sejajar sumbu utama','melalui titik fokus F'],['2','melalui titik fokus F','sejajar sumbu utama'],['3','melalui titik pusat kelengkungan M','kembali melalui M (menyusuri jalur yang sama)']])+
 '<h3>Sifat bayangan pada cermin cekung</h3>'+tb(['Letak benda','Letak bayangan','Sifat bayangan'],[['Ruang I (antara O dan F)','Ruang IV (di belakang cermin)','maya, tegak, diperbesar'],['Tepat di F','tak terhingga','tidak terbentuk bayangan jelas (sinar pantul sejajar)'],['Ruang II (antara F dan M)','Ruang III','nyata, terbalik, diperbesar'],['Tepat di M','tepat di M','nyata, terbalik, sama besar'],['Ruang III (di luar M)','Ruang II','nyata, terbalik, diperkecil']])+
 co('🎯 Trik ingat','<p><strong>Ruang benda + ruang bayangan = 5</strong> (untuk bayangan nyata). Contoh: benda di ruang III → bayangan di ruang II; benda di ruang II → bayangan di ruang III. Benda <strong>di dalam F</strong> (ruang I) selalu menghasilkan bayangan <strong>maya, tegak, diperbesar</strong>, itulah prinsip cermin rias.</p>','g')+
 '<h3>Cermin cembung</h3><p>Pada cermin cembung, bayangan <strong>selalu maya, tegak, dan diperkecil</strong>, dan terletak di belakang cermin, berapa pun letak bendanya. Sinar sejajar sumbu utama dipantulkan <strong>menyebar</strong> seolah-olah berasal dari titik fokus di belakang cermin.</p>'+
 tb(['Cermin','Sifat sinar','Dipakai pada'],[['Cekung','mengumpulkan sinar (konvergen)','reflektor senter dan lampu mobil, cermin rias, cermin dokter gigi, antena parabola'],['Cembung','menyebarkan sinar (divergen); medan pandang luas','kaca spion, cermin tikungan jalan, cermin pengawas di toko']])+
 co('🔬 Coba di rumah','<p><strong>Sendok sebagai cermin:</strong> lihat wajahmu di bagian dalam sendok (cermin cekung) dan bagian luarnya (cermin cembung). Mana yang terbalik, mana yang tegak?</p>','w')
)),
K(3,'3.4 Rumus Cermin Lengkung','Menghitung letak dan perbesaran bayangan',W(
 fm('1 ÷ f = 1 ÷ s + 1 ÷ s′','M = │s′ ÷ s│ = h′ ÷ h')+
 tb(['Simbol','Arti','Aturan tanda'],[['f','jarak fokus','cekung <strong>positif (+)</strong>, cembung <strong>negatif (−)</strong>'],['s','jarak benda ke cermin','selalu positif'],['s′','jarak bayangan ke cermin','<strong>positif</strong> = nyata (depan cermin), <strong>negatif</strong> = maya (belakang cermin)'],['M','perbesaran bayangan','M &gt; 1 diperbesar, M &lt; 1 diperkecil'],['h, h′','tinggi benda, tinggi bayangan','M = h′ ÷ h']])+
 hit('Cermin cekung','Benda berada <strong>30 cm</strong> di depan cermin cekung berjarak fokus <strong>10 cm</strong>. Tentukan letak, perbesaran, dan sifat bayangan!',['s = 30 cm','f = +10 cm (cermin cekung)'],['s′ = … ?','M = … ?','sifat bayangan = … ?'],['1 ÷ s′ = 1 ÷ f − 1 ÷ s = 1/10 − 1/30 = 3/30 − 1/30 = 2/30, maka s′ = 15 cm (positif → nyata)','M = s′ ÷ s = 15 ÷ 30 = 0,5 kali (diperkecil)','Benda di ruang III (di luar M = 20 cm), jadi bayangan di ruang II ✔'],'s′ = 15 cm; M = 0,5 kali; bayangan nyata, terbalik, diperkecil')+
 hit('Cermin cembung','Benda berada <strong>60 cm</strong> di depan cermin cembung dengan jarak fokus <strong>20 cm</strong>. Di mana bayangannya?',['s = 60 cm','f = −20 cm (cermin cembung)'],['s′ = … ?','M = … ?'],['1 ÷ s′ = 1 ÷ f − 1 ÷ s = −1/20 − 1/60 = −3/60 − 1/60 = −4/60, maka s′ = −15 cm','Tanda negatif → bayangan maya, 15 cm di belakang cermin','M = 15 ÷ 60 = 0,25 kali'],'s′ = −15 cm; bayangan maya, tegak, diperkecil (M = 0,25 kali)')
)),
K(3,'3.5 Pembiasan Cahaya','Cahaya membelok saat berpindah medium',W(
 '<p><strong>Pembiasan</strong> adalah pembelokan arah rambat cahaya ketika melewati batas dua medium yang berbeda kerapatan optiknya. Penyebabnya, <strong>cepat rambat cahaya berubah</strong> di medium yang baru.</p>'+
 sv(SV_BIAS,'Cahaya dari medium kurang rapat ke lebih rapat dibiaskan mendekati garis normal.')+
 co('📜 Aturan pembiasan',ul(['Dari medium <strong>kurang rapat</strong> ke <strong>lebih rapat</strong> (udara → air/kaca, air → kaca): sinar dibiaskan <strong>mendekati garis normal</strong> (r &lt; i).','Dari medium <strong>lebih rapat</strong> ke <strong>kurang rapat</strong> (air/kaca → udara): sinar dibiaskan <strong>menjauhi garis normal</strong> (r &gt; i).','Jika sinar datang <strong>tegak lurus</strong> batas medium (i = 0°), sinar <strong>tidak dibelokkan</strong>.']))+
 tb(['Medium','Indeks bias (n)','Keterangan'],[['Udara / ruang hampa','≈ 1','cahaya paling cepat'],['Air','1,33','cahaya lebih lambat (± 225.000 km/s)'],['Kaca','≈ 1,5','cahaya makin lambat (± 200.000 km/s), pembelokan makin besar'],['Berlian','2,42','indeks bias sangat besar, itu yang membuatnya berkilau']])+
 '<h3>Apa yang berubah saat cahaya berpindah medium?</h3>'+tb(['Besaran','Berubah?','Keterangan'],[['Cepat rambat','<strong>berubah</strong>','di medium lebih rapat cahaya melambat'],['Panjang gelombang','<strong>berubah</strong>','ikut mengecil saat cahaya melambat'],['Frekuensi','<strong>tetap</strong>','ditentukan oleh sumber cahaya'],['Arah rambat','<strong>membelok</strong>','hanya jika datang miring terhadap batas medium']])+
 kon('Cahaya dari air ke kaca','Seberkas cahaya merambat miring dari air ke kaca. Pernyataan apa yang tepat?',['Bandingkan: air kurang rapat (n ≈ 1,33), kaca lebih rapat (n ≈ 1,5).','Kecepatan <strong>turun</strong>, dari sekitar 225.000 km/s menjadi 200.000 km/s.','Arah: dari kurang rapat ke lebih rapat, sinar dibiaskan <strong>mendekati garis normal</strong>.','Frekuensi <strong>tetap</strong>. Amplitudo tidak membesar (sebagian cahaya malah dipantulkan di batas air-kaca).'],'Cahaya dibelokkan mendekati garis normal')+
 fm('n = c ÷ v &nbsp;&nbsp;&nbsp; n₁ sin i = n₂ sin r','Pengayaan: c = 3 × 10⁸ m/s, v = cepat rambat cahaya di medium itu. Hukum kedua adalah hukum Snellius.')+
 hit('Hukum Snellius (pengayaan)','Cahaya dari udara (n = 1) menuju air (n = 1,33) dengan sudut datang <strong>30°</strong>. Berapa sudut biasnya?',['n₁ = 1, n₂ = 1,33','i = 30°'],['r = … ?'],['1 × sin 30° = 1,33 × sin r, sehingga 0,5 = 1,33 × sin r','sin r = 0,5 ÷ 1,33 ≈ 0,376, maka r ≈ 22°','r &lt; i, jadi sinar mendekati garis normal ✔'],'r ≈ 22°')+
 '<h3>Pembiasan di sekitar kita</h3>'+tb(['Peristiwa','Penjelasan'],[['Sedotan tampak patah di gelas berisi air','cahaya dari bagian sedotan di air dibiaskan menjauhi normal saat keluar ke udara'],['Dasar kolam tampak lebih dangkal','sinar dari dasar dibiaskan sehingga bayangan tampak lebih tinggi'],['Fatamorgana (jalan tampak basah di siang terik)','cahaya dibiaskan berturut-turut oleh lapisan udara panas dan dingin'],['Pelangi','pembiasan, penguraian, dan pemantulan cahaya Matahari oleh tetes hujan']])+
 co('🎯 Trik ingat','<p><strong>Makin RAPAT, makin DEKAT</strong> (dengan garis normal). Sebaliknya, dari rapat ke renggang: <strong>menjauhi</strong> normal.</p>','g')+
 co('🤔 Tahukah kamu?','<p><strong>Pemantulan sempurna</strong> terjadi jika cahaya dari medium rapat menuju medium kurang rapat dengan sudut datang <strong>lebih besar dari sudut kritis</strong> (air ≈ 49°, kaca ≈ 42°). Cahaya dipantulkan seluruhnya. Prinsip ini dipakai pada <strong>serat optik</strong> untuk internet berkecepatan tinggi, serta prisma pada periskop dan teropong.</p>','w')
)),
K(3,'3.6 Dispersi, Warna, dan Gelombang Elektromagnetik','Cahaya putih terdiri dari banyak warna',W(
 '<p><strong>Dispersi</strong> adalah penguraian cahaya putih menjadi cahaya berwarna-warni karena tiap warna dibiaskan dengan besar sudut yang berbeda. Urutannya: <strong>me</strong>rah, <strong>ji</strong>ngga, <strong>ku</strong>ning, <strong>hi</strong>jau, <strong>bi</strong>ru, <strong>ni</strong>la, <strong>u</strong>ngu (mejikuhibiniu). <strong>Merah dibelokkan paling kecil, ungu paling besar.</strong></p>'+
 tb(['Hal','Penjelasan'],[['Warna benda','benda tampak berwarna karena <strong>memantulkan</strong> warna itu dan <strong>menyerap</strong> warna lain'],['Benda putih','memantulkan semua warna'],['Benda hitam','menyerap hampir semua warna'],['Apel merah','memantulkan cahaya merah, menyerap warna lainnya'],['Warna primer cahaya','merah, hijau, biru; jika dicampur semuanya, hasilnya cahaya <strong>putih</strong>'],['Warna sekunder cahaya','merah + hijau = kuning; hijau + biru = sian (cyan); merah + biru = magenta']])+
 '<h3>Keluarga gelombang elektromagnetik</h3><p>Cahaya hanyalah sebagian kecil dari keluarga gelombang elektromagnetik. Dari radio ke sinar gamma: frekuensi dan energi <strong>makin besar</strong>, panjang gelombang <strong>makin pendek</strong>, sedangkan cepat rambatnya di ruang hampa <strong>sama</strong>.</p>'+
 tb(['Gelombang','Pemanfaatan'],[['Gelombang radio','siaran radio dan televisi, komunikasi'],['Gelombang mikro','oven microwave, radar, sinyal telepon genggam'],['Inframerah','remote TV, kamera malam, sensor panas'],['Cahaya tampak','penglihatan, fotosintesis'],['Ultraviolet','sterilisasi alat, pembentukan vitamin D (berlebihan berbahaya bagi kulit)'],['Sinar-X','foto rontgen tulang'],['Sinar gamma','terapi kanker, sterilisasi alat medis']])+
 co('🔬 Coba di rumah','<p><strong>Pelangi mini:</strong> arahkan senter ke permukaan CD atau semprotkan air ke arah Matahari dari belakang punggungmu.</p>','w')
)),
K(3,'3.7 Lensa','Lensa cembung mengumpulkan, lensa cekung menyebarkan',W(
 '<p><strong>Lensa</strong> adalah benda bening yang kedua permukaannya (atau salah satunya) melengkung. Cahaya yang melewatinya dibiaskan.</p>'+
 tb(['Jenis','Bentuk','Sifat sinar','Contoh pemakaian'],[['Lensa cembung (positif)','tebal di tengah','mengumpulkan sinar (konvergen)','lup, kamera, mikroskop, kacamata hipermetropi'],['Lensa cekung (negatif)','tipis di tengah','menyebarkan sinar (divergen)','kacamata miopi, lubang intip pintu']])+
 '<h3>Tiga sinar istimewa pada lensa cembung</h3>'+tb(['No.','Sinar datang','Sinar bias'],[['1','sejajar sumbu utama','melalui titik fokus F′ di sisi seberang'],['2','melalui titik fokus F (sisi benda)','sejajar sumbu utama'],['3','melalui pusat optik O','diteruskan lurus tanpa dibelokkan']])+
 '<h3>Sifat bayangan pada lensa cembung</h3>'+tb(['Letak benda','Letak bayangan','Sifat bayangan','Contoh alat'],[['Ruang I (antara O dan F)','sisi yang sama dengan benda','maya, tegak, diperbesar','lup'],['Tepat di F','tak terhingga','tidak terbentuk bayangan jelas','—'],['Ruang II (antara F dan 2F)','Ruang III (seberang lensa)','nyata, terbalik, diperbesar','proyektor, lensa objektif mikroskop'],['Tepat di 2F','tepat di 2F′','nyata, terbalik, sama besar','—'],['Ruang III (di luar 2F)','Ruang II (seberang lensa)','nyata, terbalik, diperkecil','kamera, mata']])+
 co('🎯 Trik ingat','<p>Sama seperti cermin: <strong>ruang benda + ruang bayangan = 5</strong> untuk bayangan nyata. <strong>Lensa cekung</strong> selalu menghasilkan bayangan <strong>maya, tegak, diperkecil</strong>, dan terletak di depan lensa.</p>','g')
)),
K(3,'3.8 Rumus Lensa dan Daya Lensa','Menghitung letak bayangan dan kekuatan lensa',W(
 fm('1 ÷ f = 1 ÷ s + 1 ÷ s′','P = 1 ÷ f (f dalam m) = 100 ÷ f (f dalam cm)')+
 '<p>Aturan tanda sama seperti cermin, hanya saja f lensa <strong>cembung positif</strong> dan f lensa <strong>cekung negatif</strong>. Daya lensa <strong>P</strong> diukur dalam <strong>dioptri (D)</strong>; lensa dengan f = 1 m berdaya 1 D.</p>'+
 hit('Lensa cembung','Benda berada <strong>15 cm</strong> di depan lensa cembung berfokus <strong>10 cm</strong>. Tentukan letak, perbesaran, dan sifat bayangannya!',['s = 15 cm','f = +10 cm'],['s′ = … ?','M = … ?','sifat bayangan = … ?'],['1 ÷ s′ = 1 ÷ f − 1 ÷ s = 1/10 − 1/15 = 3/30 − 2/30 = 1/30, maka s′ = 30 cm (nyata)','M = s′ ÷ s = 30 ÷ 15 = 2 kali (diperbesar)','Benda di ruang II (10–20 cm), jadi bayangan di ruang III ✔'],'s′ = 30 cm; M = 2 kali; bayangan nyata, terbalik, diperbesar')+
 hit('Kaca pembesar','Sebuah benda diletakkan <strong>5 cm</strong> di depan lensa cembung berfokus <strong>10 cm</strong>. Bagaimana bayangannya?',['s = 5 cm','f = +10 cm'],['s′ = … ?','sifat bayangan = … ?'],['1 ÷ s′ = 1/10 − 1/5 = 1/10 − 2/10 = −1/10, maka s′ = −10 cm','Tanda negatif → bayangan maya (di depan lensa)','M = 10 ÷ 5 = 2 kali, tegak, diperbesar'],'s′ = −10 cm; bayangan maya, tegak, diperbesar 2 kali (inilah cara kerja lup)')+
 hit('Daya lensa','Sebuah lensa memiliki jarak fokus <strong>25 cm</strong>. Berapa daya lensanya?',['f = 25 cm (lensa cembung)'],['P = … ?'],['P = 100 ÷ f = 100 ÷ 25'],'P = +4 dioptri')+
 co('🔬 Coba di rumah','<p><strong>Sedotan di gelas:</strong> lihat dari samping, mengapa tampak patah? <strong>Tetes air sebagai lup:</strong> teteskan air ke plastik bening di atas tulisan kecil, lalu amati huruf yang tampak membesar.</p>','w')
)),
Q(3,1,'Cahaya datang pada cermin datar dengan sudut datang 35°. Berapa sudut pantulnya, dan berapa sudut antara sinar datang dan sinar pantul?',jw('i = 35°','r dan sudut antara kedua sinar','r = i = 35°; sudut antara kedua sinar = i + r = 35° + 35°','sudut pantul = <strong>35°</strong>; sudut antara kedua sinar = <strong>70°</strong>')),
Q(3,2,'Dua cermin datar membentuk sudut 45°. Berapa jumlah bayangan?',jw('θ = 45°','n','n = 360° ÷ 45° − 1 = 8 − 1','<strong>7 bayangan</strong>')),
Q(3,3,'Benda 5 cm di depan cermin cekung berfokus 10 cm. Bagaimana sifat bayangannya?',jw('s = 5 cm, f = +10 cm','s′ dan sifat bayangan','1 ÷ s′ = 1/10 − 1/5 = −1/10, maka s′ = −10 cm','s′ = −10 cm → <strong>maya, tegak, diperbesar 2 kali</strong> (benda di ruang I)')),
Q(3,4,'Cahaya dari air menuju udara. Dibiaskan mendekati atau menjauhi garis normal?','<p><strong>Menjauhi</strong> garis normal, karena dari medium lebih rapat ke kurang rapat.</p>'),
Q(3,5,'Sebuah lensa berfokus 25 cm. Berapa daya lensanya?',jw('f = 25 cm','P','P = 100 ÷ f = 100 ÷ 25','<strong>P = +4 dioptri</strong> (lensa cembung)')),
Q(3,6,'Cahaya merambat dari udara ke air. Besaran apa yang tetap, dan besaran apa yang berubah?','<p><strong>Frekuensi tetap</strong> (ditentukan sumber cahaya). <strong>Cepat rambat dan panjang gelombang berubah</strong> (mengecil di air), dan arah rambat membelok mendekati garis normal bila datang miring.</p>'),

/* ---------------- BAB 4 · ALAT OPTIK ---------------- */
K(4,'4.1 Mata: Alat Optik Alami','Cahaya masuk, difokuskan, lalu jatuh di retina',W(
 '<p>Mata bekerja seperti kamera. Cahaya dari benda masuk, difokuskan oleh lensa mata, lalu membentuk bayangan <strong>nyata, terbalik, dan diperkecil</strong> di retina. Otak kemudian menafsirkannya sebagai gambar yang tegak.</p>'+
 fl([['Kornea','cahaya masuk'],['Pupil','diatur oleh iris'],['Lensa mata','memfokuskan cahaya'],['Retina','bayangan nyata, terbalik'],['Saraf optik','sinyal ke otak']])+
 tb(['Bagian mata','Fungsi'],[['Kornea','selaput bening di depan; melindungi dan ikut membiaskan cahaya'],['Iris','selaput berwarna yang mengatur lebar pupil'],['Pupil','celah tempat cahaya masuk; <strong>mengecil</strong> di tempat terang, <strong>melebar</strong> di tempat gelap'],['Lensa mata','lensa cembung yang memfokuskan cahaya ke retina; kecembungannya dapat berubah'],['Otot siliaris','mengubah tebal-tipis lensa mata (akomodasi)'],['Retina','lapisan peka cahaya tempat bayangan jatuh; punya <strong>sel kerucut</strong> (warna, cahaya terang) dan <strong>sel batang</strong> (cahaya redup)'],['Saraf optik','meneruskan sinyal dari retina ke otak']])+
 '<h3>Daya akomodasi</h3><p><strong>Akomodasi</strong> adalah kemampuan mata mengubah kecembungan lensa agar bayangan selalu jatuh tepat di retina.</p>'+
 tb(['Melihat benda','Otot siliaris','Lensa mata','Jarak fokus'],[['Dekat','berkontraksi (menegang)','lebih <strong>cembung</strong>','lebih pendek'],['Jauh','berelaksasi (mengendur)','lebih <strong>pipih</strong>','lebih panjang']])+
 '<p>Mata normal punya <strong>titik dekat (PP) ±25 cm</strong> (benda terdekat yang masih tampak jelas) dan <strong>titik jauh (PR) tak terhingga</strong>. Lama menatap layar dari jarak dekat membuat otot siliaris lelah.</p>'
)),
K(4,'4.2 Kelainan Mata dan Kacamata (pembahasan Bank Soal No. 24)','Miopi, hipermetropi, presbiopi, dan astigmatisma',W(
 tb(['Kelainan','Masalah','Bayangan jatuh','Penyebab','Kacamata'],[['Miopi (rabun jauh)','sulit melihat benda <strong>jauh</strong>','di <strong>depan</strong> retina','bola mata terlalu panjang atau lensa terlalu cembung','lensa <strong>cekung (negatif)</strong>'],['Hipermetropi (rabun dekat)','sulit melihat benda <strong>dekat</strong>','di <strong>belakang</strong> retina','bola mata terlalu pendek atau lensa terlalu pipih','lensa <strong>cembung (positif)</strong>'],['Presbiopi (mata tua)','sulit melihat dekat karena usia','—','daya akomodasi menurun karena lensa makin kaku','lensa <strong>rangkap (bifokal)</strong>'],['Astigmatisma','penglihatan kabur pada arah tertentu','—','kornea atau lensa tidak bulat sempurna','lensa <strong>silinder</strong>']])+
 co('🎯 Trik ingat','<p><strong>MIOPI → MINUS (cekung).</strong> <strong>HIPERMETROPI → PLUS (cembung).</strong> Lensa minus “memundurkan” bayangan ke retina, lensa plus “memajukannya”.</p>','g')+
 kon('Soal No. 24','Tentukan benar atau salah: (1) Miopi memerlukan lensa cekung. (2) Hipermetropi memerlukan lensa cekung. (3) Presbiopi terjadi karena berkurangnya daya akomodasi dan dibantu kacamata bifokal.',['<strong>(1) Benar.</strong> Miopi: bayangan jatuh di depan retina, dibantu lensa cekung (negatif) yang menggeser bayangan ke retina.','<strong>(2) Salah.</strong> Hipermetropi memerlukan lensa <strong>cembung</strong> (positif). Lensa cekung dipakai untuk miopi.','<strong>(3) Benar.</strong> Presbiopi akibat usia; lensa makin kaku sehingga akomodasi menurun, biasanya dibantu kacamata bifokal.'],'Benar – Salah – Benar')+
 '<h3>Menentukan kacamata yang tepat (pengayaan)</h3>'+fm('Miopi: P = −100 ÷ PR','Hipermetropi: P = 4 − 100 ÷ PP')+
 '<p>PR = titik jauh dan PP = titik dekat penderita (dalam <strong>cm</strong>); P dalam dioptri. Angka 4 berasal dari 100 ÷ 25 (jarak baca normal 25 cm). Untuk miopi, lensa harus membuat benda yang sangat jauh (s = ∞) berbayangan <strong>maya</strong> di titik jauh, yaitu s′ = −PR.</p>'+
 hit('Kacamata miopi','Seorang penderita miopi hanya dapat melihat jelas benda sampai jarak <strong>200 cm</strong>. Berapa daya kacamata yang dibutuhkan?',['PR = 200 cm'],['P = … ?'],['Lensa harus membuat benda jauh tampak berada di 200 cm.','P = −100 ÷ PR = −100 ÷ 200'],'P = −0,5 dioptri (lensa cekung)')+
 hit('Titik jauh 50 cm (kasus Rani)','Rani kesulitan membaca papan tulis. Titik jauh matanya <strong>50 cm</strong>. Tentukan jenis kelainan, jenis lensa, dan kekuatan lensa kacamatanya!',['titik jauh PR = 50 cm (mata normal: tak terhingga)'],['jenis kelainan dan lensa = … ?','P = … ?'],['PR hanya 50 cm → mata <strong>miopi</strong>, ditolong lensa <strong>cekung</strong> (negatif) yang menyebarkan cahaya.','Benda sangat jauh (s = ∞) harus berbayangan di titik jauh: s′ = −50 cm (maya), sehingga 1 ÷ f = 1 ÷ ∞ + 1 ÷ (−50) dan f = −50 cm.','P = 100 ÷ f = 100 ÷ (−50) = −2 dioptri','Tanpa kacamata, bayangan benda jauh jatuh <strong>di depan retina</strong> (bukan di belakang).'],'miopi, lensa cekung, P = −2 dioptri (bukan −0,5 dioptri)')+
 hit('Kacamata hipermetropi','Penderita hipermetropi tidak dapat melihat jelas benda yang lebih dekat dari <strong>50 cm</strong>. Berapa daya kacamata baca yang dibutuhkan?',['PP = 50 cm'],['P = … ?'],['Agar benda di 25 cm tampak berada di 50 cm:','P = 4 − 100 ÷ PP = 4 − 100 ÷ 50 = 4 − 2'],'P = +2 dioptri (lensa cembung)')+
 co('👀 Jaga kesehatan mata','<p>Baca pada jarak ±30 cm dengan cahaya yang cukup, jangan sambil tiduran. Setiap 20 menit memakai layar, lihat benda jauh selama 20 detik agar otot mata rileks. Makan sayur dan buah (misalnya wortel) yang mengandung vitamin A. Jangan menggosok mata dengan tangan kotor; periksakan mata secara berkala.</p>','w')
)),
K(4,'4.3 Kamera','Mata buatan: lensa, diafragma, dan film atau sensor',W(
 '<p>Kamera memakai <strong>lensa cembung</strong> untuk membentuk bayangan <strong>nyata, terbalik, dan diperkecil</strong> pada film atau sensor. Benda yang difoto berada di <strong>ruang III</strong> lensa (di luar 2F).</p>'+
 tb(['Bagian kamera','Padanan pada mata','Fungsi'],[['Lensa (lensa depan / front element)','lensa mata','memfokuskan cahaya'],['Diafragma','iris dan pupil','mengatur banyak cahaya yang masuk'],['Sensor atau film','retina','tempat bayangan terbentuk'],['Rana (shutter)','kelopak mata','mengatur lama cahaya masuk'],['Ruang gelap','bola mata','mencegah cahaya lain masuk']])+
 kon('Mengoreksi pendapat tentang kamera','Seorang anak berpendapat: (1) kamera menangkap cahaya yang hanya berasal dari benda; (2) bayangan pada kamera terletak di front element dengan sifat nyata, terbalik, diperkecil; (3) bagian kamera yang sama dengan retina adalah shutter. Mana yang <strong>benar-benar keliru</strong>?',['Kalimat 1 keliru: kamera menangkap cahaya yang masuk ke lensa, tidak hanya dari benda (bisa juga langsung dari lampu atau Matahari).','Kalimat 2 keliru: front element adalah kaca lensa paling depan. Bayangan jatuh di <strong>film atau sensor</strong>.','Kalimat 3 keliru: yang berfungsi seperti retina adalah <strong>film atau sensor</strong>, bukan shutter (tirai pembuka-penutup).'],'Ketiganya keliru; perbaikan yang tepat: hapus “hanya”, ganti front element dengan film, ganti shutter dengan film')+
 co('🎯 Trik ingat','<p><strong>FILM = RETINA</strong> (tempat bayangan jatuh). Bila soal menanyakan pernyataan yang <strong>tidak</strong> tepat, lingkari kata “tidak” supaya tidak terkecoh.</p>','g')+
 co('🤔 Tahukah kamu?','<p>Pada <strong>kamera</strong>, fokus diatur dengan <strong>menggeser lensa</strong> maju-mundur. Pada <strong>mata</strong>, fokus diatur dengan <strong>mengubah kecembungan lensa</strong>. Prinsipnya sama, caranya berbeda! Bayangan keduanya sama-sama <strong>nyata, terbalik, dan diperkecil</strong>.</p>','w')
)),
K(4,'4.4 Lup (Kaca Pembesar)','Satu lensa cembung untuk memperbesar benda kecil',W(
 '<p>Lup adalah <strong>sebuah lensa cembung</strong> yang dipakai dengan meletakkan benda di <strong>ruang I</strong> (antara O dan F). Bayangannya <strong>maya, tegak, dan diperbesar</strong>.</p>'+
 fm('Tanpa akomodasi: M = 25 ÷ f','Akomodasi maksimum: M = (25 ÷ f) + 1')+
 '<p>f dalam <strong>cm</strong>. Tanpa akomodasi, mata rileks dan benda diletakkan tepat di titik fokus; dengan akomodasi maksimum, bayangan berada di titik dekat mata (25 cm).</p>'+
 hit('Perbesaran lup','Sebuah lup berjarak fokus <strong>5 cm</strong>. Berapa perbesaran sudutnya pada kondisi tanpa akomodasi dan akomodasi maksimum?',['f = 5 cm'],['M tanpa akomodasi = … ?','M akomodasi maksimum = … ?'],['Tanpa akomodasi: M = 25 ÷ f = 25 ÷ 5 = 5 kali','Akomodasi maksimum: M = 25 ÷ 5 + 1 = 6 kali'],'5 kali (tanpa akomodasi) dan 6 kali (akomodasi maksimum)')+
 '<p><strong>Pemakai lup:</strong> tukang arloji, kolektor perangko, ilmuwan yang mengamati serangga atau tumbuhan.</p>'
)),
K(4,'4.5 Mikroskop','Dua lensa cembung untuk benda yang sangat kecil',W(
 '<p>Mikroskop dipakai untuk melihat benda yang <strong>sangat kecil</strong> (sel, bakteri). Ia memiliki <strong>dua lensa cembung</strong>: <strong>lensa objektif</strong> (dekat benda, berjarak fokus pendek) dan <strong>lensa okuler</strong> (dekat mata, berfungsi seperti lup).</p>'+
 fl([['Benda','di dekat objektif'],['Lensa objektif','bayangan nyata, terbalik, diperbesar'],['Lensa okuler','bekerja sebagai lup'],['Bayangan akhir','maya, terbalik, diperbesar']])+
 fm('M total = M objektif × M okuler')+
 hit('Perbesaran mikroskop','Mikroskop memakai lensa objektif <strong>40×</strong> dan lensa okuler <strong>10×</strong>. Berapa perbesaran totalnya?',['M objektif = 40 kali','M okuler = 10 kali'],['M total = … ?'],['M total = M objektif × M okuler = 40 × 10'],'M total = 400 kali')+
 '<p><strong>Bagian utama:</strong> lensa okuler, tabung, revolver (pemutar lensa objektif), lensa objektif, meja benda (preparat), cermin atau lampu, dan pemutar fokus kasar-halus.</p>'
)),
K(4,'4.6 Teropong (Teleskop)','Melihat benda yang sangat jauh',W(
 '<p>Teropong dipakai untuk melihat benda yang <strong>sangat jauh</strong>. Lensa objektif berjarak fokus <strong>panjang</strong>, sedangkan lensa okuler berjarak fokus <strong>pendek</strong>.</p>'+
 tb(['Jenis teropong','Ciri','Dipakai untuk'],[['Teropong bintang (refraktor)','dua lensa cembung; bayangan akhir maya, <strong>terbalik</strong>, diperbesar','mengamati bintang dan planet'],['Teropong bumi','tiga lensa cembung; bayangan <strong>tegak</strong>','mengamati pemandangan jauh di bumi'],['Teropong prisma (binokuler)','prisma membalik bayangan; bayangan <strong>tegak</strong>, tubuh lebih pendek','mengintai burung, pengamatan jarak jauh'],['Teropong panggung (Galileo)','okuler lensa cekung; bayangan <strong>tegak</strong>','teropong opera dan teater'],['Teropong pantul','objektif berupa <strong>cermin cekung</strong> besar','teleskop astronomi berukuran besar']])+
 fm('M = f objektif ÷ f okuler','Panjang tubus: d = f objektif + f okuler')+
 hit('Teropong bintang','Teropong bintang memiliki lensa objektif berfokus <strong>100 cm</strong> dan lensa okuler berfokus <strong>5 cm</strong> (tanpa akomodasi). Berapa perbesaran dan panjang tubusnya?',['f<sub>ob</sub> = 100 cm','f<sub>ok</sub> = 5 cm'],['M = … ?','d = … ?'],['M = f<sub>ob</sub> ÷ f<sub>ok</sub> = 100 ÷ 5 = 20 kali','d = f<sub>ob</sub> + f<sub>ok</sub> = 100 + 5 = 105 cm'],'M = 20 kali dan d = 105 cm')
)),
K(4,'4.7 Alat Optik Lainnya dan Rangkuman','Periskop, proyektor, kaleidoskop, serat optik',W(
 tb(['Alat','Komponen','Cara kerja'],[['Periskop','dua cermin datar atau prisma sejajar, miring 45°','memantulkan cahaya dua kali sehingga kita bisa melihat dari tempat tersembunyi (kapal selam)'],['Proyektor','lensa cembung','film diletakkan di ruang II sehingga bayangan nyata, terbalik, diperbesar jatuh di layar'],['Kaleidoskop','tiga cermin datar membentuk sudut','pantulan berulang menghasilkan pola simetris yang indah'],['Kamera lubang jarum','kotak gelap dengan lubang kecil','cahaya lurus membentuk bayangan nyata dan terbalik di dalam kotak'],['Serat optik','serat kaca yang sangat tipis','pemantulan sempurna membawa cahaya sepanjang serat; dipakai untuk internet dan endoskopi']])+
 '<h3>Rangkuman alat optik</h3>'+tb(['Alat','Lensa / cermin','Sifat bayangan akhir'],[['Mata','lensa cembung (lensa mata)','nyata, terbalik, diperkecil (di retina)'],['Kamera','lensa cembung','nyata, terbalik, diperkecil'],['Lup','satu lensa cembung','maya, tegak, diperbesar'],['Mikroskop','dua lensa cembung (objektif + okuler)','maya, terbalik, diperbesar'],['Teropong bintang','dua lensa cembung (objektif + okuler)','maya, terbalik, diperbesar']])+
 co('🔬 Coba di rumah','<p><strong>Kamera lubang jarum:</strong> lubangi bagian tengah kardus tertutup, tempelkan kertas minyak di sisi seberang, lalu arahkan lubang ke lampu atau jendela terang. Bayangan <strong>terbalik</strong> akan muncul di kertas. <strong>Lup dari air:</strong> teteskan air ke plastik bening di atas tulisan kecil, huruf tampak membesar.</p>','w')
)),
Q(4,1,'Seorang penderita rabun jauh (miopi) memakai kacamata berlensa apa? Mengapa?','<p>Lensa <strong>cekung (negatif)</strong>, karena bayangan jatuh di depan retina dan harus digeser mundur ke retina.</p>'),
Q(4,2,'Sebuah lup berfokus 10 cm. Berapa perbesarannya tanpa akomodasi?',jw('f = 10 cm','M','M = 25 ÷ f = 25 ÷ 10','<strong>M = 2,5 kali</strong>')),
Q(4,3,'Lensa objektif mikroskop 20× dan lensa okuler 15×. Berapa perbesaran totalnya?',jw('M objektif = 20, M okuler = 15','M total','M total = 20 × 15','<strong>M = 300 kali</strong>')),
Q(4,4,'Apa fungsi pupil, dan apa yang terjadi pada pupil di tempat sangat terang?','<p>Pupil adalah celah tempat cahaya masuk; di tempat terang pupil <strong>mengecil</strong> agar cahaya yang masuk tidak berlebihan.</p>'),
Q(4,5,'Apa kesamaan dan perbedaan cara memfokus pada kamera dan mata?','<p>Sama-sama memakai lensa cembung. Kamera <strong>menggeser lensa</strong>, mata <strong>mengubah kecembungan lensa</strong>.</p>'),
Q(4,6,'Seorang penderita miopi memiliki titik jauh 100 cm. Berapa daya kacamata yang dibutuhkan, dan lensa jenis apa?',jw('PR = 100 cm','P','P = −100 ÷ PR = −100 ÷ 100','<strong>P = −1 dioptri</strong> (lensa cekung)')),

/* ---------------- RUMUS & GLOSARIUM ---------------- */
K(5,'Rumus Sakti','Semua rumus penting dalam satu tabel',W(
 tb(['Topik','Rumus','Keterangan'],[
 ['Periode dan frekuensi','T = t ÷ n &nbsp;·&nbsp; f = n ÷ t &nbsp;·&nbsp; f = 1 ÷ T','T dalam s, f dalam Hz'],
 ['Bandul sederhana','T = 2π√(l ÷ g)','tidak bergantung massa'],
 ['Cepat rambat gelombang','v = λ × f = λ ÷ T','λ dalam m, f dalam Hz'],
 ['Jarak dari bunyi pantul','s = (v × t) ÷ 2','bunyi pergi-pulang'],
 ['Jarak petir','s = v × t','v bunyi ≈ 340 m/s'],
 ['Hukum pemantulan','i = r','sudut diukur dari garis normal'],
 ['Bayangan dua cermin datar','n = (360° ÷ θ) − 1','θ = sudut antar cermin'],
 ['Cermin lengkung','1/f = 1/s + 1/s′ &nbsp;·&nbsp; M = │s′ ÷ s│ &nbsp;·&nbsp; R = 2f','cekung f (+), cembung f (−)'],
 ['Indeks bias','n = c ÷ v &nbsp;·&nbsp; n₁ sin i = n₂ sin r','pengayaan'],
 ['Lensa dan daya lensa','1/f = 1/s + 1/s′ &nbsp;·&nbsp; P = 100 ÷ f (cm)','P dalam dioptri'],
 ['Kacamata','miopi: P = −100 ÷ PR &nbsp;·&nbsp; hipermetropi: P = 4 − 100 ÷ PP','PR dan PP dalam cm'],
 ['Lup','M = 25 ÷ f (tanpa akomodasi) &nbsp;·&nbsp; M = 25 ÷ f + 1','f dalam cm'],
 ['Mikroskop','M = M objektif × M okuler',''],
 ['Teropong bintang','M = f objektif ÷ f okuler &nbsp;·&nbsp; d = f objektif + f okuler','tanpa akomodasi']])+
 co('⚠️ Awas salah kaprah!',ol(['<strong>Satu getaran ≠ A ke B</strong>: satu getaran penuh adalah A → O → B → O → A.','<strong>T dan f saling kebalikan</strong>: jangan menjumlahkan atau menyamakan keduanya.','<strong>Bandul vs pegas</strong>: massa tidak memengaruhi bandul, tetapi memengaruhi pegas.','<strong>Lupa membagi dua</strong> pada soal gema dan sonar: bunyi menempuh jarak pergi-pulang. Dan sebaliknya, jangan membagi dua untuk guntur.','<strong>Satuan tidak seragam</strong>: ubah cm ke m untuk v = λ × f, tetapi pakai cm untuk rumus daya lensa 100 ÷ f.','<strong>Tanda + dan −</strong>: s′ negatif berarti bayangan maya. Yang mengumpulkan sinar bertanda +: lensa cembung dan cermin cekung.','<strong>Tertukar miopi dan hipermetropi</strong>: ingat, miopi = minus = cekung.','<strong>Menganggap bunyi bisa merambat di ruang hampa</strong>: hanya cahaya (gelombang elektromagnetik) yang bisa.','<strong>Menjumlahkan kedalaman</strong> pada sonar dua gema: yang dicari biasanya selisih kedalaman, bukan jumlahnya.']),'r')
)),
K(5,'Glosarium Mini','Istilah kunci dalam bahasa sederhana',W(
 tb(['Istilah','Arti sederhana'],[
 ['Getaran','gerak bolak-balik melalui titik setimbang secara berulang'],['Amplitudo','simpangan terbesar'],['Periode (T)','waktu satu getaran atau satu gelombang'],['Frekuensi (f)','banyak getaran atau gelombang tiap sekon (hertz)'],
 ['Gelombang','getaran yang merambat dan membawa energi'],['Panjang gelombang (λ)','jarak satu gelombang penuh'],['Transversal / longitudinal','arah getar tegak lurus / sejajar arah rambat'],['Rapatan / renggangan','bagian rapat dan renggang pada gelombang longitudinal'],
 ['Resonansi','ikut bergetarnya benda karena frekuensi sama'],['Gema','bunyi pantul yang terdengar terpisah dari bunyi asli'],['Gaung','bunyi pantul yang datang hampir bersamaan dengan bunyi asli'],['Infrasonik / ultrasonik','bunyi di bawah 20 Hz / di atas 20.000 Hz'],
 ['Sonar','alat pengukur jarak atau kedalaman dengan bunyi pantul'],['Saluran Eustachius','saluran yang menyamakan tekanan udara di telinga tengah dengan udara luar'],['Koklea (rumah siput)','bagian telinga dalam yang mengubah getaran menjadi sinyal saraf'],
 ['Pemantulan','cahaya memantul dari permukaan (i = r)'],['Pembiasan','cahaya membelok saat berpindah medium'],['Dispersi','penguraian cahaya putih menjadi warna-warni'],['Bayangan nyata / maya','dapat ditangkap layar / tidak dapat ditangkap layar'],
 ['Titik fokus (F)','titik kumpul (atau sumber semu) sinar sejajar sumbu utama'],['Akomodasi','kemampuan mata mengubah kecembungan lensa'],['Miopi / hipermetropi','rabun jauh (kacamata cekung) / rabun dekat (kacamata cembung)'],['Dioptri (D)','satuan daya lensa; P = 1 ÷ f (dalam meter)']])+
 co('🏁 Siap latihan?','<p>Selamat, kamu sudah menjelajahi <strong>getaran, gelombang, cahaya, dan alat optik</strong>! Sekarang uji kemampuanmu di menu <strong>Latihan</strong>: ada <strong>11 soal beserta pembahasan</strong>. Pada soal hitungan, tentukan dulu <strong>apa yang diketahui</strong>, lalu <strong>apa yang ditanyakan</strong>, baru mengerjakan. Kamu juga bisa memperagakan soal Bank Soal <strong>No. 20 (Getaran)</strong>, <strong>No. 24 (Alat Optik)</strong>, dan <strong>No. 28 (Gelombang Gempa)</strong> di <strong>Latihan Wahana</strong>. Ingat: fisika itu bukan hafalan rumus semata, tetapi memahami <strong>cerita di balik rumus</strong>. Semangat! 💪</p>','g')
))
];})();
