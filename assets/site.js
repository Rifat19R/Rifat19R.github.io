/* Illustration core: tiny SVG vocabulary shared by every toolkit stage diagram.
   All stage diagrams are schematic. Shapes are drawn from analytic functions or seeded
   pseudo-random samples; none represent calculated or measured research data. */
(function(){
'use strict';
const VW=560,VH=300;
const E={Zn:'#7d93b5',O:'#d9604c',C:'#46505e',H:'#f4f6fa',Si:'#c9a46b',Na:'#e2b443',Co:'#4a74b8',Pt:'#a3b2c4',N:'#5577d8',M:'#8aa0bb',Cu:'#c8875a',Ti:'#9aa7b4',Fe:'#c27a4d',X:'#9fb6d3',Ar:'#7fb7c9',S:'#d8c048'};
const NAVY='#1f3a66',STEEL='#5a7eac',PALE='#9fb6d3',TEAL='#13857f',INK='#0e1b31',GREY='#b9c9de',WARN='#c8873a';
const n=v=>Math.round(v*10)/10;
const at=(cls,extra)=>{let a=cls?` class="${cls}"`:'';if(cls&&/\bdraw\b/.test(cls))a+=' pathLength="1"';return a+(extra?' '+extra:'')};
const T=(x,y,s,cls='',extra='')=>`<text x="${n(x)}" y="${n(y)}"${at(cls,extra)}>${s}</text>`;
const TC=(x,y,s,cls='',extra='')=>T(x,y,s,cls,'text-anchor="middle" '+extra);
const TR=(x,y,s,cls='',extra='')=>T(x,y,s,cls,'text-anchor="end" '+extra);
const L=(x1,y1,x2,y2,cls='ax',extra='')=>`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"${at(cls,extra)}/>`;
const P=(pts,cls='ln',extra='')=>`<path d="M${pts.map(p=>n(p[0])+' '+n(p[1])).join('L')}"${at(cls,extra)}/>`;
const D=(d,cls='ln',extra='')=>`<path d="${d}"${at(cls,extra)}/>`;
const C=(x,y,r,fill,extra='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
const R=(x,y,w,h,cls='box',rx=8,extra='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}"${at(cls,extra)}/>`;
const RF=(x,y,w,h,fill,rx=4,extra='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${fill}" ${extra}/>`;
const A=(x1,y1,x2,y2,cls='arw',extra='')=>L(x1,y1,x2,y2,cls,extra);
const G=(inner,extra='')=>`<g ${extra}>${inner}</g>`;
const atom=(x,y,el,r=9,extra='')=>{const c=E[el]||el;return `<g ${extra}><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}" stroke="${el==='H'?'#8b9bb1':'rgba(14,27,49,.35)'}" stroke-width="1"/><circle cx="${n(x-r*.32)}" cy="${n(y-r*.34)}" r="${n(r*.3)}" fill="#fff" opacity=".45"/></g>`};
const bond=(x1,y1,x2,y2,w=3,col='#8a9ab0')=>`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const box=(x,y,w,h,t,s='',cls='box')=>{const dark=cls==='boxn';const ty=s?y+h/2-3:y+h/2+4;return R(x,y,w,h,cls,8)+TC(x+w/2,ty,t,'tit',dark?'style="fill:#fff"':'')+(s?TC(x+w/2,y+h/2+12,s,'lab',dark?'style="fill:#cfe0f5"':''):'')};
const frame=(x,y,w,h,x0,x1,y0,y1)=>({x,y,w,h,X:v=>x+(v-x0)/(x1-x0)*w,Y:v=>y+h-(v-y0)/(y1-y0)*h});
const axes=(F,xl='',yl='')=>L(F.x,F.y,F.x,F.y+F.h)+L(F.x,F.y+F.h,F.x+F.w,F.y+F.h)+(xl?TR(F.x+F.w,F.y+F.h+16,xl,'lab'):'')+(yl?T(F.x-4,F.y-8,yl,'lab'):'');
const fn=(F,g,a,b,k=90)=>{const p=[];for(let i=0;i<=k;i++){const v=a+(b-a)*i/k;p.push([F.X(v),F.Y(g(v))])}return p};
const rng=seed=>{let s=seed%2147483647||1;return()=>{s=s*16807%2147483647;return (s-1)/2147483646}};
const gauss=r=>{const u=Math.max(r(),1e-9),v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const code=(x,y,lines,w=240,lh=17)=>R(x,y,w,lines.length*lh+16,'',8,'fill="#0d1d38"')+lines.map((s,i)=>T(x+12,y+20+i*lh,s,'mono','style="white-space:pre;fill:'+(s.startsWith('#')||s.startsWith('$')?'#8ce3da':'#dbe6f5')+'"')).join('');
const check=(x,y,ok=true)=>ok?C(x,y,8,TEAL)+D(`M${x-3.5} ${y}l2.5 2.6 4.6-5`,'','stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"'):C(x,y,8,WARN)+D(`M${x-3} ${y-3}l6 6M${x+3} ${y-3}l-6 6`,'','stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"');
const defs=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${STEEL}"/></marker><marker id="aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${TEAL}"/></marker><marker id="ahn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${NAVY}"/></marker><radialGradient id="glow"><stop offset="0" stop-color="#13857f" stop-opacity=".45"/><stop offset="1" stop-color="#13857f" stop-opacity="0"/></radialGradient></defs>`;
const svg=(inner,label)=>`<svg class="ill" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${label.replace(/"/g,'&quot;')}" xmlns="http://www.w3.org/2000/svg">${defs}${inner}</svg>`;
window.IL={VW,VH,E,NAVY,STEEL,PALE,TEAL,INK,GREY,WARN,T,TC,TR,L,P,D,C,R,RF,A,G,atom,bond,box,frame,axes,fn,rng,gauss,code,check,svg};
window.ILLUS={};
})();

/* Stage diagrams: Quantum & Atomistic Methods (QE, DFT, ASE, NEB, electronic structure, adsorption). Schematic only. */
(function(){
'use strict';
const {E,NAVY,STEEL,PALE,TEAL,WARN,T,TC,TR,L,P,D,C,R,RF,A,G,atom,bond,box,frame,axes,fn,rng,gauss,code,check}=IL;
const basin=(cx,cy,rx,ry,rot,k=5)=>{let s='';for(let i=k;i>=1;i--)s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx*i/k}" ry="${ry*i/k}" transform="rotate(${rot} ${cx} ${cy})" fill="${i===1?'#cfe0f2':'none'}" stroke="#9fb6d3" stroke-opacity="${.35+.12*(k-i)}" stroke-width="1.2"/>`;return s};
const pes=()=>R(20,24,520,252,'',12,'fill="#f6f9fc" stroke="#dce4ee"')+basin(130,205,105,62,-18)+basin(430,95,100,58,-18)+basin(285,140,34,22,30,2);
const mep=t=>{const x=130+300*t;const y=205-110*t-95*Math.sin(Math.PI*t)*.55+40*Math.sin(Math.PI*t);return [x,y-38*Math.sin(Math.PI*t)]};
const ill={};

/* ---------- Quantum ESPRESSO ---------- */
ill.qe=[
()=>{const O=[70,232],a=[150,0],b=[62,-44],c=[0,-142];const p=(x,y,z)=>[O[0]+x*a[0]+y*b[0]+z*c[0],O[1]+x*a[1]+y*b[1]+z*c[1]];
 const fr=[];[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1],[.5,.5,0],[.5,0,.5],[0,.5,.5],[.5,.5,1],[.5,1,.5],[1,.5,.5]].forEach(q=>fr.push(q));
 const inner=[[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]];const all=fr.concat(inner);
 let s='';const ed=[[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]],[[0,0,0],[0,0,1]],[[1,0,0],[1,1,0]],[[1,0,0],[1,0,1]],[[0,1,0],[1,1,0]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[1,1,0],[1,1,1]],[[1,0,1],[1,1,1]],[[0,1,1],[1,1,1]]];
 ed.forEach(([u,v])=>{const A1=p(...u),B1=p(...v);s+=L(A1[0],A1[1],B1[0],B1[1],'ln3')});
 inner.forEach(q=>all.forEach(r=>{const d=Math.hypot(q[0]-r[0],q[1]-r[1],q[2]-r[2]);if(Math.abs(d-.433)<.01){const A1=p(...q),B1=p(...r);s+=bond(A1[0],A1[1],B1[0],B1[1],3)}}));
 all.slice().sort((u,v)=>v[1]-u[1]).forEach(q=>{const Q=p(...q);s+=atom(Q[0],Q[1],'Si',inner.some(i=>i===q)?9:7.5)});
 s+=A(O[0],O[1]+16,O[0]+150,O[1]+16,'arw')+T(O[0]+70,O[1]+32,'a','eq')+A(O[0]-14,O[1],O[0]-14,O[1]-142,'arw')+T(O[0]-34,O[1]-66,'c','eq')+T(O[0]+178,O[1]-8,'b','eq');
 s+=TC(150,30,'Diamond-type Si · conventional cell','tit');
 s+=code(300,58,['&amp;SYSTEM  ibrav, nat, ntyp','ATOMIC_SPECIES','  Si  28.086  Si.pbe-*.UPF','CELL_PARAMETERS  angstrom','ATOMIC_POSITIONS  crystal','  Si  0.00 0.00 0.00  …','K_POINTS  automatic'],238);
 s+=T(300,232,'Cell, species, positions and PBC','lab')+T(300,248,'define the periodic model.','lab');return s},
()=>{const F=frame(50,48,280,186,0,4,-.6,1.3);const tail=r=>1.55*r*Math.exp(-.85*r);const rc=1.35;const ae=r=>tail(r)+(r<rc?.42*Math.sin(10*r)*Math.pow((rc-r)/rc,1.1)*Math.min(1,r*3):0);
 let s=axes(F,'r (bohr)','radial wavefunction')+L(F.x,F.Y(0),F.x+F.w,F.Y(0),'grid');
 s+=L(F.X(rc),F.y,F.X(rc),F.y+F.h,'ln3 dash')+T(F.X(rc)+4,F.y+10,'r<tspan baseline-shift="sub" font-size="9">c</tspan>','eq');
 s+=P(fn(F,ae,0,4,220),'ln draw')+P(fn(F,tail,0,4),'ln2 draw');
 s+=T(F.X(.18),F.Y(1.08),'ψ_AE: nodes in the core','lab','style="fill:#1f3a66"')+T(F.X(1.75),F.Y(.78),'ψ_PS: smooth, nodeless','lab','style="fill:#13857f"');
 s+=T(F.X(2.3),F.Y(-.32),'identical beyond r_c','lab');
 s+=R(352,56,186,174,'box',12)+T(368,80,'Pseudopotential set','tit');
 [['Si','Si → PBE · UPF'],['O','O → PBE · UPF'],['H','H → PBE · UPF']].forEach((q,i)=>{s+=atom(380,108+i*34,q[0],10)+T(398,112+i*34,q[1],'mono')});
 s+=T(368,212,'One XC functional for all species','lab');return s},
()=>{const F=frame(50,44,250,180,20,90,0,1);const e=x=>.08+.9*Math.exp(-(x-20)/11);let s=axes(F,'ecutwfc (Ry)','E_total − E_ref');
 s+=RF(F.x,F.Y(.115),F.w,F.Y(.045)-F.Y(.115),'rgba(19,133,127,.12)',0)+T(F.x+F.w-4,F.Y(.115)-4,'tolerance','lab','text-anchor="end"');
 s+=P(fn(F,e,20,90),'ln draw');[25,30,35,40,45,50,60,70,80,90].forEach(x=>s+=C(F.X(x),F.Y(e(x)),3.5,NAVY));
 s+=C(F.X(60),F.Y(e(60)),7,'none','stroke="#13857f" stroke-width="2"')+T(F.X(60)-6,F.Y(e(60))-14,'converged choice','lab','style="fill:#13857f"');
 s+=T(336,50,'k-point mesh (Monkhorst–Pack)','tit');const n=6;for(let i=0;i<n;i++)for(let j=0;j<n;j++)s+=C(352+i*28+14,70+j*28+14,3.6,i===0&&j===0?TEAL:STEEL);
 s+=R(352,70,168,168,'',4,'fill="none" stroke="#9fb6d3" stroke-dasharray="4 3"')+T(352,258,'Increase N×N×N until energy','lab')+T(352,272,'and forces stop changing','lab');return s},
()=>{const F=frame(56,40,300,196,1,14,-10,0);const r=rng(7);const v=[];let y=-1.2;for(let i=1;i<=14;i++){y-=.42+.25*r()-(i===4?-.5:0);v.push([i,y])}
 let s=axes(F,'SCF iteration','log₁₀ estimated accuracy');for(let k=-8;k<=-1;k+=2)s+=L(F.x,F.Y(k),F.x+F.w,F.Y(k),'grid')+TR(F.x-6,F.Y(k)+4,k,'lab');
 s+=L(F.x,F.Y(-7),F.x+F.w,F.Y(-7),'ln2 dash')+T(F.x+F.w-120,F.Y(-7)-6,'conv_thr','mono','style="fill:#13857f"');
 s+=P(v.map(q=>[F.X(q[0]),F.Y(q[1])]),'ln draw');v.forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),3.5,q[1]<-7?TEAL:NAVY));
 s+=code(372,56,['iteration #  n','total energy  = …','estimated scf','  accuracy   &lt; …','…','convergence has','  been achieved'],166);return s},
()=>{let s=TC(140,30,'Ionic relaxation (BFGS)','tit');const pts=[[60,120],[110,96],[160,126],[208,100]];
 pts.forEach((q,i)=>{if(i<3)s+=bond(q[0],q[1],pts[i+1][0],pts[i+1][1],3)});pts.forEach((q,i)=>{s+=atom(q[0],q[1],'Si',11);s+=A(q[0],q[1],q[0]+[18,-12,16,-20][i],q[1]+[14,20,-16,12][i],'arwt')});
 const F=frame(52,168,190,90,0,8,0,1);s+=axes(F,'BFGS step','E');s+=P(fn(F,x=>.1+.85*Math.exp(-x/1.7),0,8),'ln draw');
 s+=L(268,40,268,268,'grid');s+=TC(410,30,'Properties on relaxed geometry','tit');
 const B=frame(300,52,226,186,0,3,-3,3);s+=axes(B,'','E − E_F');s+=L(B.x,B.Y(0),B.x+B.w,B.Y(0),'ln3 dash');
 [[-2.2,.9],[-1.2,.6],[1.1,.7],[2,1]].forEach(([c,a],i)=>{s+=P(fn(B,k=>c+a*Math.cos(k*Math.PI/1.5+i)*(i<2?-1:1)*.8,0,3),i<2?'ln':'ln2')});
 ['Γ','X','W','Γ'].forEach((k,i)=>{s+=L(B.X(i),B.y,B.X(i),B.y+B.h,'grid')+TC(B.X(i),B.y+B.h+16,k,'lab')});return s},
()=>{let s=TC(150,30,'Before results are used','tit');const rows=['JOB DONE reached; no early stop','SCF converged at every ionic step','Residual forces below forc_conv_thr','Stress near target (variable cell)','Same pseudopotentials & cutoffs for references'];
 rows.forEach((t,i)=>{s+=R(30,48+i*42,262,34,'box',8)+check(50,65+i*42)+T(66,69+i*42,t,'lab','style="fill:#0e1b31;font-size:12px"')});
 const F=frame(330,60,200,170,0,8,0,1);s+=axes(F,'atom index','|F| (eV/Å)');s+=L(F.x,F.Y(.25),F.x+F.w,F.Y(.25),'ln2 dash')+T(F.x+F.w-4,F.Y(.25)-6,'threshold','lab','text-anchor="end" style="fill:#13857f"');
 [.12,.08,.18,.05,.14,.2,.1].forEach((v,i)=>s+=RF(F.X(i+.6),F.Y(v),16,F.Y(0)-F.Y(v),i===5?STEEL:NAVY,2));s+=TC(430,268,'All residual forces under threshold','lab');return s}
];

/* ---------- DFT ---------- */
ill.dft=[
()=>{let s=C(170,150,105,'url(#glow)')+`<ellipse cx="170" cy="150" rx="120" ry="70" fill="none" stroke="#9fb6d3" stroke-dasharray="4 4"/>`;
 s+=atom(125,150,'O',22)+atom(215,150,'O',22)+L(147,150,193,150,'','stroke="#5a6b83" stroke-width="3"')+L(147,144,193,144,'','stroke="#5a6b83" stroke-width="2"');
 s+=T(112,190,'Z = 8','lab')+T(202,190,'Z = 8','lab');s+=T(148,92,'↑','tit','style="font-size:20px;fill:#13857f"')+T(178,92,'↑','tit','style="font-size:20px;fill:#13857f"')+TC(170,74,'2 unpaired electrons','lab');
 s+=R(320,48,218,204,'box',12)+T(338,74,'Physical system','tit');[['Composition','O₂ (2 nuclei)'],['Geometry','R_I fixed (Born–Oppenheimer)'],['Charge','q = 0 → N = 16'],['Spin','triplet, 2S+1 = 3']].forEach((q,i)=>{s+=T(338,104+i*38,q[0],'lab')+T(338,120+i*38,q[1],'tit','style="font-size:12px"')});
 s+=TC(170,268,'N = Σ Z_I − q','eq');return s},
()=>{let s=L(110,262,110,40,'','stroke="#1f3a66" stroke-width="4"')+L(190,262,190,40,'','stroke="#1f3a66" stroke-width="4"');
 const r=[['LDA','ρ(r)'],['GGA','+ ∇ρ'],['meta-GGA','+ τ (kinetic density)'],['Hybrid','+ exact exchange'],['Double hybrid','+ unoccupied orbitals']];
 r.forEach((q,i)=>{const y=232-i*44;s+=L(110,y,190,y,'','stroke="'+(i===1?TEAL:'#5a7eac')+'" stroke-width="'+(i===1?6:4)+'"')+T(208,y+4,q[0],'tit')+T(316,y+4,q[1],'lab')});
 s+=T(208,232-44+18,'e.g. PBE — common for materials','lab','style="fill:#13857f"');s+=TC(150,30,'“Heaven”: chemical accuracy','lab')+TC(150,284,'Hartree world','lab');
 s+=A(490,240,490,60,'arw')+T(498,150,'cost','lab','transform="rotate(90 498 150)"');s+=T(330,272,'Higher rung ≠ guaranteed accuracy','lab');return s},
()=>{const F=frame(40,60,480,170,0,10,0,1.2);const at=[2.5,5,7.5],w=[.55,.62,.5],h=[1,.75,.9];const g=(x,i)=>h[i]*Math.exp(-((x-at[i])**2)/(2*w[i]*w[i]));
 let s=axes(F,'position along a line through the nuclei','ρ');at.forEach((_,i)=>s+=P(fn(F,x=>g(x,i),0,10,120),'ln3 dash'));
 const sum=x=>g(x,0)+g(x,1)+g(x,2);s+=`<path d="M${fn(F,sum,0,10,160).map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}L${F.X(10)} ${F.Y(0)}L${F.X(0)} ${F.Y(0)}z" fill="rgba(19,133,127,.12)"/>`+P(fn(F,sum,0,10,160),'ln2 draw');
 ['C','O','C'].forEach((e,i)=>s+=atom(F.X(at[i]),F.Y(0)+0,e==='O'?'O':'Si',8));s+=TC(280,36,'ρ⁽⁰⁾(r) = Σ_I ρ_I^atom(|r − R_I|)','eq')+T(380,96,'superposition of','lab')+T(380,110,'atomic densities','lab');return s},
()=>{const F=frame(40,60,330,200,-5,5,-6,1.5);const v=x=>-5.2*Math.exp(-((x+1.4)**2)/1.6)-5.2*Math.exp(-((x-1.4)**2)/1.6)+.2;
 let s=TC(280,32,'[ −½∇² + v_eff(r) ] ψ_i(r) = ε_i ψ_i(r)','eq');s+=P(fn(F,v,-5,5,160),'ln draw');
 const lv=[-3.9,-2.7,-1.2,-.3];lv.forEach((e,i)=>{const occ=i<2;s+=L(F.X(-3.2),F.Y(e),F.X(3.2),F.Y(e),'','stroke="'+(occ?NAVY:PALE)+'" stroke-width="2"')+T(F.X(3.4),F.Y(e)+4,'ε'+(i+1),'eq','style="font-size:13px"');if(occ)s+=T(F.X(-.5),F.Y(e)-3,'↑↓','tit','style="fill:#13857f"')});
 s+=P(fn(F,x=>-3.9+.9*Math.exp(-((x+1.4)**2)/1.2)+.9*Math.exp(-((x-1.4)**2)/1.2),-4,4),'ln2 dash');
 s+=L(F.X(-4.6),F.Y(-2),F.X(4.6),F.Y(-2),'ln3 dash')+T(F.X(-4.6),F.Y(-2)-5,'E_F','lab');
 s+=R(392,80,148,140,'box',12)+T(406,104,'Outputs','tit')+T(406,128,'orbitals ψ_i','lab')+T(406,148,'eigenvalues ε_i','lab')+T(406,168,'occupations f_i','lab')+T(406,196,'ρ = Σ f_i |ψ_i|²','eq','style="font-size:13px"');return s},
()=>{const cx=200,cy=150;let s=`<circle cx="${cx}" cy="${cy}" r="92" fill="none" stroke="#9fb6d3" stroke-width="2" class="flow"/>`;
 s+=box(140,26,120,38,'ρ_in(r)','input density','boxt')+box(300,130,140,40,'v_eff[ρ]','v_ext + v_H + v_xc')+box(140,236,120,38,'solve KS','→ ψ_i, ε_i')+box(-4+30,130,120,40,'ρ_out','Σ f_i|ψ_i|²');
 s+=A(262,52,318,126,'arwt')+A(318,174,262,236,'arwt')+A(140,256,96,174,'arwt')+A(92,128,138,64,'arwt');
 s+=TC(cx,cy-6,'converged?','tit')+TC(cx,cy+12,'|ρ_out − ρ_in| &lt; tol','lab');
 s+=R(450,60,100,180,'box',12)+T(460,84,'Mixing','tit')+T(460,112,'ρ_in⁽ⁿ⁺¹⁾ =','eq','style="font-size:12px"')+T(460,132,'(1−α)ρ_in⁽ⁿ⁾','eq','style="font-size:12px"')+T(460,152,'+ α ρ_out⁽ⁿ⁾','eq','style="font-size:12px"')+T(460,186,'α: damping','lab')+T(460,202,'(e.g. Broyden,','lab')+T(460,216,'Pulay)','lab');return s},
()=>{const F=frame(60,50,320,190,0,6,0,1);const v=[.62,.74,.69,.71,.78];const nm=['LDA','PBE','PBEsol','SCAN','HSE'];
 let s=axes(F,'','computed observable (arb.)');s+=RF(F.x,F.Y(.75),F.w,F.Y(.67)-F.Y(.75),'rgba(19,133,127,.14)',0)+T(F.x+F.w+6,F.Y(.71)+4,'reference','lab','style="fill:#13857f"');
 v.forEach((y,i)=>{s+=RF(F.X(i+.6),F.Y(y),34,F.Y(0)-F.Y(y),i===1?STEEL:NAVY,3)+TC(F.X(i+.6)+17,F.y+F.h+16,nm[i],'lab')});
 s+=R(410,70,130,150,'box',12)+T(422,94,'Verify','tit')+T(422,118,'functional spread','lab')+T(422,136,'cutoff / k-mesh','lab')+T(422,154,'spin state','lab')+T(422,172,'reference choice','lab')+T(422,200,'Illustrative values','lab','style="fill:#c8873a"');return s}
];

/* ---------- ASE ---------- */
ill.ase=[
()=>{let s=code(24,46,['from ase import Atoms','water = Atoms("H2O",','  positions=[(0, 0, 0),','    (0.757, 0.586, 0),','    (-0.757, 0.586, 0)],','  cell=[8, 8, 8], pbc=False)'],268);
 s+=R(330,56,190,190,'',6,'fill="none" stroke="#9fb6d3" stroke-dasharray="5 4"');s+=bond(425,160,467,130,4)+bond(425,160,383,130,4)+atom(425,160,'O',17)+atom(467,130,'H',11)+atom(383,130,'H',11);
 s+=T(334,268,'cell 8 Å · pbc = False','lab')+T(446,186,'0.96 Å','lab')+T(36,200,'Positions in Å; cell and periodicity','lab')+T(36,216,'are stored on the same Atoms object.','lab');return s},
()=>{let s=box(30,120,110,56,'Atoms','positions, cell','boxt');s+=A(142,148,196,148,'arwt')+T(146,138,'atoms.calc =','mono');
 ['EMT (test)','Espresso (DFT)','MACE (MLIP)','CHGNet (MLIP)'].forEach((t,i)=>s+=box(200,46+i*54,130,42,t,'',i===2?'boxn':'box'));
 s+=A(334,170,388,170,'arw')+[['energy','eV'],['forces','eV/Å'],['stress','eV/Å³']].map((q,i)=>box(392,92+i*56,140,44,q[0],q[1])).join('');
 s+=TC(265,284,'Same interface; units and supported properties checked','lab');return s},
()=>{const pts=[[150,150,'C'],[210,120,'C'],[270,150,'C'],[210,190,'O'],[150,96,'H']];let s='';
 [[0,1],[1,2],[1,3],[0,4]].forEach(([a,b])=>s+=bond(pts[a][0],pts[a][1],pts[b][0],pts[b][1],4));
 const fv=[[-26,18],[6,-30],[30,10],[-8,34],[-14,-22]];pts.forEach((q,i)=>s+=atom(q[0],q[1],q[2],q[2]==='H'?9:13)+A(q[0],q[1],q[0]+fv[i][0],q[1]+fv[i][1],'arwt'));
 s+=TC(200,262,'Initial forces before any update','lab');s+=code(318,70,['E = atoms.get_potential_energy()','F = atoms.get_forces()','fmax = (F**2).sum(1).max()**.5','# stress only if periodic','# and supported'],226);return s},
()=>{let s=TC(140,28,'Optimizer → local minimum','tit')+TC(420,28,'Dynamics → sampling','tit');
 s+=G(basin(140,160,115,80,-15,6))+G(basin(420,160,115,80,-15,6));
 const op=[[48,90],[104,190],[122,138],[134,168],[139,157],[140,160]];s+=P(op,'ln draw');op.forEach(q=>s+=C(q[0],q[1],3.6,NAVY));
 const r=rng(11);const md=[];let x=420,y=160,vx=30,vy=-14;for(let i=0;i<60;i++){vx+=-(x-420)*.09+gauss(r)*2;vy+=-(y-160)*.15+gauss(r)*2;vx*=.96;vy*=.96;x+=vx*.25;y+=vy*.25;md.push([x,y])}s+=P(md,'ln2 draw');
 s+=TC(140,268,'BFGS / FIRE · stop at fmax','lab')+TC(420,268,'Velocity Verlet / Langevin · Δt, T','lab');return s},
()=>{let s='';for(let k=0;k<5;k++){const x=24+k*86;s+=R(x,60,76,96,'box',8)+T(x+8,76,'step '+k*10,'mono');const d=8*(4-k)/4;s+=bond(x+24,120-d,x+52,112+d,3)+atom(x+24,120-d,'C',9)+atom(x+52,112+d,'O',9)}
 s+=A(450,108,488,108,'arwt')+R(490,74,56,68,'boxt',8)+TC(518,104,'opt','tit')+TC(518,120,'.traj','mono');
 s+=code(24,178,['      Step     Time      Energy      fmax','BFGS:    0  12:01:00   -14.02     1.84','BFGS:   10  12:01:04   -14.71     0.21','BFGS:   20  12:01:08   -14.75     0.04'],452);s+=T(24,284,'Illustrative log layout','lab');return s},
()=>{const F=frame(56,46,270,190,0,40,-2.2,.6);let s=axes(F,'optimizer step','log₁₀ fmax');s+=L(F.x,F.Y(-1.3),F.x+F.w,F.Y(-1.3),'ln2 dash')+T(F.x+6,F.Y(-1.3)-6,'fmax = 0.05 eV/Å','lab','style="fill:#13857f"');
 const r=rng(3);s+=P(fn(F,x=>.4-2.3*(1-Math.exp(-x/12))+.1*Math.sin(x*1.3)*Math.exp(-x/15),0,34,70),'ln draw');s+=C(F.X(34),F.Y(-1.62),6,'none','stroke="#13857f" stroke-width="2"');
 s+=box(360,56,170,40,'ase.io.write()','','boxn');['.xyz','.extxyz','.cif','POSCAR'].forEach((t,i)=>s+=R(360+(i%2)*88,116+Math.floor(i/2)*48,82,36,'box',8)+TC(401+(i%2)*88,139+Math.floor(i/2)*48,t,'mono'));
 s+=T(360,236,'Check geometry, convergence','lab')+T(360,252,'and record calculator + versions','lab');return s}
];

/* ---------- NEB / CI-NEB ---------- */
const surfRow=(x0,y0,ad,lab)=>{let s='';for(let i=0;i<5;i++)s+=atom(x0+i*36,y0,'Pt',17);s+=atom(x0+18+ad*36,y0-32,'O',14);[1,2,3,4,5].forEach((k,i)=>s+=TC(x0+i*36,y0+4,k,'lab','style="font-size:11px;fill:#0e1b31;font-weight:700"'));s+=TC(x0+18+ad*36,y0-28,'6','lab','style="font-size:11px;fill:#fff;font-weight:700"');return s+TC(x0+72,y0+42,lab,'tit')};
ill.neb=[
()=>{let s=surfRow(28,150,0,'Initial state (IS)')+surfRow(388,150,3,'Final state (FS)');s+=check(84,226)+T(96,230,'|F| &lt; fmax','lab')+check(444,226)+T(456,230,'|F| &lt; fmax','lab');
 s+=box(222,64,116,50,'same','cell · calc · order','boxt');s+=TC(280,264,'Identical atom indices 1–6 in both endpoints','lab');return s},
()=>{let s=pes();const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([130+300*t,205-110*t])}s+=P(pts,'ln3 dash');pts.forEach((q,i)=>s+=C(q[0],q[1],i%8===0?8:6,i%8===0?NAVY:STEEL));
 s+=T(108,236,'IS','tit')+T(440,78,'FS','tit')+T(36,46,'Linear or IDPP interpolation of N images','lab')+T(330,262,'check: no atom clashes','lab');return s},
()=>{let s=pes();const P0=[[210,182],[262,142],[322,122]];s+=D('M150 205 Q 262 132 430 95','ln3 dash');P0.forEach(q=>s+=C(q[0],q[1],7,STEEL));
 const [x,y]=P0[1];s+=A(x,y,x+64,y-36,'arwt')+T(x+70,y-40,'τ̂ (tangent)','lab','style="fill:#13857f"');
 s+=A(x,y,x+18,y+60,'arw')+T(x+22,y+70,'−∇V','eq','style="font-size:13px"')+A(x,y,x+40,y+48,'arw','style="stroke:#1f3a66"')+T(x+44,y+42,'F⊥','eq','style="font-size:13px"');
 s+=A(x,y,x-34,y+19,'arwt')+T(x-82,y+36,'F_s∥','eq','style="font-size:13px"');
 s+=TC(280,282,'F_i = F⊥ (true force) + F_s∥ (spring force along τ̂)','eq','style="font-size:14px"');return s},
()=>{let s=pes();const st=[];for(let i=0;i<=8;i++){const t=i/8;st.push([130+300*t,205-110*t])}s+=P(st,'ln3 dash');
 const cv=[];for(let i=0;i<=8;i++){const t=i/8;const x=(1-t)*(1-t)*130+2*(1-t)*t*262+t*t*430;const y=(1-t)*(1-t)*205+2*(1-t)*t*118+t*t*95;cv.push([x,y])}
 st.forEach((q,i)=>{if(i>0&&i<8)s+=C(q[0],q[1],4,PALE)+A(q[0],q[1],cv[i][0],cv[i][1],'arw','style="stroke-opacity:.5"')});s+=P(cv,'ln2 draw');cv.forEach((q,i)=>s+=C(q[0],q[1],6,i%8===0?NAVY:TEAL));
 s+=T(36,46,'Perpendicular forces relax the band onto the minimum-energy path','lab');return s},
()=>{const F=frame(60,56,400,180,0,1,0,1);const e=t=>.72*Math.sin(Math.PI*t)**2+.18*t;let s=axes(F,'reaction coordinate','E');s+=P(fn(F,e,0,1),'ln3');
 [0,.14,.29,.43,.57,.71,.86,1].forEach((t,i)=>s+=C(F.X(t),F.Y(e(t)),5.5,i===4?WARN:NAVY));const tm=.476;s+=A(F.X(.57),F.Y(e(.57))-2,F.X(tm)+4,F.Y(e(tm))+4,'arw','style="stroke:#c8873a"')+C(F.X(tm),F.Y(e(tm)),7,'none','stroke="#c8873a" stroke-width="2" class="pulse"');
 s+=T(F.X(.6),F.Y(e(tm))-10,'climbing image','lab','style="fill:#c8873a"');s+=TC(280,284,'F_CI = −∇V + 2(∇V·τ̂)τ̂   (no spring force)','eq','style="font-size:13px"');return s},
()=>{const F=frame(50,46,320,196,0,1,0,1);const e=t=>.72*Math.sin(Math.PI*t)**2+.18*t;const tm=.476;let s=axes(F,'reaction coordinate','E');s+=P(fn(F,e,0,1),'ln draw');
 s+=L(F.X(0),F.Y(e(tm)),F.X(1),F.Y(e(tm)),'grid')+A(F.X(.06),F.Y(0),F.X(.06),F.Y(e(tm)),'arw')+T(F.X(.08),F.Y(.4),'ΔE‡ fwd','lab')+A(F.X(.94),F.Y(.18),F.X(.94),F.Y(e(tm)),'arw')+TR(F.X(.92),F.Y(.45),'ΔE‡ rev','lab');
 s+=TC(F.X(0),F.y+F.h+16,'IS','tit')+TC(F.X(tm),F.Y(e(tm))-8,'TS candidate','lab')+TC(F.X(1),F.y+F.h+16,'FS','tit');
 s+=R(392,56,148,182,'box',12)+T(404,78,'Saddle check','tit');const fq=[.9,.75,.6,.45,.35,-.4];fq.forEach((v,i)=>s+=RF(410+i*20,170-(v>0?v*70:0),12,Math.abs(v)*70,v<0?WARN:STEEL,2));
 s+=L(404,170,532,170,'ax')+T(404,226,'one imaginary mode','lab','style="fill:#c8873a"');return s}
];

/* ---------- Electronic structure ---------- */
ill.es=[
()=>{const lat=(x0,af,t)=>{let s=TC(x0+90,40,t,'tit');s+=R(x0,56,180,180,'',6,'fill="none" stroke="#9fb6d3" stroke-dasharray="4 3"');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=x0+22+i*45,y=78+j*45,m=(i+j)%2===0;s+=atom(x,y,m?'Fe':'O',m?12:9);if(m){const up=!af||((i/2+j/2)%2===0);s+=A(x,y+(up?8:-8),x,y+(up?-20:20),'arwt')}}return s};
 return lat(40,false,'Ferromagnetic')+lat(330,true,'Antiferromagnetic')+TC(280,272,'Compare orderings; keep cell and symmetry consistent','lab')},
()=>{let s=R(40,40,300,220,'',8,'fill="#f6f9fc" stroke="#9fb6d3"');const at=[[110,110],[270,110],[110,200],[270,200],[190,155]];
 at.forEach((q,i)=>{for(let k=6;k>=1;k--)s+=C(q[0],q[1],k*(i===4?6:7.5),i===4?'rgba(31,58,102,.10)':'rgba(19,133,127,.10)')});
 at.slice(0,4).forEach(q=>s+=`<line x1="${q[0]}" y1="${q[1]}" x2="190" y2="155" stroke="rgba(19,133,127,.35)" stroke-width="10" stroke-linecap="round"/>`);
 at.forEach((q,i)=>s+=C(q[0],q[1],4,i===4?NAVY:TEAL));s+=TC(190,282,'ρ(r) slice: bonding charge between nuclei','lab');
 s+=R(372,70,164,150,'box',12)+T(386,94,'SCF settings','tit')+T(386,120,'plane-wave cutoff','lab')+T(386,140,'k-point mesh','lab')+T(386,160,'smearing / occupations','lab')+T(386,186,'→ converged ρ, V_eff','lab','style="fill:#13857f"');return s},
()=>{const cx=160,cy=150,h=100;let s=R(cx-h,cy-h,2*h,2*h,'',4,'fill="#f6f9fc" stroke="#5a7eac" stroke-width="1.5"');for(let i=0;i<9;i++)for(let j=0;j<9;j++)s+=C(cx-h+12+i*22,cy-h+12+j*22,2.2,'#9fb6d3');
 s+=P([[cx,cy],[cx+h,cy],[cx+h,cy-h],[cx,cy]],'ln2 draw','style="stroke-width:3"');[[cx,cy,'Γ'],[cx+h,cy,'X'],[cx+h,cy-h,'M']].forEach(q=>s+=C(q[0],q[1],5,NAVY)+T(q[0]+8,q[1]+16,q[2],'eq'));
 s+=R(310,60,226,74,'boxt',12)+T(324,84,'Band structure','tit')+T(324,104,'high-symmetry path Γ → X → M → Γ','lab')+T(324,120,'(teal line)','lab');
 s+=R(310,150,226,74,'box',12)+T(324,174,'Density of states','tit')+T(324,194,'dense uniform k-mesh','lab')+T(324,210,'(grey grid)','lab');return s},
()=>{const F=frame(60,40,380,210,0,3,-4,4);let s=axes(F,'k along path','ε_n(k) − E_F');s+=L(F.x,F.Y(0),F.x+F.w,F.Y(0),'ln3 dash')+T(F.x+F.w+6,F.Y(0)+4,'E_F','lab');
 const bands=[k=>-3+.8*Math.cos(k*2.1),k=>-1.6-.7*Math.cos(k*1.7),k=>1.2+.9*Math.cos(k*1.5+.4),k=>2.6-.6*Math.cos(k*2)];
 bands.forEach(b=>{for(let i=0;i<=15;i++){const k=i*3/15,e=b(k);s+=C(F.X(k),F.Y(e),3.6,e<0?NAVY:'#fff','stroke="'+(e<0?NAVY:STEEL)+'" stroke-width="1.5"')}});
 s+=T(456,110,'○ empty','lab')+T(456,130,'● occupied','lab');s+=TC(250,282,'Discrete eigenvalues at sampled k-points (NSCF on fixed V_eff)','lab');return s},
()=>{const F=frame(50,40,300,210,0,3,-4,4);let s=axes(F,'','E − E_F (eV)');s+=L(F.x,F.Y(0),F.x+F.w+170,F.Y(0),'ln3 dash');
 [k=>-3+.8*Math.cos(k*2.1),k=>-1.6-.7*Math.cos(k*1.7),k=>1.2+.9*Math.cos(k*1.5+.4),k=>2.6-.6*Math.cos(k*2)].forEach((b,i)=>s+=P(fn(F,b,0,3),i<2?'ln draw':'ln2 draw'));
 ['Γ','X','M','Γ'].forEach((k,i)=>s+=L(F.X(i),F.y,F.X(i),F.y+F.h,'grid')+TC(F.X(i),F.y+F.h+16,k,'lab'));
 const Dn=frame(366,40,150,210,0,1,-4,4);s+=L(Dn.x,Dn.y,Dn.x,Dn.y+Dn.h,'ax');const g=(e,c,w)=>Math.exp(-((e-c)**2)/(2*w*w));
 const layers=[['d',e=>.55*(g(e,-2.6,.5)+g(e,1.6,.5)),'#1f3a66'],['p',e=>.35*(g(e,-1.4,.6)+g(e,2.4,.5)),'#5a7eac'],['s',e=>.2*(g(e,-3.2,.4)+g(e,3,.4)),'#13857f']];
 let base=e=>0;layers.forEach(([nm,f,c])=>{const b0=base;const top=e=>b0(e)+f(e);const pts=[];for(let i=0;i<=80;i++){const e=-4+8*i/80;pts.push([Dn.X(top(e)),Dn.Y(e)])}for(let i=80;i>=0;i--){const e=-4+8*i/80;pts.push([Dn.X(b0(e)),Dn.Y(e)])}s+=`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}z" fill="${c}" fill-opacity=".8"/>`;base=top});
 s+=T(470,70,'■ d','lab','style="fill:#1f3a66"')+T(470,88,'■ p','lab','style="fill:#5a7eac"')+T(470,106,'■ s','lab','style="fill:#13857f"')+TC(441,268,'projected DOS','lab');return s},
()=>{const F=frame(60,40,300,220,-4,4,-1,1);let s=L(F.X(0),F.y,F.X(0),F.y+F.h,'ax')+L(F.x,F.Y(0),F.x+F.w,F.Y(0),'ax');const g=(e,c,w)=>Math.exp(-((e-c)**2)/(2*w*w));
 const up=e=>e<-.6?.8*(g(e,-2,.8)):e>.6?.7*g(e,2,.8):0;const dn=e=>e<-.9?-.7*g(e,-2.3,.8):e>.9?-.8*g(e,1.8,.8):0;
 s+=P(fn(F,up,-4,4,160),'ln draw')+P(fn(F,dn,-4,4,160),'ln2 draw');s+=T(F.x+4,F.y+12,'spin ↑','lab')+T(F.x+4,F.y+F.h-6,'spin ↓','lab','style="fill:#13857f"');
 s+=A(F.X(-.6),F.Y(.62),F.X(.6),F.Y(.62),'arw')+A(F.X(.6),F.Y(.62),F.X(-.6),F.Y(.62),'arw')+TC(F.X(0),F.Y(.62)-8,'PBE gap','lab');s+=A(F.X(-1.3),F.Y(-.9),F.X(1.3),F.Y(-.9),'arw','style="stroke:#c8873a"')+A(F.X(1.3),F.Y(-.9),F.X(-1.3),F.Y(-.9),'arw','style="stroke:#c8873a"')+TC(F.X(0),F.Y(-.9)+16,'larger hybrid / experimental gap','lab','style="fill:#9a6220"');
 s+=R(384,64,156,170,'box',12)+T(396,88,'Interpret critically','tit')+T(396,112,'semi-local XC tends to','lab')+T(396,128,'underestimate gaps','lab')+T(396,152,'check spin & orbital','lab')+T(396,168,'character before claims','lab')+T(396,206,'Schematic DOS','lab','style="fill:#c8873a"');return s}
];

/* ---------- Adsorption modeling ---------- */
const slabSide=(x0,y0,cols,layers,r=11,fix=2)=>{let s='';for(let l=0;l<layers;l++)for(let i=0;i<cols;i++){const x=x0+i*2*r+(l%2?r:0),y=y0-l*r*1.7;s+=atom(x,y,'Pt',r,l<fix?'opacity=".6"':'')}return s};
ill.ads=[
()=>{let s=R(60,40,264,236,'',6,'fill="none" stroke="#9fb6d3" stroke-dasharray="5 4"');s+=slabSide(82,250,11,4,11);
 s+=`<rect x="64" y="220" width="256" height="42" fill="url(#hatch)" opacity=".5"/>`.replace('url(#hatch)','rgba(90,126,172,.15)');s+=T(332,246,'fixed (bulk-like)','lab')+T(332,212,'relaxed','lab');
 s+=A(340,190,340,46,'arw')+A(340,46,340,190,'arw')+T(350,124,'vacuum ≥ 15 Å','lab');s+=TC(190,30,'(111) slab · periodic in-plane','tit');
 s+=R(420,70,120,140,'box',12)+T(432,94,'Converge','tit')+T(432,118,'layers','lab')+T(432,136,'vacuum','lab')+T(432,154,'k-mesh','lab')+T(432,180,'surface energy','lab');return s},
()=>{const pane=(x,t,inner)=>R(x,50,160,170,'box',12)+inner+TC(x+80,244,t,'eq');let s='';
 s+=pane(20,'E_slab',slabSide(40,190,6,3,11));s+=pane(200,'E_mol',R(225,80,110,110,'',4,'fill="none" stroke="#9fb6d3" stroke-dasharray="4 3"')+bond(266,135,294,135,4)+atom(266,135,'C',12)+atom(294,135,'O',12));
 s+=pane(380,'E_slab+mol',slabSide(400,190,6,3,11)+bond(455,140,455,116,4)+atom(455,140,'C',11)+atom(455,116,'O',11));s+=TC(280,282,'Identical functional, cutoff, k-sampling (Γ for molecule) and spin treatment','lab');return s},
()=>{let s='';const r=17;const sx=r*2,sy=r*Math.sqrt(3);for(let j=0;j<6;j++)for(let i=0;i<9;i++){const x=70+i*sx+(j%2)*r,y=50+j*sy;s+=C(x+r,y+sy*2/3,r*.82,'#7f93ab')}
 for(let j=0;j<6;j++)for(let i=0;i<9;i++){const x=70+i*sx+(j%2)*r,y=50+j*sy;s+=C(x,y,r*.95,'#d5deea','stroke="#9fb6d3"')}
 const mk=(x,y,t,c,lx,ly)=>C(x,y,6,c,'stroke="#fff" stroke-width="2" class="pulse"')+L(x,y,lx,ly,'','stroke="'+c+'" stroke-width="1.5"')+R(lx-30,ly-11,60,20,'',6,'fill="#fff" stroke="'+c+'"')+TC(lx,ly+4,t,'tit','style="font-size:11px"');const x0=70+3*sx,y0=50+2*sy;
 s+=mk(x0,y0,'top',NAVY,x0-40,y0-58)+mk(x0+r,y0,'bridge',TEAL,x0+40,y0-70)+mk(x0+r*3,y0+sy/3,'fcc',WARN,x0+130,y0-56)+mk(x0+r*4,y0+sy*2/3,'hcp','#3b6090',x0+150,y0+40);
 s+=R(412,200,134,80,'box',10)+T(422,222,'top layer','lab')+C(526,218,6,'#d5deea','stroke="#9fb6d3"')+T(422,244,'2nd layer','lab')+C(526,240,6,'#7f93ab')+T(422,266,'Top view, fcc(111)','lab');return s},
()=>{const F=frame(60,46,300,200,0,30,-1.9,0);let s=axes(F,'relaxation step','E_ads (eV, schematic)');
 const fs=[['top',-.85,NAVY],['bridge→fcc',-1.45,TEAL],['fcc',-1.5,WARN],['hcp',-1.32,STEEL]];fs.forEach(([nm,e,c],i)=>{const g=x=>i===1?(x<12?-.2-1.05*(1-Math.exp(-x/4)):-1.25+(e+1.25)*(1-Math.exp(-(x-12)/3))):-.2+(e+.2)*(1-Math.exp(-x/(4+i)));s+=P(fn(F,g,0,30),'ln draw','style="stroke:'+c+'"')+T(F.X(30)+6,[F.Y(-.85)+4,F.Y(-1.45)+16,F.Y(-1.5)+30,F.Y(-1.32)-2][i],nm,'lab','style="fill:'+c+'"')});
 s+=T(F.X(13),F.Y(-1.2)-14,'site hop during relaxation','lab');return s},
()=>{let s=TC(280,34,'E_ads = E(slab+mol) − E(slab) − E(mol)','eq','style="font-size:17px"');s+=L(70,110,230,110,'','stroke="#1f3a66" stroke-width="4"')+L(330,220,490,220,'','stroke="#13857f" stroke-width="4"');
 s+=D('M230 110 C 280 110 280 220 330 220','ln3 dash');s+=TC(150,96,'slab + isolated molecule','lab')+TC(410,244,'adsorbed state','lab');s+=L(230,110,500,110,'grid')+A(500,110,500,218,'arw')+TR(492,160,'E_ads','eq')+TR(492,178,'&lt; 0: binding','lab');
 s+=slabSide(100,160,6,1,9)+bond(130,128,130,140,3)+atom(130,126,'O',7)+atom(130,140,'C',7);s+=slabSide(360,270,6,1,9)+bond(390,250,390,262,3)+atom(390,247,'O',7)+atom(390,260,'C',7);return s},
()=>{const F=frame(60,46,310,196,0,1,-1.8,-.6);let s=axes(F,'coverage θ (ML)','E_ads (eV, schematic)');[[1/9,'3×3'],[.25,'2×2'],[1,'1×1']].forEach(([t,l])=>s+=L(F.X(t),F.y,F.X(t),F.y+F.h,'grid')+TC(F.X(t),F.y+F.h+16,l,'lab'));
 const a=t=>-1.5+.55*t,b=t=>-1.38+.25*t;s+=P(fn(F,a,1/9,1),'ln draw')+P(fn(F,b,1/9,1),'ln2 draw');[1/9,.25,1].forEach(t=>s+=C(F.X(t),F.Y(a(t)),4,NAVY)+C(F.X(t),F.Y(b(t)),4,TEAL));
 s+=T(F.X(.5),F.Y(a(.5))+18,'hollow','lab')+T(F.X(.5),F.Y(b(.5))-10,'top','lab','style="fill:#13857f"');
 s+=R(392,60,148,176,'box',12)+T(404,84,'Compare','tit')+T(404,108,'site order can change','lab')+T(404,124,'with coverage','lab')+T(404,148,'finite-size checks','lab')+T(404,172,'competing states','lab')+T(404,196,'optional ZPE / thermal','lab')+T(404,212,'corrections','lab');return s}
];
Object.assign(ILLUS,ill);
})();

/* Stage diagrams: Scientific ML and MLIPs (PyTorch, MACE, UMA, CHGNet, GNN, active learning, UQ). Schematic only. */
(function(){
'use strict';
const {E,NAVY,STEEL,PALE,TEAL,WARN,T,TC,TR,L,P,D,C,R,RF,A,G,atom,bond,box,frame,axes,fn,rng,gauss,code,check}=IL;
const area=(F,lo,hi,a,b,fill,k=90)=>{const p=[];for(let i=0;i<=k;i++){const x=a+(b-a)*i/k;p.push([F.X(x),F.Y(hi(x))])}for(let i=k;i>=0;i--){const x=a+(b-a)*i/k;p.push([F.X(x),F.Y(lo(x))])}return `<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}z" fill="${fill}"/>`};
const mol=(x,y,s=1,seed=1)=>{const r=rng(seed);const p=[[0,0],[22,-10],[42,4],[20,20]].map(q=>[x+q[0]*s+(r()-.5)*6,y+q[1]*s+(r()-.5)*6]);let o='';[[0,1],[1,2],[1,3]].forEach(([a,b])=>o+=bond(p[a][0],p[a][1],p[b][0],p[b][1],2.5));p.forEach((q,i)=>o+=atom(q[0],q[1],['C','O','H','N'][i],i===2?5:7));return o};
const ill={};

/* ---------- PyTorch ---------- */
ill.torch=[
()=>{let s=R(24,60,140,170,'box',10)+T(36,82,'dataset','tit');for(let i=0;i<7;i++)s+=RF(36,94+i*18,116,12,i%2?'#e5ecf5':'#f3f6fa',3)+T(40,104+i*18,'x'+(i+1)+' → y'+(i+1),'mono','style="font-size:10px"');
 s+=A(170,145,206,145,'arw');const W=180;s+=RF(212,128,W*.8,30,NAVY,4)+RF(212+W*.8,128,W*.1,30,STEEL,0)+RF(212+W*.9,128,W*.1,30,TEAL,4);
 s+=TC(212+W*.4,148,'train 80%','tit','style="fill:#fff;font-size:11px"')+TC(212+W*.85,120,'val','lab')+TC(212+W*.95,176,'test','lab');s+=A(400,145,436,145,'arw');
 for(let i=0;i<4;i++)s+=R(444+i*6,96+i*12,84,40,'box',6);s+=TC(492,190,'DataLoader','tit')+TC(492,206,'shuffled batches','lab');s+=TC(280,272,'Units, targets and split fixed before training','lab');return s},
()=>{const ly=[['Input','[B, 64]'],['Linear','64 → 128'],['SiLU',''],['Linear','128 → 128'],['SiLU',''],['Linear','128 → 1']];let s=TC(150,30,'class Model(nn.Module)','mono');
 ly.forEach((q,i)=>{s+=box(60,44+i*38,180,30,q[0]+(q[1]?'  '+q[1]:''),'',i%2&&q[1]===''?'boxt':(i===0?'boxn':'box'));if(i<5)s+=A(150,74+i*38,150,82+i*38,'arw')});
 s+=code(286,70,['def forward(self, x):','    h = self.act(self.l1(x))','    h = self.act(self.l2(h))','    return self.out(h)','','# differentiable end to end'],250);return s},
()=>{const F=frame(50,50,220,170,0,100,0,1);let s=axes(F,'epoch','learning rate');s+=P(fn(F,x=>x<5?x/5:.5+.5*Math.cos(Math.PI*(x-5)/95),0,100),'ln draw');s+=T(F.x+70,F.y-6,'warm-up + cosine decay','lab');
 s+=TC(420,46,'L = MSE(ŷ, y) + λ‖θ‖²','eq');s+=G((()=>{let o='';for(let k=5;k>=1;k--)o+=`<ellipse cx="420" cy="160" rx="${k*22}" ry="${k*13}" fill="none" stroke="#9fb6d3" stroke-opacity="${.3+.12*(5-k)}"/>`;return o})());
 const pt=[[318,110],[360,186],[392,138],[410,170],[417,158],[420,161]];s+=P(pt,'ln2 draw');pt.forEach(q=>s+=C(q[0],q[1],3,TEAL));s+=TC(420,250,'optimizer: Adam / AdamW','lab');return s},
()=>{const n=[['x',60],['W·x+b',160],['σ(·)',260],['ŷ',350],['L',450]];let s='';n.forEach((q,i)=>{s+=C(q[1],130,28,i===4?'#dcf1ef':'#fff','stroke="#5a7eac" stroke-width="1.5"')+TC(q[1],135,q[0],'eq','style="font-size:14px"');if(i<4)s+=A(q[1]+30,122,n[i+1][1]-32,122,'arw','style="stroke:#1f3a66"')});
 for(let i=4;i>0;i--)s+=D(`M${n[i][1]-24} 150 Q ${(n[i][1]+n[i-1][1])/2} 200 ${n[i-1][1]+24} 152`,'arwt flow');
 s+=TC(250,96,'forward pass','tit')+TC(250,232,'backward pass: ∂L/∂W via autograd','tit','style="fill:#13857f"');s+=TC(280,276,'θ ← θ − η ∇_θ L','eq');return s},
()=>{const F=frame(60,40,380,200,0,100,0,1);let s=axes(F,'epoch','loss');const tr=x=>.08+.85*Math.exp(-x/18),va=x=>.2+.7*Math.exp(-x/16)+.0035*Math.max(0,x-45)**1.2/3;
 s+=P(fn(F,tr,0,100),'ln draw')+P(fn(F,va,0,100),'ln2 draw');let bx=0,bv=9;for(let x=0;x<=100;x++)if(va(x)<bv){bv=va(x);bx=x}
 s+=L(F.X(bx),F.y,F.X(bx),F.y+F.h,'ln3 dash')+C(F.X(bx),F.Y(bv),6,'none','stroke="#c8873a" stroke-width="2.5"')+T(F.X(bx)+8,F.Y(bv)-12,'best checkpoint','lab','style="fill:#9a6220"');
 s+=T(F.X(80),F.Y(tr(80))-8,'train','lab')+T(F.X(80),F.Y(va(80))-8,'validation','lab','style="fill:#13857f"');s+=T(460,120,'Test set','tit')+T(460,138,'untouched','lab');return s},
()=>{let s=R(40,70,130,150,'box',12)+C(105,120,24,'#e5ecf5')+D('M95 120 v-8 a10 10 0 0 1 20 0 v8','','fill="none" stroke="#1f3a66" stroke-width="3"')+RF(91,118,28,20,NAVY,3);
 s+=TC(105,176,'held-out test','tit')+TC(105,194,'evaluated once','lab');s+=A(176,145,226,145,'arw');
 s+=R(232,70,140,150,'boxt',12)+T(246,96,'Report','tit')+T(246,122,'MAE, RMSE, R²','lab')+T(246,142,'per-domain errors','lab')+T(246,162,'failure cases','lab')+T(246,196,'no tuning on test','lab','style="fill:#13857f"');
 s+=A(378,145,420,145,'arw');s+=R(426,74,110,64,'box',10)+TC(481,104,'model.pt','mono')+TC(481,122,'weights','lab')+R(426,152,110,64,'box',10)+TC(481,182,'config.yaml','mono')+TC(481,200,'seed, versions','lab');return s}
];

/* ---------- MACE ---------- */
ill.mace=[
()=>{let s='';for(let i=0;i<4;i++){const x=24+i*132;s+=R(x,48,120,150,'box',12)+mol(x+34,110,1.1,i+3);s+=T(x+12,170,'E','eq','style="font-size:13px"')+T(x+30,170,'F_i','eq','style="font-size:13px"')+T(x+60,170,'σ','eq','style="font-size:13px"')+T(x+12,188,'config '+(i+1),'lab')}
 s+=A(30,232,520,232,'arwt')+TC(280,258,'Same DFT functional, cutoff, k-mesh and reference energies for every label','lab');return s},
()=>{const cx=200,cy=150,rc=95;let s=C(cx,cy,rc,'rgba(19,133,127,.06)','stroke="#13857f" stroke-dasharray="6 5" stroke-width="1.5"')+T(cx+rc*.72,cy-rc*.72-6,'r_cut','eq');
 const r=rng(5);const nb=[];for(let i=0;i<14;i++){const a=r()*6.28,d=40+r()*120;nb.push([cx+d*Math.cos(a),cy+d*Math.sin(a)*.8,d<rc*.98])}
 nb.forEach(q=>{if(q[2])s+=L(cx,cy,q[0],q[1],'','stroke="#13857f" stroke-width="1.5" stroke-opacity=".6"')});nb.forEach(q=>s+=atom(q[0],q[1],q[2]?'O':'X',8,q[2]?'':'opacity=".45"'));s+=atom(cx,cy,'C',13);
 s+=R(372,70,166,150,'box',12)+T(386,94,'Local environment','tit')+T(386,118,'neighbours j with','lab')+T(386,134,'r_ij &lt; r_cut form edges','lab')+T(386,158,'species one-hot → h_j','lab')+T(386,182,'locality ⇒ linear scaling','lab');return s},
()=>{let s='';const sh=(x,y,l)=>{if(l===0)return C(x,y,18,'#5a7eac',`opacity=".85"`);if(l===1)return `<ellipse cx="${x}" cy="${y-14}" rx="10" ry="15" fill="#13857f"/><ellipse cx="${x}" cy="${y+14}" rx="10" ry="15" fill="#1f3a66"/>`;return [0,90,45,135].map((a,i)=>`<ellipse cx="${x}" cy="${y-16}" rx="7" ry="14" fill="${i%2?'#1f3a66':'#13857f'}" transform="rotate(${a} ${x} ${y})"/>`).join('')};
 [0,1,2].forEach(l=>{s+=sh(70+l*80,100,l)+TC(70+l*80,150,'l = '+l,'eq','style="font-size:13px"')});s+=TC(150,40,'Y_lm(r̂_ij): directional basis','tit');
 s+=TC(150,196,'A_i = Σ_j R(r_ij) Y_lm(r̂_ij) ⊗ h_j','eq','style="font-size:13px"');s+=TC(150,232,'B_i = A_i ⊗ A_i ⊗ … (body order ν)','eq','style="font-size:13px"');
 s+=R(330,60,206,190,'box',12)+T(344,84,'Equivariant features','tit')+T(344,110,'rotate input → features','lab')+T(344,126,'rotate consistently','lab')+T(344,150,'higher-order tensor products','lab')+T(344,166,'capture many-body terms','lab')+T(344,190,'few message-passing layers','lab')+T(344,226,'energy stays invariant','lab','style="fill:#13857f"');return s},
()=>{const F=frame(50,48,250,180,0,200,0,1);let s=axes(F,'epoch','RMSE (normalised)');s+=P(fn(F,x=>.12+.8*Math.exp(-x/35),0,200),'ln draw')+P(fn(F,x=>.2+.75*Math.exp(-x/50),0,200),'ln2 draw');
 s+=T(F.X(120),F.Y(.22),'energy','lab')+T(F.X(120),F.Y(.38),'forces','lab','style="fill:#13857f"');s+=TC(170,266,'L = λ_E‖ΔE‖² + λ_F Σ_i‖ΔF_i‖²','eq','style="font-size:13px"');
 s+=box(340,56,190,48,'pretrained foundation','e.g. MACE-MP','boxn')+A(435,108,380,150,'arw')+A(435,108,490,150,'arw')+box(320,154,110,48,'use as-is','check domain')+box(444,154,100,48,'fine-tune','own DFT data','boxt');return s},
()=>{const at=[[120,150,'C',-1.2],[180,110,'O',-.4],[180,190,'O',-.5],[240,150,'C',-1.0],[300,120,'H',-.2],[300,180,'H',-.2]];let s='';
 [[0,1],[0,2],[0,3],[3,4],[3,5]].forEach(([a,b])=>s+=bond(at[a][0],at[a][1],at[b][0],at[b][1],3));
 at.forEach((q,i)=>{s+=C(q[0],q[1],14+(-q[3])*10,'rgba(19,133,127,.12)')+atom(q[0],q[1],q[2],q[2]==='H'?8:12);s+=A(q[0],q[1],q[0]+[-22,4,-6,20,18,16][i],q[1]+[12,-24,24,-10,-14,16][i],'arw','style="stroke:#1f3a66"')});
 s+=TC(210,40,'E = Σ_i E_i(environment_i)','eq')+TC(210,262,'F_i = −∂E/∂r_i  (energy-conserving)','eq');s+=R(372,80,164,130,'box',12)+T(386,104,'Per prediction','tit')+T(386,128,'energy (eV)','lab')+T(386,148,'forces (eV/Å)','lab')+T(386,168,'stress (periodic)','lab')+T(386,194,'halo: E_i contribution','lab','style="fill:#13857f"');return s},
()=>{const F=frame(60,40,230,220,-4,4,-4,4);let s=axes(F,'DFT force','MACE force');s+=L(F.X(-4),F.Y(-4),F.X(4),F.Y(4),'ln3 dash');const r=rng(9);
 for(let i=0;i<70;i++){const x=gauss(r)*1.4,y=x+gauss(r)*.18;s+=C(F.X(x),F.Y(y),2.6,NAVY,'opacity=".75"')}for(let i=0;i<14;i++){const x=(r()-.5)*6,y=x+gauss(r)*1.1;s+=C(F.X(x),F.Y(y),3.4,'none','stroke="#c8873a" stroke-width="1.6"')}
 s+=R(318,52,220,196,'box',12)+T(332,76,'Applicability','tit')+C(340,100,4,NAVY)+T(352,104,'in-domain test configurations','lab')+C(340,124,4,'none','stroke="#c8873a" stroke-width="1.6"')+T(352,128,'out-of-domain (larger error)','lab');
 s+=T(332,158,'held-out errors by chemistry','lab')+T(332,176,'extrapolation detection','lab')+T(332,194,'physical benchmarks (phonons,','lab')+T(332,210,'EOS, barriers) where relevant','lab')+T(332,236,'Schematic points','lab','style="fill:#c8873a"');return s}
];

/* ---------- UMA ---------- */
ill.uma=[
()=>{const t=[['omat','inorganic materials'],['omol','molecules'],['oc20','catalysis surfaces'],['odac','MOFs / sorbents'],['omc','molecular crystals']];let s=TC(280,32,'Select the task head that matches the chemistry','tit');
 t.forEach((q,i)=>{const x=22+i*106;s+=R(x,56,98,120,i===2?'boxt':'box',12)+TC(x+49,92,q[0],'mono','style="font-size:13px;font-weight:700"');q[1].split(' ').forEach((w,k)=>s+=TC(x+49,118+k*15,w,'lab'))});
 s+=A(253,182,253,214,'arwt')+box(150,218,206,44,'task_name="oc20"','adsorbate on slab','boxn');s+=T(372,246,'Mismatch → unreliable output','lab','style="fill:#9a6220"');return s},
()=>{const F=frame(70,50,260,190,0,1,0,1);let s=axes(F,'inference cost →','model capacity →');s+=C(F.X(.28),F.Y(.4),26,'rgba(19,133,127,.18)','stroke="#13857f"')+TC(F.X(.28),F.Y(.4)+4,'small','tit');
 s+=C(F.X(.72),F.Y(.75),32,'rgba(31,58,102,.14)','stroke="#1f3a66"')+TC(F.X(.72),F.Y(.75)+4,'medium','tit');s+=TC(200,284,'Choose by accuracy need vs throughput','lab');
 s+=code(352,64,['from fairchem.core import (','  pretrained_mlip,','  FAIRChemCalculator)','pu = pretrained_mlip.','  get_predict_unit(ckpt)','calc = FAIRChemCalculator(','  pu, task_name=task)'],190);return s},
()=>{let s='';const inp=[['Z_i','species'],['r_i','positions'],['cell, pbc','periodicity'],['charge, spin','(omol task)'],['task','dataset head']];
 inp.forEach((q,i)=>{s+=box(24,34+i*48,140,38,q[0],q[1],i===4?'boxt':'box');s+=A(168,53+i*48,236,150,'arw','style="stroke-opacity:.6"')});
 const r=rng(4);const nd=[];for(let i=0;i<9;i++){const a=i/9*6.28;nd.push([350+70*Math.cos(a)+(r()-.5)*20,150+70*Math.sin(a)+(r()-.5)*20])}
 nd.forEach((p,i)=>nd.forEach((q,j)=>{if(j>i&&Math.hypot(p[0]-q[0],p[1]-q[1])<70)s+=L(p[0],p[1],q[0],q[1],'','stroke="#9fb6d3" stroke-width="1.5"')}));nd.forEach((p,i)=>s+=atom(p[0],p[1],['Pt','Pt','O','C','Pt','H','Pt','O','Pt'][i],10));
 s+=TC(350,262,'model-ready atomic graph','tit');return s},
()=>{let s=box(20,120,96,56,'embedding','system + task','boxt')+A(120,148,158,148,'arw');s+=T(166,46,'router → expert coefficients','lab');
 const w=[.08,.42,.06,.3,.14];w.forEach((v,i)=>s+=RF(170+i*26,150-v*180,18,v*180,i===1||i===3?TEAL:STEEL,3));s+=L(166,150,300,150,'ax');s+=A(306,140,340,140,'arw');
 s+=box(346,100,90,80,'merged','Σ_k α_k W_k','boxn')+A(440,140,470,140,'arw')+box(474,96,72,32,'E','')+box(474,134,72,32,'F_i','')+box(474,172,72,32,'σ','');
 s+=TC(240,190,'mixture of linear experts','tit')+TC(280,262,'Coefficients set once per system, then a dense equivariant network runs','lab');return s},
()=>{let s=TC(140,30,'Relaxation','tit')+TC(420,30,'Molecular dynamics','tit');const F=frame(40,60,200,170,0,60,0,1);s+=axes(F,'step','E');s+=P(fn(F,x=>.12+.8*Math.exp(-x/9),0,60),'ln draw');
 const G2=frame(310,60,220,170,0,100,0,1);s+=axes(G2,'time','T (K)');s+=L(G2.x,G2.Y(.6),G2.x+G2.w,G2.Y(.6),'ln3 dash');const r=rng(12);const pts=[];let y=.15;for(let i=0;i<=100;i++){y+=(.6-y)*.08+gauss(r)*.03;pts.push([G2.X(i),G2.Y(y)])}s+=P(pts,'ln2 draw');
 s+=TC(280,276,'FAIRChemCalculator plugs into ASE optimizers and integrators','lab');return s},
()=>{const ys=[60,100,140,180,220];const dft=['A','B','C','D','E'],uma=['A','C','B','D','E'];let s=TC(120,36,'DFT ranking','tit')+TC(400,36,'UMA ranking','tit');
 dft.forEach((k,i)=>{const j=uma.indexOf(k);s+=L(150,ys[i],370,ys[j],'','stroke="'+(i===j?'#9fb6d3':'#c8873a')+'" stroke-width="'+(i===j?1.5:2.5)+'"')});
 ys.forEach((y,i)=>{s+=box(70,y-14,80,28,'struct '+dft[i],'')+box(370,y-14,80,28,'struct '+uma[i],'')});s+=T(178,262,'crossing = disagreement in relative energies','lab','style="fill:#9a6220"');
 s+=T(470,110,'compare','lab')+T(470,126,'relative','lab')+T(470,142,'energies','lab');return s}
];

/* ---------- CHGNet ---------- */
ill.chgnet=[
()=>{let s=R(50,40,250,220,'',6,'fill="none" stroke="#9fb6d3" stroke-dasharray="5 4"');for(let l=0;l<5;l++){const y=62+l*44;const tm=l%2===0;for(let i=0;i<6;i++){const x=70+i*42+(tm?0:21);s+=atom(x,y,tm?'Co':'O',tm?11:8)}if(l<4)for(let i=0;i<5;i++)s+=atom(91+i*42,84+l*44,'Na',7)}
 s+=TC(175,282,'layered oxide host (schematic)','lab');s+=R(330,60,208,170,'box',12)+T(344,84,'Before inference','tit')+T(344,110,'species, cell, positions','lab')+T(344,130,'fully periodic structure','lab')+T(344,154,'compare chemistry with the','lab')+T(344,170,'training domain (MPtrj)','lab')+T(344,204,'out-of-domain → caution','lab','style="fill:#9a6220"');return s},
()=>{let s=TC(140,32,'atom graph (r &lt; 5 Å)','tit')+TC(420,32,'bond graph (r &lt; 3 Å)','tit');const p=[[80,120],[150,80],[210,140],[140,200],[230,220],[70,210]];
 p.forEach((a,i)=>p.forEach((b,j)=>{if(j>i)s+=L(a[0],a[1],b[0],b[1],'','stroke="#9fb6d3" stroke-width="1.4"')}));p.forEach((a,i)=>s+=atom(a[0],a[1],i%2?'O':'Co',11));
 const c=[420,160],nb=[[350,100],[500,110],[470,235],[360,225]];nb.forEach(q=>s+=bond(c[0],c[1],q[0],q[1],5,'#5a7eac'));nb.forEach(q=>s+=atom(q[0],q[1],'O',9));s+=atom(c[0],c[1],'Co',13);
 s+=D('M392 125 A40 40 0 0 1 452 122','ln2')+T(410,112,'θ','eq')+D('M455 182 A40 40 0 0 1 400 190','ln2')+T(426,214,'θ','eq');s+=TC(420,276,'bond nodes + angle edges','lab');return s},
()=>{const at=[[90,110,'Co',3.1],[170,110,'Co',.4],[250,110,'Co',3.0],[330,110,'Co',.2],[410,110,'Co',3.2]];let s=TC(280,34,'Predicted magnetic moments as a charge-state proxy','tit');
 at.forEach(q=>{s+=atom(q[0],q[1],q[2],16);s+=RF(q[0]-12,240-q[3]*30,24,q[3]*30,q[3]>1?TEAL:STEEL,3);s+=TC(q[0],258,'m≈'+(q[3]>1?'high':'low'),'lab')});s+=L(60,240,450,240,'ax');
 s+=T(462,150,'proxy only;','lab')+T(462,166,'not a direct','lab')+T(462,182,'oxidation state','lab');return s},
()=>{let s=TC(280,30,'F_i = −∂E/∂r_i      σ = (1/V) ∂E/∂ε','eq','style="font-size:15px"');s+=D('M160 70 L360 70 L380 230 L180 230 Z','','fill="#f6f9fc" stroke="#5a7eac" stroke-width="1.5"');
 s+=A(270,70,270,40,'arwt')+A(270,230,270,262,'arwt')+A(370,150,420,150,'arwt')+A(170,150,124,150,'arwt');
 [[220,120],[310,120],[240,190],[330,190]].forEach((q,i)=>s+=atom(q[0],q[1],i%2?'O':'Co',11)+A(q[0],q[1],q[0]+[14,-10,16,-14][i],q[1]+[12,14,-12,-10][i],'arw','style="stroke:#1f3a66"'));
 s+=T(432,140,'stress','lab','style="fill:#13857f"')+T(432,156,'on cell faces','lab')+T(40,140,'forces','lab')+T(40,156,'on atoms','lab');return s},
()=>{const F=frame(60,40,340,210,0,1,-1.2,.4);let s=axes(F,'composition x in A₁₋ₓBₓ','formation energy');const hull=[[0,0],[.25,-.55],[.5,-.95],[.75,-.6],[1,0]];s+=P(hull.map(q=>[F.X(q[0]),F.Y(q[1])]),'ln draw');hull.forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),5,NAVY));
 const r=rng(21);for(let i=0;i<16;i++){const x=.05+r()*.9;let h=0;for(let k=0;k<4;k++)if(x>=hull[k][0]&&x<=hull[k+1][0])h=hull[k][1]+(hull[k+1][1]-hull[k][1])*(x-hull[k][0])/(hull[k+1][0]-hull[k][0]);const y=h+.05+r()*.35;s+=C(F.X(x),F.Y(y),4,'none','stroke="#13857f" stroke-width="1.6"')}
 s+=R(420,70,120,150,'box',12)+T(432,94,'Screen','tit')+T(432,118,'relax each with','lab')+T(432,134,'StructOptimizer','lab')+T(432,158,'rank by distance','lab')+T(432,174,'above the hull','lab')+T(432,204,'○ candidates','lab','style="fill:#13857f"');return s},
()=>{const items=['cand 1','cand 2','cand 3','cand 4','cand 5'];const ch=[.12,.25,.31,.44,.52],df=[.16,.22,.48,.41,.55];const F=frame(130,40,330,210,0,.7,0,1);let s=L(F.x,F.y+F.h,F.x+F.w,F.y+F.h,'ax')+TR(F.x+F.w,F.y+F.h+16,'E above hull (eV/atom, schematic)','lab');
 items.forEach((t,i)=>{const y=F.y+20+i*40;s+=TR(F.x-10,y+4,t,'lab')+L(F.X(ch[i]),y,F.X(df[i]),y,'','stroke="'+(Math.abs(ch[i]-df[i])>.1?'#c8873a':'#9fb6d3')+'" stroke-width="3"')+C(F.X(ch[i]),y,6,TEAL)+C(F.X(df[i]),y,6,NAVY)});
 s+=C(480,90,6,TEAL)+T(492,94,'CHGNet','lab')+C(480,112,6,NAVY)+T(492,116,'DFT check','lab')+T(470,150,'re-rank after','lab')+T(470,166,'independent','lab')+T(470,182,'validation','lab');return s}
];

/* ---------- Graph neural networks ---------- */
const gnode=(x,y,r=12,f='#fff',st='#5a7eac')=>C(x,y,r,f,`stroke="${st}" stroke-width="1.8"`);
ill.gnn=[
()=>{const g=(x0,hl)=>{const p=[[x0,110],[x0+50,80],[x0+90,120],[x0+50,160],[x0+20,190]];let s='';[[0,1],[1,2],[2,3],[3,0],[3,4]].forEach(([a,b],k)=>s+=L(p[a][0],p[a][1],p[b][0],p[b][1],'','stroke="'+(hl==='e'&&k===1?TEAL:'#9fb6d3')+'" stroke-width="'+(hl==='e'&&k===1?5:2)+'"'));p.forEach((q,i)=>s+=gnode(q[0],q[1],11,hl==='n'&&i===1?TEAL:(hl==='g'?'#dcf1ef':'#fff')));if(hl==='g')s+=R(x0-22,60,136,152,'',14,'fill="none" stroke="#13857f" stroke-width="2" stroke-dasharray="5 4"');return s};
 return g(50,'n')+g(230,'e')+g(410,'g')+TC(95,240,'node-level','tit')+TC(95,256,'partial charge','lab')+TC(275,240,'edge-level','tit')+TC(275,256,'bond property','lab')+TC(455,240,'graph-level','tit')+TC(455,256,'formation energy','lab')+TC(280,36,'Choose the level of the target first','tit')},
()=>{let s=R(40,60,180,180,'',6,'fill="none" stroke="#5a7eac" stroke-width="1.5"');const p=[[80,110],[160,100],[120,170],[190,200]];p.forEach(q=>s+=atom(q[0],q[1],'Si',10));
 s+=R(220,60,180,180,'',6,'fill="none" stroke="#9fb6d3" stroke-dasharray="4 3"');p.forEach(q=>s+=atom(q[0]+180,q[1],'Si',10,'opacity=".35"'));
 s+=L(190,200,260,110,'','stroke="#13857f" stroke-width="2.5"')+L(160,100,260,110,'','stroke="#9fb6d3" stroke-width="2"')+L(80,110,160,100,'','stroke="#9fb6d3" stroke-width="2"')+L(120,170,190,200,'','stroke="#9fb6d3" stroke-width="2"')+L(120,170,80,110,'','stroke="#9fb6d3" stroke-width="2"');
 s+=T(230,180,'edge across','lab','style="fill:#13857f"')+T(230,194,'the boundary','lab','style="fill:#13857f"')+TC(130,262,'unit cell','lab')+TC(310,262,'periodic image','lab');
 s+=R(420,80,120,130,'box',12)+T(432,104,'Graph','tit')+T(432,128,'nodes: atoms','lab')+T(432,146,'edges: r_ij &lt; r_c','lab')+T(432,164,'with image shift','lab')+T(432,182,'vectors','lab');return s},
()=>{let s=TC(130,32,'node embedding  Z → h⁰','tit');['C','O','N'].forEach((e,i)=>{s+=atom(40,80+i*56,e,12)+A(58,80+i*56,88,80+i*56,'arw');for(let k=0;k<8;k++){const v=.2+.8*Math.abs(Math.sin((i+1)*(k+2)*1.3));s+=RF(96+k*18,94+i*56-v*28,12,v*28,i===1?TEAL:STEEL,2)}});
 const F=frame(320,60,210,170,0,6,0,1);s+=axes(F,'r_ij (Å)','e_k(r)');for(let k=0;k<7;k++)s+=P(fn(F,r=>Math.exp(-((r-k*.9)**2)/.3),0,6,90),k===3?'ln2':'ln3');s+=TC(425,38,'edge: Gaussian basis expansion','tit');return s},
()=>{const c=[200,150];const nb=[[90,80],[320,90],[330,220],[90,220],[200,40]];let s='';nb.forEach(q=>s+=L(q[0],q[1],c[0],c[1],'ln3')+L(q[0],q[1],c[0]+(q[0]-c[0])*.22,c[1]+(q[1]-c[1])*.22,'arwt flow'));
 nb.forEach(q=>s+=gnode(q[0],q[1],14));s+=gnode(c[0],c[1],22,'#dcf1ef','#13857f')+TC(c[0],c[1]+5,'h_i','eq');s+=TC(200,276,'h_i⁽ᵗ⁺¹⁾ = U( h_i⁽ᵗ⁾, Σ_j M(h_i⁽ᵗ⁾, h_j⁽ᵗ⁾, e_ij) )','eq','style="font-size:13px"');
 s+=R(390,70,148,140,'box',12)+T(402,94,'Each layer','tit')+T(402,118,'messages along edges','lab')+T(402,136,'aggregate (sum/mean)','lab')+T(402,154,'update node state','lab')+T(402,182,'T layers ⇒ T-hop','lab')+T(402,198,'receptive field','lab');return s},
()=>{let s='';for(let i=0;i<5;i++){s+=gnode(40,60+i*44,12);for(let k=0;k<4;k++)s+=RF(62+k*14,52+i*44,10,16,k%2?STEEL:NAVY,2)}
 s+=D('M130 70 Q170 150 130 240','ln3')+A(150,150,196,150,'arw')+box(200,118,90,64,'Σ / mean','pool','boxt')+A(294,150,330,150,'arw');for(let k=0;k<6;k++)s+=RF(336+k*14,138,10,24,TEAL,2);
 s+=A(424,150,452,150,'arw')+box(456,118,82,64,'MLP','→ ŷ','boxn');s+=TC(280,262,'Permutation-invariant readout of the whole graph','lab');return s},
()=>{const F=frame(80,50,280,190,0,3,0,1);let s=axes(F,'','test MAE (schematic)');[['random split',.32,STEEL],['grouped split',.55,NAVY],['out-of-domain',.86,WARN]].forEach(([t,v,c],i)=>{s+=RF(F.X(i+.25),F.Y(v),56,F.Y(0)-F.Y(v),c,4)+TC(F.X(i+.25)+28,F.y+F.h+16,t,'lab')});
 s+=R(392,60,146,180,'box',12)+T(404,84,'Generalisation','tit')+T(404,108,'group by chemistry or','lab')+T(404,124,'structure family','lab')+T(404,148,'test rotation /','lab')+T(404,164,'translation invariance','lab')+T(404,190,'random splits can','lab')+T(404,206,'look optimistic','lab','style="fill:#9a6220"');return s}
];

/* ---------- Active learning ---------- */
const pool=(seed,hl=[])=>{const r=rng(seed);let s=`<ellipse cx="200" cy="150" rx="170" ry="105" fill="#f6f9fc" stroke="#dce4ee"/>`;const pts=[];for(let i=0;i<80;i++){const a=r()*6.28,d=Math.sqrt(r());pts.push([200+160*d*Math.cos(a),150+95*d*Math.sin(a)])}pts.forEach((q,i)=>s+=C(q[0],q[1],hl.includes(i)?6:3,hl.includes(i)?TEAL:'#9fb6d3'));return {s,pts}};
ill.al=[
()=>{let {s}=pool(3);s+=TC(200,30,'candidate pool (cheap to enumerate)','tit');s+=R(400,70,140,150,'box',12)+T(412,94,'Budget','tit');for(let i=0;i<10;i++)s+=RF(414+(i%5)*22,110+Math.floor(i/5)*26,16,18,i<3?NAVY:'#e5ecf5',3);
 s+=T(412,178,'N reference','lab')+T(412,194,'calculations (DFT)','lab');return s},
()=>{const p0=pool(3).pts;const r=rng(1);const sel=[0];while(sel.length<8){let bi=0,bd=-1;p0.forEach((q,i)=>{const d=Math.min(...sel.map(j=>Math.hypot(q[0]-p0[j][0],q[1]-p0[j][1])));if(d>bd){bd=d;bi=i}});sel.push(bi)}
 let {s}=pool(3,sel);s+=TC(200,30,'diverse seed set (farthest-point sampling)','tit');s+=R(400,90,140,110,'boxt',12)+T(412,114,'Label seeds','tit')+T(412,138,'run reference','lab')+T(412,154,'calculations on','lab')+T(412,170,'teal points','lab');return s},
()=>{const F=frame(50,40,460,200,0,10,-1.5,2.5);const m=x=>Math.sin(x*.8)+.3*Math.cos(x*2);const xs=[1,2.2,4.6,5.4,8.6,9.7];const sd=x=>.08+.9*Math.min(...xs.map(a=>1-Math.exp(-((x-a)**2)/1.2)));
 let s=axes(F,'descriptor x','property');s+=area(F,x=>m(x)-sd(x),x=>m(x)+sd(x),0,10,'rgba(19,133,127,.16)')+P(fn(F,m,0,10),'ln draw');xs.forEach(x=>s+=C(F.X(x),F.Y(m(x)),5,NAVY));s+=T(F.X(6.6),F.Y(2.2),'±σ(x): wide away from data','lab','style="fill:#13857f"');
 s+=TC(280,276,'Gaussian process / ensemble surrogate fitted to labelled points','lab');return s},
()=>{const F=frame(50,30,460,130,0,10,-1.5,2.5);const m=x=>Math.sin(x*.8)+.3*Math.cos(x*2);const xs=[1,2.2,4.6,5.4,8.6,9.7];const sd=x=>.08+.9*Math.min(...xs.map(a=>1-Math.exp(-((x-a)**2)/1.2)));
 let s=area(F,x=>m(x)-sd(x),x=>m(x)+sd(x),0,10,'rgba(19,133,127,.14)')+P(fn(F,m,0,10),'ln');xs.forEach(x=>s+=C(F.X(x),F.Y(m(x)),4,NAVY));
 const G2=frame(50,180,460,80,0,10,0,3.5);const ucb=x=>m(x)+1.6*sd(x)+1;s+=axes(G2,'descriptor x','a(x)');s+=P(fn(G2,ucb,0,10,200),'ln2 draw');let bx=0,bv=-9;for(let i=0;i<=200;i++){const x=i/20;if(ucb(x)>bv){bv=ucb(x);bx=x}}
 s+=L(F.X(bx),F.y,F.X(bx),G2.y+G2.h,'ln3 dash')+C(G2.X(bx),G2.Y(bv),6,WARN,'class="pulse"')+T(G2.X(bx)+8,G2.Y(bv)-4,'next query','lab','style="fill:#9a6220"')+T(F.x+F.w-150,G2.y+12,'a(x) = μ(x) + κσ(x)','eq','style="font-size:13px"');return s},
()=>{const m=x=>Math.sin(x*.8)+.3*Math.cos(x*2);const sdf=xs=>x=>.08+.9*Math.min(...xs.map(a=>1-Math.exp(-((x-a)**2)/1.2)));const panel=(x0,xs,t)=>{const F=frame(x0,50,230,170,0,10,-1.5,2.5);const sd=sdf(xs);return axes(F,'x','')+area(F,x=>m(x)-sd(x),x=>m(x)+sd(x),0,10,'rgba(19,133,127,.16)')+P(fn(F,m,0,10),'ln')+xs.map(x=>C(F.X(x),F.Y(m(x)),4,NAVY)).join('')+TC(x0+115,40,t,'tit')};
 let s=panel(40,[1,2.2,4.6,5.4,8.6,9.7],'before')+panel(300,[1,2.2,4.6,5.4,7.1,8.6,9.7],'after adding one label');s+=C(300+7.1*23,50+170-(m(7.1)+1.5)/4*170,7,'none','stroke="#c8873a" stroke-width="2.5"');s+=TC(280,270,'Quality-checked label appended; surrogate refit','lab');return s},
()=>{const F=frame(60,40,380,200,0,200,0,1);let s=axes(F,'number of labels','hold-out error');s+=P(fn(F,x=>.12+.8*Math.exp(-x/45),5,200),'ln2 draw')+P(fn(F,x=>.18+.75*Math.exp(-x/90),5,200),'ln3 dash');
 s+=L(F.x,F.Y(.2),F.x+F.w,F.Y(.2),'ln3 dash')+T(F.x+4,F.Y(.2)-6,'target error','lab')+L(F.X(160),F.y,F.X(160),F.y+F.h,'grid')+TC(F.X(160),F.y-4,'budget','lab');
 s+=T(F.X(110),F.Y(.18)-14,'active','lab','style="fill:#13857f"')+T(F.X(110),F.Y(.38),'random (baseline)','lab');s+=T(460,120,'stop when','lab')+T(460,136,'target met or','lab')+T(460,152,'budget spent','lab');return s}
];

/* ---------- Uncertainty quantification ---------- */
ill.uq=[
()=>{const F=frame(50,40,460,200,0,10,-2,2);const m=x=>.8*Math.sin(x*.7);let s=axes(F,'input x','y');const r=rng(5);for(let i=0;i<40;i++){const x=r()*5.5;s+=C(F.X(x),F.Y(m(x)+gauss(r)*.25),3,NAVY,'opacity=".7"')}
 s+=area(F,x=>m(x)-.3-Math.max(0,x-5.5)*.32,x=>m(x)+.3+Math.max(0,x-5.5)*.32,0,10,'rgba(19,133,127,.14)')+P(fn(F,m,0,10),'ln2');s+=T(F.X(.5),F.Y(-1.6),'aleatoric: data noise','lab')+T(F.X(6.8),F.Y(1.85),'epistemic: no data here','lab','style="fill:#13857f"');return s},
()=>{let s='';const seg=[['train',.6,NAVY],['calibration',.2,TEAL],['test',.2,STEEL]];let x=40;seg.forEach(([t,w,c])=>{s+=RF(x,110,480*w-4,50,c,6)+TC(x+240*w,140,t,'tit','style="fill:#fff"');x+=480*w});
 s+=T(40,196,'fit model','lab')+T(330,196,'calibrate σ / quantile','lab')+T(430,196,'report coverage','lab');s+=TC(280,70,'Disjoint roles; no sample appears twice','tit')+TC(280,246,'Group-aware split when samples share structure families','lab');return s},
()=>{const F=frame(50,40,460,200,0,10,-2.5,2.5);let s=axes(F,'input x','prediction');const xs=[.5,1.5,2.5,3.2,4,4.8];
 for(let k=0;k<5;k++){const ph=k*.9;s+=P(fn(F,x=>.8*Math.sin(x*.7)+(x>5?(x-5)*.25*Math.sin(ph+1)*(k-2):0),0,10),k===2?'ln2':'ln3')}xs.forEach(x=>s+=C(F.X(x),F.Y(.8*Math.sin(x*.7)),4.5,NAVY));
 s+=A(F.X(9),F.Y(-1.6),F.X(9),F.Y(1.6),'arwt')+A(F.X(9),F.Y(1.6),F.X(9),F.Y(-1.6),'arwt')+T(F.X(9.1),F.Y(0),'σ_ens','eq','style="fill:#13857f"');s+=TC(280,276,'Ensemble spread grows outside the training data','lab');return s},
()=>{const F=frame(70,40,220,220,0,1,0,1);let s=axes(F,'expected coverage','observed coverage')+L(F.X(0),F.Y(0),F.X(1),F.Y(1),'ln3 dash');s+=P(fn(F,x=>Math.pow(x,1.8),0,1),'ln','style="stroke:#c8873a"')+P(fn(F,x=>x+.03*Math.sin(x*9),0,1),'ln2 draw');
 s+=T(F.X(.48),F.Y(.12),'before: overconfident','lab','style="fill:#9a6220"')+T(F.X(.05),F.Y(.78),'after calibration','lab','style="fill:#13857f"');s+=R(330,60,206,180,'box',12)+T(344,84,'Calibrate','tit')+T(344,108,'σ′ = s · σ  (scale fit on','lab')+T(344,124,'calibration set only)','lab')+T(344,150,'or isotonic mapping','lab')+T(344,176,'check: nominal 90% →','lab')+T(344,192,'observed ≈ 90%','lab');return s},
()=>{const F=frame(70,40,250,220,0,1,0,1);let s=axes(F,'predicted σ (binned)','observed RMSE')+L(F.X(0),F.Y(0),F.X(1),F.Y(1),'ln3 dash');[.1,.25,.4,.55,.7,.85].forEach((x,i)=>s+=C(F.X(x),F.Y(x+(i===4?-.12:.02*(i%2?1:-1))),5,i===4?WARN:NAVY));
 s+=R(350,60,186,180,'box',12)+T(362,84,'Reliability by domain','tit');[['bulk',.82],['surface',.64],['molecule',.44]].forEach(([t,v],i)=>s+=T(362,112+i*34,t,'lab')+RF(430,102+i*34,v*96,14,i===2?WARN:TEAL,3));s+=T(362,224,'width + coverage per group','lab');return s},
()=>{const F=frame(60,50,330,180,0,1,0,1);let s=axes(F,'predicted σ','count');const h=[.2,.55,.85,.7,.48,.3,.2,.14,.1,.07];h.forEach((v,i)=>s+=RF(F.X(i/10)+2,F.Y(v),F.w/10-4,F.Y(0)-F.Y(v),i>=6?WARN:STEEL,2));
 s+=L(F.X(.6),F.y-6,F.X(.6),F.y+F.h,'ln2 dash')+T(F.X(.6)+6,F.y+4,'threshold','lab','style="fill:#13857f"');s+=box(410,60,130,52,'accept','σ below threshold','boxt')+box(410,130,130,52,'send to DFT','σ above threshold')+T(410,212,'document limits','lab');return s}
];
Object.assign(ILLUS,ill);
})();

/* Stage diagrams: Research engineering (Python, Linux/WSL, Git, workflows, numerical validation, reproducibility). Schematic only. */
(function(){
'use strict';
const {E,NAVY,STEEL,PALE,TEAL,WARN,T,TC,TR,L,P,D,C,R,RF,A,G,atom,bond,box,frame,axes,fn,rng,gauss,code,check}=IL;
const file=(x,y,name,sub='',hl=false)=>D(`M${x} ${y}h44l14 14v52h-58z`,'',`fill="${hl?'#dcf1ef':'#fff'}" stroke="${hl?'#7fcac3':'#b9c9de'}" stroke-width="1.3"`)+D(`M${x+44} ${y}v14h14`,'','fill="none" stroke="#b9c9de"')+TC(x+29,y+84,name,'mono','style="font-size:10.5px"')+(sub?TC(x+29,y+98,sub,'lab','style="font-size:10px"'):'');
const ill={};

/* ---------- Python ---------- */
ill.py=[
()=>code(30,40,['from dataclasses import dataclass','','@dataclass(frozen=True)','class RunConfig:','    structure: str        # path to CIF','    ecut_eV: float = 520.0','    kpts: tuple = (6, 6, 6)','    fmax_eV_A: float = 0.05','    seed: int = 0'],330)+R(390,60,146,170,'box',12)+T(402,84,'Input contract','tit')+T(402,108,'explicit units','lab')+T(402,126,'in field names','lab')+T(402,150,'typed defaults','lab')+T(402,174,'immutable config','lab')+T(402,206,'one source of truth','lab','style="fill:#13857f"'),
()=>{let s='';const m=[['io.py','read_structure()','write_results()'],['compute.py','relax(atoms, cfg)','energy_of()'],['analyze.py','barrier()','summarise()']];m.forEach((q,i)=>{const x=24+i*180;s+=R(x,70,160,130,i===1?'boxt':'box',12)+T(x+14,96,q[0],'mono','style="font-weight:700"')+T(x+14,124,q[1],'mono')+T(x+14,144,q[2],'mono');if(i<2)s+=A(x+162,135,x+178,135,'arw')});
 return s+TC(280,40,'Parsing, calculation and analysis kept separate','tit')+TC(280,236,'pure functions → testable in isolation','lab')},
()=>{let s=TC(280,34,'Validate before any expensive call','tit');const v=[['ecut_eV = 520','ok'],['kpts = (6,6,6)','ok'],['fmax_eV_A = -0.05','bad'],['structure = "Si.cif"','ok']];
 v.forEach((q,i)=>{const y=62+i*48,ok=q[1]==='ok';s+=R(30,y,200,36,'box',8)+T(42,y+23,q[0],'mono')+A(234,y+18,300,y+18,ok?'arwt':'arw');s+=check(316,y+18,ok)+T(334,y+22,ok?'accepted':'ValueError: fmax must be > 0','lab','style="fill:'+(ok?'#13857f':'#9a6220')+'"')});return s},
()=>{let s=code(24,46,['rng = np.random.default_rng(seed)','pos = atoms.get_positions()','d = np.linalg.norm(','    pos[:, None] - pos[None], axis=-1)'],270);s+=T(30,170,'vectorised, explicitly seeded','lab');
 const n=8;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=i===j?0:Math.min(1,Math.abs(i-j)/6+((i*7+j*3)%5)/14);s+=RF(330+i*24,48+j*24,22,22,`rgba(31,58,102,${.08+.82*v})`,2)}
 s+=TC(426,256,'distance matrix d_ij (Å)','tit');return s},
()=>{const t=[['test_units_roundtrip','passed'],['test_translation_invariance','passed'],['test_force_matches_finite_diff','passed'],['test_regression_fixture_Si','passed'],['test_rejects_negative_fmax','passed']];let s=R(30,40,500,220,'',10,'fill="#0d1d38"')+T(46,64,'$ pytest -q','mono','style="fill:#8ce3da"');
 t.forEach((q,i)=>s+=T(46,94+i*28,q[0],'mono','style="fill:#dbe6f5"')+TR(510,94+i*28,'PASSED','mono','style="fill:#8ce3da"'));return s+T(46,246,'5 passed','mono','style="fill:#8ce3da"')},
()=>file(60,70,'results.json','values + units',true)+file(200,70,'meta.json','versions, seed')+file(340,70,'README.md','how to rerun')+TC(280,40,'Structured outputs with provenance','tit')+code(70,200,['{"energy_eV": …, "fmax_eV_A": …,','  "code": "pkg 1.4.2", "commit": "a1b2c3d"}'],420)
];

/* ---------- Linux / WSL ---------- */
ill.linux=[
()=>{let s=R(30,50,500,200,'box',14)+T(46,74,'Windows host','tit');s+=R(60,90,300,140,'boxt',12)+T(76,114,'WSL 2 · Ubuntu','tit');s+=R(84,128,250,84,'',8,'fill="#0d1d38"')+T(98,152,'$ uname -r','mono','style="fill:#8ce3da"')+T(98,172,'…-microsoft-standard-WSL2','mono','style="fill:#dbe6f5"')+T(98,196,'$ nproc  →  8','mono','style="fill:#dbe6f5"');
 [['CPU',.7],['RAM',.5],['disk',.35]].forEach(([t,v],i)=>s+=T(384,128+i*34,t,'lab')+R(420,116+i*34,96,14,'box',4)+RF(420,116+i*34,96*v,14,STEEL,4));return s},
()=>code(30,40,['$ python3 -m venv .venv && source .venv/bin/activate','$ pip install "ase==3.23.*" "numpy&lt;2.1"','$ pip freeze > requirements.lock','$ which pw.x','/opt/qe/bin/pw.x','$ pw.x -v 2>&amp;1 | head -1'],500)+TC(280,250,'Pinned versions and verified executable paths','lab'),
()=>{const tr=[['project/',0],['inputs/',1],['Si.cif',2],['scf.in',2],['runs/',1],['001_ecut520/',2],['logs/',1],['README.md',1]];let s=R(40,40,260,230,'box',12);tr.forEach(([t,d],i)=>s+=T(58+d*22,66+i*25,(d?'└─ ':'')+t,'mono','style="'+(t.endsWith('/')?'font-weight:700':'')+'"'));
 s+=code(330,70,['$ ls -l runs/001_ecut520','-rw-r--r--  scf.in','drwxr-xr-x  out/','$ chmod -w inputs/*'],206);return s},
()=>{let s=code(24,40,['$ mpirun -np 8 pw.x -in scf.in \\','    > scf.out 2> scf.err &amp;','[1] 41827'],420);for(let i=0;i<8;i++){s+=T(40,168+i*0,'','');s+=R(40+i*62,140,54,90,'box',8)+TC(67+i*62,160,'rank '+i,'mono','style="font-size:10px"')+RF(48+i*62,170,38,50,'rgba(19,133,127,'+(.4+.06*i)+')',4)}
 return s+TC(280,258,'Explicit resources; stdout and stderr captured separately','lab')},
()=>{let s=code(24,40,['$ echo $?','0','$ grep -c "convergence has been achieved" scf.out','12','$ grep "!" scf.out | tail -1','!    total energy  =  …  Ry'],380);s+=R(420,50,120,200,'box',12)+T(432,74,'Completed','tit')+T(432,90,'≠ converged','tit','style="fill:#9a6220"');
 s+=check(440,124)+T(454,128,'exit 0','lab')+check(440,154)+T(454,158,'SCF met','lab')+check(440,184)+T(454,188,'forces ok','lab')+T(432,226,'check physics too','lab');return s},
()=>{let s=file(40,70,'inputs/')+file(120,70,'outputs/')+file(200,70,'logs/')+file(280,70,'env.txt');s+=A(350,110,396,110,'arw')+D('M404 78h120v70h-120z','','fill="#dcf1ef" stroke="#7fcac3"')+TC(464,110,'run_001','mono')+TC(464,128,'.tar.gz','mono');
 return s+code(40,200,['$ sha256sum run_001.tar.gz > run_001.sha256','9f2c…e41a  run_001.tar.gz'],480)}
];

/* ---------- Git / GitHub ---------- */
const cm=(x,y,c=NAVY)=>C(x,y,9,c,'stroke="#fff" stroke-width="2"');
ill.git=[
()=>{let s=R(40,60,200,170,'boxt',12)+T(56,86,'research-code/','mono','style="font-weight:700"')+['src/','tests/','pyproject.toml','.gitignore'].map((t,i)=>T(70,114+i*24,t,'mono')).join('');
 return s+code(280,60,['# .gitignore','*.out  *.err  *.wfc*','__pycache__/','data/raw/   # too large','.env        # secrets'],250)+TC(280,268,'git clone / git init; generated and private files excluded','lab')},
()=>{let s=L(60,180,500,180,'','stroke="#1f3a66" stroke-width="4"');[80,160,240].forEach(x=>s+=cm(x,180));s+=D('M240 180 C 280 180 280 110 320 110 L 440 110','','fill="none" stroke="#13857f" stroke-width="4"');[340,410].forEach(x=>s+=cm(x,110,TEAL));
 s+=T(470,186,'main','mono')+T(450,96,'feature/neb-climb','mono','style="fill:#13857f"')+code(60,220,['$ git switch -c feature/neb-climb'],300);return s},
()=>{const ln=[[' ','def climb_force(F, tau):',''],['-','    return F',''],['+','    t = tau / np.linalg.norm(tau)',''],['+','    return F - 2 * (F @ t) * t','']];let s=R(30,40,330,150,'box',10);
 ln.forEach((q,i)=>s+=RF(31,52+i*30,328,26,q[0]==='+'?'#e3f4f1':q[0]==='-'?'#fbeee2':'#fff',0)+T(42,70+i*30,q[0]+' '+q[1],'mono'));s+=R(380,40,150,150,'box',12)+T(392,64,'Tests','tit')+check(400,94)+T(414,98,'unit','lab')+check(400,124)+T(414,128,'regression','lab')+check(400,154)+T(414,158,'lint','lab');
 return s+TC(280,236,'Small bounded change + matching tests','lab')},
()=>{let s='';[['working tree',40],['staging area',210],['repository',380]].forEach(([t,x],i)=>{s+=R(x,60,140,140,i===2?'boxn':'box',12)+TC(x+70,84,t,'tit',i===2?'style="fill:#fff"':'')});
 s+=file(70,100,'neb.py','',true)+A(184,140,206,140,'arwt')+file(250,100,'neb.py')+A(354,140,376,140,'arwt')+C(450,140,14,TEAL)+TC(450,180,'a1b2c3d','mono','style="fill:#cfe0f5"');return s+code(40,220,['$ git add neb.py','$ git commit -m "Drop spring force on climbing image"'],480)},
()=>{let s=L(60,180,500,180,'','stroke="#1f3a66" stroke-width="4"');[80,160].forEach(x=>s+=cm(x,180));s+=D('M160 180 C200 180 200 110 240 110 L360 110 C400 110 400 180 440 180','','fill="none" stroke="#13857f" stroke-width="4"');[260,330].forEach(x=>s+=cm(x,110,TEAL));s+=cm(440,180)+C(440,180,14,'none','stroke="#13857f" stroke-width="2"');
 s+=R(220,40,170,40,'box',8)+check(236,60)+T(250,64,'review approved','lab')+T(452,206,'merge','mono')+TC(280,262,'Conflicts resolved; CI green before merge','lab');return s},
()=>{let s=L(60,150,500,150,'','stroke="#1f3a66" stroke-width="4"');[90,180,270,360].forEach(x=>s+=cm(x,150));s+=D('M360 124 h70 l14 12 l-14 12 h-70z','','fill="#dcf1ef" stroke="#7fcac3"')+T(370,140,'v1.0.0','mono');
 s+=A(450,150,480,150,'arw')+R(484,118,66,64,'box',10)+TC(517,146,'archive','lab')+TC(517,162,'+ DOI','lab');return s+code(60,210,['$ git tag -a v1.0.0 -m "Release for manuscript"','$ git push origin v1.0.0'],420)}
];

/* ---------- Scientific workflows ---------- */
const dag=(st)=>{const n=[['structure',56,130],['convergence',158,130],['relax',260,130],['NEB',366,80],['adsorption',366,180],['analysis',470,130]];let s='';[[0,1],[1,2],[2,3],[2,4],[3,5],[4,5]].forEach(([a,b])=>s+=A(n[a][1]+44,n[a][2],n[b][1]-44,n[b][2],'arw'));
 n.forEach((q,i)=>{const c=st?st[i]:'box';s+=R(q[1]-44,q[2]-18,88,36,c,8)+TC(q[1],q[2]+4,q[0],'tit',c==='boxn'?'style="fill:#fff;font-size:11.5px"':'style="font-size:11.5px"')});return s};
ill.wf=[
()=>{let s=R(110,40,340,220,'box',14)+T(130,68,'Research protocol','tit');[['Question','Which site binds CO most strongly on Pt(111)?'],['Observable','E_ads at fixed coverage'],['Assumptions','PBE-level, no solvent, 0 K'],['Success','site ordering stable to settings']].forEach((q,i)=>s+=T(130,100+i*40,q[0],'lab','style="fill:#13857f;font-weight:700"')+T(130,116+i*40,q[1],'lab','style="fill:#0e1b31"'));return s+TC(280,284,'Example question for illustration','lab')},
()=>dag()+TC(280,40,'Stage graph with explicit dependencies','tit')+TC(280,262,'Each node names its inputs, baseline and outputs','lab'),
()=>dag(['boxn','boxn','boxt','box','box','box'])+TC(280,40,'Execute only qualified inputs','tit')+T(40,240,'■ done','lab','style="fill:#1f3a66"')+T(110,240,'■ running','lab','style="fill:#13857f"')+T(200,240,'□ queued','lab')+T(300,240,'each run logs its configuration','lab'),
()=>{let s='';[['relax','|F| &lt; 0.05 eV/Å',1],['SCF','converged every step',1],['TS','one imaginary mode',0]].forEach((q,i)=>{const x=30+i*176;s+=box(x,70,120,48,q[0],'',i===2?'box':'boxt');s+=D(`M${x+130} 80l22 14l-22 14z`,'',`fill="${q[2]?'#13857f':'#c8873a'}"`);s+=check(x+60,150,!!q[2])+TC(x+60,182,q[1],'lab')});
 return s+TC(280,40,'Gates test numerical and physical acceptance','tit')+TC(280,236,'Failed gate stops downstream stages and is recorded','lab','style="fill:#9a6220"')},
()=>{const F=frame(70,40,300,200,0,4,0,1);let s=axes(F,'','observable (schematic)');[['control',.5,STEEL],['variant A',.72,NAVY],['variant B',.48,NAVY],['variant C',.31,WARN]].forEach(([t,v,c],i)=>s+=RF(F.X(i+.2),F.Y(v),46,F.Y(0)-F.Y(v),c,4)+TC(F.X(i+.2)+23,F.y+F.h+16,t,'lab'));
 return s+R(400,60,140,170,'box',12)+T(412,84,'Analyse','tit')+T(412,108,'matched controls','lab')+T(412,128,'same settings','lab')+T(412,152,'negative result','lab','style="fill:#9a6220"')+T(412,168,'(variant C) kept','lab','style="fill:#9a6220"')},
()=>{let s=R(150,50,260,200,'boxt',16)+TC(280,78,'research compendium','tit');['source code @ tag','inputs + structures','reference data','raw + derived outputs','limitations','licence + citation'].forEach((t,i)=>s+=check(176,104+i*24)+T(192,108+i*24,t,'lab','style="fill:#0e1b31"'));return s}
];

/* ---------- Numerical validation ---------- */
ill.nv=[
()=>{let s=L(60,150,500,150,'ax');for(let i=0;i<=10;i++)s+=L(60+i*44,146,60+i*44,154,'ax');s+=RF(236,128,88,44,'rgba(19,133,127,.18)',4)+L(280,118,280,182,'','stroke="#13857f" stroke-width="3"');
 s+=TC(280,108,'target','tit')+A(236,196,324,196,'arwt')+A(324,196,236,196,'arwt')+TC(280,216,'± δ (motivated, with units)','lab')+C(300,150,6,NAVY)+TC(300,140,'','')+TC(280,60,'quantity: barrier height (eV) · tolerance: ±0.02 eV','tit');return s+TC(280,262,'Example specification','lab')},
()=>{const F=frame(70,40,300,200,-2,2,0,2);let s=axes(F,'displacement x','energy');s+=P(fn(F,x=>.45*x*x,-2,2),'ln draw');[-1.8,-1.2,-.6,0,.6,1.2,1.8].forEach(x=>s+=C(F.X(x),F.Y(.45*x*x+(x===1.8?.06:0)),5,'none','stroke="#13857f" stroke-width="2"'));
 return s+T(F.X(-1.9),F.Y(1.9),'analytic: E = ½kx²','eq','style="font-size:13px"')+T(F.X(.4),F.Y(.25),'○ numerical','lab','style="fill:#13857f"')+R(398,70,140,150,'box',12)+T(410,94,'Reference cases','tit')+T(410,118,'analytic models','lab')+T(410,138,'higher-accuracy','lab')+T(410,154,'method','lab')+T(410,178,'independent code','lab')},
()=>{const F=frame(80,40,280,200,-3,-1,-6,-1);let s=axes(F,'log₁₀ Δt','log₁₀ |energy drift|');[-2.8,-2.4,-2,-1.6,-1.2].forEach(x=>s+=C(F.X(x),F.Y(2*x+.6),5,NAVY));s+=P(fn(F,x=>2*x+.6,-3,-1.3),'ln2 dash')+T(F.X(-2),F.Y(-2.6),'slope ≈ 2','lab','style="fill:#13857f"');
 return s+R(390,70,150,150,'box',12)+T(402,94,'Sensitivity series','tit')+T(402,118,'timestep','lab')+T(402,138,'cutoff / mesh','lab')+T(402,158,'finite-difference h','lab')+T(402,190,'expected order of','lab')+T(402,206,'convergence?','lab')},
()=>{const F=frame(70,40,300,200,-7,-1,-8,-2);let s=axes(F,'log₁₀ h','log₁₀ |F_analytic − F_FD|');const g=x=>Math.log10(Math.pow(10,2*x)+Math.pow(10,-10-x));s+=P(fn(F,g,-7,-1),'ln draw');
 s+=T(F.X(-6.8),F.Y(-2.8),'round-off','lab')+T(F.X(-2.6),F.Y(-3.2),'truncation','lab');const xm=-10/3;s+=C(F.X(xm),F.Y(g(xm)),6,'none','stroke="#13857f" stroke-width="2"')+T(F.X(xm)-20,F.Y(g(xm))+20,'usable h','lab','style="fill:#13857f"');
 return s+TC(460,90,'F_FD = −[E(x+h) − E(x−h)] / 2h','eq','style="font-size:12px"')+T(392,130,'also: unit conversions,','lab')+T(392,146,'symmetry, conservation','lab')},
()=>{const rows=['Si bulk','Pt(111)','CO gas','H₂O','NEB path'],cols=['units','conv.','ref Δ','invariant'];let s='';cols.forEach((c,j)=>s+=TC(200+j*80,58,c,'tit'));
 rows.forEach((r,i)=>{s+=TR(150,92+i*36,r,'lab');cols.forEach((c,j)=>{const ok=!(i===3&&j===2)&&!(i===4&&j===1);s+=RF(164+j*80,74+i*36,72,28,ok?'rgba(19,133,127,.16)':'rgba(200,135,58,.24)',5)+check(200+j*80,88+i*36,ok)})});
 return s+T(40,276,'Failures stay in the table with their cause','lab','style="fill:#9a6220"')},
()=>{const F=frame(70,40,300,200,0,1,0,1);let s=axes(F,'system size →','chemistry / temperature →');s+=D(`M${F.X(.05)} ${F.Y(.08)} L${F.X(.55)} ${F.Y(.1)} Q${F.X(.68)} ${F.Y(.45)} ${F.X(.45)} ${F.Y(.62)} L${F.X(.08)} ${F.Y(.55)}z`,'','fill="rgba(19,133,127,.18)" stroke="#13857f" stroke-width="2"');
 const r=rng(8);for(let i=0;i<14;i++)s+=C(F.X(.08+r()*.42),F.Y(.12+r()*.4),3,NAVY);s+=T(F.X(.12),F.Y(.35),'tested','tit','style="fill:#0c5f5a"')+T(F.X(.65),F.Y(.85),'untested: no claim','lab','style="fill:#9a6220"');
 return s+R(398,70,140,140,'box',12)+T(410,94,'Acceptance','tit')+T(410,118,'tested domain','lab')+T(410,138,'known limits','lab')+T(410,158,'open issues','lab')}
];

/* ---------- Reproducible computing ---------- */
ill.repro=[
()=>{let s=TC(280,36,'Input snapshot','tit');[['Si.cif','3f9a…01c2'],['scf.in','b7e1…9d40'],['config.yaml','04cc…a713'],['refs.json','e2d8…5b6f']].forEach((q,i)=>{s+=R(70,56+i*48,420,38,'box',8)+T(86,80+i*48,q[0],'mono','style="font-weight:700"')+TR(474,80+i*48,'sha256 '+q[1],'mono','style="fill:#13857f"')});return s},
()=>code(60,40,['# environment.lock','python      3.12.4','numpy       2.0.1','ase         3.23.0','torch       2.3.1  (cpu)','pw.x        7.3','cpu         x86_64, 8 cores','seed        0'],300)+R(390,70,140,150,'box',12)+T(402,94,'Capture','tit')+T(402,118,'packages','lab')+T(402,138,'executables','lab')+T(402,158,'hardware','lab')+T(402,178,'random seeds','lab'),
()=>{let s=box(30,110,120,60,'commit','a1b2c3d','boxn')+A(152,140,196,140,'arw')+box(200,110,140,60,'run','explicit params','boxt')+A(342,140,386,140,'arw')+box(390,110,140,60,'run.log','stdout + timing');return s+code(30,200,['$ python -m pipeline --config config.yaml --seed 0'],500)},
()=>{let s='';const n=[['raw/scf.out',80,70],['raw/neb.traj',80,190],['derived/energies.csv',290,130],['figures/barrier.svg',470,130]];[[0,2],[1,2],[2,3]].forEach(([a,b])=>s+=A(n[a][1]+60,n[a][2],n[b][1]-70,n[b][2],'arw'));
 n.forEach((q,i)=>s+=R(q[1]-66,q[2]-26,132,52,i===3?'boxt':'box',10)+TC(q[1],q[2]-2,q[0],'mono','style="font-size:10px"')+TC(q[1],q[2]+14,'sha256 ✓','lab','style="fill:#13857f"'));return s+TC(280,270,'Lineage: every derived artefact points to its sources','lab')},
()=>{const F=frame(70,50,420,170,0,20,-3,3);let s=axes(F,'case','run B − run A (×10⁻⁸ eV)');s+=RF(F.x,F.Y(1.5),F.w,F.Y(-1.5)-F.Y(1.5),'rgba(19,133,127,.12)',0)+L(F.x,F.Y(0),F.x+F.w,F.Y(0),'ln3');
 const r=rng(6);for(let i=1;i<=19;i++)s+=C(F.X(i),F.Y(Math.max(-1.3,Math.min(1.3,gauss(r)*.5))),4,NAVY);return s+T(F.x+F.w-150,F.Y(1.5)-6,'agreed tolerance','lab','style="fill:#13857f"')+TC(280,270,'Independent rebuild reproduces results within tolerance','lab')},
()=>{let s=R(110,36,340,230,'box',12)+T(130,62,'README · Reproduce','tit');s+=code(130,76,['$ conda env create -f env.yml','$ python -m pipeline --all','$ python -m checks.compare'],300);
 return s+T(130,170,'Expected: energies.csv matches','lab')+T(130,186,'reference within 1e-6 eV','lab')+T(130,214,'Runtime ≈ hardware dependent','lab')+T(130,238,'Data: DOI-linked archive','lab')}
];
Object.assign(ILLUS,ill);
})();

/* Stage diagrams: Materials informatics (XGBoost, scikit-learn, CGCNN, SHAP, conformal prediction, Pareto ranking). Schematic only;
   feature names are generic so no diagram can be mistaken for a published result. */
(function(){
'use strict';
const {E,NAVY,STEEL,PALE,TEAL,WARN,T,TC,TR,L,P,D,C,R,RF,A,G,atom,bond,box,frame,axes,fn,rng,gauss,code,check}=IL;
const area=(F,lo,hi,a,b,fill,k=90)=>{const p=[];for(let i=0;i<=k;i++){const x=a+(b-a)*i/k;p.push([F.X(x),F.Y(hi(x))])}for(let i=k;i>=0;i--){const x=a+(b-a)*i/k;p.push([F.X(x),F.Y(lo(x))])}return `<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}z" fill="${fill}"/>`};
const pts=(seed,k=40)=>{const r=rng(seed),o=[];for(let i=0;i<k;i++){const x=r()*10;o.push([x,Math.sin(x*.55)*2+x*.25+gauss(r)*.35])}return o};
const GC=['#1f3a66','#13857f','#5a7eac','#c8873a'];
const ill={};

/* ---------- XGBoost ---------- */
ill.xgb=[
()=>{const cols=['id','f1','f2','f3','…','y','group'];let s='';cols.forEach((c,j)=>s+=TC(70+j*66,60,c,'tit'));for(let i=0;i<6;i++){const g=Math.floor(i/2);cols.forEach((c,j)=>{s+=RF(40+j*66,70+i*28,60,24,j===6?GC[g]:(i%2?'#f3f6fa':'#e8eef6'),3);s+=TC(70+j*66,87+i*28,j===0?'s'+(i+1):j===6?'G'+(g+1):j===5?'y'+(i+1):'·','mono',j===6?'style="fill:#fff"':'')})}
 return s+TC(280,264,'Descriptor table; rows sharing a group stay in the same split','lab')+TC(280,36,'Tabular descriptors + target + grouping key','tit')},
()=>{const F=frame(60,40,440,200,0,10,-1,5);const d=pts(4);const mu=d.reduce((a,q)=>a+q[1],0)/d.length;let s=axes(F,'descriptor','target');s+=L(F.x,F.Y(mu),F.x+F.w,F.Y(mu),'ln2','style="stroke-width:3"');
 d.forEach(q=>s+=L(F.X(q[0]),F.Y(q[1]),F.X(q[0]),F.Y(mu),'','stroke="#c8873a" stroke-opacity=".5"')+C(F.X(q[0]),F.Y(q[1]),3.5,NAVY));return s+T(F.X(.2),F.Y(mu)+18,'f₀ = base score','lab','style="fill:#13857f"')+TC(280,276,'Residuals (gradients) define what the next tree fits','lab')},
()=>{let s=box(200,30,160,40,'f2 &lt; 0.41 ?','','boxn');s+=A(250,72,140,112,'arw')+A(310,72,420,112,'arw')+T(170,96,'yes','lab')+T(372,96,'no','lab');s+=box(70,116,140,40,'f1 &lt; 2.3 ?','')+box(350,116,140,40,'f3 &lt; 7.0 ?','');
 [[30,'w = −0.21'],[150,'w = +0.08'],[310,'w = +0.17'],[430,'w = +0.34']].forEach(([x,t],i)=>{s+=A(i<2?140:420,158,x+50,198,'arw')+R(x,200,100,36,'boxt',8)+TC(x+50,223,t,'mono')});
 return s+TC(280,276,'Gain = ½[G_L²/(H_L+λ) + G_R²/(H_R+λ) − G²/(H+λ)] − γ','eq','style="font-size:12.5px"')},
()=>{const F=frame(60,40,440,200,0,10,-1,5);const d=pts(4);let s=axes(F,'descriptor','target');d.forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),3,PALE));const tgt=x=>Math.sin(x*.55)*2+x*.25;
 [[1,'f₁',.5],[5,'f₅',.85],[40,'f₄₀',1]].forEach(([m,t,a],k)=>{const g=x=>{const st=Math.round(x*(m<5?1:m<40?2:4))/(m<5?1:m<40?2:4);return 1.7+(tgt(st)-1.7)*a};s+=P(fn(F,g,0,10,200),k===2?'ln2 draw':'ln3','style="stroke-opacity:'+(.5+k*.25)+'"')});
 return s+TC(280,276,'f_m(x) = f_m−1(x) + η h_m(x)','eq')+T(F.X(7.2),F.Y(.2),'more rounds →','lab')},
()=>{const F=frame(60,40,300,200,0,500,0,1);let s=axes(F,'boosting rounds','error');s+=P(fn(F,x=>.08+.8*Math.exp(-x/60),0,500),'ln draw')+P(fn(F,x=>.25+.6*Math.exp(-x/70)+.00045*Math.max(0,x-220),0,500),'ln2 draw');
 s+=L(F.X(220),F.y,F.X(220),F.y+F.h,'ln3 dash')+T(F.X(225),F.y+14,'early stop','lab','style="fill:#9a6220"');s+=T(F.X(380),F.Y(.13),'train','lab')+T(F.X(380),F.Y(.42),'validation','lab','style="fill:#13857f"');
 s+=T(400,56,'5-fold grouped CV','tit');for(let f=0;f<5;f++)for(let k=0;k<5;k++)s+=RF(400+k*28,70+f*24,24,18,k===f?TEAL:'#dce4ee',3);return s+T(400,208,'max_depth, η, λ','mono')+T(400,226,'chosen on validation','lab')},
()=>{const F=frame(120,50,300,180,0,1,0,6);const v=[.82,.55,.41,.3,.18,.1];let s=L(F.x,F.y,F.x,F.y+F.h,'ax');v.forEach((x,i)=>s+=TR(F.x-8,F.y+20+i*28,'f'+(i+1),'mono')+RF(F.x,F.y+8+i*28,F.w*x,18,i===0?TEAL:STEEL,3));
 return s+TC(270,36,'Gain importance (illustrative, generic features)','tit')+R(440,70,100,140,'box',12)+T(452,94,'Report','tit')+T(452,118,'R², MAE','lab')+T(452,134,'on held-out','lab')+T(452,158,'importance ≠','lab','style="fill:#9a6220"')+T(452,174,'causation','lab','style="fill:#9a6220"')}
];

/* ---------- scikit-learn ---------- */
ill.skl=[
()=>{let s=TC(280,34,'X (n × p), y (n), groups (n)','eq');for(let i=0;i<7;i++){for(let j=0;j<6;j++)s+=RF(100+j*34,56+i*28,30,24,'#e8eef6',3);s+=RF(320,56+i*28,40,24,'#dcf1ef',3)+RF(380,56+i*28,40,24,GC[Math.floor(i/3)%4],3)}
 return s+TC(202,270,'features','lab')+TC(340,270,'target','lab')+TC(400,270,'group','lab')},
()=>{let s=TC(280,34,'GroupShuffleSplit: no group straddles train and test','tit');const g=[0,0,1,1,1,2,2,3,3,3,0,1];g.forEach((k,i)=>s+=C(60+i*40,90,12,GC[k]));
 s+=A(280,112,170,150,'arw')+A(280,112,400,150,'arw')+R(40,156,260,60,'box',10)+R(330,156,190,60,'box',10)+TC(170,236,'train','tit')+TC(425,236,'test','tit');
 [0,0,0,1,1,1,1,3,3,3].forEach((k,i)=>s+=C(62+i*24,186,9,GC[k]));[2,2].forEach((k,i)=>s+=C(400+i*26,186,9,GC[k]));return s},
()=>{let s='';[['SimpleImputer','fill missing'],['StandardScaler','μ=0, σ=1'],['Ridge','estimator']].forEach((q,i)=>{s+=box(40+i*170,100,150,60,q[0],q[1],i===2?'boxn':'boxt');if(i<2)s+=A(192+i*170,130,208+i*170,130,'arw')});
 return s+TC(280,60,'Pipeline([…]) — one object','tit')+TC(280,210,'fit() learns imputation and scaling on the training fold only','lab')+TC(280,230,'→ no information leaks from validation or test','lab','style="fill:#13857f"')},
()=>{const F=frame(60,40,320,200,-4,3,-1,1);let s=axes(F,'log₁₀ α (regularisation)','coefficient');s+=L(F.x,F.Y(0),F.x+F.w,F.Y(0),'grid');[.9,-.7,.5,.3,-.25].forEach((c,i)=>s+=P(fn(F,a=>c/(1+Math.pow(10,a)*.6),-4,3),i===0?'ln2 draw':'ln draw','style="stroke-opacity:'+(1-i*.13)+'"'));
 return s+R(400,70,138,150,'box',12)+T(412,94,'Fit','tit')+T(412,118,'estimator.fit(','mono')+T(412,134,'  X_train, y_train)','mono')+T(412,162,'stronger α →','lab')+T(412,178,'smaller weights','lab')},
()=>{let s=TC(150,34,'GroupKFold (k = 5)','tit');for(let f=0;f<5;f++){s+=T(30,72+f*34,'fold '+(f+1),'lab');for(let k=0;k<5;k++)s+=RF(80+k*40,58+f*34,36,22,k===f?TEAL:'#dce4ee',4)}
 s+=TC(420,34,'mean CV score','tit');const v=[[.4,.55,.62,.58],[.5,.68,.74,.66],[.46,.7,.81,.71],[.42,.6,.69,.63]];v.forEach((r,i)=>r.forEach((x,j)=>s+=RF(340+j*42,50+i*42,40,40,`rgba(19,133,127,${x})`,4)));s+=R(424,134,40,40,'',4,'fill="none" stroke="#c8873a" stroke-width="3"');
 return s+TC(420,232,'α →','lab')+T(316,132,'γ','eq')},
()=>{const F=frame(60,50,260,180,-3,3,0,1);let s=axes(F,'residual (test)','count');[.05,.14,.35,.7,.9,.68,.32,.13,.06].forEach((v,i)=>s+=RF(F.X(-3+i*.666)+1,F.Y(v),F.w/9-3,F.Y(0)-F.Y(v),STEEL,2));
 return s+code(350,70,['import joblib','joblib.dump(pipe,','  "model.joblib")','# scaler + model','# saved together'],190)+TC(445,220,'one held-out score','lab')}
];

/* ---------- CGCNN ---------- */
ill.cgcnn=[
()=>{let s='';['NaCl','Si','TiO₂','GaAs','ZnO','Cu'].forEach((t,i)=>{const x=40+(i%3)*110,y=50+Math.floor(i/3)*100;s+=R(x,y,96,80,'box',10)+TC(x+48,y+30,t+'.cif','mono')+TC(x+48,y+56,'y = …','eq','style="font-size:12px"')});
 return s+R(380,60,156,170,'box',12)+T(392,84,'Split by','tit')+T(392,108,'composition family','lab')+T(392,124,'not by random row','lab')+T(392,152,'avoid near-duplicate','lab')+T(392,168,'structures across sets','lab')},
()=>{const cx=170,cy=150;let s=R(90,70,160,160,'',4,'fill="none" stroke="#5a7eac" stroke-width="1.5"');for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j)s+=R(90+i*160,70+j*160,160,160,'',4,'fill="none" stroke="#dce4ee"');
 s+=C(cx,cy,105,'rgba(19,133,127,.07)','stroke="#13857f" stroke-dasharray="6 5"');const r=rng(14);for(let k=0;k<12;k++){const a=k/12*6.28+r()*.3,d=50+r()*48;const x=cx+d*Math.cos(a),y=cy+d*Math.sin(a);s+=L(cx,cy,x,y,'','stroke="#13857f" stroke-opacity=".55" stroke-width="1.4"')+atom(x,y,k%2?'O':'Ti',7,(x<90||x>250||y<70||y>230)?'opacity=".55"':'')}
 s+=atom(cx,cy,'Ti',12);return s+R(380,70,156,150,'box',12)+T(392,94,'Neighbour graph','tit')+T(392,118,'radius R (e.g. 8 Å)','lab')+T(392,138,'≤ 12 neighbours','lab')+T(392,158,'edges cross cell','lab')+T(392,174,'boundaries (images)','lab')},
()=>{let s=TC(150,34,'atom features: one-hot blocks','tit');[['group',18,4],['period',9,2],['electroneg.',10,6],['radius',10,3]].forEach(([t,n,h],i)=>{s+=T(30,70+i*44,t,'lab');for(let k=0;k<n;k++)s+=RF(110+k*11,58+i*44,9,18,k===h?TEAL:'#dce4ee',2)});
 const F=frame(340,70,190,150,0,8,0,1);s+=TC(435,34,'bond: Gaussian filter of d_ij','tit')+axes(F,'d (Å)','');const d=3.1;for(let k=0;k<12;k++){const c=k*.7;const v=Math.exp(-((d-c)**2)/.5);s+=RF(F.X(c)-5,F.Y(v),10,F.Y(0)-F.Y(v),v>.5?TEAL:STEEL,2)}
 return s+L(F.X(d),F.y,F.X(d),F.y+F.h,'ln3 dash')+T(F.X(d)+4,F.y+10,'d_ij','eq','style="font-size:12px"')},
()=>{let s=TC(280,34,'v_i ← v_i + Σ_j σ(z_ij W_f + b_f) ⊙ g(z_ij W_s + b_s)','eq','style="font-size:14px"');s+=box(40,110,120,60,'z_ij','v_i ⊕ v_j ⊕ u_ij','boxt');s+=A(162,124,214,92,'arw')+A(162,156,214,188,'arw');
 s+=box(218,66,140,52,'σ(·) gate','how much','box')+box(218,164,140,52,'g(·) core','what to pass','box');s+=A(360,92,402,132,'arw')+A(360,190,402,150,'arw')+C(420,141,18,'#fff','stroke="#1f3a66" stroke-width="2"')+TC(420,147,'⊙','eq');
 s+=A(440,141,476,141,'arw')+T(482,146,'Σ_j','eq');return s+TC(280,262,'gated convolution over neighbours, repeated over layers','lab')},
()=>{let s='';for(let i=0;i<5;i++){s+=atom(46,60+i*42,i%2?'O':'Ti',10);for(let k=0;k<5;k++)s+=RF(66+k*13,52+i*42,10,16,k%2?STEEL:NAVY,2)}
 s+=A(140,150,190,150,'arw')+box(194,118,100,64,'mean pool','v_c = ⟨v_i⟩','boxt')+A(298,150,330,150,'arw')+box(334,118,100,64,'FC layers','')+A(438,150,468,150,'arw')+box(472,118,70,64,'ŷ','property','boxn');return s+TC(280,252,'crystal-level vector → property','lab')},
()=>{const F=frame(70,40,300,200,1,4,-1.4,0);let s=axes(F,'log₁₀ training-set size','log₁₀ test MAE');s+=P(fn(F,x=>-.2-.32*(x-1),1,4),'ln draw')+P(fn(F,x=>-.05-.2*(x-1),1,4),'ln2 draw');[1.5,2,2.5,3,3.5].forEach(x=>s+=C(F.X(x),F.Y(-.2-.32*(x-1)),4,NAVY)+C(F.X(x),F.Y(-.05-.2*(x-1)),4,TEAL));
 return s+T(F.X(2.6),F.Y(-.85),'random split','lab')+T(F.X(2.2),F.Y(-.15),'unseen compositions','lab','style="fill:#13857f"')+R(398,80,140,130,'box',12)+T(410,104,'Generalisation','tit')+T(410,128,'test on independent','lab')+T(410,144,'compositions and','lab')+T(410,160,'structure types','lab')}
];

/* ---------- SHAP ---------- */
ill.shap=[
()=>{const F=frame(60,40,280,200,0,10,0,10);let s=axes(F,'f1','f2');const r=rng(17);for(let i=0;i<60;i++)s+=C(F.X(r()*10),F.Y(r()*10),3,PALE);s+=C(F.X(6.5),F.Y(7),8,TEAL,'class="pulse"')+T(F.X(6.5)+12,F.Y(7)+4,'x*','eq');
 return s+box(380,70,150,56,'trained model f','validated','boxn')+box(380,150,150,56,'explain f(x*)','one prediction','boxt')},
()=>{const F=frame(60,50,300,180,-2,4,0,1);let s=axes(F,'model output f(x)','density');s+=area(F,()=>0,x=>Math.exp(-((x-.8)**2)/1.2),-2,4,'rgba(90,126,172,.25)')+P(fn(F,x=>Math.exp(-((x-.8)**2)/1.2),-2,4),'ln');
 s+=L(F.X(.8),F.y,F.X(.8),F.y+F.h,'ln2 dash')+T(F.X(.8)+6,F.y+12,'φ₀ = E[f(X)]','eq','style="font-size:13px;fill:#13857f"');return s+R(390,70,146,150,'box',12)+T(402,94,'Background','tit')+T(402,118,'representative sample','lab')+T(402,134,'of training data','lab')+T(402,162,'TreeExplainer for','lab')+T(402,178,'tree ensembles','lab')},
()=>{const nodes=[['∅',280,250],['{1}',160,180],['{2}',280,180],['{3}',400,180],['{1,2}',160,110],['{1,3}',280,110],['{2,3}',400,110],['{1,2,3}',280,40]];let s='';
 [[0,1],[0,2],[0,3],[1,4],[1,5],[2,4],[2,6],[3,5],[3,6],[4,7],[5,7],[6,7]].forEach(([a,b])=>{const hl=(a===2&&b===4)||(a===0&&b===1)||(a===3&&b===5)||(a===6&&b===7);s+=L(nodes[a][1],nodes[a][2],nodes[b][1],nodes[b][2],'','stroke="'+(hl?TEAL:'#b9c9de')+'" stroke-width="'+(hl?3:1.5)+'"')});
 nodes.forEach(q=>s+=R(q[1]-30,q[2]-14,60,28,'box',8)+TC(q[1],q[2]+5,q[0],'mono'));return s+T(430,256,'teal: adding feature 1','lab','style="fill:#13857f"')+TC(470,40,'φ₁ = weighted mean','lab')+TC(470,56,'of marginal gains','lab')},
()=>{let s=TC(280,30,'f(x*) = φ₀ + Σ_i φ_i','eq');const v=[['f1',.9],['f2',-.4],['f3',.35],['f4',-.15],['f5',.1]];let x=150;const sc=110;s+=L(150,46,150,250,'ln3 dash')+TC(150,264,'φ₀','eq','style="font-size:13px"');
 v.forEach(([t,d],i)=>{const y=60+i*36;s+=TR(110,y+16,t,'mono')+RF(Math.min(x,x+d*sc),y,Math.abs(d*sc),24,d>0?TEAL:WARN,3);x+=d*sc});s+=L(x,46,x,250,'ln','style="stroke:#1f3a66"')+TC(x,264,'f(x*)','eq','style="font-size:13px"');
 return s+T(400,120,'in the model’s','lab')+T(400,136,'output space','lab')+T(400,152,'(e.g. log target)','lab')},
()=>{const F=frame(110,40,330,210,-1.5,1.5,0,5);let s=L(F.X(0),F.y,F.X(0),F.y+F.h,'ln3')+TC(F.X(0),F.y+F.h+16,'SHAP value','lab');const r=rng(23);
 ['f1','f2','f3','f4','f5'].forEach((t,i)=>{s+=TR(F.x-10,F.Y(4.5-i)+4,t,'mono');const sp=1-i*.17;for(let k=0;k<26;k++){const val=r();const x=(val-.5)*2*sp+gauss(r)*.08;s+=C(F.X(x),F.Y(4.5-i)+gauss(r)*5,3,`rgb(${Math.round(31+val*170)},${Math.round(58+val*77)},${Math.round(102-val*44)})`,'opacity=".85"')}});
 return s+T(460,90,'feature value','lab')+RF(470,100,14,100,'url(#none)',2).replace('url(#none)','#5a7eac')+T(488,110,'high','lab')+T(488,200,'low','lab')},
()=>{const F=frame(70,40,280,200,0,1,-1,1);let s=axes(F,'feature f1 value','SHAP(f1)');const r=rng(31);for(let i=0;i<70;i++){const x=r(),c=x*.7+r()*.3;s+=C(F.X(x),F.Y(Math.tanh((x-.45)*4)*.7+gauss(r)*.1),3.2,`rgba(${Math.round(31+c*170)},${Math.round(58+c*77)},${Math.round(102-c*44)},.85)`)}
 return s+R(378,60,160,180,'box',12)+T(390,84,'Interpret','tit')+T(390,108,'colour: correlated f2','lab')+T(390,132,'attribution ≠ cause','lab','style="fill:#9a6220"')+T(390,156,'form a hypothesis,','lab')+T(390,172,'then test with physics','lab')+T(390,188,'(e.g. GCMC, DFT)','lab')}
];

/* ---------- Conformal prediction ---------- */
ill.cp=[
()=>{let s=TC(280,40,'ŷ(x) ± q̂  with  P(y ∈ interval) ≥ 1 − α','eq','style="font-size:16px"');s+=L(80,150,480,150,'ax');s+=RF(200,132,160,36,'rgba(19,133,127,.2)',6)+L(280,120,280,180,'','stroke="#1f3a66" stroke-width="3"')+TC(280,112,'ŷ','eq');
 return s+TC(200,196,'ŷ − q̂','eq','style="font-size:13px"')+TC(360,196,'ŷ + q̂','eq','style="font-size:13px"')+TC(280,248,'choose α, e.g. α = 0.1 → 90% marginal coverage','lab')},
()=>{let s='';[['train',.5,NAVY],['calibration',.25,TEAL],['test',.25,STEEL]].reduce((x,[t,w,c])=>{s+=RF(x,100,480*w-4,52,c,6)+TC(x+240*w,131,t,'tit','style="fill:#fff"');return x+480*w},40);
 return s+TC(280,60,'Three disjoint partitions','tit')+TC(280,200,'calibration and future points must be exchangeable','lab','style="fill:#13857f"')+TC(280,220,'for the standard marginal guarantee','lab')},
()=>{const F=frame(60,40,300,200,0,10,-1,5);const d=pts(9,26);let s=axes(F,'x','y');d.forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),3.5,NAVY));s+=P(fn(F,x=>Math.sin(x*.55)*2+x*.25,0,10),'ln draw');
 return s+C(450,120,26,'#e5ecf5')+D('M440 120 v-8 a10 10 0 0 1 20 0 v8','','fill="none" stroke="#1f3a66" stroke-width="3"')+RF(436,118,28,20,NAVY,3)+TC(450,172,'frozen predictor','tit')+TC(450,190,'trained on train only','lab')},
()=>{const F=frame(60,40,260,200,0,10,-1,5);const d=pts(12,14);const m=x=>Math.sin(x*.55)*2+x*.25;let s=axes(F,'x','y')+P(fn(F,m,0,10),'ln3');d.forEach(q=>s+=L(F.X(q[0]),F.Y(q[1]),F.X(q[0]),F.Y(m(q[0])),'','stroke="#13857f" stroke-width="2"')+C(F.X(q[0]),F.Y(q[1]),3.5,TEAL));
 const sc=d.map(q=>Math.abs(q[1]-m(q[0]))).sort((a,b)=>a-b);s+=TC(440,40,'scores s_i = |y_i − ŷ_i|','tit');sc.forEach((v,i)=>s+=RF(354+i*12,230-v*120,9,v*120,TEAL,2));return s+L(350,230,530,230,'ax')+TC(440,250,'sorted','lab')},
()=>{const r=rng(12);const sc=[];for(let i=0;i<19;i++)sc.push(Math.abs(gauss(r))*.6);sc.sort((a,b)=>a-b);const n=19,al=.1,k=Math.ceil((n+1)*(1-al));let s=TC(280,34,'rank k = ⌈(n + 1)(1 − α)⌉ = ⌈20 × 0.9⌉ = 18','eq','style="font-size:14px"');
 const mx=sc[n-1];sc.forEach((v,i)=>{const h=v/mx*160;s+=RF(60+i*24,240-h,18,h,i===k-1?WARN:STEEL,3)+(i===k-1?TC(69+i*24,232-h,'q̂','eq'):'')});return s+L(54,240,520,240,'ax')+TC(280,262,'n = 19 calibration scores; if k > n the interval is unbounded','lab')},
()=>{const F=frame(60,40,300,200,0,10,-1,5);const m=x=>Math.sin(x*.55)*2+x*.25;let s=axes(F,'x','y')+area(F,x=>m(x)-.75,x=>m(x)+.75,0,10,'rgba(19,133,127,.18)')+P(fn(F,m,0,10),'ln');
 const d=pts(40,30);d.forEach((q,i)=>{const inn=Math.abs(q[1]-m(q[0]))<=.75;s+=C(F.X(q[0]),F.Y(q[1]),3.5,inn?NAVY:WARN)});
 s+=TC(450,60,'empirical coverage','tit');s+=R(390,80,120,22,'box',5)+RF(390,80,108,22,TEAL,5)+T(392,122,'observed','lab')+L(498,74,498,108,'','stroke="#1f3a66" stroke-width="2"')+T(460,130,'nominal 90%','lab');
 return s+T(390,172,'also report mean','lab')+T(390,188,'interval width','lab')}
];

/* ---------- Pareto ranking ---------- */
const cloud=(seed,k=46)=>{const r=rng(seed),o=[];for(let i=0;i<k;i++){const a=r(),b=r();o.push([a,Math.max(0,Math.min(1,(1-a)*.85*b+.1*r()))])}return o};
const nondom=p=>p.filter(q=>!p.some(o=>o!==q&&o[0]>=q[0]&&o[1]>=q[1]&&(o[0]>q[0]||o[1]>q[1])));
const PF=()=>frame(70,40,300,200,0,1,0,1);
ill.pareto=[
()=>{const F=PF();let s=axes(F,'objective 1 (maximise)','objective 2 (maximise)');s+=A(F.X(.55),F.Y(.45),F.X(.9),F.Y(.8),'arwt')+T(F.X(.62),F.Y(.82),'better','lab','style="fill:#13857f"');
 return s+R(392,60,146,180,'box',12)+T(404,84,'Objectives','tit')+T(404,108,'direction (max/min)','lab')+T(404,124,'units and ranges','lab')+T(404,148,'hard constraints','lab')+T(404,164,'e.g. stability','lab')+T(404,190,'no arbitrary','lab')+T(404,206,'weighted sum','lab')},
()=>{const F=PF();let s=axes(F,'objective 1','objective 2');cloud(5).forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),4,STEEL));return s+TC(450,140,'comparable values','lab')+TC(450,156,'for every candidate','lab')},
()=>{const F=PF();let s=axes(F,'objective 1','objective 2');s+=RF(F.x,F.y,F.X(.18)-F.x,F.h,'rgba(200,135,58,.14)',0)+L(F.X(.18),F.y,F.X(.18),F.y+F.h,'','stroke="#c8873a" stroke-dasharray="5 4" stroke-width="2"')+T(F.X(.02),F.y+14,'infeasible','lab','style="fill:#9a6220"');
 cloud(5).forEach(q=>{if(q[0]<.18)s+=T(F.X(q[0])-4,F.Y(q[1])+4,'×','tit','style="fill:#c8873a"');else s+=C(F.X(q[0]),F.Y(q[1]),4,STEEL)});return s+T(392,120,'constraint applied','lab')+T(392,136,'missing values flagged,','lab')+T(392,152,'not silently imputed','lab')},
()=>{const F=PF();const c=cloud(5).filter(q=>q[0]>=.18);const a=[.5,.42];let s=axes(F,'objective 1','objective 2')+RF(F.x,F.Y(a[1]),F.X(a[0])-F.x,F.y+F.h-F.Y(a[1]),'rgba(90,126,172,.16)',0);
 c.forEach(q=>{const dom=q[0]<=a[0]&&q[1]<=a[1];s+=C(F.X(q[0]),F.Y(q[1]),4,dom?PALE:STEEL)});s+=C(F.X(a[0]),F.Y(a[1]),7,NAVY)+T(F.X(a[0])+10,F.Y(a[1])-8,'A','tit');
 return s+T(392,100,'shaded: dominated by A','lab')+T(392,124,'A ≥ B in every objective','lab')+T(392,140,'and > in at least one','lab')},
()=>{const F=PF();const c=cloud(5).filter(q=>q[0]>=.18);const nd=nondom(c).sort((a,b)=>a[0]-b[0]);let s=axes(F,'objective 1','objective 2');c.forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),4,PALE));
 const st=[];nd.forEach((q,i)=>{if(i)st.push([F.X(q[0]),F.Y(nd[i-1][1])]);st.push([F.X(q[0]),F.Y(q[1])])});s+=P(st,'ln2 draw');nd.forEach(q=>s+=C(F.X(q[0]),F.Y(q[1]),6,TEAL));return s+T(392,120,'non-dominated set','lab','style="fill:#13857f"')+T(392,136,'= Pareto front','lab')+T(392,160,'trade-offs explicit','lab')},
()=>{const F=PF();const c=cloud(5).filter(q=>q[0]>=.18);const nd=nondom(c).sort((a,b)=>a[0]-b[0]);let s=axes(F,'objective 1','objective 2');
 nd.forEach((q,i)=>{s+=L(F.X(q[0]),F.Y(q[1]-.06),F.X(q[0]),F.Y(q[1]+.06),'','stroke="#1f3a66" stroke-width="1.5"')+L(F.X(q[0]-.04),F.Y(q[1]),F.X(q[0]+.04),F.Y(q[1]),'','stroke="#1f3a66" stroke-width="1.5"')+C(F.X(q[0]),F.Y(q[1]),5,TEAL);if(i===1||i===2)s+=C(F.X(q[0]),F.Y(q[1]),13,'none','stroke="#c8873a" stroke-width="2.5"')});
 return s+box(392,70,146,50,'shortlist','preference + σ','boxt')+A(465,124,465,150,'arw')+box(392,152,146,50,'validate','GCMC / DFT / expt','boxn')}
];
Object.assign(ILLUS,ill);
})();

/* Site behaviour: navigation, toolkit master–detail workspace, application launch. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- navigation ---------- */
const nav=$('#nav'),menu=$('.menu-btn'),mq=matchMedia('(max-width:1180px)');
const setNav=open=>{nav.dataset.open=String(open);menu.setAttribute('aria-expanded',String(open))};
const syncNav=()=>setNav(!mq.matches);
menu.addEventListener('click',()=>setNav(nav.dataset.open!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a')&&mq.matches)setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mq.matches&&nav.dataset.open==='true'){setNav(false);menu.focus()}});
document.addEventListener('pointerdown',e=>{if(mq.matches&&nav.dataset.open==='true'&&!e.target.closest('.header'))setNav(false)});
(mq.addEventListener?mq.addEventListener('change',syncNav):mq.addListener(syncNav));syncNav();
const links=$$('#nav a[href^="#"]'),secs=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){links.forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+en.target.id));links.forEach(a=>{if(a.hasAttribute('aria-current'))a.setAttribute('aria-current','true')})}})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>io.observe(s))}

/* ---------- toolkit workspace ---------- */
const data=JSON.parse($('#toolkit-data').textContent);
const list=$('#tk-list'),sel=$('#tk-select'),detail=$('#tk-detail');
const tools=[];data.forEach(g=>g.tools.forEach(t=>tools.push(Object.assign({group:g.group},t))));
let cur=0,stage=0;
list.innerHTML=data.map(g=>`<div class="tk-group" role="presentation"><h3>${esc(g.group)}</h3>${g.tools.map(t=>`<button type="button" class="tk-tool" role="tab" id="tool-${t.id}" data-tool="${t.id}" aria-selected="false" aria-controls="tk-detail" tabindex="-1">${esc(t.name)}</button>`).join('')}</div>`).join('');
sel.innerHTML=data.map(g=>`<optgroup label="${esc(g.group)}">${g.tools.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</optgroup>`).join('');
const toolBtns=$$('.tk-tool',list);
function renderStage(){const t=tools[cur],s=t.stages[stage];
 $$('.stage-tab',detail).forEach((b,i)=>{b.setAttribute('aria-selected',String(i===stage));b.tabIndex=i===stage?0:-1;b.classList.toggle('done',i<stage)});
 const fig=ILLUS[t.id]&&ILLUS[t.id][stage];
 $('#stage-fig',detail).innerHTML=fig?IL.svg(fig(),`${t.name}, stage ${stage+1}: ${s.title}. Schematic illustration.`):'';
 $('#stage-count',detail).textContent=`STAGE ${String(stage+1).padStart(2,'0')} / ${String(t.stages.length).padStart(2,'0')}`;
 $('#stage-title',detail).textContent=s.title;$('#stage-proc',detail).textContent=s.procedure;$('#stage-out',detail).textContent=s.output;
 $('#stage-prev',detail).disabled=stage===0;$('#stage-next',detail).disabled=stage===t.stages.length-1;
 $('#stage-panel',detail).setAttribute('aria-labelledby','stage-tab-'+stage)}
function renderTool(i,focus){cur=i;stage=0;const t=tools[i];
 toolBtns.forEach((b,k)=>{b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1});sel.value=t.id;
 detail.innerHTML=`<div class="tk-head"><div><div class="grp">${esc(t.group)}</div><h3 id="tk-title">${esc(t.name)}</h3></div>${t.ref?`<a class="textlink ref" href="${esc(t.ref)}" target="_blank" rel="noopener">Method reference ↗</a>`:''}</div>
 <p class="tk-objective"><b>Objective.</b> ${esc(t.objective)}</p>
 <div class="stages" role="tablist" aria-label="${esc(t.name)} workflow stages">${t.stages.map((s,k)=>`<button type="button" class="stage-tab" role="tab" id="stage-tab-${k}" aria-controls="stage-panel" aria-selected="false" tabindex="-1"><span>${String(k+1).padStart(2,'0')}</span>${esc(s.title)}</button>`).join('')}</div>
 <div class="stage-body" id="stage-panel" role="tabpanel">
  <figure class="figure"><div id="stage-fig"></div><figcaption><span class="badge badge--illus">Schematic</span><span>Illustrates the process — not calculated or measured data.</span></figcaption></figure>
  <div class="stage-text" aria-live="polite"><span class="count" id="stage-count"></span><h4 id="stage-title"></h4>
   <div class="kv"><small>Procedure</small><p id="stage-proc"></p></div>
   <div class="kv"><small>Expected output</small><span class="out"><span aria-hidden="true">→</span><span id="stage-out"></span></span></div>
   <div class="stage-nav"><button type="button" class="btn btn--ghost btn--sm" id="stage-prev">← Previous</button><button type="button" class="btn btn--sm" id="stage-next">Next stage →</button></div></div></div>`;
 const tabs=$$('.stage-tab',detail);tabs.forEach((b,k)=>{b.addEventListener('click',()=>{stage=k;renderStage()});b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(e.key==='Home'||e.key==='End'||d){e.preventDefault();stage=e.key==='Home'?0:e.key==='End'?tabs.length-1:(stage+d+tabs.length)%tabs.length;renderStage();tabs[stage].focus()}})});
 $('#stage-prev',detail).addEventListener('click',()=>{if(stage>0){stage--;renderStage()}});$('#stage-next',detail).addEventListener('click',()=>{if(stage<t.stages.length-1){stage++;renderStage()}});
 renderStage();if(focus)toolBtns[i].focus()}
toolBtns.forEach((b,i)=>{b.addEventListener('click',()=>renderTool(i));b.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();renderTool((cur+d+tools.length)%tools.length,true)}})});
sel.addEventListener('change',()=>renderTool(tools.findIndex(t=>t.id===sel.value)));
renderTool(0);

/* ---------- application launch ----------
   MATIVEO: plain link to the live public server (new tab).
   Hosted build: plain link to /nebwalk/ (runs unmodified in its own tab).
   Standalone file: the original app HTML is embedded gzip+base64 and opened in a sandboxed full-screen frame. */
const apps={mativeo:'MATIVEO · interactive scientific laboratory',nebwalk:'NEBwalk Studio · reaction-path workbench'};
let dialog,frame;
async function decode(id){const b64=document.getElementById('app-'+id).textContent.trim();const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
 const ds=new DecompressionStream('gzip');return await new Response(new Blob([bytes]).stream().pipeThrough(ds)).text()}
function ensureDialog(){if(dialog)return;dialog=document.createElement('dialog');dialog.className='app-dialog';
 dialog.innerHTML='<div class="app-bar"><div><b id="app-name"></b> <span>· embedded from this file; browser features only — local engines need the local server</span></div><button type="button" class="btn btn--light btn--sm">Close ✕</button></div>';
 frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts allow-downloads allow-popups allow-modals allow-forms');frame.title='Application';dialog.append(frame);document.body.append(dialog);
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{frame.removeAttribute('srcdoc');document.body.style.overflow='';if(dialog._from)dialog._from.focus()})}
$$('[data-app]').forEach(a=>{const id=a.dataset.app;if(!document.getElementById('app-'+id))return;
 if(!('DecompressionStream'in window)){a.removeAttribute('target');a.addEventListener('click',e=>{e.preventDefault();alert('This browser cannot unpack the embedded application. Use the hosted version or a current Chrome, Edge, Firefox or Safari.')});return}
 a.addEventListener('click',async e=>{e.preventDefault();ensureDialog();dialog._from=a;$('#app-name',dialog).textContent=apps[id];frame.title=apps[id];document.body.style.overflow='hidden';dialog.showModal();
  try{frame.srcdoc=await decode(id)}catch(err){frame.srcdoc='<p style="font:16px system-ui;padding:24px">The embedded application could not be unpacked in this browser.</p>'}})});
})();

/* IRMOF-1 (MOF-5) cage viewer. Geometry: one cage cut from the RASPA2 IRMOF-1 CIF by tools/build_mof.py
   (8 Zn4O clusters + 12 BDC linkers; crystallographic coordinates, nothing fitted). */
(function(){
'use strict';
const root=document.querySelector('[data-mof]');if(!root)return;
const dataEl=document.getElementById('mof-data');if(!dataEl)return;
const M=JSON.parse(dataEl.textContent);
const cv=root.querySelector('canvas'),ctx=cv.getContext('2d');
const btnPause=root.querySelector('[data-act="pause"]'),btnReset=root.querySelector('[data-act="reset"]'),btnH=root.querySelector('[data-act="h"]');
const COL={Zn:[125,147,181],O:[217,96,76],C:[150,163,182],H:[236,241,247]};
const RAD={Zn:.95,O:.66,C:.62,H:.36};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const A0={y:.62,x:-.42};let ay=A0.y,ax=A0.x,playing=!reduce,showH=true,visible=true,drag=null,last=0,W=0,H=0,dpr=1;
const atoms=M.atoms.map(a=>({p:[a[0],a[1],a[2]],e:a[3]}));
const ext=Math.max(...atoms.map(a=>Math.hypot(...a.p)));
function size(){const r=cv.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
function project(){const cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);const s=Math.min(W,H)/(ext*2.25),cam=ext*3.4;
 return atoms.map(a=>{let [x,y,z]=a.p;let x1=x*cy+z*sy,z1=-x*sy+z*cy;let y1=y*cx-z1*sx,z2=y*sx+z1*cx;const k=cam/(cam-z2);return {x:W/2+x1*s*k,y:H/2-y1*s*k,z:z2,k,s}})}
function draw(){if(!W)return;ctx.clearRect(0,0,W,H);const P=project();const zr=ext;
 ctx.lineCap='round';
 const bonds=M.bonds.filter(([i,j])=>showH||(atoms[i].e!=='H'&&atoms[j].e!=='H')).map(([i,j])=>({i,j,z:(P[i].z+P[j].z)/2})).sort((a,b)=>a.z-b.z);
 const items=[];bonds.forEach(b=>items.push({t:'b',z:b.z-.01,b}));atoms.forEach((a,i)=>{if(showH||a.e!=='H')items.push({t:'a',z:P[i].z,i})});items.sort((a,b)=>a.z-b.z);
 for(const it of items){const f=.45+.55*(it.z+zr)/(2*zr);
  if(it.t==='b'){const p=P[it.b.i],q=P[it.b.j];const zn=atoms[it.b.i].e==='Zn'||atoms[it.b.j].e==='Zn';ctx.strokeStyle=zn?`rgba(140,170,205,${.35+.5*f})`:`rgba(170,188,212,${.3+.55*f})`;ctx.lineWidth=Math.max(1,(zn?2.2:2.6)*p.k*p.s/10);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
  else{const a=atoms[it.i],p=P[it.i];const r=RAD[a.e]*p.s*p.k*.62;const c=COL[a.e];const g=ctx.createRadialGradient(p.x-r*.35,p.y-r*.4,r*.1,p.x,p.y,r);
   const sh=v=>Math.round(v*(.55+.45*f));g.addColorStop(0,`rgb(${Math.min(255,sh(c[0])+70)},${Math.min(255,sh(c[1])+70)},${Math.min(255,sh(c[2])+70)})`);g.addColorStop(1,`rgb(${sh(c[0])},${sh(c[1])},${sh(c[2])})`);
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,Math.max(1.2,r),0,6.2832);ctx.fill()}}
}
function tick(t){if(playing&&visible&&!drag){const dt=last?Math.min(50,t-last):16;ay+=dt*.00022;draw()}last=t;requestAnimationFrame(tick)}
function setPlay(v){playing=v;btnPause.textContent=v?'Pause':'Play';btnPause.setAttribute('aria-pressed',String(!v))}
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ay,ax};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!drag)return;ay=drag.ay+(e.clientX-drag.x)*.008;ax=Math.max(-1.5,Math.min(1.5,drag.ax+(e.clientY-drag.y)*.008));draw()});
const end=()=>{drag=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];if(!k)return;e.preventDefault();ay+=k[0];ax=Math.max(-1.5,Math.min(1.5,ax+k[1]));draw()});
btnPause.addEventListener('click',()=>setPlay(!playing));
btnReset.addEventListener('click',()=>{ay=A0.y;ax=A0.x;draw()});
btnH.addEventListener('click',()=>{showH=!showH;btnH.setAttribute('aria-pressed',String(showH));btnH.textContent=showH?'Hide H':'Show H';draw()});
if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(cv);
if('ResizeObserver'in window)new ResizeObserver(size).observe(cv);else addEventListener('resize',size);
setPlay(playing);size();requestAnimationFrame(tick);
})();
