(()=>{var _t=(n,e,t)=>Math.min(t,Math.max(e,n)),wt=n=>n.reduce((e,t)=>e+t,0),Et=Math.round,Re=n=>Et(n).toLocaleString("tr-TR")+" \u20BA",It=n=>"%"+Et(n*100),Vt=(n,e=1)=>n.toFixed(e).replace(".",","),ea=n=>new Date(Date.UTC(2027,5,n)),Lt=(n,e={day:"numeric",month:"long"})=>ea(n).toLocaleDateString("tr-TR",{...e,timeZone:"UTC"});function yt(n,e=0){let t=Math.imul(2654435761,n+1)^Math.imul(1597334677,e+9);return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}var qu=["Bah\xE7e Deluxe","Deniz Deluxe","Panorama S\xFCit"],Gi=[4600,6800,10200],Tl=["\xD6n b\xFCro","Kat hizmetleri","Mutfak & servis","Teknik servis"],Al=[1580,1360,1650,1850],Hi=[["Sahil kanad\u0131","BedDouble",142e4,"Her katta 6 bah\xE7e, 3 deniz odas\u0131 ve 1 s\xFCit a\xE7ar.",3],["Ala\xE7at\u0131 mutfa\u011F\u0131","Utensils",335e3,"Konaklayan oda ba\u015F\u0131na 320 \u20BA ek sat\u0131\u015F ve daha y\xFCksek talep.",3],["Cabana kul\xFCb\xFC","Umbrella",48e4,"Havuzda \xF6zel alan a\xE7ar. G\xFCne\u015Fli g\xFCnlerde oda ba\u015F\u0131na 420 \u20BA ek sat\u0131\u015F.",3],["Ta\u015F spa","Waves",65e4,"Oda ba\u015F\u0131na 380 \u20BA ek sat\u0131\u015F, k\u0131\u015F aylar\u0131nda daha g\xFC\xE7l\xFC talep.",3],["Tasar\u0131m s\xFCitler","Gem",715e3,"T\xFCm oda s\u0131n\u0131flar\u0131n\u0131n piyasa de\u011Ferini %6 art\u0131r\u0131r.",4],["G\xFCne\u015F panelleri","Sun",49e4,"G\xFCnl\xFCk sabit giderleri %16 d\xFC\u015F\xFCr\xFCr.",3],["Do\u011Frudan sat\u0131\u015F","Globe",375e3,"Her a\u015Famada sat\u0131\u015Flar\u0131n 10 puan\u0131n\u0131 komisyonsuz kanala ta\u015F\u0131r.",4]],El=(n,e)=>Et(Hi[e][2]*1.65**n.level[e]/1e3)*1e3,Cl=n=>[22+6*n.level[0],10+3*n.level[0],4+n.level[0]],is=n=>wt(Cl(n)),Xu=["Poyraz Travel","Nereid Holidays","Lale Turizm","Opal Reisen","Maris Events","Atlas Escapes"],Xn=["Luna Collection","Riva Hotels","Vento Group","Solis Resorts"],bp=["G\xF6cek","Dat\xE7a","Ala\xE7at\u0131","Ka\u015F","Fethiye","\xC7e\u015Fme","Bodrum","Marmaris","Ayval\u0131k","Antalya"],St=Array.from({length:40},(n,e)=>{let t=Math.floor(e/10),i=18+t*42+Math.floor(yt(e,23)*20);return{id:e,rooms:i,name:bp[e%10]+" "+["Maison","Marina","Palace","Grand"][t],price:Et(i*(123e3+t*31e3+yt(e,25)*46e3)/1e4)*1e4}}),Wu=[["\u0130skelede bir ak\u015Fam","Bir tekne kaptan\u0131, 24 konu\u011Funa g\xFCn bat\u0131m\u0131 sofras\u0131 ay\u0131rmak istiyor. \u015Eefin ekibi ek mesai yapacak.","\xD6zel men\xFC haz\u0131rla",18500,.06,-5,"Sadece i\xE7ecek sun",6200,.01,0,"Utensils"],["S\xFCitte klima ar\u0131zas\u0131","Balay\u0131 \xE7ifti geceyi s\u0131cakta ge\xE7irmi\u015F. \xC7\u0131k\u0131\u015F \xF6ncesi telafi bekliyorlar.","Tekne turu hediye et",-9600,.09,0,"\xD6z\xFCr notu b\u0131rak",0,-.1,0,"Wrench"],["Sezonun ilk d\xFC\u011F\xFCn\xFC","Bir \xE7ift, iskelede d\xFC\u011F\xFCn provas\u0131 talep ediyor. Sessizlik isteyen m\xFCdavimler de otelde.","\u0130skeleyi kapat",34e3,-.09,-4,"Sakin bir kokteyl d\xFCzenle",8700,.035,-2,"Heart"],["Erken var\u0131\u015F","Sabah u\xE7a\u011F\u0131yla gelen bir grup odalar\u0131n\u0131 bekliyor. Havuz hen\xFCz a\xE7\u0131lmad\u0131.","Ekibe mesai yaz",-5200,.075,3,"Normal saati beklet",0,-.07,0,"Clock"],["Usta \u015Fefin daveti","Yerel \xFCreticilerin kat\u0131laca\u011F\u0131 bir tad\u0131m gecesi i\xE7in karar vermen gerekiyor.","Teras\u0131 a\xE7",12100,.04,-5,"Ekibe izin ver",-2500,0,9,"Utensils"],["\u0130skelede bak\u0131m","Ah\u015Fap iskeledeki y\u0131pranmay\u0131 teknik ekip bildirdi.","Bug\xFCn onar",-11e3,.04,-1,"\u0130skeleyi kapat",-1200,-.09,2,"Anchor"],["Son dakika \xE7ekimi","Bir moda markas\u0131 havuz ba\u015F\u0131nda \xFC\xE7 saatlik \xE7ekim yapmak istiyor.","\xC7ekime izin ver",25500,-.08,-3,"Havuzu a\xE7\u0131k tut",0,.025,0,"Camera"],["Y\u0131ld\xF6n\xFCm\xFC s\xFCrprizi","Be\u015Finci kez gelen misafirlerimiz bu ak\u015Fam evlilik y\u0131ld\xF6n\xFCm\xFCn\xFC kutluyor.","Odalar\u0131na \xE7i\xE7ek yolla",-3300,.065,1,"Kart imzala",-250,.01,0,"Gift"],["Tedarik s\u0131k\u0131nt\u0131s\u0131","Kahvalt\u0131da kulland\u0131\u011F\u0131m\u0131z mandalina re\xE7eli t\xFCkeniyor. K\xF6y kooperatifinde stok var.","Yerel \xFCr\xFCn al",-5800,.07,3,"Men\xFCy\xFC daralt",3100,-.055,0,"Coffee"],["Servis plan\u0131","Ge\xE7 u\xE7u\u015Fu olan konuklar\u0131m\u0131z otelden ayr\u0131lmadan \xF6nce dinlenmek istiyor.","Lobide ikram yap",-2100,.045,-1,"\xDCcretli transfer sat",6700,-.02,1,"ConciergeBell"],["Marinada yar\u0131\u015F","Yelkenciler sabah 05.00\u2019te kahvalt\u0131 talep ediyor.","\xD6zel b\xFCfe a\xE7",16e3,.045,-7,"Paket haz\u0131rla",2400,.005,0,"Sailboat"],["Gece vardiyas\u0131","Gece m\xFCd\xFCr\xFC yo\u011Fun vardiya sonras\u0131 iki \xE7al\u0131\u015Fan\u0131n\u0131n dinlenmesini istiyor.","Takviye personel \xE7a\u011F\u0131r",-7400,.025,11,"Ekibi vardiyada tut",0,-.025,-5,"Users"],["Zeytin hasad\u0131","Bir \xFCretici, bah\xE7esinde misafirlerimize \xF6zel hasat gezisi teklif etti.","Tur d\xFCzenle",12400,.025,-4,"Personel gezisi yap",-4800,0,12,"Leaf"],["Misafir yorumu","\xC7ocu\u011Funun kaybolan oyunca\u011F\u0131 i\xE7in bir aile resepsiyondan yard\u0131m bekliyor.","Yeni oyuncak al",-1700,.06,1,"Arama kayd\u0131 a\xE7",0,-.01,0,"MessageCircle"],["K\u0131y\u0131 temizli\u011Fi","Yak\u0131ndaki koyun temizli\u011Fi i\xE7in g\xF6n\xFCll\xFC ekip toplan\u0131yor.","Ula\u015F\u0131m\u0131 \xFCstlen",-6500,.075,6,"Sadece su g\xF6nder",-900,.01,1,"Waves"],["Terasta konser","Akustik m\xFCzik grubu bir gecelik sahne teklif ediyor.","Biletli etkinlik yap",19800,-.055,-3,"Dinleti d\xFCzenle",-4500,.055,2,"Music"]],ta=n=>Wu[n===1?0:Math.floor(yt(n,51)*Wu.length)],Qr=[["\u0130lk misafirler","Lobide bug\xFCn\xFCn karar\u0131n\u0131 ver.",n=>+!!n.decision,1,12e3],["Masada ilk imza","Bir acente veya grup kontrat\u0131 imzala.",n=>n.signed,1,35e3],["S\xF6z\xFCn\xFC tut","K\xE2rl\u0131 bir g\xFCn kapat.",n=>n.green,1,25e3],["\u0130z b\u0131rak","\u0130lk kal\u0131c\u0131 yat\u0131r\u0131m\u0131 tamamla.",n=>wt(n.level),1,55e3],["Dolu dolu","En az %85 dolulukla \xFC\xE7 g\xFCn kapat.",n=>n.full,3,7e4],["Ev sahibi","On g\xFCn boyunca k\xE2r et.",n=>n.green,10,12e4],["M\xFCdavimler","Bir g\xFCn\xFC 9,0 ve \xFCzeri puanla kapat.",n=>n.best*10,90,15e4],["Yeni kanat","Otelini 46 odaya \xE7\u0131kar.",is,46,2e5],["\u0130lk \u015Fube","\u0130kinci tesisi sat\u0131n al.",n=>n.owned.length,1,25e4],["Ad\u0131n\u0131 duyur","Otuz g\xFCn k\xE2r et.",n=>n.green,30,38e4],["Ege zinciri","Ana otelinle birlikte 4 tesise ula\u015F.",n=>n.owned.length+1,4,5e5],["K\u0131y\u0131lar\u0131n sahibi","10 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,10,1e6],["Marea miras\u0131","20 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,20,25e5],["T\xFCm k\u0131y\u0131","K\u0131rk tesisi de portf\xF6y\xFCne kat.",n=>n.owned.length,40,5e6]];function na(n){if(n.goal<Qr.length)return Qr[n.goal];let e=(n.goal-Qr.length+1)*365;return["Bir y\u0131l daha","\u0130\u015Fletmeni "+e+" g\xFCn a\xE7\u0131k tut.",t=>t.day-1,e,1e6]}function ii(){return{v:1,day:1,minute:540,cash:125e4,rates:Gi.slice(),staff:[3,5,5,2],level:Hi.map(()=>0),rating:8.6,condition:94,morale:84,training:0,decision:0,boost:0,contracts:[],closed:[],talk:{},signed:0,goal:0,best:0,full:0,green:0,history:[],notes:[],owned:[],owners:{},debt:0,term:0,service:1,menu:1,pool:1,ledger:[],auto:!1,maintenance:!1,seen:0,over:!1,total:0,yearProfit:0}}function hn(n,e,t){n.cash+=t,n.ledger.push([e,t])}function qn(n,e){n.notes.unshift([n.day,e]),n.notes.length=Math.min(40,n.notes.length)}function rs(n){let e=[];for(;;){let[t,,i,r,a]=na(n);if(i(n)+1e-8<r)break;n.goal++,hn(n,t,a),e.push(t+" \xB7 +"+Re(a)),qn(n,e.at(-1))}return e}function hr(n,e=n.day){let t=ea(e).getUTCMonth(),i=[5,6].includes(ea(e).getUTCDay()),r=e!==1&&yt(e,34)<[.38,.35,.24,.18,.13,.05,.01,.025,.08,.16,.29,.42][t],a=[14,15,18,22,25,29,33,34,29,24,19,15][t]+Math.floor(yt(e,98)*5)-2-(r?3:0),s=e%27>=23?"Yelken haftas\u0131":e%19===8?"Gastronomi festivali":e%39===16?"Marina konseri":"",o=[.49,.5,.58,.7,.84,1,1.13,1.16,.99,.78,.6,.56][t],c=o+(i?.105:0)+(s?.21:0)-(r?.08:0)+(e===1?0:(yt(e,13)-.5)*.13),l=.53+o*.47+(i?.09:0)+(s?.15:0)+(yt(e,16)-.5)*.06,u=Xn.map((f,d)=>Et(4600*(l+(d-1.5)*.058+(yt(e,54+d)-.5)*.085)/50)*50);return{rain:r,temperature:a,fest:s,demand:c,competitors:u,index:wt(u)/4/4600,weekend:i,season:o}}var Vi=(n,e=n.day)=>Gi.map(t=>Et(t*hr(n,e).index*(1+n.level[4]*.06+(n.rating-8.5)*.03)/50)*50);function ia(n){return[0,1,2].map(e=>{let t=n.day,i=e+32,r=Et(yt(t,i)*3)+[4,6,8][e],a=[7,14,3][e],s=[.16,.2,.06][e],o=Et(4600*hr(n).index*(1+n.level[4]*.06)*(1+.05*yt(t,i+3))/50)*50,c=[.1,.14,0][e],l=[.3,.6,.15][e],u=n.talk[e]||0,f=Et(o*(1-c)*(1-s)*(1+u*.05));return{i:e,agent:Xu[(t-1+e*2)%6],q:r,n:a,rack:o,eb:c,av:l,commission:s,counter:u,net:f,amount:r*f*a,advance:Math.floor(f*r*l)*a,limit:1+Math.floor(yt(t,i+10)*3)}})}function Wi(n){return Cl(n)[0]-wt(n.contracts.map(e=>e.q))}function Yu(n,e){let t=ia(n)[e];return!t||Wi(n)<t.q||n.closed.includes(e)?!1:(n.contracts.push({...t,left:t.n}),n.signed++,n.closed.push(e),hn(n,t.agent+" avans\u0131",t.advance),qn(n,t.agent+" ile "+t.q+" oda, "+t.n+" gece garantili sat\u0131\u015F."),!0)}function $u(n,e){let t=ia(n)[e];return!t||n.closed.includes(e)?!1:t.counter>=t.limit?(n.closed.push(e),!1):(n.talk[e]=t.counter+1,!0)}function as(n,e){if(n.decision||![1,2].includes(e))return;let t=ta(n.day),i=e===1?2:6;n.decision=e,hn(n,t[i],t[i+1]),n.rating=_t(n.rating+t[i+2],4,10),n.morale=_t(n.morale+t[i+3],15,100),qn(n,t[0]+" \xB7 "+t[i])}var ts=15e5,ss=28e3,os=(n,e)=>Et(St[e].price*(n.owners[e]!==void 0?1.35:1)),Ku=[["Koyda g\xFCn bat\u0131m\u0131","Yelken turu","Sailboat"],["Badem bah\xE7esi","Bah\xE7ede tad\u0131m","Leaf"],["R\xFCzg\xE2r kul\xFCb\xFC","S\xF6rf dersi","Waves"],["Sualt\u0131 ke\u015Ffi","Dal\u0131\u015F turu","Anchor"],["\xD6l\xFCdeniz rotas\u0131","Lag\xFCn turu","Sun"],["Plaj kul\xFCb\xFC","Cabana servisi","PalmTree"],["Marina geceleri","Teras konseri","Music"],["\xC7am orman\u0131","Orman y\xFCr\xFCy\xFC\u015F\xFC","Leaf"],["Zeytin hasad\u0131","Zeytinya\u011F\u0131 tad\u0131m\u0131","Utensils"],["Toros rotas\u0131","Kanyon gezisi","Compass"]],ls=["Butik otel","Yat oteli","Saray oteli","B\xFCy\xFCk resort"],Rl=[["Tasar\u0131m odalar","Piyasa fiyat\u0131n\u0131 her seviyede %7 y\xFCkseltir.","Armchair"],["\xD6zel cabana","Her dolu oda i\xE7in 240 \u20BA net ek sat\u0131\u015F sa\u011Flar.","PalmTree"],["G\xFCne\u015F enerjisi","Sabit gideri her seviyede %12 d\xFC\u015F\xFCr\xFCr.","Sun"]],qi=n=>Math.floor(n/10),kt=n=>n.owned.includes(n.selected)?n.selected:-1,In=(n,e)=>n.portfolio?.[e]||{rate:0,service:1,projects:[0,0,0],rating:8.2+yt(e,50)*.63,open:0,experience:!1,nights:0,earned:0,paid:0};function Tn(n,e,t=n.day,i=hr(n,t)){let r=St[e],a=In(n,e),s=qi(e),o=e%10,{rooms:c}=r,{projects:l,service:u,rating:f}=a,d=i,p=d.demand+(yt(t,236+o)-.5)*.135+(o===9&&d.season<.8?.19:0),x=50*Et((4050+s*680+o*48)*d.index*(1+.07*l[0]+.028*(f-8.5))/50),S=a.rate||x,m=(p*.815+.052*(f-8.4)+.014*(n.rating-8)+.034*(u-1))*Math.exp(-1.63*(S/x-1)),h=_t(Et(c*m),0,c),E=h/c,C=h*S,b=h*(l[1]*240+[190,410,735][u]),A=Et(h*(a.experience?(d.rain?.11:.35)+yt(e,t+152)*.26:0)),P=A*(820+30*o),U=Et(c*(920+s*115)*(1-.12*l[2]))+(a.experience?200*Et(c*.7):0),k=Et(C*.137)+U+h*(1240+s*145+[0,395,886][u]),_=C+b+P-k,M=_t(8.55+.56*(u-1)+l[0]*.13+l[1]*.08+(a.experience?.21:0)-Math.max(0,S/x-1)*2.3-Math.max(0,E-.93)*2.2,4,10);return{id:e,rooms:c,guide:x,rate:S,sold:h,occ:E,profit:_,roomRevenue:C,extra:b,tours:P,costs:k,guests:A,target:M,rating:f,m:d}}function wp(n,e,t=n.day){return wt(n.owned.map(i=>Tn(n,i,t,e).profit))}function Pl(n,e,t){let i=In(n,e);return 1e3*Et(St[e].rooms*[19,12,15][t]*(1+i.projects[t]*.7))}function Zu(n,e,t,i){if(!n.owned.includes(e)||n.over)return"\xD6nce tesisi devral.";let r=In(n,e);if(t==="service"&&[0,1,2].includes(i))r.service=i;else if(t==="experience")r.experience=!r.experience;else if(t==="auto")r.rate=0;else if(t==="price"&&[-1,1].includes(i))r.rate=_t(Tn(n,e).rate+i*250,1500,21500);else if(t==="project"&&[0,1,2].includes(i)){if(r.projects[i]>=3)return"Bu yat\u0131r\u0131m tamamland\u0131.";let a=Pl(n,e,i);if(n.cash<a)return"Ortak kasada yeterli para yok.";let s=St[e].name+" \xB7 "+Rl[i][0];hn(n,s,-a),qn(n,s),r.projects[i]++,r.paid+=a}else return"Ge\xE7ersiz se\xE7im.";return n.portfolio??(n.portfolio={}),n.portfolio[e]=r,""}function Tp(n,e){if(n.owned.length){n.portfolio??(n.portfolio={});for(let t of n.owned){let i=In(n,t),r=Tn(n,t,n.day,e);i.earned+=r.profit,i.nights++,i.rating=_t(i.rating+(r.target-i.rating)*.19,4,10),n.portfolio[t]=i}}}function Ap(n){return n.selected!==void 0&&n.selected!==-1&&!n.owned.includes(n.selected)?!1:n.portfolio?Array.isArray(n.portfolio)||typeof n.portfolio!="object"?!1:Object.entries(n.portfolio).every(([e,t])=>String(+e)===e&&n.owned.includes(Number(e))&&t&&typeof t=="object"&&Number.isInteger(t.rate)&&(t.rate===0||t.rate>=1500&&t.rate<=21500)&&[0,1,2].includes(t.service)&&Array.isArray(t.projects)&&t.projects.length===3&&t.projects.every(i=>Number.isInteger(i)&&i>=0&&i<=3)&&typeof t.experience=="boolean"&&[t.rating,t.nights,t.paid,t.earned,t.open].every(Number.isFinite)&&t.rating>=4&&t.rating<=10):n.portfolio===void 0}function Ep(n,e){let t=[Math.ceil(e/12),Math.ceil(e/6),Math.ceil(e*(n.menu===2?.205:.166)),Math.ceil(is(n)/22)],i=t.map((r,a)=>_t(n.staff[a]/Math.max(1,r),0,1.12));return{need:t,coverage:i,eff:wt(i)/4}}function ri(n,e=n.day){let t=hr(n,e),i=Cl(n),r=is(n),a=n.contracts.filter(z=>z.left>e-n.day),s=wt(a.map(z=>z.q)),o=wt(a.map(z=>z.net*z.q)),c=wt(a.map(z=>z.advance/z.n)),l=n.auto&&e>n.day?Vi(n,e):n.rates,u=Vi(n,e),f=i.map((z,q)=>{let X=.78*t.demand+(n.rating-8.6)*.055+(n.condition-90)*.0025+(n.service-1)*.034+Math.max(0,n.boost-(e-n.day))*.025+n.level[1]*.013+n.level[3]*(t.season<.86?.052:.009)+(n.pool?0:-.042),V=l[q]/u[q],fe=X*Math.exp(-1.72*(V-1))*(.97+yt(e,9+q)*.07);return _t(Et(z*fe),0,z-(q?0:s))}),d=wt(f)+s,p=d/r,x=wt(f.map((z,q)=>z*l[q])),S=x+o,m=_t(.32+.1*n.level[6]+(n.rating-8.5)*.035+(n.boost>e-n.day?.17:0),0,.94),h=Et(x*(1-m)*.18),E=d*([400,820,1420][n.menu]+320*n.level[1]+(n.pool?(t.rain?80:420)*n.level[2]+175:0)+380*n.level[3]),C=d*([590,780,1020][n.service]+[230,450,850][n.menu]+n.level[1]*125+n.level[3]*125+n.level[2]*88),b=wt(n.staff.map((z,q)=>z*Al[q])),A=Et((14200+r*2480/10+(n.pool?4300:0))*(1-.16*n.level[5])),P=wp(n,t,e),U=n.term>e-n.day?ss:0,k=S+E-h-C-b-A+P-(U?3e3:0),_=k-c-(U?25e3:0),M=Ep(n,d),N=d===s?1:x/Math.max(1,wt(f.map((z,q)=>z*u[q]))),D=_t(8.95+(M.eff-1)*3.8+(n.condition-90)*.022+(n.morale-80)*.018+(n.service-1)*.38+(n.menu-1)*.18+n.training*.11+n.level[4]*.035-(n.pool?0:.36)-Math.max(0,N-1.02)*2.6,4,10);return{m:t,inv:i,rooms:r,sold:f,count:d,guaranteed:s,occ:p,deal:o,individual:x,fee:h,direct:m,extra:E,serviceCost:C,payroll:b,fixed:A,revenue:S,profit:k,branch:P,flow:_,offset:c,crew:M,satisfaction:D,installment:U,adr:Et(S/Math.max(1,d)),revpar:Et(S/r)}}function ns(n,e,t){let i=e==="buy"?os(n,t):e==="build"?El(n,t):{care:34e3,teach:6e4,boost:24e3,rest:18e3}[e];if(!i||i>n.cash)return"Bu i\u015Flem i\xE7in kasada yeterli para yok.";let r;if(e==="build"){if(n.level[t]>=Hi[t][4])return"Son a\u015Famaya ula\u015Ft\u0131n.";r=Hi[t][0],n.level[t]++}else if(e==="buy"){if(n.owned.includes(t))return"Bu tesis zaten sana ait.";r=St[t].name,n.owned.push(t),n.selected=t,n.portfolio??(n.portfolio={}),n.portfolio[t]={...In(n,t),paid:i,open:n.day},delete n.owners[t]}else if(e==="care"){if(n.condition>=100||n.maintenance)return"Bak\u0131m tamamland\u0131.";r="Genel bak\u0131m",n.condition=Math.min(100,n.condition+28),n.maintenance=!0}else if(e==="teach"){if(n.training>=5)return"T\xFCm e\u011Fitimleri tamamlad\u0131n.";r="Ekip e\u011Fitimi",n.training++,n.morale=_t(n.morale+8,15,100)}else if(e==="boost"){if(n.boost)return"Kampanya h\xE2l\xE2 aktif.";r="Dijital kampanya",n.boost=4}else if(e==="rest"){if(n.morale>=100)return"Ekip morali tam.";r="Ekip primi",n.morale=Math.min(100,n.morale+18)}else return"Ge\xE7ersiz i\u015Flem.";return hn(n,r,-i),qn(n,r+" \xB7 "+Re(-i)),""}function Ju(n){return Array.from({length:7},(e,t)=>ri(n,n.day+t))}function Ll(n){if(n.over)return;n.decision||as(n,2);let e=ri(n),t=n.cash-wt(n.ledger.map(c=>c[1]));Tp(n,e.m),n.cash+=e.flow,n.total+=e.profit,n.yearProfit+=e.profit,n.debt&&(n.term--,n.debt-=25e3),n.rating=_t(n.rating+(e.satisfaction-n.rating)*.16,4,10),n.morale=_t(n.morale+_t((e.crew.eff-1)*16,-8,2)+n.training*.18-.65,15,100),n.condition=_t(n.condition-(.65+.8*e.occ)/e.crew.coverage[3],10,100),n.contracts=n.contracts.filter(c=>--c.left===0?(qn(n,c.agent+" anla\u015Fmas\u0131 tamamland\u0131. "+c.q+" oda serbest."),!1):!0),e.profit>0&&n.green++,e.occ>=.85&&n.full++,n.best=Math.max(n.best,n.rating);let i=rs(n);if(n.day%6===0){let c=St.filter(l=>!n.owned.includes(l.id)&&n.owners[l.id]===void 0);if(c.length){let l=c[Math.floor(yt(n.day,8)*c.length)],u=Math.floor(yt(n.day,10)*Xn.length);n.owners[l.id]=u,qn(n,Xn[u]+", "+l.name+" tesisini sat\u0131n ald\u0131.")}}let r=n.condition<67?"Konum g\xFCzel ama odan\u0131n bak\u0131ma ihtiyac\u0131 var.":e.crew.eff<.9?"Manzara harika, servisi epey bekledik.":e.satisfaction>9.15?["Kahvalt\u0131da herkes bizi ismimizle kar\u015F\u0131lad\u0131. Yine gelece\u011Fiz!","G\xFCn bat\u0131m\u0131nda iskelede olmak unutulmazd\u0131.","Ekibin ilgisine hayran kald\u0131k."][n.day%3]:e.satisfaction>8.3?"Havuz ve odam\u0131z \xE7ok g\xFCzeldi. Tekrar gelmek isteriz.":"Fiyat\u0131na g\xF6re hizmeti biraz zay\u0131f bulduk.",a={day:n.day,profit:e.profit,flow:n.cash-t,occ:e.occ,rating:n.rating,adr:e.adr,revpar:e.revpar,revenue:e.revenue+e.extra,review:r};n.history.push(a),n.history.length>365&&n.history.shift();let s;ea(n.day).getUTCMonth()===4&&ea(n.day).getUTCDate()===31&&(s=n.yearProfit,qn(n,"Y\u0131l sonu faaliyet sonucu \xB7 "+Re(s)),n.yearProfit=0);let o=n.ledger;return n.decision=0,n.maintenance=!1,n.talk={},n.closed=[],n.ledger=[],n.boost=Math.max(0,n.boost-1),n.day++,n.minute=480,n.auto&&(n.rates=Vi(n)),n.cash<-5e5&&(n.over=!0),{...a,q:e,earned:i,changes:o,yearly:s}}function ju(n){return n.debt||n.over?!1:(n.term=60,n.debt=ts,hn(n,"\u0130\u015Fletme kredisi",ts),!0)}function Il(n){if(!n||typeof n!="object"||!Array.isArray(n.contracts))return!1;let e=i=>typeof i=="number"?Number.isFinite(i)&&Math.abs(i)<1e15:typeof i=="string"?i.length<400&&!/[<>]/.test(i):typeof i=="boolean"?!0:i===null||typeof i!="object"?!1:Object.keys(i).every(r=>/^[a-zA-Z0-9]+$/.test(r)&&r!=="constructor"&&e(i[r]));if(!e(n))return!1;let t=(i,r,a,s)=>Array.isArray(i)&&i.length===r&&i.every(o=>Number.isInteger(o)&&o>=a&&o<=s);return!Object.keys(ii()).every(i=>Array.isArray(ii()[i])?Array.isArray(n[i]):typeof n[i]==typeof ii()[i])||!t(n.owned,n.owned.length,0,39)||new Set(n.owned).size!==n.owned.length||n.history.length>365||!n.contracts.every(i=>i&&Xu.includes(i.agent)&&t([i.q,i.n,i.left,i.net,i.advance],5,1,1e8)&&i.left<=i.n&&i.advance%i.n===0)||!n.history.every(i=>i&&[i.day,i.profit,i.occ,i.rating].every(Number.isFinite)&&typeof i.review=="string")||!n.notes.every(i=>Array.isArray(i)&&Number.isInteger(i[0])&&typeof i[1]=="string")||!n.ledger.every(i=>Array.isArray(i)&&typeof i[0]=="string"&&Number.isFinite(i[1]))||!t([n.service,n.menu,n.decision],3,0,2)||![0,1].includes(n.pool)||!Number.isInteger(n.goal)||n.goal<0||n.goal>1e4||n.term*25e3!==n.debt||!n.level.every((i,r)=>i<=Hi[r]?.[4])||!Object.keys(n.owners).every(i=>St[i]&&Xn[n.owners[i]]&&!n.owned.includes(+i))?!1:Ap(n)&&n.v===1&&Wi(n)>=0&&Number.isInteger(n.day)&&n.day>=1&&n.day<1e6&&Number.isFinite(n.cash)&&Number.isFinite(n.rating)&&Number.isFinite(n.minute)&&t(n.staff,4,1,25)&&t(n.rates,3,1e3,42e3)&&t(n.level,7,0,4)&&Array.isArray(n.history)&&Array.isArray(n.ledger)&&Array.isArray(n.notes)&&Array.isArray(n.contracts)&&Array.isArray(n.owned)&&Object.keys(ii()).every(i=>typeof n[i]==typeof ii()[i])}var cs=6500;function Qu(n,e,t=0){if(![7,30].includes(e)||n.over||n.day<4||n.cash<1e5)return null;let i=n.cash,r=n.rating,a=[],s=n.day,o=0,c=0;for(let u=0;u<e&&!n.over&&n.cash>=1e5;u++){if(!n.decision){let f=ta(n.day),d=p=>f[p+1]+f[p+2]*[145e3,35e3,37e4][t]+f[p+3]*(n.morale<60?2200:690);as(n,d(2)>d(6)?1:2)}n.condition<73&&!n.maintenance&&!ns(n,"care")&&o++,n.morale<54&&!ns(n,"rest")&&c++,hn(n,"Genel m\xFCd\xFCr \xFCcreti",-cs),a.push(Ll(n))}let l={first:s,last:n.day-1,count:a.length,net:n.cash-i,rating:r,profit:wt(a.map(u=>u.profit)),occ:wt(a.map(u=>u.occ))/a.length,maintenance:o,bonus:c};return qn(n,"Genel m\xFCd\xFCr \xB7 "+l.count+" g\xFCn, net nakit de\u011Fi\u015Fimi "+Re(l.net)),l}function Dl(n){let e=Xn.map((t,i)=>{let r=Object.keys(n.owners).filter(a=>n.owners[a]===i).map(Number);return{name:t,rooms:36+i*5+wt(r.map(a=>St[a].rooms)),count:1+r.length}});return e.push({name:"Marea",rooms:is(n)+wt(n.owned.map(t=>St[t].rooms)),count:n.owned.length+1}),e.sort((t,i)=>i.rooms-t.rooms)}function fs(n,e){let t=kt(n),i=t===-1?n:In(n,t);i.rating=_t(i.rating+e,4,10),t!==-1&&(n.portfolio??(n.portfolio={}),n.portfolio[t]=i)}function us(n,e){let t=kt(n),i=t<0?n:In(n,t),r=t<0?ri(n):Tn(n,t),a=Math.min(e==="spa"?8:12,Math.floor((t<0?r.count:r.sold)*(.24+yt(n.day,t+98)*.16)));if(e==="exclusive"){let c=t<0?r.adr:r.rate;return{count:a?1:0,choices:[["\xDCcretli y\xFCkseltme",Et(c*.68/50)*50,.016],["Balay\u0131 ikram\u0131",-920,.1]],done:i[e]===n.day}}let o=e==="spa"?[["\xD6zel hamam seans\u0131",a*950,.015],["Misafirlere ikram et",-a*180,.085]]:[["\xC7ay ve kitap saati",a*380,.03],["Yerel yazar bulu\u015Fmas\u0131",-a*145,.07]];return{count:a,choices:o,done:i[e]===n.day}}function ed(n,e,t){if(n.over||!["spa","salon","exclusive"].includes(e)||![0,1].includes(t))return!1;let{count:i,choices:r,done:a}=us(n,e),[s,o,c]=r[t];if(!i||a||n.cash+o<0&&o<0)return!1;fs(n,c);let l=kt(n),u=l<0?n:n.portfolio[l];u[e]=n.day;let f=(l<0?"Marea Bodrum":St[l].name)+" \xB7 "+s;return hn(n,f,o),qn(n,f+" \xB7 "+i+" ki\u015Fi"),!0}var Ul=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];var kl=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Fl=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Bl=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Nl=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Ol=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];var zl=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];var Hl=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];var Vl=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Gl=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];var Wl=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var ds=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var ql=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];var Xl=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var hs=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];var ps=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];var Yl=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];var $l=[["path",{d:"M20 6 9 17l-5-5"}]];var Kl=[["path",{d:"m6 9 6 6 6-6"}]];var Zl=[["path",{d:"m9 18 6-6-6-6"}]];var Jl=[["path",{d:"m18 15-6-6-6 6"}]];var jl=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];var ra=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var Ql=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var ec=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var tc=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var nc=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var ic=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var rc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var ac=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"}],["path",{d:"M20 16a8 8 0 1 0-16 0"}],["path",{d:"M12 4v4"}],["path",{d:"M10 4h4"}]];var sc=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1"}],["path",{d:"M17 14v7"}],["path",{d:"M7 14v7"}],["path",{d:"M17 3v3"}],["path",{d:"M7 3v3"}],["path",{d:"M10 14 2.3 6.3"}],["path",{d:"m14 6 7.7 7.7"}],["path",{d:"m8 6 8 8"}]];var oc=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var ms=[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"}],["circle",{cx:"18",cy:"16",r:"3"}],["circle",{cx:"6",cy:"19",r:"3"}]];var lc=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var cc=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var fc=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var uc=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];var xs=[["path",{d:"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{d:"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{d:"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{d:"M8 18h1"}]];var dc=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var hc=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var pc=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var mc=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];var xc=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var gc=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var yc=[["circle",{cx:"6",cy:"15",r:"4"}],["circle",{cx:"18",cy:"15",r:"4"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"}]];var vc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var _c=[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 16 6 6"}],["circle",{cx:"16",cy:"9",r:"2.9"}],["circle",{cx:"6",cy:"5",r:"3"}]];var Mc=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"}],["path",{d:"m21 3 1 11h-2"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"}],["path",{d:"M3 4h8"}]];var Sc=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var bc=[["path",{d:"M10 22v-6.57"}],["path",{d:"M12 11h.01"}],["path",{d:"M12 7h.01"}],["path",{d:"M14 15.43V22"}],["path",{d:"M15 16a5 5 0 0 0-6 0"}],["path",{d:"M16 11h.01"}],["path",{d:"M16 7h.01"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 7h.01"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var wc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var Tc=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];var Ac=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var gs=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Ec=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];var Cc=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var Rc=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Pc=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Lc=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Ic=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var Dc=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];var Uc=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var kc=[["path",{d:"M5 12h14"}]];var Fc=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Bc=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var Nc=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var ys=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var Oc=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var zc=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]];var Hc=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];var Vc=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var vs=[["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6"}],["path",{d:"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6"}],["path",{d:"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5"}],["circle",{cx:"16",cy:"4",r:"1",fill:"currentColor"}]];var Gc=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var Wc=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var qc=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Xc=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var Yc=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var $c=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Kc=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];var Zc=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Jc=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var jc=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];var Qc=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var ef=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];var tf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var nf=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var rf=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var aa=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];var af=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var sa=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];var _s=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var sf=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Ms=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];var of=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var lf=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var cf=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var Ss=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var ff=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var uf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var nd={Settings:Jc,ChevronUp:Jl,ChevronDown:Kl,ChevronRight:Zl,ChevronsRight:jl,Wallet:cf,BedDouble:zl,Star:ef,Plus:qc,Minus:kc,Expand:lc,Sun:tf,Moon:Fc,CloudRain:tc,Volume2:of,VolumeX:lf,MapPin:Rc,Menu:Ic,Users:sf,Globe:vc,Utensils:Ms,Waves:Ss,Gift:gc,Heart:Sc,Sailboat:Kc,Camera:Xl,Clock:ec,MessageCircle:Dc,Coffee:nc,ConciergeBell:ac,Anchor:Ul,Leaf:Cc,Music:ms,Landmark:Ac,SlidersHorizontal:Qc,Bell:Hl,ChartNoAxesCombined:Yl,Map:Pc,HandCoins:_c,Wrench:ff,FileSignature:xs,TrendingUp:af,Building2:ds,BriefcaseBusiness:Wl,CircleHelp:ra,ChartPie:ps,KeyRound:Tc,Footprints:pc,Hotel:bc,Pause:Vc,Play:Wc,FastForward:uc,Award:Ol,Flag:dc,Boxes:Gl,Eye:fc,EyeOff:cc,Move3d:ys,Fullscreen:mc,Maximize:Lc,Minimize:Uc,X:uf,Check:$l,CalendarDays:ql,ArrowRight:Bl,RotateCcw:$c,RefreshCw:Yc,Save:Zc,TriangleAlert:sa,ArrowUpRight:Nl,PanelTop:Hc,NotebookText:zc,Download:oc,Info:wc,Sunset:nf,Armchair:kl,Compass:rc,MousePointer2:Bc,Target:rf,BookOpen:Vl,Handshake:Mc,Construction:sc,LayoutGrid:Ec,ChartColumn:hs,ShieldCheck:jc,Gem:xc,Layers:gs,Receipt:Xc,Coins:ic,ClipboardList:Ql,Accessibility:vs,Navigation:Oc,Focus:hc,ArrowLeft:Fl,Glasses:yc,UserRound:_s,Mouse:Nc,Plane:Gc,PalmTree:aa,Umbrella:aa},Ue=(n,e=20)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(nd[n]||nd.Info).map(([t,i])=>"<"+t+" "+Object.entries(i).filter(([r])=>r!=="key").map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")+"</svg>";var Cp=n=>"assets/coast/"+n%10+".webp";function pr(n){let e=qi(n);return`<span class="facade"><i style="background-image:url('${Cp(n)}');background-position:${e%2?99.5:.5}% ${e>=2?99.5:.5}%"></i></span>`}var id=["Marinadan kalkan guletlerle sakin koylara yelken a\xE7\u0131l\u0131yor.","Badem a\u011Fa\xE7lar\u0131n\u0131n alt\u0131nda yerel \xFCreticilerle tad\u0131m sofralar\u0131 kuruluyor.","R\xFCzg\xE2rl\u0131 koyda ilk kez s\xF6rf yapacak misafirlere ders veriliyor.","Dal\u0131\u015F ekibi k\xFC\xE7\xFCk gruplar\u0131 sabah teknesiyle a\xE7\u0131k denize \xE7\u0131kar\u0131yor.","Misafirler lag\xFCn\xFCn sakin sular\u0131nda rehberli bir geziye kat\u0131l\u0131yor.","Plajda \xF6zel servisli g\xF6lgelikler g\xFCnl\xFCk rezerve ediliyor.","G\xFCn bat\u0131m\u0131n\u0131n ard\u0131ndan terasta akustik konser ba\u015Fl\u0131yor.","Sabah y\xFCr\xFCy\xFC\u015F\xFC \xE7am orman\u0131ndan ge\xE7ip tenha bir koyda bitiyor.","Zeytinya\u011F\u0131 tad\u0131m\u0131nda misafirlere yerel \xFCreticiler e\u015Flik ediyor.","Rehberler g\xFCn\xFCn ilk \u0131\u015F\u0131\u011F\u0131yla kanyon rotas\u0131na \xE7\u0131k\u0131yor."],bs=[["site","Hotel","Otelim"],["priceDesk","TrendingUp","Fiyatlar"],["local","Compass","Deneyim"],["serviceDesk","Users","Hizmet"],["works","Building2","Yat\u0131r\u0131m"],["siteCash","ChartColumn","Finans"],["chain","Globe","Zincir"]];function rd(n){let{btn:e,action:t,box:i,section:r,line:a,tiles:s,tile:o,bar:c,p:l,positive:u,cash:f,signed:d}=n,p=-1,x=0,S=(A,P)=>{A==="class"&&(p=P),A==="sort"&&(x=P),A==="reset"&&(p=-1)},m=A=>`<div class="buttons">${A.join("")}</div>`;function h(A){let P=St[A];return`<div class="handover">${Ue("KeyRound",40)}<small>DEV\u0130R TAMAMLANDI</small><h2>${P.name}</h2><p>${P.rooms} oda art\u0131k senin y\xF6netiminde.</p></div>`}function E(A,P,U){let k=St[P];return`<div class="overline">${Ue("MapPin",15)} ${ls[qi(P)].toLocaleUpperCase("tr")} &nbsp; / &nbsp; ${k.rooms} ODA</div><h2>${k.name}</h2>
   <div class="heroInfo"><span>${U.sold} oda dolu</span> <i></i> ${e("open:siteCash",d(U.profit)+" bug\xFCn "+Ue("ArrowUpRight",14))}</div>
   <div class="heroActions">${e("open:site",Ue("SlidersHorizontal",17)+" Oteli y\xF6net","glass")}${e("switch:-1",Ue("ArrowLeft",16)+" Bodrum\u2019a d\xF6n","glass")}</div>`}function C(A,P){let U=kt(A),k=St.filter(z=>P===1?A.owned.includes(z.id):P===2?A.owners[z.id]!=null:!A.owned.includes(z.id)&&A.owners[z.id]==null);k=k.filter(z=>p<0||qi(z.id)===p);let _=hr(A),M=ri(A),N=k.map(z=>({...z,q:Tn(A,z.id,A.day,_),cost:os(A,z.id)}));N.sort((z,q)=>x===1?q.q.profit-z.q.profit:x===2?q.rooms-z.rooms:z.cost-q.cost);function D(z){let q=z.id,X=P===1,V=q===-1;return e(X?"switch:"+q:"property:"+q,`<div class="postcard">${V?'<span class="originalHotel"></span>':pr(q)}
    <small class="stamp">${Ue(V?"Star":X?"KeyRound":A.owners[q]!=null?"Award":"BedDouble",14)}${V?"Ana otel":X?"Portf\xF6y\xFCm":Xn[A.owners[q]]||ls[qi(q)]}</small>
    <div class="cardName"><h2>${z.name}</h2><span>${z.rooms} oda &nbsp; \xB7 &nbsp; ${It(z.q.occ)} doluluk</span></div></div>
    <div class="cardBase"><div><small>${X?"G\xFCnl\xFCk k\xE2r":"Devir bedeli"}</small><b>${X?d(z.q.profit):Re(z.cost)}</b></div>
    <span>${X?U===q?"Aktif":"Ge\xE7":"\u0130ncele"} ${Ue("ArrowRight",14)}</span></div>`,"propertyCard"+(q===U?" active":""))}return`<div class="shelf">
    <div class="shelfTop"><div><small>MAREA &nbsp; / &nbsp; COLLECTION</small>
    <h2>K\u0131y\u0131daki oteller</h2></div>
    ${e("open:rank",Ue("Award",17)+" S\u0131ralama","rankLink")}</div>
    <div class="totals">${Ue("Building2",16)} ${1+A.owned.length} otel <i></i>${M.rooms+wt(A.owned.map(z=>St[z].rooms))} oda<i></i>${Ue("Wallet",15)} ${f(A.cash)}</div>
    <div class="options">${["Pazar","Otellerim","Rakipler"].map((z,q)=>e("tab:"+q,z+" "+[40-A.owned.length-Object.keys(A.owners).length,A.owned.length+1,Object.keys(A.owners).length][q],q===P?"on":"")).join("")}</div>
    <div class="filterRow">${["T\xFCm\xFC","Maison","Marina","Palace","Grand"].map((z,q)=>e("filter:class:"+(q-1),z,q-1===p?"on":"")).join("")}</div>
    <div class="sortRow"><small>${P===2?"Rakip devir pay\u0131 %35":P===1?"Y\xF6netmek i\xE7in bir otel se\xE7":"Sat\u0131n almadan \xF6nce gezebilirsin"}</small>${e("filter:sort:"+(x+1)%3,["Fiyat \u2191","K\xE2r \u2193","Oda \u2193"][x])}</div>
    <div class="shelfCards">${P===1&&p===-1?D({id:-1,name:"Marea Bodrum",rooms:M.rooms,q:{...M,profit:M.profit-M.branch}}):""}${N.map(D).join("")}</div>
    ${!N.length&&!(P===1&&p===-1)?l("Bu se\xE7imde otel yok. Di\u011Fer gruplar\u0131 inceleyebilirsin."):""}</div>`}function b(A,P,U){let k=St[P],_=Tn(A,P),M=In(A,P),N=P%10,[D,z,q]=Ku[N],X=os(A,P),V=`<div class="postcard cover">${pr(P)}<div class="cardName"><small>${ls[qi(P)].toLocaleUpperCase("tr")} \xB7 ${_.rooms} ODA</small><h2>${k.name}</h2></div></div>`,fe=s(o("Doluluk",It(_.occ)),o("Gecelik",Re(_.rate)),o("G\xFCnl\xFCk k\xE2r",d(_.profit),u(_.profit))),Q=bs.slice(1,6).map(([Ee,Fe,qe])=>e("open:"+Ee,Ue(Fe,18)+qe+Ue("ChevronRight",15),"siteRow")).join(""),ue=r(k.name,Vt(_.rating,2)+" / 10")+fe,me=t("open:site","Otel \xF6zetine d\xF6n","ArrowLeft","secondary"),_e=i(a("Oda cirosu",Re(_.roomRevenue))+a("Ek hizmetler",Re(_.extra))+a(z,Re(_.tours))+a("Giderler",Re(-_.costs))+"<hr>"+a("G\xFCnl\xFCk net",d(_.profit),u(_.profit)));if(U==="property")return V+fe+m([t("inspect:"+P,"3B \xF6n izleme","Footprints","secondary"),t("open:chain","Pazara d\xF6n","ArrowLeft","secondary")])+i(a("Sat\u0131c\u0131",Xn[A.owners[P]]||"Ba\u011F\u0131ms\u0131z i\u015Fletme")+a("Devir bedeli",Re(X))+a("Kalan b\xFCt\xE7e",Re(A.cash-X),u(A.cash-X))+t("buy:buy:"+P,"Sat\u0131n al ve otele ge\xE7","KeyRound","primary",X>A.cash))+(X>A.cash?l("Bu tesisi devralmak i\xE7in "+Re(X-A.cash)+" daha gerekiyor."):"")+r(D)+l(id[N])+r("Bug\xFCnk\xFC tahmin")+_e;if(U==="site")return V+fe+t("walk:1","Lobiden tura ba\u015Fla","Footprints","secondary")+r("\u015Eube y\xF6netimi",Vt(_.rating,2)+" / 10")+Q+t("open:chain","Otellerim","Globe","secondary")+t("switch:-1","Marea Bodrum\u2019a d\xF6n","ArrowLeft","secondary");if(U==="priceDesk")return ue+i(a("Piyasa \xF6nerisi",Re(_.guide))+a("Dolu oda",_.sold+" / "+_.rooms)+c(_.occ*100)+r("Gecelik fiyat")+`<div class="priceControl">${e("manage:price:-1",Ue("Minus",18),"icon",'aria-label="250 lira azalt"')}<h2>${Re(_.rate)}</h2>${e("manage:price:1",Ue("Plus",18),"icon",'aria-label="250 lira art\u0131r"')}</div>`+l(M.rate?"Bu \u015Fubede sabit fiyat kullan\u0131l\u0131yor.":"Fiyat piyasa ve puanla birlikte g\xFCncelleniyor.")+t("manage:auto:0","Otomatik fiyat","RefreshCw","secondary",!M.rate))+r("Yedi g\xFCnl\xFCk tahmin")+Array.from({length:7},(Ee,Fe)=>{let qe=Tn(A,P,A.day+Fe);return a(Lt(A.day+Fe)+" \xB7 "+It(qe.occ),d(qe.profit),u(qe.profit))}).join("")+me;if(U==="serviceDesk")return ue+r("Hizmet standard\u0131")+`<div class="options">${["Ekonomik","Klasik","\u0130mza"].map((Ee,Fe)=>e("manage:service:"+Fe,Ee,M.service===Fe?"on":"")).join("")}</div>`+l("Hizmet seviyesi maliyeti, talebi ve kapan\u0131\u015Fta misafir puan\u0131n\u0131 etkiler.")+i(a("Bug\xFCnk\xFC puan",Vt(_.rating,2))+a("Beklenen hizmet puan\u0131",Vt(_.target,2))+c(_.target*10))+_e+me;if(U==="local")return V+r(D)+l(id[N])+i(a("G\xFCnl\xFCk organizasyon",Re(200*Math.round(_.rooms*.7)))+a("Kat\u0131l\u0131mc\u0131",_.guests+" ki\u015Fi")+a("Kat\u0131l\u0131mc\u0131 ba\u015F\u0131na",Re(820+30*N))+a("Beklenen ciro",Re(_.tours))+t("manage:experience:0",z+(M.experience?" \xB7 Kapat":" \xB7 A\xE7"),q,M.experience?"secondary":"primary"))+fe+me;if(U==="works")return ue+r("Kal\u0131c\u0131 yat\u0131r\u0131mlar",f(A.cash))+Rl.map(([Ee,Fe,qe],Be)=>{let ne=M.projects[Be],j=Pl(A,P,Be);return i(a(Ue(qe,18)+" "+Ee,ne+" / 3")+c(ne*100/3)+l(Fe)+(ne===3?l("Tamamland\u0131"):t("manage:project:"+Be,"Geli\u015Ftir \xB7 "+Re(j),"","secondary",j>A.cash)))}).join("")+me;if(U==="siteCash")return ue+_e+r("Yat\u0131r\u0131m\u0131n geri d\xF6n\xFC\u015F\xFC")+i(a("Takip edilen g\xFCn",M.nights)+a("Toplam yat\u0131r\u0131m",Re(M.paid))+a("Birikmi\u015F k\xE2r",d(M.earned),u(M.earned))+(M.paid?a("Kar\u015F\u0131lanan pay",It(M.earned/M.paid))+c(100*M.earned/M.paid):l("Mali takip bu s\xFCr\xFCmde ba\u015Flad\u0131.")))+l("Net sonu\xE7 grup kasas\u0131na otomatik eklenir. Grup raporu t\xFCm tesislerin toplam\u0131n\u0131 g\xF6sterir.")+t("open:finance","Grup finans\u0131","ChartColumn","secondary")+me}return{gallery:C,sitePanel:b,hud:E,init:S,welcome:h}}var ws=n=>document.querySelector(n);function ad(){let n=ws("#scene"),e=ws("#photo"),t=ws("#pins"),i=e.getContext("2d"),r=document.createElement("div"),a=document.createElement("div");r.id="coast",r.append(a),n.prepend(r);let s=1,o=0,c=0,l=1,u=1,f=1,d=1,p=!0,x=0,S=-1,m=document.createElement("div");m.id="estate",m.hidden=!0,r.append(m);function h(D){S!==D&&(S=D,s=1,x=0,c=0,m.hidden=D<0,a.hidden=D>=0,r.classList.toggle("selectedHotel",D>=0),m.innerHTML=D>=0?pr(D):"",U())}let E=!1,C=new Map,b=0,A=!0,P=-1;function U(){f=innerWidth,d=innerHeight,E=f/d<1.11;let D=S>=0?4/3:E?911/1727:1672/941;r.classList.toggle("tall",E),l=Math.max(f,d*D)*s,u=l/D,(e.width!==f||e.height!==d)&&(e.width=f,e.height=d),o=Math.max(f-l,Math.min(0,(f-l)/2+x*l)),c=Math.max(d-u,Math.min(0,(d-u)/2+c)),r.style.cssText=`width:${l}px;height:${u}px;transform:translate3d(${o}px,${c}px,0)`,c-=(d-u)/2,A=!0,k()}function k(){for(let D of t.children){let z=+D.dataset.x,q=+D.dataset.y,X=o+l*z,V=(d-u)/2+c+u*q;if(E){let fe=+D.dataset.i;X=o+l*[.288,.618,.767,.418][fe],V=(d-u)/2+c+u*[.554,.492,.578,.624][fe]}else s<1.1&&d<540&&(V=Math.max(V,d*.45));if(s===1){let fe=E&&f<=710?56:f<=840?110:150;X=Math.min(Math.max(57,X),f-fe),E&&d<670&&+D.dataset.i==3&&(V=Math.min(V,d-230),X=f<420?f*.37:f*.49)}D.style.left=X+"px",D.style.top=V+"px",D.style.visibility=V<110||V>d-58||X<10||X>f-10?"hidden":""}}function _(D,z=f/2,q=d/2){let X=Math.max(1,Math.min(2.8,s*D))/s;s*=X,x+=(z-f/2)*(1-X)/(l*X),c=c*X+(q-d/2)*(1-X),s===1&&(x=0,c=0),U()}function M(D){if(!p||!C.has(D.pointerId))return;let z=C.get(D.pointerId),q=D.clientX-z[0],X=D.clientY-z[1],V=[...C.entries()].find(([fe])=>fe!==D.pointerId)?.[1];if(V){let fe=(Q,ue)=>Math.hypot(Q-V[0],ue-V[1]);_(fe(D.clientX,D.clientY)/Math.max(1,fe(...z)),D.clientX,D.clientY)}else s>1&&(x=(o-(f-l)/2+q)/l,c+=X,U());C.set(D.pointerId,[D.clientX,D.clientY]),b+=Math.abs(q)+Math.abs(X)}e.onpointerdown=D=>{e.setPointerCapture(D.pointerId),C.set(D.pointerId,[D.clientX,D.clientY]),b=0},e.onpointermove=M,e.onpointerup=e.onpointercancel=D=>C.delete(D.pointerId),e.onwheel=D=>{D.preventDefault(),_(Math.exp(-.0014*D.deltaY),D.clientX,D.clientY)},e.ondblclick=D=>_(s>1?.3:1.55,D.clientX,D.clientY);function N(D,z,q,X){if((f!==innerWidth||d!==innerHeight)&&U(),!p||!A&&D-P<(X?450:42))return;A=!1,P=D;let V=Math.max(0,Math.min(1,(z-1060)/170));if(a.style.opacity=V,S>=0&&m.style.setProperty("--twilight",V),r.style.filter=q?"saturate(.65) brightness(.8)":"",i.clearRect(0,0,f,d),X)return;let fe=D*.001;if(q){i.lineWidth=1.2,i.strokeStyle="rgba(228,240,252,.38)",i.beginPath();for(let Q=0;Q<270;Q++){let ue=(Q*53.67+fe*122)%(f+30)-20,me=(Q*Q*2.67+fe*640)%d;i.moveTo(ue,me),i.lineTo(ue+2,me+11)}i.stroke()}else if(S<0){let Q=(d-u)/2+c;for(let ue=1;ue<480;ue++){let me=ue*7.54321%1,_e=ue*ue*1.312167%1,Ee=Math.sin(fe*(1+me*2)+ue*73.2);if(Ee<.64)continue;let Fe=ue<135?.402+me*.216:.26+me*.74,qe=E?ue<135?.605+(_e-.5)*.015-.065*(Fe-.5):.73+_e*.24:ue<135?.591+(_e-.5)*.045-.23*(Fe-.5):.835+_e*.16+(Fe<.5?.29*(.5-Fe):0),Be=o+l*Fe,ne=Q+u*qe;i.fillStyle=V>.5?`rgba(255,207,123,${Ee-.64})`:`rgba(255,255,239,${Ee-.64})`,i.fillRect(Be+Math.sin(fe+ue)*4,ne,Ee*3.7,1.2)}if(V<.75)for(let ue=0;ue<4;ue++){let me=o+l*((.09+fe*.012+ue*.018)%1.35),_e=Q+u*((E?.32:.12)+Math.sin(fe*.32+ue)*.011+ue*.006),Ee=l*(.0035+ue*43e-5),Fe=Math.sin(fe*4+ue)*Ee*.42;i.strokeStyle=`rgba(30,48,62,${.72-V})`,i.lineWidth=1.4,i.beginPath(),i.moveTo(me-Ee,_e-Fe),i.quadraticCurveTo(me-.5*Ee,_e-.4*Ee,me,_e),i.quadraticCurveTo(me+.5*Ee,_e-.4*Ee,me+Ee,_e-Fe),i.stroke()}}}return window.addEventListener("resize",U),U(),{property:h,paint:N,position:k,scale:_,reset:()=>_(.1),setActive(D){p=D,e.hidden=r.hidden=!D,ws("#world").hidden=D,D&&U()}}}var Pd=0,Xf=1,Ld=2;var Yf=1,yo=2,jn=3,ui=0,qt=1,yn=2,pi=0,Ji=1,$f=2,Kf=3,Zf=4,Id=5,Ci=100,Dd=101,Ud=102,kd=103,Fd=104,Bd=200,Nd=201,Od=202,zd=203,Xs=204,Ys=205,Hd=206,Vd=207,Gd=208,Wd=209,qd=210,Xd=211,Yd=212,$d=213,Kd=214,vo=0,_o=1,Mo=2,ji=3,So=4,bo=5,wo=6,To=7,Na=0,Zd=1,Jd=2,mi=0,jd=1,Qd=2,eh=3,th=4,nh=5,ih=6,rh=7;var Jf=300,ir=301,rr=302,Ao=303,Eo=304,Oa=306,Pr=1e3,Ei=1001,$s=1002,fn=1003,ah=1004;var za=1005;var Nn=1006,Co=1007;var Ui=1008;var zn=1009,jf=1010,Qf=1011,Vr=1012,Ro=1013,ki=1014,Hn=1015,Fi=1016,Po=1017,Lo=1018,Gr=1020,eu=35902,tu=35899,nu=1021,iu=1022,Rn=1023,Lr=1026,Wr=1027,Io=1028,Do=1029,ru=1030,Uo=1031;var ko=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,Fo=35840,Bo=35841,No=35842,Oo=35843,zo=36196,Ho=37492,Vo=37496,Go=37808,Wo=37809,qo=37810,Xo=37811,Yo=37812,$o=37813,Ko=37814,Zo=37815,Jo=37816,jo=37817,Qo=37818,el=37819,tl=37820,nl=37821,il=36492,rl=36494,al=36495,sl=36283,ol=36284,ll=36285,cl=36286;var ma=2300,Ks=2301,Ws=2302,Bf=2400,Nf=2401,Of=2402;var sh=3200,oh=3201;var qa=0,lh=1,xi="",Ft="srgb",Qi="srgb-linear",xa="linear",ft="srgb";var Zi=7680;var zf=519,ch=512,fh=513,uh=514,au=515,dh=516,hh=517,ph=518,mh=519,Hf=35044,su=35048;var ou="300 es",Fn=2e3,ga=2001;var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var df=Math.PI/180,Zs=180/Math.PI;function Xa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Rp(n,e){return(n%e+e)%e}function hf(n,e,t){return(1-t)*n+t*e}function oa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=a[s+0],p=a[s+1],x=a[s+2],S=a[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=S;return}if(f!==S||c!==d||l!==p||u!==x){let m=1-o,h=c*d+l*p+u*x+f*S,E=h>=0?1:-1,C=1-h*h;if(C>Number.EPSILON){let A=Math.sqrt(C),P=Math.atan2(A,h*E);m=Math.sin(m*P)/A,o=Math.sin(o*P)/A}let b=o*E;if(c=c*m+d*b,l=l*m+p*b,u=u*m+x*b,f=f*m+S*b,m===1-o){let A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=a[s],d=a[s+1],p=a[s+2],x=a[s+3];return e[t]=o*x+u*f+c*p-l*d,e[t+1]=c*x+u*d+l*f-o*p,e[t+2]=l*x+u*p+o*d-c*f,e[t+3]=u*x-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),f=o(a/2),d=c(i/2),p=c(r/2),x=c(a/2);switch(s){case"XYZ":this._x=d*u*f+l*p*x,this._y=l*p*f-d*u*x,this._z=l*u*x+d*p*f,this._w=l*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+l*p*x,this._y=l*p*f-d*u*x,this._z=l*u*x-d*p*f,this._w=l*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-l*p*x,this._y=l*p*f+d*u*x,this._z=l*u*x+d*p*f,this._w=l*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-l*p*x,this._y=l*p*f+d*u*x,this._z=l*u*x-d*p*f,this._w=l*u*f+d*p*x;break;case"YZX":this._x=d*u*f+l*p*x,this._y=l*p*f+d*u*x,this._z=l*u*x-d*p*f,this._w=l*u*f-d*p*x;break;case"XZY":this._x=d*u*f-l*p*x,this._y=l*p*f-d*u*x,this._z=l*u*x+d*p*f,this._w=l*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*c,this._y=r*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-r*o,this._w=s*u-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=s*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+c*l+s*f-o*u,this.y=i+c*u+o*l-a*f,this.z=r+c*f+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pf=new W,sd=new hi,Ke=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],p=i[5],x=i[8],S=r[0],m=r[3],h=r[6],E=r[1],C=r[4],b=r[7],A=r[2],P=r[5],U=r[8];return a[0]=s*S+o*E+c*A,a[3]=s*m+o*C+c*P,a[6]=s*h+o*b+c*U,a[1]=l*S+u*E+f*A,a[4]=l*m+u*C+f*P,a[7]=l*h+u*b+f*U,a[2]=d*S+p*E+x*A,a[5]=d*m+p*C+x*P,a[8]=d*h+p*b+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*s-o*l,d=o*c-u*a,p=l*a-s*c,x=t*f+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=f*S,e[1]=(r*l-u*i)*S,e[2]=(o*i-r*s)*S,e[3]=d*S,e[4]=(u*t-r*c)*S,e[5]=(r*a-o*t)*S,e[6]=p*S,e[7]=(i*c-l*t)*S,e[8]=(s*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mf.makeScale(e,t)),this}rotate(e){return this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mf=new Ke;function lu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xh(){let n=Ir("canvas");return n.style.display="block",n}var od={};function Dr(n){n in od||(od[n]=!0,console.warn(n))}function gh(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var ld=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let n={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ft&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ft&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?xa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qi]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var it=Pp();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Js=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Ir("canvas")),mr.width=e.width,mr.height=e.height;let r=mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=fi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fi(t[i]/255)*255):t[i]=fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lp=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(xf(r[s].image)):a.push(xf(r[s]))}else a=xf(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Js.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,gf=new W,Kt=class n extends di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,r=Ei,a=Nn,s=Ui,o=Rn,c=zn,l=n.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Xa(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Jf;Kt.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],p=c[5],x=c[9],S=c[2],m=c[6],h=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+S)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,b=(p+1)/2,A=(h+1)/2,P=(u+d)/4,U=(f+S)/4,k=(x+m)/4;return C>b&&C>A?C<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(C),r=P/i,a=U/i):b>A?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=P/r,a=k/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=U/a,r=k/a),this.set(i,r,a,t),this}let E=Math.sqrt((m-x)*(m-x)+(f-S)*(f-S)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(f-S)/E,this.z=(d-u)/E,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},js=class extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Kt(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends js{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qs=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Dn):Dn.fromBufferAttribute(a,s),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ts.copy(i.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),As.subVectors(this.max,la),xr.subVectors(e.a,la),gr.subVectors(e.b,la),yr.subVectors(e.c,la),_i.subVectors(gr,xr),Mi.subVectors(yr,gr),Xi.subVectors(xr,yr);let t=[0,-_i.z,_i.y,0,-Mi.z,Mi.y,0,-Xi.z,Xi.y,_i.z,0,-_i.x,Mi.z,0,-Mi.x,Xi.z,0,-Xi.x,-_i.y,_i.x,0,-Mi.y,Mi.x,0,-Xi.y,Xi.x,0];return!yf(t,xr,gr,yr,As)||(t=[1,0,0,0,1,0,0,0,1],!yf(t,xr,gr,yr,As))?!1:(Es.crossVectors(_i,Mi),t=[Es.x,Es.y,Es.z],yf(t,xr,gr,yr,As))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new W,new W,new W,new W,new W,new W,new W,new W],Dn=new W,Ts=new Yn,xr=new W,gr=new W,yr=new W,_i=new W,Mi=new W,Xi=new W,la=new W,As=new W,Es=new W,Yi=new W;function yf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Yi.fromArray(n,a);let o=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Dp=new Yn,ca=new W,vf=new W,Ri=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(vf)),this.expandByPoint(ca.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new W,_f=new W,Cs=new W,Si=new W,Mf=new W,Rs=new W,Sf=new W,va=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_f.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(_f);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Cs),o=Si.dot(this.direction),c=-Si.dot(Cs),l=Si.lengthSq(),u=Math.abs(1-s*s),f,d,p,x;if(u>0)if(f=s*c-o,d=s*o-c,x=a*u,f>=0)if(d>=-x)if(d<=x){let S=1/u;f*=S,d*=S,p=f*(f+s*d+2*o)+d*(s*f+d+2*c)+l}else d=a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-s*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(f=Math.max(0,-(s*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l);else d=s>0?-a:a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(_f).addScaledVector(Cs,d),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let i=si.dot(this.direction),r=si.dot(si)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,a){Mf.subVectors(t,e),Rs.subVectors(i,e),Sf.crossVectors(Mf,Rs);let s=this.direction.dot(Sf),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Si.subVectors(this.origin,e);let c=o*this.direction.dot(Rs.crossVectors(Si,Rs));if(c<0)return null;let l=o*this.direction.dot(Mf.cross(Si));if(l<0||c+l>s)return null;let u=-o*Si.dot(Sf);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class n{constructor(e,t,i,r,a,s,o,c,l,u,f,d,p,x,S,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,u,f,d,p,x,S,m)}set(e,t,i,r,a,s,o,c,l,u,f,d,p,x,S,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=a,h[5]=s,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=x,h[11]=S,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),a=1/vr.setFromMatrixColumn(e,1).length(),s=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let d=s*u,p=s*f,x=o*u,S=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+x*l,t[5]=d-S*l,t[9]=-o*c,t[2]=S-d*l,t[6]=x+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*u,p=c*f,x=l*u,S=l*f;t[0]=d+S*o,t[4]=x*o-p,t[8]=s*l,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-x,t[6]=S+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*u,p=c*f,x=l*u,S=l*f;t[0]=d-S*o,t[4]=-s*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=s*u,t[9]=S-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*u,p=s*f,x=o*u,S=o*f;t[0]=c*u,t[4]=x*l-p,t[8]=d*l+S,t[1]=c*f,t[5]=S*l+d,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,x=o*c,S=o*l;t[0]=c*u,t[4]=S-d*f,t[8]=x*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*f+x,t[10]=d-S*f}else if(e.order==="XZY"){let d=s*c,p=s*l,x=o*c,S=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+S,t[5]=s*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*u,t[10]=S*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,kp)}lookAt(e,t,i){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),bi.crossVectors(i,pn),bi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),bi.crossVectors(i,pn)),bi.normalize(),Ps.crossVectors(pn,bi),r[0]=bi.x,r[4]=Ps.x,r[8]=pn.x,r[1]=bi.y,r[5]=Ps.y,r[9]=pn.y,r[2]=bi.z,r[6]=Ps.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],p=i[13],x=i[2],S=i[6],m=i[10],h=i[14],E=i[3],C=i[7],b=i[11],A=i[15],P=r[0],U=r[4],k=r[8],_=r[12],M=r[1],N=r[5],D=r[9],z=r[13],q=r[2],X=r[6],V=r[10],fe=r[14],Q=r[3],ue=r[7],me=r[11],_e=r[15];return a[0]=s*P+o*M+c*q+l*Q,a[4]=s*U+o*N+c*X+l*ue,a[8]=s*k+o*D+c*V+l*me,a[12]=s*_+o*z+c*fe+l*_e,a[1]=u*P+f*M+d*q+p*Q,a[5]=u*U+f*N+d*X+p*ue,a[9]=u*k+f*D+d*V+p*me,a[13]=u*_+f*z+d*fe+p*_e,a[2]=x*P+S*M+m*q+h*Q,a[6]=x*U+S*N+m*X+h*ue,a[10]=x*k+S*D+m*V+h*me,a[14]=x*_+S*z+m*fe+h*_e,a[3]=E*P+C*M+b*q+A*Q,a[7]=E*U+C*N+b*X+A*ue,a[11]=E*k+C*D+b*V+A*me,a[15]=E*_+C*z+b*fe+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],p=e[14],x=e[3],S=e[7],m=e[11],h=e[15];return x*(+a*c*f-r*l*f-a*o*d+i*l*d+r*o*p-i*c*p)+S*(+t*c*p-t*l*d+a*s*d-r*s*p+r*l*u-a*c*u)+m*(+t*l*f-t*o*p-a*s*f+i*s*p+a*o*u-i*l*u)+h*(-r*o*u-t*c*f+t*o*d+r*s*f-i*s*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],p=e[11],x=e[12],S=e[13],m=e[14],h=e[15],E=f*m*l-S*d*l+S*c*p-o*m*p-f*c*h+o*d*h,C=x*d*l-u*m*l-x*c*p+s*m*p+u*c*h-s*d*h,b=u*S*l-x*f*l+x*o*p-s*S*p-u*o*h+s*f*h,A=x*f*c-u*S*c-x*o*d+s*S*d+u*o*m-s*f*m,P=t*E+i*C+r*b+a*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=E*U,e[1]=(S*d*a-f*m*a-S*r*p+i*m*p+f*r*h-i*d*h)*U,e[2]=(o*m*a-S*c*a+S*r*l-i*m*l-o*r*h+i*c*h)*U,e[3]=(f*c*a-o*d*a-f*r*l+i*d*l+o*r*p-i*c*p)*U,e[4]=C*U,e[5]=(u*m*a-x*d*a+x*r*p-t*m*p-u*r*h+t*d*h)*U,e[6]=(x*c*a-s*m*a-x*r*l+t*m*l+s*r*h-t*c*h)*U,e[7]=(s*d*a-u*c*a+u*r*l-t*d*l-s*r*p+t*c*p)*U,e[8]=b*U,e[9]=(x*f*a-u*S*a-x*i*p+t*S*p+u*i*h-t*f*h)*U,e[10]=(s*S*a-x*o*a+x*i*l-t*S*l-s*i*h+t*o*h)*U,e[11]=(u*o*a-s*f*a-u*i*l+t*f*l+s*i*p-t*o*p)*U,e[12]=A*U,e[13]=(u*S*r-x*f*r+x*i*d-t*S*d-u*i*m+t*f*m)*U,e[14]=(x*o*r-s*S*r-x*i*c+t*S*c+s*i*m-t*o*m)*U,e[15]=(s*f*r-u*o*r+u*i*c-t*f*c-s*i*d+t*o*d)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*s,0,l*c-r*o,u*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,f=o+o,d=a*l,p=a*u,x=a*f,S=s*u,m=s*f,h=o*f,E=c*l,C=c*u,b=c*f,A=i.x,P=i.y,U=i.z;return r[0]=(1-(S+h))*A,r[1]=(p+b)*A,r[2]=(x-C)*A,r[3]=0,r[4]=(p-b)*P,r[5]=(1-(d+h))*P,r[6]=(m+E)*P,r[7]=0,r[8]=(x+C)*U,r[9]=(m-E)*U,r[10]=(1-(d+S))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=vr.set(r[0],r[1],r[2]).length(),s=vr.set(r[4],r[5],r[6]).length(),o=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);let l=1/a,u=1/s,f=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=Fn,c=!1){let l=this.elements,u=2*a/(t-e),f=2*a/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),x,S;if(c)x=a/(s-a),S=s*a/(s-a);else if(o===Fn)x=-(s+a)/(s-a),S=-2*s*a/(s-a);else if(o===ga)x=-s/(s-a),S=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Fn,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),x,S;if(c)x=1/(s-a),S=s/(s-a);else if(o===Fn)x=-2/(s-a),S=-(s+a)/(s-a);else if(o===ga)x=-1/(s-a),S=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vr=new W,Un=new rt,Up=new W(0,0,0),kp=new W(1,1,1),bi=new W,Ps=new W,pn=new W,fd=new rt,ud=new hi,xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,dd=new W,_r=new hi,oi=new rt,Ls=new W,fa=new W,Bp=new W,Np=new hi,hd=new W(1,0,0),pd=new W(0,1,0),md=new W(0,0,1),xd={type:"added"},Op={type:"removed"},Mr={type:"childadded",child:null},bf={type:"childremoved",child:null},Ut=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new xn,i=new hi,r=new W(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ke}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ls.copy(e):Ls.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(fa,Ls,this.up):oi.lookAt(Ls,fa,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(oi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,Bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new W(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new W,li=new W,wf=new W,ci=new W,Sr=new W,br=new W,gd=new W,Tf=new W,Af=new W,Ef=new W,Cf=new ot,Rf=new ot,Pf=new ot,Ai=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),kn.subVectors(e,t),r.cross(kn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){kn.subVectors(r,t),li.subVectors(i,t),wf.subVectors(e,t);let s=kn.dot(kn),o=kn.dot(li),c=kn.dot(wf),l=li.dot(li),u=li.dot(wf),f=s*l-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,p=(l*c-o*u)*d,x=(s*u-o*c)*d;return a.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ci.x),c.addScaledVector(s,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Cf.setScalar(0),Rf.setScalar(0),Pf.setScalar(0),Cf.fromBufferAttribute(e,t),Rf.fromBufferAttribute(e,i),Pf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Cf,a.x),s.addScaledVector(Rf,a.y),s.addScaledVector(Pf,a.z),s}static isFrontFacing(e,t,i,r){return kn.subVectors(i,t),li.subVectors(e,t),kn.cross(li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Sr.subVectors(r,i),br.subVectors(a,i),Tf.subVectors(e,i);let c=Sr.dot(Tf),l=br.dot(Tf);if(c<=0&&l<=0)return t.copy(i);Af.subVectors(e,r);let u=Sr.dot(Af),f=br.dot(Af);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector(Sr,s);Ef.subVectors(e,a);let p=Sr.dot(Ef),x=br.dot(Ef);if(x>=0&&p<=x)return t.copy(a);let S=p*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(br,o);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return gd.subVectors(a,r),o=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(gd,o);let h=1/(m+S+d);return s=S*h,o=d*h,t.copy(i).addScaledVector(Sr,s).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Lf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=Rp(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Lf(s,a,e+1/3),this.g=Lf(s,a,e),this.b=Lf(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=yh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace($t.copy(this),e),Math.round(tt($t.r*255,0,255))*65536+Math.round(tt($t.g*255,0,255))*256+Math.round(tt($t.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,a=$t.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let f=s-o;switch(l=u<=.5?f/(s+o):f/(2-s-o),s){case i:c=(r-a)/f+(r<a?6:0);break;case r:c=(a-i)/f+2;break;case a:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ft){it.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Is);let i=hf(wi.h,Is.h,t),r=hf(wi.s,Is.s,t),a=hf(wi.l,Is.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ze;ze.NAMES=yh;var zp=0,$n=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Xa(),this.name="",this.type="Material",this.blending=Ji,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xs,this.blendDst=Ys,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xs&&(i.blendSrc=this.blendSrc),this.blendDst!==Ys&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new W,Ds=new $e,Hp=0,cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oa(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oa(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oa(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),r=on(r,this.array),a=on(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hf&&(e.usage=this.usage),e}};var _a=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ma=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mt=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vp=0,An=new rt,If=new Ut,wr=new W,mn=new Yn,ua=new Yn,Gt=new W,Zt=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lu(e)?Ma:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];mn.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(mn.min,ua.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,ua.max),mn.expandByPoint(Gt)):(mn.expandByPoint(ua.min),mn.expandByPoint(ua.max))}mn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Gt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Gt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Gt.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(e,l),Gt.add(wr)),r=Math.max(r,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<i.count;k++)o[k]=new W,c[k]=new W;let l=new W,u=new W,f=new W,d=new $e,p=new $e,x=new $e,S=new W,m=new W;function h(k,_,M){l.fromBufferAttribute(i,k),u.fromBufferAttribute(i,_),f.fromBufferAttribute(i,M),d.fromBufferAttribute(a,k),p.fromBufferAttribute(a,_),x.fromBufferAttribute(a,M),u.sub(l),f.sub(l),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[k].add(S),o[_].add(S),o[M].add(S),c[k].add(m),c[_].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let k=0,_=E.length;k<_;++k){let M=E[k],N=M.start,D=M.count;for(let z=N,q=N+D;z<q;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let C=new W,b=new W,A=new W,P=new W;function U(k){A.fromBufferAttribute(r,k),P.copy(A);let _=o[k];C.copy(_),C.sub(A.multiplyScalar(A.dot(_))).normalize(),b.crossVectors(P,_);let N=b.dot(c[k])<0?-1:1;s.setXYZW(k,C.x,C.y,C.z,N)}for(let k=0,_=E.length;k<_;++k){let M=E[k],N=M.start,D=M.count;for(let z=N,q=N+D;z<q;z+=3)U(e.getX(z+0)),U(e.getX(z+1)),U(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new W,a=new W,s=new W,o=new W,c=new W,l=new W,u=new W,f=new W;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,S),s.fromBufferAttribute(t,m),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),p=0,x=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*u;for(let h=0;h<u;h++)d[x++]=l[p++]}return new cn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],f=a[l];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new rt,$i=new va,Us=new Ri,vd=new W,ks=new W,Fs=new W,Bs=new W,Df=new W,Ns=new W,_d=new W,Os=new W,ct=class extends Ut{constructor(e=new Zt,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ns.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let u=o[c],f=a[c];u!==0&&(Df.fromBufferAttribute(f,e),s?Ns.addScaledVector(Df,u):Ns.addScaledVector(Df.sub(t),u))}t.add(Ns)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(a),$i.copy(e.ray).recast(e.near),!(Us.containsPoint($i.origin)===!1&&($i.intersectSphere(Us,vd)===null||$i.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(yd.copy(a).invert(),$i.copy(e.ray).applyMatrix4(yd),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,S=d.length;x<S;x++){let m=d[x],h=s[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=E,A=C;b<A;b+=3){let P=o.getX(b),U=o.getX(b+1),k=o.getX(b+2);r=zs(this,h,e,i,l,u,f,P,U,k),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=x,h=S;m<h;m+=3){let E=o.getX(m),C=o.getX(m+1),b=o.getX(m+2);r=zs(this,s,e,i,l,u,f,E,C,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let x=0,S=d.length;x<S;x++){let m=d[x],h=s[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=E,A=C;b<A;b+=3){let P=b,U=b+1,k=b+2;r=zs(this,h,e,i,l,u,f,P,U,k),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let m=x,h=S;m<h;m+=3){let E=m,C=m+1,b=m+2;r=zs(this,s,e,i,l,u,f,E,C,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Gp(n,e,t,i,r,a,s,o){let c;if(e.side===qt?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===ui,o),c===null)return null;Os.copy(o),Os.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Os);return l<t.near||l>t.far?null:{distance:l,point:Os.clone(),object:n}}function zs(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,ks),n.getVertexPosition(c,Fs),n.getVertexPosition(l,Bs);let u=Gp(n,e,t,i,ks,Fs,Bs,_d);if(u){let f=new W;Ai.getBarycoord(_d,ks,Fs,Bs,f),r&&(u.uv=Ai.getInterpolatedAttribute(r,o,c,l,f,new $e)),a&&(u.uv1=Ai.getInterpolatedAttribute(a,o,c,l,f,new $e)),s&&(u.normal=Ai.getInterpolatedAttribute(s,o,c,l,f,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new W,materialIndex:0};Ai.getNormal(ks,Fs,Bs,d.normal),u.face=d,u.barycoord=f}return u}var Kn=class n extends Zt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,t,e,s,a,0),x("z","y","x",1,-1,i,t,-e,s,a,1),x("x","z","y",1,1,e,i,t,r,s,2),x("x","z","y",1,-1,e,i,-t,r,s,3),x("x","y","z",1,-1,e,t,i,r,a,4),x("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function x(S,m,h,E,C,b,A,P,U,k,_){let M=b/U,N=A/k,D=b/2,z=A/2,q=P/2,X=U+1,V=k+1,fe=0,Q=0,ue=new W;for(let me=0;me<V;me++){let _e=me*N-z;for(let Ee=0;Ee<X;Ee++){let Fe=Ee*M-D;ue[S]=Fe*E,ue[m]=_e*C,ue[h]=q,l.push(ue.x,ue.y,ue.z),ue[S]=0,ue[m]=0,ue[h]=P>0?1:-1,u.push(ue.x,ue.y,ue.z),f.push(Ee/U),f.push(1-me/k),fe+=1}}for(let me=0;me<k;me++)for(let _e=0;_e<U;_e++){let Ee=d+_e+X*me,Fe=d+_e+X*(me+1),qe=d+(_e+1)+X*(me+1),Be=d+(_e+1)+X*me;c.push(Ee,Fe,Be),c.push(Fe,qe,Be),Q+=6}o.addGroup(p,Q,_),p+=Q,d+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let r in i)e[r]=i[r]}return e}function Wp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var fl={clone:ar,merge:jt},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sa=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new W,Md=new $e,Sd=new $e,Bt=class extends Sa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Md,Sd),t.subVectors(Sd,Md)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(df*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Ar=1,eo=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(Tr,Ar,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Tr,Ar,e,t);a.layers=this.layers,this.add(a);let s=new Bt(Tr,Ar,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Tr,Ar,e,t);o.layers=this.layers,this.add(o);let c=new Bt(Tr,Ar,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Tr,Ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ba=class extends Kt{constructor(e=[],t=ir,i,r,a,s,o,c,l,u){super(e,t,i,r,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Kn(5,5,5),a=new Jt({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:pi});a.uniforms.tEquirect.value=t;let s=new ct(r,a),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Nn),new eo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Bn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),h=this._getHandJoint(l,S);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ta=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var no=class extends Kt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=fn,u=fn,f,d){super(null,s,o,c,l,u,r,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=class extends cn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new rt,bd=new rt,Hs=[],wd=new Yn,$p=new rt,da=new ct,ha=new Ri,er=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),wd.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),ha.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Er),bd.multiplyMatrices(i,Er),da.matrixWorld=bd,da.raycast(e,Hs);for(let s=0,o=Hs.length;s<o;s++){let c=Hs[s];c.instanceId=a,c.object=this,t.push(c)}Hs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(r*this.count),r,this.count,Io,Hn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uf=new W,Kp=new W,Zp=new Ke,ln=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Uf.subVectors(i,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(Uf).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Ri,Jp=new $e(.5,.5),Vs=new W,Br=class{constructor(e=new ln,t=new ln,i=new ln,r=new ln,a=new ln,s=new ln){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],f=a[5],d=a[6],p=a[7],x=a[8],S=a[9],m=a[10],h=a[11],E=a[12],C=a[13],b=a[14],A=a[15];if(r[0].setComponents(l-s,p-u,h-x,A-E).normalize(),r[1].setComponents(l+s,p+u,h+x,A+E).normalize(),r[2].setComponents(l+o,p+f,h+S,A+C).normalize(),r[3].setComponents(l-o,p-f,h-S,A-C).normalize(),i)r[4].setComponents(c,d,m,b).normalize(),r[5].setComponents(l-c,p-d,h-m,A-b).normalize();else if(r[4].setComponents(l-c,p-d,h-m,A-b).normalize(),t===Fn)r[5].setComponents(l+c,p+d,h+m,A+b).normalize();else if(t===ga)r[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Jp.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Vs.x=r.normal.x>0?e.max.x:e.min.x,Vs.y=r.normal.y>0?e.max.y:e.min.y,Vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tr=class extends Kt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends Kt{constructor(e,t,i=ki,r,a,s,o=fn,c=fn,l,u=Lr,f=1){if(u!==Lr&&u!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,a,s,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Zn=class n extends Zt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let u=[],f=[],d=[],p=[],x=0,S=[],m=i/2,h=0;E(),s===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(p,2));function E(){let b=new W,A=new W,P=0,U=(t-e)/i;for(let k=0;k<=a;k++){let _=[],M=k/a,N=M*(t-e)+e;for(let D=0;D<=r;D++){let z=D/r,q=z*c+o,X=Math.sin(q),V=Math.cos(q);A.x=N*X,A.y=-M*i+m,A.z=N*V,f.push(A.x,A.y,A.z),b.set(X,U,V).normalize(),d.push(b.x,b.y,b.z),p.push(z,1-M),_.push(x++)}S.push(_)}for(let k=0;k<r;k++)for(let _=0;_<a;_++){let M=S[_][k],N=S[_+1][k],D=S[_+1][k+1],z=S[_][k+1];(e>0||_!==0)&&(u.push(M,N,z),P+=3),(t>0||_!==a-1)&&(u.push(N,D,z),P+=3)}l.addGroup(h,P,0),h+=P}function C(b){let A=x,P=new $e,U=new W,k=0,_=b===!0?e:t,M=b===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let N=x;for(let D=0;D<=r;D++){let q=D/r*c+o,X=Math.cos(q),V=Math.sin(q);U.x=_*V,U.y=m*M,U.z=_*X,f.push(U.x,U.y,U.z),d.push(0,M,0),P.x=X*.5+.5,P.y=V*.5*M+.5,p.push(P.x,P.y),x++}for(let D=0;D<r;D++){let z=A+D,q=N+D;b===!0?u.push(q,q+1,z):u.push(q+1,q,z),k+=3}l.addGroup(h,k,b===!0?1:2),h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class n extends Zn{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},io=class n extends Zt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),u(),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(a.slice(),3)),this.setAttribute("uv",new mt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let C=new W,b=new W,A=new W;for(let P=0;P<t.length;P+=3)p(t[P+0],C),p(t[P+1],b),p(t[P+2],A),c(C,b,A,E)}function c(E,C,b,A){let P=A+1,U=[];for(let k=0;k<=P;k++){U[k]=[];let _=E.clone().lerp(b,k/P),M=C.clone().lerp(b,k/P),N=P-k;for(let D=0;D<=N;D++)D===0&&k===P?U[k][D]=_:U[k][D]=_.clone().lerp(M,D/N)}for(let k=0;k<P;k++)for(let _=0;_<2*(P-k)-1;_++){let M=Math.floor(_/2);_%2===0?(d(U[k][M+1]),d(U[k+1][M]),d(U[k][M])):(d(U[k][M+1]),d(U[k+1][M+1]),d(U[k+1][M]))}}function l(E){let C=new W;for(let b=0;b<a.length;b+=3)C.x=a[b+0],C.y=a[b+1],C.z=a[b+2],C.normalize().multiplyScalar(E),a[b+0]=C.x,a[b+1]=C.y,a[b+2]=C.z}function u(){let E=new W;for(let C=0;C<a.length;C+=3){E.x=a[C+0],E.y=a[C+1],E.z=a[C+2];let b=m(E)/2/Math.PI+.5,A=h(E)/Math.PI+.5;s.push(b,1-A)}x(),f()}function f(){for(let E=0;E<s.length;E+=6){let C=s[E+0],b=s[E+2],A=s[E+4],P=Math.max(C,b,A),U=Math.min(C,b,A);P>.9&&U<.1&&(C<.2&&(s[E+0]+=1),b<.2&&(s[E+2]+=1),A<.2&&(s[E+4]+=1))}}function d(E){a.push(E.x,E.y,E.z)}function p(E,C){let b=E*3;C.x=e[b+0],C.y=e[b+1],C.z=e[b+2]}function x(){let E=new W,C=new W,b=new W,A=new W,P=new $e,U=new $e,k=new $e;for(let _=0,M=0;_<a.length;_+=9,M+=6){E.set(a[_+0],a[_+1],a[_+2]),C.set(a[_+3],a[_+4],a[_+5]),b.set(a[_+6],a[_+7],a[_+8]),P.set(s[M+0],s[M+1]),U.set(s[M+2],s[M+3]),k.set(s[M+4],s[M+5]),A.copy(E).add(C).add(b).divideScalar(3);let N=m(A);S(P,M+0,E,N),S(U,M+2,C,N),S(k,M+4,b,N)}}function S(E,C,b,A){A<0&&E.x===1&&(s[C]=E.x-1),b.x===0&&b.z===0&&(s[C]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function h(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Pa=class n extends io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Cn=class n extends Zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,f=e/o,d=t/c,p=[],x=[],S=[],m=[];for(let h=0;h<u;h++){let E=h*d-s;for(let C=0;C<l;C++){let b=C*f-a;x.push(b,-E,0),S.push(0,0,1),m.push(C/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let E=0;E<o;E++){let C=E+l*h,b=E+l*(h+1),A=E+1+l*(h+1),P=E+1+l*h;p.push(C,b,P),p.push(b,A,P)}this.setIndex(p),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(S,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},La=class n extends Zt{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],u=[],f=e,d=(t-e)/r,p=new W,x=new $e;for(let S=0;S<=r;S++){for(let m=0;m<=i;m++){let h=a+m/i*s;p.x=f*Math.cos(h),p.y=f*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=d}for(let S=0;S<r;S++){let m=S*(i+1);for(let h=0;h<i;h++){let E=h+m,C=E,b=E+i+1,A=E+i+2,P=E+1;o.push(C,b,P),o.push(b,A,P)}}this.setIndex(o),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Jn=class n extends Zt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,u=[],f=new W,d=new W,p=[],x=[],S=[],m=[];for(let h=0;h<=i;h++){let E=[],C=h/i,b=0;h===0&&s===0?b=.5/t:h===i&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let P=A/t;f.x=-e*Math.cos(r+P*a)*Math.sin(s+C*o),f.y=e*Math.cos(s+C*o),f.z=e*Math.sin(r+P*a)*Math.sin(s+C*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),m.push(P+b,1-C),E.push(l++)}u.push(E)}for(let h=0;h<i;h++)for(let E=0;E<t;E++){let C=u[h][E+1],b=u[h][E],A=u[h+1][E],P=u[h+1][E+1];(h!==0||s>0)&&p.push(C,b,P),(h!==i-1||c<Math.PI)&&p.push(b,A,P)}this.setIndex(p),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(S,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pi=class n extends Zt{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],u=new W,f=new W,d=new W;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let S=x/r*a,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(x/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let S=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,h=(r+1)*(p-1)+x,E=(r+1)*p+x;s.push(S,m,E),s.push(m,h,E)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Li=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nr=class extends $n{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wt=class extends $n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},so=class extends nr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bf,endingEnd:Bf}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Nf:a=e,o=2*t-i;break;case Of:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nf:s=e,c=2*i-t;break;case Of:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),S=x*x,m=S*x,h=-d*m+2*d*S-d*x,E=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*x+1,C=(-1-p)*m+(1.5+p)*S+.5*x,b=p*m-p*S;for(let A=0;A!==o;++A)a[A]=h*s[u+A]+E*s[l+A]+C*s[c+A]+b*s[f+A];return a}},oo=class extends nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==o;++d)a[d]=s[l+d]*f+s[c+d]*u;return a}},lo=class extends nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Ws}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&jp(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ws,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let S=t[f+x];if(S!==t[d+x]||S!==t[p+x]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let f=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ks;var Ii=class extends gn{constructor(e,t,i){super(e,t,i)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ma;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}};co.prototype.ValueTypeName="color";var fo=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}};fo.prototype.ValueTypeName="number";var uo=class extends nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)hi.slerpFlat(a,0,s,l-o,s,l,c);return a}},Ia=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends gn{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ma;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}};ho.prototype.ValueTypeName="vector";var qs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},po=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vh=new po,Or=class{constructor(e){this.manager=e!==void 0?e:vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,mo=class extends Or{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=qs.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=Cr.get(s);f===void 0&&(f=[],Cr.set(s,f)),f.push({onLoad:t,onError:r})}return s}let o=Ir("img");function c(){u(),t&&t(this);let f=Cr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Cr.delete(this),a.manager.itemEnd(e)}function l(f){u(),r&&r(f),qs.remove(`image:${e}`);let d=Cr.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(f)}Cr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qs.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}};var zr=class extends Or{constructor(e){super(e)}load(e,t,i,r){let a=new Kt,s=new mo(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Hr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Da=class extends Hr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kf=new rt,Td=new W,Ad=new W,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ed=new rt,pa=new W,Ff=new W,Vf=class extends xo{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),pa.setFromMatrixPosition(e.matrixWorld),i.position.copy(pa),Ff.copy(i.position),Ff.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ff),i.updateMatrixWorld(),r.makeTranslation(-pa.x,-pa.y,-pa.z),Ed.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ed,i.coordinateSystem,i.reversedDepth)}},Ua=class extends Hr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Vf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ka=class extends Sa{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gf=class extends xo{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Gf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var go=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fu="\\[\\]\\.:\\/",Qp=new RegExp("["+fu+"]","g"),uu="[^"+fu+"]",em="[^"+fu.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",uu),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),am=new RegExp("^"+tm+nm+im+rm+"$"),sm=["material","materials","bones","map"],Wf=class{constructor(e,t,i){let r=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);sm.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Wf;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zM=new Float32Array(1);var Cd=new rt,Ba=class{constructor(e,t,i=0,r=1/0){this.ray=new va(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(e,t=!0,i=[]){return qf(e,this,i,t),i.sort(Rd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)qf(e[r],this,i,t);return i.sort(Rd),i}};function Rd(n,e){return n.distance-e.distance}function qf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)qf(a[s],e,t,!0)}}function du(n,e,t,i){let r=om(i);switch(t){case nu:return n*e;case Io:return n*e/r.components*r.byteLength;case Do:return n*e/r.components*r.byteLength;case ru:return n*e*2/r.components*r.byteLength;case Uo:return n*e*2/r.components*r.byteLength;case iu:return n*e*3/r.components*r.byteLength;case Rn:return n*e*4/r.components*r.byteLength;case ko:return n*e*4/r.components*r.byteLength;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Oo:return Math.max(n,16)*Math.max(e,8)/4;case Fo:case No:return Math.max(n,8)*Math.max(e,8)/2;case zo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case il:case rl:case al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sl:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ll:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function om(n){switch(n){case zn:case jf:return{byteLength:1,components:1};case Vr:case Qf:case Fi:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case ki:case Ro:case Hn:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gh(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function cm(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],S=f[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++d,f[d]=S)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let S=f[p];n.bufferSubData(l,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:a,update:s}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,n0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,l0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,c0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,v0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ex=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ux=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:fm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:hm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:xm,aomap_pars_fragment:gm,batching_pars_vertex:ym,batching_vertex:vm,begin_vertex:_m,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Im,common:Dm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:km,displacementmap_pars_vertex:Fm,displacementmap_vertex:Bm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Om,colorspace_fragment:zm,colorspace_pars_fragment:Hm,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:n0,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:s0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:f0,lights_fragment_end:u0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:x0,map_pars_fragment:g0,map_particle_fragment:y0,map_particle_pars_fragment:v0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:E0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:F0,opaque_fragment:B0,packing:N0,premultiplied_alpha_fragment:O0,project_vertex:z0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:X0,shadowmap_vertex:Y0,shadowmask_pars_fragment:$0,skinbase_vertex:K0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:rx,uv_pars_fragment:ax,uv_pars_vertex:sx,uv_vertex:ox,worldpos_vertex:lx,background_vert:cx,background_frag:fx,backgroundCube_vert:ux,backgroundCube_frag:dx,cube_vert:hx,cube_frag:px,depth_vert:mx,depth_frag:xx,distanceRGBA_vert:gx,distanceRGBA_frag:yx,equirect_vert:vx,equirect_frag:_x,linedashed_vert:Mx,linedashed_frag:Sx,meshbasic_vert:bx,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Ex,meshmatcap_frag:Cx,meshnormal_vert:Rx,meshnormal_frag:Px,meshphong_vert:Lx,meshphong_frag:Ix,meshphysical_vert:Dx,meshphysical_frag:Ux,meshtoon_vert:kx,meshtoon_frag:Fx,points_vert:Bx,points_frag:Nx,shadow_vert:Ox,shadow_frag:zx,sprite_vert:Hx,sprite_frag:Vx},ye={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Qn={basic:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:jt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:jt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:jt([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:jt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:jt([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:jt([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:jt([ye.common,ye.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:jt([ye.lights,ye.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Qn.physical={uniforms:jt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ul={r:0,b:0,g:0},sr=new xn,Gx=new rt;function Wx(n,e,t,i,r,a,s){let o=new ze(0),c=a===!0?0:1,l,u,f=null,d=0,p=null;function x(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?t:e).get(b)),b}function S(C){let b=!1,A=x(C);A===null?h(o,c):A&&A.isColor&&(h(A,1),b=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(C,b){let A=x(b);A&&(A.isCubeTexture||A.mapping===Oa)?(u===void 0&&(u=new ct(new Kn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ar(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,U,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),sr.copy(b.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(sr)),u.material.toneMapped=it.getTransfer(A.colorSpace)!==ft,(f!==A||d!==A.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=A,d=A.version,p=n.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ct(new Cn(2,2),new Jt({name:"BackgroundMaterial",uniforms:ar(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=it.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,p=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function h(C,b){C.getRGB(ul,cu(n)),i.buffers.color.setClear(ul.r,ul.g,ul.b,b,s)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),c=b,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,h(o,c)},render:S,addToRenderList:m,dispose:E}}function qx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),a=r,s=!1;function o(M,N,D,z,q){let X=!1,V=f(z,D,N);a!==V&&(a=V,l(a.object)),X=p(M,z,D,q),X&&x(M,z,D,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,b(M,N,D,z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,N,D){let z=D.wireframe===!0,q=i[M.id];q===void 0&&(q={},i[M.id]=q);let X=q[N.id];X===void 0&&(X={},q[N.id]=X);let V=X[z];return V===void 0&&(V=d(c()),X[z]=V),V}function d(M){let N=[],D=[],z=[];for(let q=0;q<t;q++)N[q]=0,D[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,N,D,z){let q=a.attributes,X=N.attributes,V=0,fe=D.getAttributes();for(let Q in fe)if(fe[Q].location>=0){let me=q[Q],_e=X[Q];if(_e===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),me===void 0||me.attribute!==_e||_e&&me.data!==_e.data)return!0;V++}return a.attributesNum!==V||a.index!==z}function x(M,N,D,z){let q={},X=N.attributes,V=0,fe=D.getAttributes();for(let Q in fe)if(fe[Q].location>=0){let me=X[Q];me===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(me=M.instanceColor));let _e={};_e.attribute=me,me&&me.data&&(_e.data=me.data),q[Q]=_e,V++}a.attributes=q,a.attributesNum=V,a.index=z}function S(){let M=a.newAttributes;for(let N=0,D=M.length;N<D;N++)M[N]=0}function m(M){h(M,0)}function h(M,N){let D=a.newAttributes,z=a.enabledAttributes,q=a.attributeDivisors;D[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),q[M]!==N&&(n.vertexAttribDivisor(M,N),q[M]=N)}function E(){let M=a.newAttributes,N=a.enabledAttributes;for(let D=0,z=N.length;D<z;D++)N[D]!==M[D]&&(n.disableVertexAttribArray(D),N[D]=0)}function C(M,N,D,z,q,X,V){V===!0?n.vertexAttribIPointer(M,N,D,q,X):n.vertexAttribPointer(M,N,D,z,q,X)}function b(M,N,D,z){S();let q=z.attributes,X=D.getAttributes(),V=N.defaultAttributeValues;for(let fe in X){let Q=X[fe];if(Q.location>=0){let ue=q[fe];if(ue===void 0&&(fe==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),fe==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let me=ue.normalized,_e=ue.itemSize,Ee=e.get(ue);if(Ee===void 0)continue;let Fe=Ee.buffer,qe=Ee.type,Be=Ee.bytesPerElement,ne=qe===n.INT||qe===n.UNSIGNED_INT||ue.gpuType===Ro;if(ue.isInterleavedBufferAttribute){let j=ue.data,K=j.stride,se=ue.offset;if(j.isInstancedInterleavedBuffer){for(let ie=0;ie<Q.locationSize;ie++)h(Q.location+ie,j.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<Q.locationSize;ie++)m(Q.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let ie=0;ie<Q.locationSize;ie++)C(Q.location+ie,_e/Q.locationSize,qe,me,K*Be,(se+_e/Q.locationSize*ie)*Be,ne)}else{if(ue.isInstancedBufferAttribute){for(let j=0;j<Q.locationSize;j++)h(Q.location+j,ue.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let j=0;j<Q.locationSize;j++)m(Q.location+j);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let j=0;j<Q.locationSize;j++)C(Q.location+j,_e/Q.locationSize,qe,me,_e*Be,_e/Q.locationSize*j*Be,ne)}}else if(V!==void 0){let me=V[fe];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(Q.location,me);break;case 3:n.vertexAttrib3fv(Q.location,me);break;case 4:n.vertexAttrib4fv(Q.location,me);break;default:n.vertexAttrib1fv(Q.location,me)}}}}E()}function A(){k();for(let M in i){let N=i[M];for(let D in N){let z=N[D];for(let q in z)u(z[q].object),delete z[q];delete N[D]}delete i[M]}}function P(M){if(i[M.id]===void 0)return;let N=i[M.id];for(let D in N){let z=N[D];for(let q in z)u(z[q].object),delete z[q];delete N[D]}delete i[M.id]}function U(M){for(let N in i){let D=i[N];if(D[M.id]===void 0)continue;let z=D[M.id];for(let q in z)u(z[q].object),delete z[q];delete D[M.id]}}function k(){_(),s=!0,a!==r&&(a=r,l(a.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:k,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function Xx(n,e,t){let i;function r(l){i=l}function a(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function s(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,i,1)}function c(l,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)s(l[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let x=0;for(let S=0;S<f;S++)x+=u[S]*d[S];t.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Yx(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(U){return!(U!==Rn&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let k=U===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==zn&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Hn&&!k)}function c(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:b,vertexTextures:A,maxSamples:P}}function $x(n){let e=this,t=null,i=0,r=!1,a=!1,s=new ln,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||x===null||x.length===0||a&&!m)a?u(null):l();else{let E=a?0:i,C=E*4,b=h.clippingState||null;c.value=b,b=u(x,d,C,p);for(let A=0;A!==C;++A)b[A]=t[A];h.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,x){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=c.value,x!==!0||m===null){let h=p+S*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let C=0,b=p;C!==S;++C,b+=4)s.copy(f[C]).applyMatrix4(E,o),s.normal.toArray(m,b),m[b+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function Kx(n){let e=new WeakMap;function t(s,o){return o===Ao?s.mapping=ir:o===Eo&&(s.mapping=rr),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===Ao||o===Eo)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new to(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var Xr=4,_h=[.125,.215,.35,.446,.526,.582],cr=20,hu=new ka,Mh=new ze,pu=null,mu=0,xu=0,gu=!1,lr=(1+Math.sqrt(5))/2,qr=1/lr,Sh=[new W(-lr,qr,0),new W(lr,qr,0),new W(-qr,0,lr),new W(qr,0,lr),new W(0,lr,-qr),new W(0,lr,qr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Zx=new W,pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=Zx}=a;pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pu,mu,xu),this._renderer.xr.enabled=gu,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Fi,format:Rn,colorSpace:Qi,depthBuffer:!1},r=bh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(a)),this._blurMaterial=jx(a,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,i,r,a){let c=new Bt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Mh),f.toneMapping=mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let S=new On({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),m=new ct(new Kn,S),h=!1,E=e.background;E?E.isColor&&(S.color.copy(E),e.background=null,h=!0):(S.color.copy(Mh),h=!0);for(let C=0;C<6;C++){let b=C%3;b===0?(c.up.set(0,l[C],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+u[C],a.y,a.z)):b===1?(c.up.set(0,0,l[C]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+u[C],a.z)):(c.up.set(0,l[C],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+u[C]));let A=this._cubeSize;dl(r,b*A,C>2?A:0,A,A),f.setRenderTarget(r),h&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ir||e.mapping===rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new ct(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let c=this._cubeSize;dl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,hu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Sh[(r-a-1)%Sh.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ct(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*cr-1),S=a/x,m=isFinite(a)?1+Math.floor(u*S):cr;m>cr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let h=[],E=0;for(let U=0;U<cr;++U){let k=U/S,_=Math.exp(-k*k/2);h.push(_),U===0?E+=_:U<m&&(E+=2*_)}for(let U=0;U<h.length;U++)h[U]=h[U]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:C}=this;d.dTheta.value=x,d.mipInt.value=C-i;let b=this._sizeLods[r],A=3*b*(r>C-Xr?r-C+Xr:0),P=4*(this._cubeSize-b);dl(t,A,P,3*b,2*b),c.setRenderTarget(t),c.render(f,hu)}};function Jx(n){let e=[],t=[],i=[],r=n,a=n-Xr+1+_h.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let c=1/o;s>n-Xr?c=_h[s-n+Xr-1]:s===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,S=3,m=2,h=1,E=new Float32Array(S*x*p),C=new Float32Array(m*x*p),b=new Float32Array(h*x*p);for(let P=0;P<p;P++){let U=P%3*2/3-1,k=P>2?0:-1,_=[U,k,0,U+2/3,k,0,U+2/3,k+1,0,U,k,0,U+2/3,k+1,0,U,k+1,0];E.set(_,S*x*P),C.set(d,m*x*P);let M=[P,P,P,P,P,P];b.set(M,h*x*P)}let A=new Zt;A.setAttribute("position",new cn(E,S)),A.setAttribute("uv",new cn(C,m)),A.setAttribute("faceIndex",new cn(b,h)),e.push(A),r>Xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bh(n,e,t){let i=new En(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function jx(n,e,t){let i=new Float32Array(cr),r=new W(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function wh(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Th(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ao||c===Eo,u=c===ir||c===rr;if(l||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new pl(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new pl(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function eg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function tg(n,e,t,i){let r={},a=new WeakMap;function s(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",s),delete r[d.id];let p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,x=f.attributes.position,S=0;if(p!==null){let E=p.array;S=p.version;for(let C=0,b=E.length;C<b;C+=3){let A=E[C+0],P=E[C+1],U=E[C+2];d.push(A,P,P,U,U,A)}}else if(x!==void 0){let E=x.array;S=x.version;for(let C=0,b=E.length/3-1;C<b;C+=3){let A=C+0,P=C+1,U=C+2;d.push(A,P,P,U,U,A)}}else return;let m=new(lu(d)?Ma:_a)(d,1);m.version=S;let h=a.get(f);h&&e.remove(h),a.set(f,m)}function u(f){let d=a.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function ng(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function c(d,p){n.drawElements(i,p,a,d*s),t.update(p,i,1)}function l(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,a,d*s,x),t.update(p,i,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,d,0,x);let m=0;for(let h=0;h<x;h++)m+=p[h];t.update(m,i,1)}function f(d,p,x,S){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/s,p[h],S[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,d,0,S,0,x);let h=0;for(let E=0;E<x;E++)h+=p[E]*S[E];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ig(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rg(n,e,t){let i=new WeakMap,r=new ot;function a(s,o,c){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let _=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],C=0;p===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let b=o.attributes.position.count*C,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let P=new Float32Array(b*A*4*f),U=new ya(P,b,A,f);U.type=Hn,U.needsUpdate=!0;let k=C*4;for(let M=0;M<f;M++){let N=m[M],D=h[M],z=E[M],q=b*A*4*M;for(let X=0;X<N.count;X++){let V=X*k;p===!0&&(r.fromBufferAttribute(N,X),P[q+V+0]=r.x,P[q+V+1]=r.y,P[q+V+2]=r.z,P[q+V+3]=0),x===!0&&(r.fromBufferAttribute(D,X),P[q+V+4]=r.x,P[q+V+5]=r.y,P[q+V+6]=r.z,P[q+V+7]=0),S===!0&&(r.fromBufferAttribute(z,X),P[q+V+8]=r.x,P[q+V+9]=r.y,P[q+V+10]=r.z,P[q+V+11]=z.itemSize===4?r.w:1)}}d={count:f,texture:U,size:new $e(b,A)},i.set(o,d),o.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function ag(n,e,t,i){let r=new WeakMap;function a(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function s(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:s}}var Wh=new Kt,Ah=new Ea(1,1),qh=new ya,Xh=new Qs,Yh=new ba,Eh=[],Ch=[],Rh=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Eh[r];if(a===void 0&&(a=new Float32Array(r),Eh[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xl(n,e){let t=Ch[e];t===void 0&&(t=new Int32Array(e),Ch[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function fg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Nt(t,i))return;Lh.set(i),n.uniformMatrix2fv(this.addr,!1,Lh),Ot(t,i)}}function ug(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Nt(t,i))return;Ph.set(i),n.uniformMatrix3fv(this.addr,!1,Ph),Ot(t,i)}}function dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Nt(t,i))return;Rh.set(i),n.uniformMatrix4fv(this.addr,!1,Rh),Ot(t,i)}}function hg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function gg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function _g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function Mg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Ah.compareFunction=au,a=Ah):a=Wh,t.setTexture2D(e||a,r)}function Sg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xh,r)}function bg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yh,r)}function wg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||qh,r)}function Tg(n){switch(n){case 5126:return sg;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return fg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return hg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return xg;case 5125:return gg;case 36294:return yg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(n,e){n.uniform1fv(this.addr,e)}function Eg(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function Cg(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function Rg(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function Pg(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lg(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ig(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dg(n,e){n.uniform1iv(this.addr,e)}function Ug(n,e){n.uniform2iv(this.addr,e)}function kg(n,e){n.uniform3iv(this.addr,e)}function Fg(n,e){n.uniform4iv(this.addr,e)}function Bg(n,e){n.uniform1uiv(this.addr,e)}function Ng(n,e){n.uniform2uiv(this.addr,e)}function Og(n,e){n.uniform3uiv(this.addr,e)}function zg(n,e){n.uniform4uiv(this.addr,e)}function Hg(n,e,t){let i=this.cache,r=e.length,a=xl(t,r);Nt(i,a)||(n.uniform1iv(this.addr,a),Ot(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Wh,a[s])}function Vg(n,e,t){let i=this.cache,r=e.length,a=xl(t,r);Nt(i,a)||(n.uniform1iv(this.addr,a),Ot(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Xh,a[s])}function Gg(n,e,t){let i=this.cache,r=e.length,a=xl(t,r);Nt(i,a)||(n.uniform1iv(this.addr,a),Ot(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Yh,a[s])}function Wg(n,e,t){let i=this.cache,r=e.length,a=xl(t,r);Nt(i,a)||(n.uniform1iv(this.addr,a),Ot(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||qh,a[s])}function qg(n){switch(n){case 5126:return Ag;case 35664:return Eg;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Lg;case 35676:return Ig;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return kg;case 35669:case 35673:return Fg;case 5125:return Bg;case 36294:return Ng;case 36295:return Og;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}var vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}},_u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Ih(n,e){n.seq.push(e),n.map[e.id]=e}function Xg(n,e,t){let i=n.name,r=i.length;for(yu.lastIndex=0;;){let a=yu.exec(i),s=yu.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){Ih(t,l===void 0?new vu(o,n,e):new _u(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Mu(o),Ih(t,f)),t=f}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);Xg(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Dh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yg=37297,$g=0;function Kg(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var Uh=new Ke;function Zg(n){it._getMatrix(Uh,it.workingColorSpace,n);let e=`mat3( ${Uh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Kg(n.getShaderSource(e),o)}else return a}function Jg(n,e){let t=Zg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jg(n,e){let t;switch(e){case jd:t="Linear";break;case Qd:t="Reinhard";break;case eh:t="Cineon";break;case th:t="ACESFilmic";break;case ih:t="AgX";break;case rh:t="Neutral";break;case nh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new W;function Qg(){it.getLuminanceCoefficients(hl);let n=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function t1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Ya(n){return n!==""}function Fh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(i1,a1)}var r1=new Map;function a1(n,e){let t=Ze[e];if(t===void 0){let i=r1.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Su(t)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(n){return n.replace(s1,o1)}function o1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Oh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function l1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===yo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function c1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case rr:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function u1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Na:e="ENVMAP_BLENDING_MULTIPLY";break;case Zd:e="ENVMAP_BLENDING_MIX";break;case Jd:e="ENVMAP_BLENDING_ADD";break}return e}function d1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function h1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=l1(t),l=c1(t),u=f1(t),f=u1(t),d=d1(t),p=e1(t),x=t1(a),S=r.createProgram(),m,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ya).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ya).join(`
`),h.length>0&&(h+=`
`)):(m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),h=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==mi?jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Jg("linearToOutputTexel",t.outputColorSpace),Qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),s=Su(s),s=Fh(s,t),s=Bh(s,t),o=Su(o),o=Fh(o,t),o=Bh(o,t),s=Nh(s),o=Nh(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=E+m+s,b=E+h+o,A=Dh(r,r.VERTEX_SHADER,C),P=Dh(r,r.FRAGMENT_SHADER,b);r.attachShader(S,A),r.attachShader(S,P),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function U(N){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(S)||"",z=r.getShaderInfoLog(A)||"",q=r.getShaderInfoLog(P)||"",X=D.trim(),V=z.trim(),fe=q.trim(),Q=!0,ue=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,A,P);else{let me=kh(r,A,"vertex"),_e=kh(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+me+`
`+_e)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||fe==="")&&(ue=!1);ue&&(N.diagnostics={runnable:Q,programLog:X,vertexShader:{log:V,prefix:m},fragmentShader:{log:fe,prefix:h}})}r.deleteShader(A),r.deleteShader(P),k=new Yr(r,S),_=n1(r,S)}let k;this.getUniforms=function(){return k===void 0&&U(this),k};let _;this.getAttributes=function(){return _===void 0&&U(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(S,Yg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=A,this.fragmentShader=P,this}var p1=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){this.id=p1++,this.code=e,this.usedTimes=0}};function m1(n,e,t,i,r,a,s){let o=new kr,c=new bu,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,N,D,z){let q=D.fog,X=z.geometry,V=_.isMeshStandardMaterial?D.environment:null,fe=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),Q=fe&&fe.mapping===Oa?fe.image.height:null,ue=x[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=me!==void 0?me.length:0,Ee=0;X.morphAttributes.position!==void 0&&(Ee=1),X.morphAttributes.normal!==void 0&&(Ee=2),X.morphAttributes.color!==void 0&&(Ee=3);let Fe,qe,Be,ne;if(ue){let Je=Qn[ue];Fe=Je.vertexShader,qe=Je.fragmentShader}else Fe=_.vertexShader,qe=_.fragmentShader,c.update(_),Be=c.getVertexShaderID(_),ne=c.getFragmentShaderID(_);let j=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),se=z.isInstancedMesh===!0,ie=z.isBatchedMesh===!0,Me=!!_.map,vt=!!_.matcap,F=!!fe,Ge=!!_.aoMap,Pe=!!_.lightMap,Ne=!!_.bumpMap,be=!!_.normalMap,lt=!!_.displacementMap,Te=!!_.emissiveMap,De=!!_.metalnessMap,dt=!!_.roughnessMap,ht=_.anisotropy>0,I=_.clearcoat>0,v=_.dispersion>0,J=_.iridescence>0,ae=_.sheen>0,he=_.transmission>0,re=ht&&!!_.anisotropyMap,Ce=I&&!!_.clearcoatMap,y=I&&!!_.clearcoatNormalMap,L=I&&!!_.clearcoatRoughnessMap,H=J&&!!_.iridescenceMap,R=J&&!!_.iridescenceThicknessMap,g=ae&&!!_.sheenColorMap,w=ae&&!!_.sheenRoughnessMap,G=!!_.specularMap,Y=!!_.specularColorMap,xe=!!_.specularIntensityMap,B=he&&!!_.transmissionMap,ce=he&&!!_.thicknessMap,de=!!_.gradientMap,pe=!!_.alphaMap,le=_.alphaTest>0,oe=!!_.alphaHash,we=!!_.extensions,Le=mi;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Le=n.toneMapping);let Ye={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:qe,defines:_.defines,customVertexShaderID:Be,customFragmentShaderID:ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ie,batchingColor:ie&&z._colorsTexture!==null,instancing:se,instancingColor:se&&z.instanceColor!==null,instancingMorph:se&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qi,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:vt,envMap:F,envMapMode:F&&fe.mapping,envMapCubeUVHeight:Q,aoMap:Ge,lightMap:Pe,bumpMap:Ne,normalMap:be,displacementMap:d&&lt,emissiveMap:Te,normalMapObjectSpace:be&&_.normalMapType===lh,normalMapTangentSpace:be&&_.normalMapType===qa,metalnessMap:De,roughnessMap:dt,anisotropy:ht,anisotropyMap:re,clearcoat:I,clearcoatMap:Ce,clearcoatNormalMap:y,clearcoatRoughnessMap:L,dispersion:v,iridescence:J,iridescenceMap:H,iridescenceThicknessMap:R,sheen:ae,sheenColorMap:g,sheenRoughnessMap:w,specularMap:G,specularColorMap:Y,specularIntensityMap:xe,transmission:he,transmissionMap:B,thicknessMap:ce,gradientMap:de,opaque:_.transparent===!1&&_.blending===Ji&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:le,alphaHash:oe,combine:_.combine,mapUv:Me&&S(_.map.channel),aoMapUv:Ge&&S(_.aoMap.channel),lightMapUv:Pe&&S(_.lightMap.channel),bumpMapUv:Ne&&S(_.bumpMap.channel),normalMapUv:be&&S(_.normalMap.channel),displacementMapUv:lt&&S(_.displacementMap.channel),emissiveMapUv:Te&&S(_.emissiveMap.channel),metalnessMapUv:De&&S(_.metalnessMap.channel),roughnessMapUv:dt&&S(_.roughnessMap.channel),anisotropyMapUv:re&&S(_.anisotropyMap.channel),clearcoatMapUv:Ce&&S(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&S(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&S(_.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&S(_.iridescenceMap.channel),iridescenceThicknessMapUv:R&&S(_.iridescenceThicknessMap.channel),sheenColorMapUv:g&&S(_.sheenColorMap.channel),sheenRoughnessMapUv:w&&S(_.sheenRoughnessMap.channel),specularMapUv:G&&S(_.specularMap.channel),specularColorMapUv:Y&&S(_.specularColorMap.channel),specularIntensityMapUv:xe&&S(_.specularIntensityMap.channel),transmissionMapUv:B&&S(_.transmissionMap.channel),thicknessMapUv:ce&&S(_.thicknessMap.channel),alphaMapUv:pe&&S(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(be||ht),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Me||pe),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:K,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function h(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)M.push(N),M.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(E(M,_),C(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function E(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function C(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let M=x[_.type],N;if(M){let D=Qn[M];N=fl.clone(D.uniforms)}else N=_.uniforms;return N}function A(_,M){let N;for(let D=0,z=u.length;D<z;D++){let q=u[D];if(q.cacheKey===M){N=q,++N.usedTimes;break}}return N===void 0&&(N=new h1(n,M,_,a),u.push(N)),N}function P(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function U(_){c.remove(_)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:b,acquireProgram:A,releaseProgram:P,releaseShaderCache:U,programs:u,dispose:k}}function x1(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function g1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hh(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f,d,p,x,S,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:S,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=S,h.group=m),e++,h}function o(f,d,p,x,S,m){let h=s(f,d,p,x,S,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(f,d,p,x,S,m){let h=s(f,d,p,x,S,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(f,d){t.length>1&&t.sort(f||g1),i.length>1&&i.sort(d||zh),r.length>1&&r.sort(d||zh)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:c,finish:u,sort:l}}function y1(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Hh,n.set(i,[s])):r>=a.length?(s=new Hh,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function v1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ze};break;case"SpotLight":t={position:new W,direction:new W,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function _1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var M1=0;function S1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function b1(n){let e=new v1,t=_1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);let r=new W,a=new rt,s=new rt;function o(l){let u=0,f=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,x=0,S=0,m=0,h=0,E=0,C=0,b=0,A=0,P=0,U=0;l.sort(S1);for(let _=0,M=l.length;_<M;_++){let N=l[_],D=N.color,z=N.intensity,q=N.distance,X=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=D.r*z,f+=D.g*z,d+=D.b*z;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],z);U++}else if(N.isDirectionalLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let fe=N.shadow,Q=t.get(N);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=N.shadow.matrix,E++}i.directional[p]=V,p++}else if(N.isSpotLight){let V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(D).multiplyScalar(z),V.distance=q,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[S]=V;let fe=N.shadow;if(N.map&&(i.spotLightMap[A]=N.map,A++,fe.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[S]=fe.matrix,N.castShadow){let Q=t.get(N);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=X,b++}S++}else if(N.isRectAreaLight){let V=e.get(N);V.color.copy(D).multiplyScalar(z),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=V,m++}else if(N.isPointLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let fe=N.shadow,Q=t.get(N);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,Q.shadowCameraNear=fe.camera.near,Q.shadowCameraFar=fe.camera.far,i.pointShadow[x]=Q,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=N.shadow.matrix,C++}i.point[x]=V,x++}else if(N.isHemisphereLight){let V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(z),V.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[h]=V,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let k=i.hash;(k.directionalLength!==p||k.pointLength!==x||k.spotLength!==S||k.rectAreaLength!==m||k.hemiLength!==h||k.numDirectionalShadows!==E||k.numPointShadows!==C||k.numSpotShadows!==b||k.numSpotMaps!==A||k.numLightProbes!==U)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=m,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=b+A-P,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=U,k.directionalLength=p,k.pointLength=x,k.spotLength=S,k.rectAreaLength=m,k.hemiLength=h,k.numDirectionalShadows=E,k.numPointShadows=C,k.numSpotShadows=b,k.numSpotMaps=A,k.numLightProbes=U,i.version=M1++)}function c(l,u){let f=0,d=0,p=0,x=0,S=0,m=u.matrixWorldInverse;for(let h=0,E=l.length;h<E;h++){let C=l[h];if(C.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(C.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(C.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(m),s.identity(),a.copy(C.matrixWorld),a.premultiply(m),s.extractRotation(a),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),x++}else if(C.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(m),d++}else if(C.isHemisphereLight){let b=i.hemi[S];b.direction.setFromMatrixPosition(C.matrixWorld),b.direction.transformDirection(m),S++}}}return{setup:o,setupView:c,state:i}}function Vh(n){let e=new b1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:s}}function w1(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Vh(n),e.set(r,[o])):a>=s.length?(o=new Vh(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E1(n,e,t){let i=new Br,r=new $e,a=new $e,s=new ot,o=new ro({depthPacking:oh}),c=new ao,l={},u=t.maxTextureSize,f={[ui]:qt,[qt]:ui,[yn]:yn},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Zt;x.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ct(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let h=this.type;this.render=function(P,U,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=h!==jn&&this.type===jn,q=h===jn&&this.type!==jn;for(let X=0,V=P.length;X<V;X++){let fe=P[X],Q=fe.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let ue=Q.getFrameExtents();if(r.multiply(ue),a.copy(Q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/ue.x),r.x=a.x*ue.x,Q.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/ue.y),r.y=a.y*ue.y,Q.mapSize.y=a.y)),Q.map===null||z===!0||q===!0){let _e=this.type!==jn?{minFilter:fn,magFilter:fn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new En(r.x,r.y,_e),Q.map.texture.name=fe.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let me=Q.getViewportCount();for(let _e=0;_e<me;_e++){let Ee=Q.getViewport(_e);s.set(a.x*Ee.x,a.y*Ee.y,a.x*Ee.z,a.y*Ee.w),D.viewport(s),Q.updateMatrices(fe,_e),i=Q.getFrustum(),b(U,k,Q.camera,fe,this.type)}Q.isPointLightShadow!==!0&&this.type===jn&&E(Q,k),Q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(_,M,N)};function E(P,U){let k=e.update(S);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new En(r.x,r.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(U,null,k,d,S,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(U,null,k,p,S,null)}function C(P,U,k,_){let M=null,N=k.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)M=N;else if(M=k.isPointLight===!0?c:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let D=M.uuid,z=U.uuid,q=l[D];q===void 0&&(q={},l[D]=q);let X=q[z];X===void 0&&(X=M.clone(),q[z]=X,U.addEventListener("dispose",A)),M=X}if(M.visible=U.visible,M.wireframe=U.wireframe,_===jn?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:f[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=n.properties.get(M);D.light=k}return M}function b(P,U,k,_,M){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===jn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld);let z=e.update(P),q=P.material;if(Array.isArray(q)){let X=z.groups;for(let V=0,fe=X.length;V<fe;V++){let Q=X[V],ue=q[Q.materialIndex];if(ue&&ue.visible){let me=C(P,ue,_,M);P.onBeforeShadow(n,P,U,k,z,me,Q),n.renderBufferDirect(k,null,z,me,P,Q),P.onAfterShadow(n,P,U,k,z,me,Q)}}}else if(q.visible){let X=C(P,q,_,M);P.onBeforeShadow(n,P,U,k,z,X,null),n.renderBufferDirect(k,null,z,X,P,null),P.onAfterShadow(n,P,U,k,z,X,null)}}let D=P.children;for(let z=0,q=D.length;z<q;z++)b(D[z],U,k,_,M)}function A(P){P.target.removeEventListener("dispose",A);for(let k in l){let _=l[k],M=P.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var C1={[vo]:_o,[Mo]:wo,[So]:To,[ji]:bo,[_o]:vo,[wo]:Mo,[To]:So,[bo]:ji};function R1(n,e){function t(){let B=!1,ce=new ot,de=null,pe=new ot(0,0,0,0);return{setMask:function(le){de!==le&&!B&&(n.colorMask(le,le,le,le),de=le)},setLocked:function(le){B=le},setClear:function(le,oe,we,Le,Ye){Ye===!0&&(le*=Le,oe*=Le,we*=Le),ce.set(le,oe,we,Le),pe.equals(ce)===!1&&(n.clearColor(le,oe,we,Le),pe.copy(ce))},reset:function(){B=!1,de=null,pe.set(-1,0,0,0)}}}function i(){let B=!1,ce=!1,de=null,pe=null,le=null;return{setReversed:function(oe){if(ce!==oe){let we=e.get("EXT_clip_control");oe?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ce=oe;let Le=le;le=null,this.setClear(Le)}},getReversed:function(){return ce},setTest:function(oe){oe?j(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(oe){de!==oe&&!B&&(n.depthMask(oe),de=oe)},setFunc:function(oe){if(ce&&(oe=C1[oe]),pe!==oe){switch(oe){case vo:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case Mo:n.depthFunc(n.LESS);break;case ji:n.depthFunc(n.LEQUAL);break;case So:n.depthFunc(n.EQUAL);break;case bo:n.depthFunc(n.GEQUAL);break;case wo:n.depthFunc(n.GREATER);break;case To:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=oe}},setLocked:function(oe){B=oe},setClear:function(oe){le!==oe&&(ce&&(oe=1-oe),n.clearDepth(oe),le=oe)},reset:function(){B=!1,de=null,pe=null,le=null,ce=!1}}}function r(){let B=!1,ce=null,de=null,pe=null,le=null,oe=null,we=null,Le=null,Ye=null;return{setTest:function(Je){B||(Je?j(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!B&&(n.stencilMask(Je),ce=Je)},setFunc:function(Je,Ct,tn){(de!==Je||pe!==Ct||le!==tn)&&(n.stencilFunc(Je,Ct,tn),de=Je,pe=Ct,le=tn)},setOp:function(Je,Ct,tn){(oe!==Je||we!==Ct||Le!==tn)&&(n.stencilOp(Je,Ct,tn),oe=Je,we=Ct,Le=tn)},setLocked:function(Je){B=Je},setClear:function(Je){Ye!==Je&&(n.clearStencil(Je),Ye=Je)},reset:function(){B=!1,ce=null,de=null,pe=null,le=null,oe=null,we=null,Le=null,Ye=null}}}let a=new t,s=new i,o=new r,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,p=[],x=null,S=!1,m=null,h=null,E=null,C=null,b=null,A=null,P=null,U=new ze(0,0,0),k=0,_=!1,M=null,N=null,D=null,z=null,q=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,fe=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=fe>=1):Q.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=fe>=2);let ue=null,me={},_e=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Fe=new ot().fromArray(_e),qe=new ot().fromArray(Ee);function Be(B,ce,de,pe){let le=new Uint8Array(4),oe=n.createTexture();n.bindTexture(B,oe),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<de;we++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ce+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return oe}let ne={};ne[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),j(n.DEPTH_TEST),s.setFunc(ji),Ne(!1),be(Xf),j(n.CULL_FACE),Ge(pi);function j(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function K(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function se(B,ce){return f[B]!==ce?(n.bindFramebuffer(B,ce),f[B]=ce,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function ie(B,ce){let de=p,pe=!1;if(B){de=d.get(ce),de===void 0&&(de=[],d.set(ce,de));let le=B.textures;if(de.length!==le.length||de[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,we=le.length;oe<we;oe++)de[oe]=n.COLOR_ATTACHMENT0+oe;de.length=le.length,pe=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,pe=!0);pe&&n.drawBuffers(de)}function Me(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let vt={[Ci]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[Ud]:n.FUNC_REVERSE_SUBTRACT};vt[kd]=n.MIN,vt[Fd]=n.MAX;let F={[Bd]:n.ZERO,[Nd]:n.ONE,[Od]:n.SRC_COLOR,[Xs]:n.SRC_ALPHA,[qd]:n.SRC_ALPHA_SATURATE,[Gd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[Ys]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Vd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[Yd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[Kd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(B,ce,de,pe,le,oe,we,Le,Ye,Je){if(B===pi){S===!0&&(K(n.BLEND),S=!1);return}if(S===!1&&(j(n.BLEND),S=!0),B!==Id){if(B!==m||Je!==_){if((h!==Ci||b!==Ci)&&(n.blendEquation(n.FUNC_ADD),h=Ci,b=Ci),Je)switch(B){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFunc(n.ONE,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}E=null,C=null,A=null,P=null,U.set(0,0,0),k=0,m=B,_=Je}return}le=le||ce,oe=oe||de,we=we||pe,(ce!==h||le!==b)&&(n.blendEquationSeparate(vt[ce],vt[le]),h=ce,b=le),(de!==E||pe!==C||oe!==A||we!==P)&&(n.blendFuncSeparate(F[de],F[pe],F[oe],F[we]),E=de,C=pe,A=oe,P=we),(Le.equals(U)===!1||Ye!==k)&&(n.blendColor(Le.r,Le.g,Le.b,Ye),U.copy(Le),k=Ye),m=B,_=!1}function Pe(B,ce){B.side===yn?K(n.CULL_FACE):j(n.CULL_FACE);let de=B.side===qt;ce&&(de=!de),Ne(de),B.blending===Ji&&B.transparent===!1?Ge(pi):Ge(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),a.setMask(B.colorWrite);let pe=B.stencilWrite;o.setTest(pe),pe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function be(B){B!==Pd?(j(n.CULL_FACE),B!==N&&(B===Xf?n.cullFace(n.BACK):B===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),N=B}function lt(B){B!==D&&(V&&n.lineWidth(B),D=B)}function Te(B,ce,de){B?(j(n.POLYGON_OFFSET_FILL),(z!==ce||q!==de)&&(n.polygonOffset(ce,de),z=ce,q=de)):K(n.POLYGON_OFFSET_FILL)}function De(B){B?j(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function dt(B){B===void 0&&(B=n.TEXTURE0+X-1),ue!==B&&(n.activeTexture(B),ue=B)}function ht(B,ce,de){de===void 0&&(ue===null?de=n.TEXTURE0+X-1:de=ue);let pe=me[de];pe===void 0&&(pe={type:void 0,texture:void 0},me[de]=pe),(pe.type!==B||pe.texture!==ce)&&(ue!==de&&(n.activeTexture(de),ue=de),n.bindTexture(B,ce||ne[B]),pe.type=B,pe.texture=ce)}function I(){let B=me[ue];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function y(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function R(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function g(B){Fe.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Fe.copy(B))}function w(B){qe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),qe.copy(B))}function G(B,ce){let de=l.get(ce);de===void 0&&(de=new WeakMap,l.set(ce,de));let pe=de.get(B);pe===void 0&&(pe=n.getUniformBlockIndex(ce,B.name),de.set(B,pe))}function Y(B,ce){let pe=l.get(ce).get(B);c.get(ce)!==pe&&(n.uniformBlockBinding(ce,pe,B.__bindingPointIndex),c.set(ce,pe))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,me={},f={},d=new WeakMap,p=[],x=null,S=!1,m=null,h=null,E=null,C=null,b=null,A=null,P=null,U=new ze(0,0,0),k=0,_=!1,M=null,N=null,D=null,z=null,q=null,Fe.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:j,disable:K,bindFramebuffer:se,drawBuffers:ie,useProgram:Me,setBlending:Ge,setMaterial:Pe,setFlipSided:Ne,setCullFace:be,setLineWidth:lt,setPolygonOffset:Te,setScissorTest:De,activeTexture:dt,bindTexture:ht,unbindTexture:I,compressedTexImage2D:v,compressedTexImage3D:J,texImage2D:H,texImage3D:R,updateUBOMapping:G,uniformBlockBinding:Y,texStorage2D:y,texStorage3D:L,texSubImage2D:ae,texSubImage3D:he,compressedTexSubImage2D:re,compressedTexSubImage3D:Ce,scissor:g,viewport:w,reset:xe}}function P1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,v){return p?new OffscreenCanvas(I,v):Ir("canvas")}function S(I,v,J){let ae=1,he=ht(I);if((he.width>J||he.height>J)&&(ae=J/Math.max(he.width,he.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let re=Math.floor(ae*he.width),Ce=Math.floor(ae*he.height);f===void 0&&(f=x(re,Ce));let y=v?x(re,Ce):f;return y.width=re,y.height=Ce,y.getContext("2d").drawImage(I,0,0,re,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+re+"x"+Ce+")."),y}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function m(I){return I.generateMipmaps}function h(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(I,v,J,ae,he=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let re=v;if(v===n.RED&&(J===n.FLOAT&&(re=n.R32F),J===n.HALF_FLOAT&&(re=n.R16F),J===n.UNSIGNED_BYTE&&(re=n.R8)),v===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.R8UI),J===n.UNSIGNED_SHORT&&(re=n.R16UI),J===n.UNSIGNED_INT&&(re=n.R32UI),J===n.BYTE&&(re=n.R8I),J===n.SHORT&&(re=n.R16I),J===n.INT&&(re=n.R32I)),v===n.RG&&(J===n.FLOAT&&(re=n.RG32F),J===n.HALF_FLOAT&&(re=n.RG16F),J===n.UNSIGNED_BYTE&&(re=n.RG8)),v===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RG8UI),J===n.UNSIGNED_SHORT&&(re=n.RG16UI),J===n.UNSIGNED_INT&&(re=n.RG32UI),J===n.BYTE&&(re=n.RG8I),J===n.SHORT&&(re=n.RG16I),J===n.INT&&(re=n.RG32I)),v===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGB8UI),J===n.UNSIGNED_SHORT&&(re=n.RGB16UI),J===n.UNSIGNED_INT&&(re=n.RGB32UI),J===n.BYTE&&(re=n.RGB8I),J===n.SHORT&&(re=n.RGB16I),J===n.INT&&(re=n.RGB32I)),v===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),J===n.UNSIGNED_INT&&(re=n.RGBA32UI),J===n.BYTE&&(re=n.RGBA8I),J===n.SHORT&&(re=n.RGBA16I),J===n.INT&&(re=n.RGBA32I)),v===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),v===n.RGBA){let Ce=he?xa:it.getTransfer(ae);J===n.FLOAT&&(re=n.RGBA32F),J===n.HALF_FLOAT&&(re=n.RGBA16F),J===n.UNSIGNED_BYTE&&(re=Ce===ft?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function b(I,v){let J;return I?v===null||v===ki||v===Gr?J=n.DEPTH24_STENCIL8:v===Hn?J=n.DEPTH32F_STENCIL8:v===Vr&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ki||v===Gr?J=n.DEPTH_COMPONENT24:v===Hn?J=n.DEPTH_COMPONENT32F:v===Vr&&(J=n.DEPTH_COMPONENT16),J}function A(I,v){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==Nn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function P(I){let v=I.target;v.removeEventListener("dispose",P),k(v),v.isVideoTexture&&u.delete(v)}function U(I){let v=I.target;v.removeEventListener("dispose",U),M(v)}function k(I){let v=i.get(I);if(v.__webglInit===void 0)return;let J=I.source,ae=d.get(J);if(ae){let he=ae[v.__cacheKey];he.usedTimes--,he.usedTimes===0&&_(I),Object.keys(ae).length===0&&d.delete(J)}i.remove(I)}function _(I){let v=i.get(I);n.deleteTexture(v.__webglTexture);let J=I.source,ae=d.get(J);delete ae[v.__cacheKey],s.memory.textures--}function M(I){let v=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(v.__webglFramebuffer[ae]))for(let he=0;he<v.__webglFramebuffer[ae].length;he++)n.deleteFramebuffer(v.__webglFramebuffer[ae][he]);else n.deleteFramebuffer(v.__webglFramebuffer[ae]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ae])}else{if(Array.isArray(v.__webglFramebuffer))for(let ae=0;ae<v.__webglFramebuffer.length;ae++)n.deleteFramebuffer(v.__webglFramebuffer[ae]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ae=0;ae<v.__webglColorRenderbuffer.length;ae++)v.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ae]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let J=I.textures;for(let ae=0,he=J.length;ae<he;ae++){let re=i.get(J[ae]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),s.memory.textures--),i.remove(J[ae])}i.remove(I)}let N=0;function D(){N=0}function z(){let I=N;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),N+=1,I}function q(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function X(I,v){let J=i.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let ae=I.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(J,I,v);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+v)}function V(I,v){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){ne(J,I,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+v)}function fe(I,v){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){ne(J,I,v);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+v)}function Q(I,v){let J=i.get(I);if(I.version>0&&J.__version!==I.version){j(J,I,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+v)}let ue={[Pr]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[$s]:n.MIRRORED_REPEAT},me={[fn]:n.NEAREST,[ah]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},_e={[ch]:n.NEVER,[mh]:n.ALWAYS,[fh]:n.LESS,[au]:n.LEQUAL,[uh]:n.EQUAL,[ph]:n.GEQUAL,[dh]:n.GREATER,[hh]:n.NOTEQUAL};function Ee(I,v){if(v.type===Hn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Nn||v.magFilter===Co||v.magFilter===za||v.magFilter===Ui||v.minFilter===Nn||v.minFilter===Co||v.minFilter===za||v.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ue[v.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ue[v.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ue[v.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,me[v.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,me[v.minFilter]),v.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fn||v.minFilter!==za&&v.minFilter!==Ui||v.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Fe(I,v){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",P));let ae=v.source,he=d.get(ae);he===void 0&&(he={},d.set(ae,he));let re=q(v);if(re!==I.__cacheKey){he[re]===void 0&&(he[re]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,J=!0),he[re].usedTimes++;let Ce=he[I.__cacheKey];Ce!==void 0&&(he[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&_(v)),I.__cacheKey=re,I.__webglTexture=he[re].texture}return J}function qe(I,v,J){return Math.floor(Math.floor(I/J)/v)}function Be(I,v,J,ae){let re=I.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,J,ae,v.data);else{re.sort((R,g)=>R.start-g.start);let Ce=0;for(let R=1;R<re.length;R++){let g=re[Ce],w=re[R],G=g.start+g.count,Y=qe(w.start,v.width,4),xe=qe(g.start,v.width,4);w.start<=G+1&&Y===xe&&qe(w.start+w.count-1,v.width,4)===Y?g.count=Math.max(g.count,w.start+w.count-g.start):(++Ce,re[Ce]=w)}re.length=Ce+1;let y=n.getParameter(n.UNPACK_ROW_LENGTH),L=n.getParameter(n.UNPACK_SKIP_PIXELS),H=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let R=0,g=re.length;R<g;R++){let w=re[R],G=Math.floor(w.start/4),Y=Math.ceil(w.count/4),xe=G%v.width,B=Math.floor(G/v.width),ce=Y,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,xe,B,ce,de,J,ae,v.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,y),n.pixelStorei(n.UNPACK_SKIP_PIXELS,L),n.pixelStorei(n.UNPACK_SKIP_ROWS,H)}}function ne(I,v,J){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let he=Fe(I,v),re=v.source;t.bindTexture(ae,I.__webglTexture,n.TEXTURE0+J);let Ce=i.get(re);if(re.version!==Ce.__version||he===!0){t.activeTexture(n.TEXTURE0+J);let y=it.getPrimaries(it.workingColorSpace),L=v.colorSpace===xi?null:it.getPrimaries(v.colorSpace),H=v.colorSpace===xi||y===L?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let R=S(v.image,!1,r.maxTextureSize);R=dt(v,R);let g=a.convert(v.format,v.colorSpace),w=a.convert(v.type),G=C(v.internalFormat,g,w,v.colorSpace,v.isVideoTexture);Ee(ae,v);let Y,xe=v.mipmaps,B=v.isVideoTexture!==!0,ce=Ce.__version===void 0||he===!0,de=re.dataReady,pe=A(v,R);if(v.isDepthTexture)G=b(v.format===Wr,v.type),ce&&(B?t.texStorage2D(n.TEXTURE_2D,1,G,R.width,R.height):t.texImage2D(n.TEXTURE_2D,0,G,R.width,R.height,0,g,w,null));else if(v.isDataTexture)if(xe.length>0){B&&ce&&t.texStorage2D(n.TEXTURE_2D,pe,G,xe[0].width,xe[0].height);for(let le=0,oe=xe.length;le<oe;le++)Y=xe[le],B?de&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Y.width,Y.height,g,w,Y.data):t.texImage2D(n.TEXTURE_2D,le,G,Y.width,Y.height,0,g,w,Y.data);v.generateMipmaps=!1}else B?(ce&&t.texStorage2D(n.TEXTURE_2D,pe,G,R.width,R.height),de&&Be(v,R,g,w)):t.texImage2D(n.TEXTURE_2D,0,G,R.width,R.height,0,g,w,R.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){B&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,G,xe[0].width,xe[0].height,R.depth);for(let le=0,oe=xe.length;le<oe;le++)if(Y=xe[le],v.format!==Rn)if(g!==null)if(B){if(de)if(v.layerUpdates.size>0){let we=du(Y.width,Y.height,v.format,v.type);for(let Le of v.layerUpdates){let Ye=Y.data.subarray(Le*we/Y.data.BYTES_PER_ELEMENT,(Le+1)*we/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Le,Y.width,Y.height,1,g,Ye)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,R.depth,g,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,G,Y.width,Y.height,R.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,R.depth,g,w,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,G,Y.width,Y.height,R.depth,0,g,w,Y.data)}else{B&&ce&&t.texStorage2D(n.TEXTURE_2D,pe,G,xe[0].width,xe[0].height);for(let le=0,oe=xe.length;le<oe;le++)Y=xe[le],v.format!==Rn?g!==null?B?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Y.width,Y.height,g,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,le,G,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?de&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Y.width,Y.height,g,w,Y.data):t.texImage2D(n.TEXTURE_2D,le,G,Y.width,Y.height,0,g,w,Y.data)}else if(v.isDataArrayTexture)if(B){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,G,R.width,R.height,R.depth),de)if(v.layerUpdates.size>0){let le=du(R.width,R.height,v.format,v.type);for(let oe of v.layerUpdates){let we=R.data.subarray(oe*le/R.data.BYTES_PER_ELEMENT,(oe+1)*le/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,R.width,R.height,1,g,w,we)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,g,w,R.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,R.width,R.height,R.depth,0,g,w,R.data);else if(v.isData3DTexture)B?(ce&&t.texStorage3D(n.TEXTURE_3D,pe,G,R.width,R.height,R.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,g,w,R.data)):t.texImage3D(n.TEXTURE_3D,0,G,R.width,R.height,R.depth,0,g,w,R.data);else if(v.isFramebufferTexture){if(ce)if(B)t.texStorage2D(n.TEXTURE_2D,pe,G,R.width,R.height);else{let le=R.width,oe=R.height;for(let we=0;we<pe;we++)t.texImage2D(n.TEXTURE_2D,we,G,le,oe,0,g,w,null),le>>=1,oe>>=1}}else if(xe.length>0){if(B&&ce){let le=ht(xe[0]);t.texStorage2D(n.TEXTURE_2D,pe,G,le.width,le.height)}for(let le=0,oe=xe.length;le<oe;le++)Y=xe[le],B?de&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,g,w,Y):t.texImage2D(n.TEXTURE_2D,le,G,g,w,Y);v.generateMipmaps=!1}else if(B){if(ce){let le=ht(R);t.texStorage2D(n.TEXTURE_2D,pe,G,le.width,le.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,g,w,R)}else t.texImage2D(n.TEXTURE_2D,0,G,g,w,R);m(v)&&h(ae),Ce.__version=re.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function j(I,v,J){if(v.image.length!==6)return;let ae=Fe(I,v),he=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);let re=i.get(he);if(he.version!==re.__version||ae===!0){t.activeTexture(n.TEXTURE0+J);let Ce=it.getPrimaries(it.workingColorSpace),y=v.colorSpace===xi?null:it.getPrimaries(v.colorSpace),L=v.colorSpace===xi||Ce===y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let H=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,g=[];for(let oe=0;oe<6;oe++)!H&&!R?g[oe]=S(v.image[oe],!0,r.maxCubemapSize):g[oe]=R?v.image[oe].image:v.image[oe],g[oe]=dt(v,g[oe]);let w=g[0],G=a.convert(v.format,v.colorSpace),Y=a.convert(v.type),xe=C(v.internalFormat,G,Y,v.colorSpace),B=v.isVideoTexture!==!0,ce=re.__version===void 0||ae===!0,de=he.dataReady,pe=A(v,w);Ee(n.TEXTURE_CUBE_MAP,v);let le;if(H){B&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,xe,w.width,w.height);for(let oe=0;oe<6;oe++){le=g[oe].mipmaps;for(let we=0;we<le.length;we++){let Le=le[we];v.format!==Rn?G!==null?B?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,0,0,Le.width,Le.height,G,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,0,0,Le.width,Le.height,G,Y,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,xe,Le.width,Le.height,0,G,Y,Le.data)}}}else{if(le=v.mipmaps,B&&ce){le.length>0&&pe++;let oe=ht(g[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,xe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(R){B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,g[oe].width,g[oe].height,G,Y,g[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,g[oe].width,g[oe].height,0,G,Y,g[oe].data);for(let we=0;we<le.length;we++){let Ye=le[we].image[oe].image;B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,0,0,Ye.width,Ye.height,G,Y,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,xe,Ye.width,Ye.height,0,G,Y,Ye.data)}}else{B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,G,Y,g[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,G,Y,g[oe]);for(let we=0;we<le.length;we++){let Le=le[we];B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,0,0,G,Y,Le.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,xe,G,Y,Le.image[oe])}}}m(v)&&h(n.TEXTURE_CUBE_MAP),re.__version=he.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function K(I,v,J,ae,he,re){let Ce=a.convert(J.format,J.colorSpace),y=a.convert(J.type),L=C(J.internalFormat,Ce,y,J.colorSpace),H=i.get(v),R=i.get(J);if(R.__renderTarget=v,!H.__hasExternalTextures){let g=Math.max(1,v.width>>re),w=Math.max(1,v.height>>re);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,re,L,g,w,v.depth,0,Ce,y,null):t.texImage2D(he,re,L,g,w,0,Ce,y,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Te(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,he,R.__webglTexture,0,lt(v)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,he,R.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(I,v,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),v.depthBuffer){let ae=v.depthTexture,he=ae&&ae.isDepthTexture?ae.type:null,re=b(v.stencilBuffer,he),Ce=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,y=lt(v);Te(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,y,re,v.width,v.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,y,re,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,re,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,I)}else{let ae=v.textures;for(let he=0;he<ae.length;he++){let re=ae[he],Ce=a.convert(re.format,re.colorSpace),y=a.convert(re.type),L=C(re.internalFormat,Ce,y,re.colorSpace),H=lt(v);J&&Te(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,L,v.width,v.height):Te(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,L,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,L,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(v.depthTexture);ae.__renderTarget=v,(!ae.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);let he=ae.__webglTexture,re=lt(v);if(v.depthTexture.format===Lr)Te(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(v.depthTexture.format===Wr)Te(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Me(I){let v=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let he=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",he)};ae.addEventListener("dispose",he),v.__depthDisposeCallback=he}v.__boundDepthTexture=ae}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ae=I.texture.mipmaps;ae&&ae.length>0?ie(v.__webglFramebuffer[0],I):ie(v.__webglFramebuffer,I)}else if(J){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),se(v.__webglDepthbuffer[ae],I,!1);else{let he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,re)}}else{let ae=I.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),se(v.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,re)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(I,v,J){let ae=i.get(I);v!==void 0&&K(ae.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Me(I)}function F(I){let v=I.texture,J=i.get(I),ae=i.get(v);I.addEventListener("dispose",U);let he=I.textures,re=I.isWebGLCubeRenderTarget===!0,Ce=he.length>1;if(Ce||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,s.memory.textures++),re){J.__webglFramebuffer=[];for(let y=0;y<6;y++)if(v.mipmaps&&v.mipmaps.length>0){J.__webglFramebuffer[y]=[];for(let L=0;L<v.mipmaps.length;L++)J.__webglFramebuffer[y][L]=n.createFramebuffer()}else J.__webglFramebuffer[y]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){J.__webglFramebuffer=[];for(let y=0;y<v.mipmaps.length;y++)J.__webglFramebuffer[y]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let y=0,L=he.length;y<L;y++){let H=i.get(he[y]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),s.memory.textures++)}if(I.samples>0&&Te(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let y=0;y<he.length;y++){let L=he[y];J.__webglColorRenderbuffer[y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[y]);let H=a.convert(L.format,L.colorSpace),R=a.convert(L.type),g=C(L.internalFormat,H,R,L.colorSpace,I.isXRRenderTarget===!0),w=lt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,w,g,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+y,n.RENDERBUFFER,J.__webglColorRenderbuffer[y])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),se(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,v);for(let y=0;y<6;y++)if(v.mipmaps&&v.mipmaps.length>0)for(let L=0;L<v.mipmaps.length;L++)K(J.__webglFramebuffer[y][L],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+y,L);else K(J.__webglFramebuffer[y],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+y,0);m(v)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let y=0,L=he.length;y<L;y++){let H=he[y],R=i.get(H),g=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(g=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(g,R.__webglTexture),Ee(g,H),K(J.__webglFramebuffer,I,H,n.COLOR_ATTACHMENT0+y,g,0),m(H)&&h(g)}t.unbindTexture()}else{let y=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(y=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(y,ae.__webglTexture),Ee(y,v),v.mipmaps&&v.mipmaps.length>0)for(let L=0;L<v.mipmaps.length;L++)K(J.__webglFramebuffer[L],I,v,n.COLOR_ATTACHMENT0,y,L);else K(J.__webglFramebuffer,I,v,n.COLOR_ATTACHMENT0,y,0);m(v)&&h(y),t.unbindTexture()}I.depthBuffer&&Me(I)}function Ge(I){let v=I.textures;for(let J=0,ae=v.length;J<ae;J++){let he=v[J];if(m(he)){let re=E(I),Ce=i.get(he).__webglTexture;t.bindTexture(re,Ce),h(re),t.unbindTexture()}}}let Pe=[],Ne=[];function be(I){if(I.samples>0){if(Te(I)===!1){let v=I.textures,J=I.width,ae=I.height,he=n.COLOR_BUFFER_BIT,re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(I),y=v.length>1;if(y)for(let H=0;H<v.length;H++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let L=I.texture.mipmaps;L&&L.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let H=0;H<v.length;H++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[H]);let R=i.get(v[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,J,ae,0,0,J,ae,he,n.NEAREST),c===!0&&(Pe.length=0,Ne.length=0,Pe.push(n.COLOR_ATTACHMENT0+H),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pe.push(re),Ne.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),y)for(let H=0;H<v.length;H++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[H]);let R=i.get(v[H]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let v=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function lt(I){return Math.min(r.maxSamples,I.samples)}function Te(I){let v=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function De(I){let v=s.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function dt(I,v){let J=I.colorSpace,ae=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Qi&&J!==xi&&(it.getTransfer(J)===ft?(ae!==Rn||he!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),v}function ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=fe,this.setTextureCube=Q,this.rebindTextures=vt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Te}function L1(n,e){function t(i,r=xi){let a,s=it.getTransfer(r);if(i===zn)return n.UNSIGNED_BYTE;if(i===Po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===Vr)return n.UNSIGNED_SHORT;if(i===Ro)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Fi)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Rn)return n.RGBA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===Io)return n.RED;if(i===Do)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===Uo)return n.RG_INTEGER;if(i===ko)return n.RGBA_INTEGER;if(i===Ha||i===Va||i===Ga||i===Wa)if(s===ft)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Bo||i===No||i===Oo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===No)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Ho||i===Vo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zo||i===Ho)return s===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Go||i===Wo||i===qo||i===Xo||i===Yo||i===$o||i===Ko||i===Zo||i===Jo||i===jo||i===Qo||i===el||i===tl||i===nl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Go)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ko)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nl)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===il||i===rl||i===al)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===il)return s===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===ol||i===ll||i===cl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===sl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:I1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends di{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new Tu,h={},E=t.getContextAttributes(),C=null,b=null,A=[],P=[],U=new $e,k=null,_=new Bt;_.viewport=new ot;let M=new Bt;M.viewport=new ot;let N=[_,M],D=new go,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let j=A[ne];return j===void 0&&(j=new Fr,A[ne]=j),j.getTargetRaySpace()},this.getControllerGrip=function(ne){let j=A[ne];return j===void 0&&(j=new Fr,A[ne]=j),j.getGripSpace()},this.getHand=function(ne){let j=A[ne];return j===void 0&&(j=new Fr,A[ne]=j),j.getHandSpace()};function X(ne){let j=P.indexOf(ne.inputSource);if(j===-1)return;let K=A[j];K!==void 0&&(K.update(ne.inputSource,ne.frame,l||s),K.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",fe);for(let ne=0;ne<A.length;ne++){let j=P[ne];j!==null&&(P[ne]=null,A[ne].disconnect(j))}z=null,q=null,m.reset();for(let ne in h)delete h[ne];e.setRenderTarget(C),p=null,d=null,f=null,r=null,b=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",V),r.addEventListener("inputsourceschange",fe),E.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(U),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,se=null,ie=null;E.depth&&(ie=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=E.stencil?Wr:Lr,se=E.stencil?Gr:ki);let Me={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:Rn,type:zn,depthTexture:new Ea(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new En(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(ne){for(let j=0;j<ne.removed.length;j++){let K=ne.removed[j],se=P.indexOf(K);se>=0&&(P[se]=null,A[se].disconnect(K))}for(let j=0;j<ne.added.length;j++){let K=ne.added[j],se=P.indexOf(K);if(se===-1){for(let Me=0;Me<A.length;Me++)if(Me>=P.length){P.push(K),se=Me;break}else if(P[Me]===null){P[Me]=K,se=Me;break}if(se===-1)break}let ie=A[se];ie&&ie.connect(K)}}let Q=new W,ue=new W;function me(ne,j,K){Q.setFromMatrixPosition(j.matrixWorld),ue.setFromMatrixPosition(K.matrixWorld);let se=Q.distanceTo(ue),ie=j.projectionMatrix.elements,Me=K.projectionMatrix.elements,vt=ie[14]/(ie[10]-1),F=ie[14]/(ie[10]+1),Ge=(ie[9]+1)/ie[5],Pe=(ie[9]-1)/ie[5],Ne=(ie[8]-1)/ie[0],be=(Me[8]+1)/Me[0],lt=vt*Ne,Te=vt*be,De=se/(-Ne+be),dt=De*-Ne;if(j.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(dt),ne.translateZ(De),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),ie[10]===-1)ne.projectionMatrix.copy(j.projectionMatrix),ne.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ht=vt+De,I=F+De,v=lt-dt,J=Te+(se-dt),ae=Ge*F/I*ht,he=Pe*F/I*ht;ne.projectionMatrix.makePerspective(v,J,ae,he,ht,I),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function _e(ne,j){j===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(j.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let j=ne.near,K=ne.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(K=m.depthFar)),D.near=M.near=_.near=j,D.far=M.far=_.far=K,(z!==D.near||q!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,q=D.far),D.layers.mask=ne.layers.mask|6,_.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let se=ne.parent,ie=D.cameras;_e(D,se);for(let Me=0;Me<ie.length;Me++)_e(ie[Me],se);ie.length===2?me(D,_,M):D.projectionMatrix.copy(_.projectionMatrix),Ee(ne,D,se)};function Ee(ne,j,K){K===null?ne.matrix.copy(j.matrixWorld):(ne.matrix.copy(K.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(j.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(j.projectionMatrix),ne.projectionMatrixInverse.copy(j.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Zs*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(ne){return h[ne]};let Fe=null;function qe(ne,j){if(u=j.getViewerPose(l||s),x=j,u!==null){let K=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let se=!1;K.length!==D.cameras.length&&(D.cameras.length=0,se=!0);for(let F=0;F<K.length;F++){let Ge=K[F],Pe=null;if(p!==null)Pe=p.getViewport(Ge);else{let be=f.getViewSubImage(d,Ge);Pe=be.viewport,F===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let Ne=N[F];Ne===void 0&&(Ne=new Bt,Ne.layers.enable(F),Ne.viewport=new ot,N[F]=Ne),Ne.matrix.fromArray(Ge.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ge.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),F===0&&(D.matrix.copy(Ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),se===!0&&D.cameras.push(Ne)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let F=f.getDepthInformation(K[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(ie&&ie.includes("camera-access")&&S){e.state.unbindTexture(),f=i.getBinding();for(let F=0;F<K.length;F++){let Ge=K[F].camera;if(Ge){let Pe=h[Ge];Pe||(Pe=new Ca,h[Ge]=Pe);let Ne=f.getCameraImage(Ge);Pe.sourceTexture=Ne}}}}for(let K=0;K<A.length;K++){let se=P[K],ie=A[K];se!==null&&ie!==void 0&&ie.update(se,j,l||s)}Fe&&Fe(ne,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),x=null}let Be=new Gh;Be.setAnimationLoop(qe),this.setAnimationLoop=function(ne){Fe=ne},this.dispose=function(){}}},or=new xn,U1=new rt;function k1(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,cu(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,E,C,b){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(m,h):h.isMeshToonMaterial?(a(m,h),f(m,h)):h.isMeshPhongMaterial?(a(m,h),u(m,h)):h.isMeshStandardMaterial?(a(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,b)):h.isMeshMatcapMaterial?(a(m,h),x(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),S(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,E,C):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===qt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===qt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let E=e.get(h),C=E.envMap,b=E.envMapRotation;C&&(m.envMap.value=C,or.copy(b),or.x*=-1,or.y*=-1,or.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(or)),m.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,E,C){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=C*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function S(m,h){let E=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function F1(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,C){let b=C.program;i.uniformBlockBinding(E,b)}function l(E,C){let b=r[E.id];b===void 0&&(x(E),b=u(E),r[E.id]=b,E.addEventListener("dispose",m));let A=C.program;i.updateUBOMapping(E,A);let P=e.render.frame;a[E.id]!==P&&(d(E),a[E.id]=P)}function u(E){let C=f();E.__bindingPointIndex=C;let b=n.createBuffer(),A=E.__size,P=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,b),b}function f(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let C=r[E.id],b=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let P=0,U=b.length;P<U;P++){let k=Array.isArray(b[P])?b[P]:[b[P]];for(let _=0,M=k.length;_<M;_++){let N=k[_];if(p(N,P,_,A)===!0){let D=N.__offset,z=Array.isArray(N.value)?N.value:[N.value],q=0;for(let X=0;X<z.length;X++){let V=z[X],fe=S(V);typeof V=="number"||typeof V=="boolean"?(N.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,D+q,N.__data)):V.isMatrix3?(N.__data[0]=V.elements[0],N.__data[1]=V.elements[1],N.__data[2]=V.elements[2],N.__data[3]=0,N.__data[4]=V.elements[3],N.__data[5]=V.elements[4],N.__data[6]=V.elements[5],N.__data[7]=0,N.__data[8]=V.elements[6],N.__data[9]=V.elements[7],N.__data[10]=V.elements[8],N.__data[11]=0):(V.toArray(N.__data,q),q+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,C,b,A){let P=E.value,U=C+"_"+b;if(A[U]===void 0)return typeof P=="number"||typeof P=="boolean"?A[U]=P:A[U]=P.clone(),!0;{let k=A[U];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return A[U]=P,!0}else if(k.equals(P)===!1)return k.copy(P),!0}return!1}function x(E){let C=E.uniforms,b=0,A=16;for(let U=0,k=C.length;U<k;U++){let _=Array.isArray(C[U])?C[U]:[C[U]];for(let M=0,N=_.length;M<N;M++){let D=_[M],z=Array.isArray(D.value)?D.value:[D.value];for(let q=0,X=z.length;q<X;q++){let V=z[q],fe=S(V),Q=b%A,ue=Q%fe.boundary,me=Q+ue;b+=ue,me!==0&&A-me<fe.storage&&(b+=A-me),D.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=fe.storage}}}let P=b%A;return P>0&&(b+=A-P),E.__size=b,E.__cache={},this}function S(E){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=48,C.storage=48):E.isMatrix4?(C.boundary=64,C.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),C}function m(E){let C=E.target;C.removeEventListener("dispose",m);let b=s.indexOf(C.__bindingPointIndex);s.splice(b,1),n.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function h(){for(let E in r)n.deleteBuffer(r[E]);s=[],r={},a={}}return{bind:c,update:l,dispose:h}}var ml=class{constructor(e={}){let{canvas:t=xh(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let x=new Uint32Array(4),S=new Int32Array(4),m=null,h=null,E=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=Ft;let P=0,U=0,k=null,_=-1,M=null,N=new ot,D=new ot,z=null,q=new ze(0),X=0,V=t.width,fe=t.height,Q=1,ue=null,me=null,_e=new ot(0,0,V,fe),Ee=new ot(0,0,V,fe),Fe=!1,qe=new Br,Be=!1,ne=!1,j=new rt,K=new W,se=new ot,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function vt(){return k===null?Q:1}let F=i;function Ge(T,$){return t.getContext(T,$)}try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){let $="webgl2";if(F=Ge($,T),F===null)throw Ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Pe,Ne,be,lt,Te,De,dt,ht,I,v,J,ae,he,re,Ce,y,L,H,R,g,w,G,Y,xe;function B(){Pe=new eg(F),Pe.init(),G=new L1(F,Pe),Ne=new Yx(F,Pe,e,G),be=new R1(F,Pe),Ne.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),lt=new ig(F),Te=new x1,De=new P1(F,Pe,be,Te,Ne,G,lt),dt=new Kx(b),ht=new Qx(b),I=new cm(F),Y=new qx(F,I),v=new tg(F,I,lt,Y),J=new ag(F,v,I,lt),R=new rg(F,Ne,De),y=new $x(Te),ae=new m1(b,dt,ht,Pe,Ne,Y,y),he=new k1(b,Te),re=new y1,Ce=new w1(Pe),H=new Wx(b,dt,ht,be,J,p,c),L=new E1(b,J,Ne),xe=new F1(F,lt,Ne,be),g=new Xx(F,Pe,lt),w=new ng(F,Pe,lt),lt.programs=ae.programs,b.capabilities=Ne,b.extensions=Pe,b.properties=Te,b.renderLists=re,b.shadowMap=L,b.state=be,b.info=lt}B();let ce=new Au(b,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(V,fe,!1))},this.getSize=function(T){return T.set(V,fe)},this.setSize=function(T,$,ee=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,fe=$,t.width=Math.floor(T*Q),t.height=Math.floor($*Q),ee===!0&&(t.style.width=T+"px",t.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(V*Q,fe*Q).floor()},this.setDrawingBufferSize=function(T,$,ee){V=T,fe=$,Q=ee,t.width=Math.floor(T*ee),t.height=Math.floor($*ee),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,$,ee,te){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,$,ee,te),be.viewport(N.copy(_e).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,$,ee,te){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,$,ee,te),be.scissor(D.copy(Ee).multiplyScalar(Q).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(T){be.setScissorTest(Fe=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(T=!0,$=!0,ee=!0){let te=0;if(T){let Z=!1;if(k!==null){let ge=k.texture.format;Z=ge===ko||ge===Uo||ge===Do}if(Z){let ge=k.texture.type,Se=ge===zn||ge===ki||ge===Vr||ge===Gr||ge===Po||ge===Lo,Ie=H.getClearColor(),Ae=H.getClearAlpha(),Ve=Ie.r,We=Ie.g,Oe=Ie.b;Se?(x[0]=Ve,x[1]=We,x[2]=Oe,x[3]=Ae,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=Ve,S[1]=We,S[2]=Oe,S[3]=Ae,F.clearBufferiv(F.COLOR,0,S))}else te|=F.COLOR_BUFFER_BIT}$&&(te|=F.DEPTH_BUFFER_BIT),ee&&(te|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",le,!1),H.dispose(),re.dispose(),Ce.dispose(),Te.dispose(),dt.dispose(),ht.dispose(),J.dispose(),Y.dispose(),xe.dispose(),ae.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",tn),ce.removeEventListener("sessionend",Nu),Oi.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=lt.autoReset,$=L.enabled,ee=L.autoUpdate,te=L.needsUpdate,Z=L.type;B(),lt.autoReset=T,L.enabled=$,L.autoUpdate=ee,L.needsUpdate=te,L.type=Z}function le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let $=T.target;$.removeEventListener("dispose",oe),we($)}function we(T){Le(T),Te.remove(T)}function Le(T){let $=Te.get(T).programs;$!==void 0&&($.forEach(function(ee){ae.releaseProgram(ee)}),T.isShaderMaterial&&ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,ee,te,Z,ge){$===null&&($=ie);let Se=Z.isMesh&&Z.matrixWorld.determinant()<0,Ie=gp(T,$,ee,te,Z);be.setMaterial(te,Se);let Ae=ee.index,Ve=1;if(te.wireframe===!0){if(Ae=v.getWireframeAttribute(ee),Ae===void 0)return;Ve=2}let We=ee.drawRange,Oe=ee.attributes.position,et=We.start*Ve,pt=(We.start+We.count)*Ve;ge!==null&&(et=Math.max(et,ge.start*Ve),pt=Math.min(pt,(ge.start+ge.count)*Ve)),Ae!==null?(et=Math.max(et,0),pt=Math.min(pt,Ae.count)):Oe!=null&&(et=Math.max(et,0),pt=Math.min(pt,Oe.count));let Rt=pt-et;if(Rt<0||Rt===1/0)return;Y.setup(Z,te,Ie,ee,Ae);let Mt,gt=g;if(Ae!==null&&(Mt=I.get(Ae),gt=w,gt.setIndex(Mt)),Z.isMesh)te.wireframe===!0?(be.setLineWidth(te.wireframeLinewidth*vt()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if(Z.isLine){let He=te.linewidth;He===void 0&&(He=1),be.setLineWidth(He*vt()),Z.isLineSegments?gt.setMode(F.LINES):Z.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else Z.isPoints?gt.setMode(F.POINTS):Z.isSprite&&gt.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let He=Z._multiDrawStarts,Tt=Z._multiDrawCounts,st=Z._multiDrawCount,un=Ae?I.get(Ae).bytesPerElement:1,dr=Te.get(te).currentProgram.getUniforms();for(let dn=0;dn<st;dn++)dr.setValue(F,"_gl_DrawID",dn),gt.render(He[dn]/un,Tt[dn])}else if(Z.isInstancedMesh)gt.renderInstances(et,Rt,Z.count);else if(ee.isInstancedBufferGeometry){let He=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Tt=Math.min(ee.instanceCount,He);gt.renderInstances(et,Rt,Tt)}else gt.render(et,Rt)};function Ye(T,$,ee){T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=qt,T.needsUpdate=!0,es(T,$,ee),T.side=ui,T.needsUpdate=!0,es(T,$,ee),T.side=yn):es(T,$,ee)}this.compile=function(T,$,ee=null){ee===null&&(ee=T),h=Ce.get(ee),h.init($),C.push(h),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(h.pushLight(Z),Z.castShadow&&h.pushShadow(Z))}),T!==ee&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(h.pushLight(Z),Z.castShadow&&h.pushShadow(Z))}),h.setupLights();let te=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ge=Z.material;if(ge)if(Array.isArray(ge))for(let Se=0;Se<ge.length;Se++){let Ie=ge[Se];Ye(Ie,ee,Z),te.add(Ie)}else Ye(ge,ee,Z),te.add(ge)}),h=C.pop(),te},this.compileAsync=function(T,$,ee=null){let te=this.compile(T,$,ee);return new Promise(Z=>{function ge(){if(te.forEach(function(Se){Te.get(Se).currentProgram.isReady()&&te.delete(Se)}),te.size===0){Z(T);return}setTimeout(ge,10)}Pe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Je=null;function Ct(T){Je&&Je(T)}function tn(){Oi.stop()}function Nu(){Oi.start()}let Oi=new Gh;Oi.setAnimationLoop(Ct),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(T){Je=T,ce.setAnimationLoop(T),T===null?Oi.stop():Oi.start()},ce.addEventListener("sessionstart",tn),ce.addEventListener("sessionend",Nu),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera($),$=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,$,k),h=Ce.get(T,C.length),h.init($),C.push(h),j.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),qe.setFromProjectionMatrix(j,Fn,$.reversedDepth),ne=this.localClippingEnabled,Be=y.init(this.clippingPlanes,ne),m=re.get(T,E.length),m.init(),E.push(m),ce.enabled===!0&&ce.isPresenting===!0){let ge=b.xr.getDepthSensingMesh();ge!==null&&bl(ge,$,-1/0,b.sortObjects)}bl(T,$,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ue,me),Me=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Me&&H.addToRenderList(m,T),this.info.render.frame++,Be===!0&&y.beginShadows();let ee=h.state.shadowsArray;L.render(ee,T,$),Be===!0&&y.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Z=m.transmissive;if(h.setupLights(),$.isArrayCamera){let ge=$.cameras;if(Z.length>0)for(let Se=0,Ie=ge.length;Se<Ie;Se++){let Ae=ge[Se];zu(te,Z,T,Ae)}Me&&H.render(T);for(let Se=0,Ie=ge.length;Se<Ie;Se++){let Ae=ge[Se];Ou(m,T,Ae,Ae.viewport)}}else Z.length>0&&zu(te,Z,T,$),Me&&H.render(T),Ou(m,T,$);k!==null&&U===0&&(De.updateMultisampleRenderTarget(k),De.updateRenderTargetMipmap(k)),T.isScene===!0&&T.onAfterRender(b,T,$),Y.resetDefaultState(),_=-1,M=null,C.pop(),C.length>0?(h=C[C.length-1],Be===!0&&y.setGlobalState(b.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function bl(T,$,ee,te){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||qe.intersectsSprite(T)){te&&se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let Se=J.update(T),Ie=T.material;Ie.visible&&m.push(T,Se,Ie,ee,se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||qe.intersectsObject(T))){let Se=J.update(T),Ie=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),se.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),se.copy(Se.boundingSphere.center)),se.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Ie)){let Ae=Se.groups;for(let Ve=0,We=Ae.length;Ve<We;Ve++){let Oe=Ae[Ve],et=Ie[Oe.materialIndex];et&&et.visible&&m.push(T,Se,et,ee,se.z,Oe)}}else Ie.visible&&m.push(T,Se,Ie,ee,se.z,null)}}let ge=T.children;for(let Se=0,Ie=ge.length;Se<Ie;Se++)bl(ge[Se],$,ee,te)}function Ou(T,$,ee,te){let Z=T.opaque,ge=T.transmissive,Se=T.transparent;h.setupLightsView(ee),Be===!0&&y.setGlobalState(b.clippingPlanes,ee),te&&be.viewport(N.copy(te)),Z.length>0&&Qa(Z,$,ee),ge.length>0&&Qa(ge,$,ee),Se.length>0&&Qa(Se,$,ee),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function zu(T,$,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[te.id]===void 0&&(h.state.transmissionRenderTarget[te.id]=new En(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Fi:zn,minFilter:Ui,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ge=h.state.transmissionRenderTarget[te.id],Se=te.viewport||N;ge.setSize(Se.z*b.transmissionResolutionScale,Se.w*b.transmissionResolutionScale);let Ie=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(ge),b.getClearColor(q),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),Me&&H.render(ee);let We=b.toneMapping;b.toneMapping=mi;let Oe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),h.setupLightsView(te),Be===!0&&y.setGlobalState(b.clippingPlanes,te),Qa(T,ee,te),De.updateMultisampleRenderTarget(ge),De.updateRenderTargetMipmap(ge),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let pt=0,Rt=$.length;pt<Rt;pt++){let Mt=$[pt],gt=Mt.object,He=Mt.geometry,Tt=Mt.material,st=Mt.group;if(Tt.side===yn&&gt.layers.test(te.layers)){let un=Tt.side;Tt.side=qt,Tt.needsUpdate=!0,Hu(gt,ee,te,He,Tt,st),Tt.side=un,Tt.needsUpdate=!0,et=!0}}et===!0&&(De.updateMultisampleRenderTarget(ge),De.updateRenderTargetMipmap(ge))}b.setRenderTarget(Ie,Ae,Ve),b.setClearColor(q,X),Oe!==void 0&&(te.viewport=Oe),b.toneMapping=We}function Qa(T,$,ee){let te=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,ge=T.length;Z<ge;Z++){let Se=T[Z],Ie=Se.object,Ae=Se.geometry,Ve=Se.group,We=Se.material;We.allowOverride===!0&&te!==null&&(We=te),Ie.layers.test(ee.layers)&&Hu(Ie,$,ee,Ae,We,Ve)}}function Hu(T,$,ee,te,Z,ge){T.onBeforeRender(b,$,ee,te,Z,ge),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(b,$,ee,te,T,ge),Z.transparent===!0&&Z.side===yn&&Z.forceSinglePass===!1?(Z.side=qt,Z.needsUpdate=!0,b.renderBufferDirect(ee,$,te,Z,T,ge),Z.side=ui,Z.needsUpdate=!0,b.renderBufferDirect(ee,$,te,Z,T,ge),Z.side=yn):b.renderBufferDirect(ee,$,te,Z,T,ge),T.onAfterRender(b,$,ee,te,Z,ge)}function es(T,$,ee){$.isScene!==!0&&($=ie);let te=Te.get(T),Z=h.state.lights,ge=h.state.shadowsArray,Se=Z.state.version,Ie=ae.getParameters(T,Z.state,ge,$,ee),Ae=ae.getProgramCacheKey(Ie),Ve=te.programs;te.environment=T.isMeshStandardMaterial?$.environment:null,te.fog=$.fog,te.envMap=(T.isMeshStandardMaterial?ht:dt).get(T.envMap||te.environment),te.envMapRotation=te.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",oe),Ve=new Map,te.programs=Ve);let We=Ve.get(Ae);if(We!==void 0){if(te.currentProgram===We&&te.lightsStateVersion===Se)return Gu(T,Ie),We}else Ie.uniforms=ae.getUniforms(T),T.onBeforeCompile(Ie,b),We=ae.acquireProgram(Ie,Ae),Ve.set(Ae,We),te.uniforms=Ie.uniforms;let Oe=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=y.uniform),Gu(T,Ie),te.needsLights=vp(T),te.lightsStateVersion=Se,te.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.lightProbe.value=Z.state.probe,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.directionalShadowMap.value=Z.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotShadowMap.value=Z.state.spotShadowMap,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMap.value=Z.state.pointShadowMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),te.currentProgram=We,te.uniformsList=null,We}function Vu(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Gu(T,$){let ee=Te.get(T);ee.outputColorSpace=$.outputColorSpace,ee.batching=$.batching,ee.batchingColor=$.batchingColor,ee.instancing=$.instancing,ee.instancingColor=$.instancingColor,ee.instancingMorph=$.instancingMorph,ee.skinning=$.skinning,ee.morphTargets=$.morphTargets,ee.morphNormals=$.morphNormals,ee.morphColors=$.morphColors,ee.morphTargetsCount=$.morphTargetsCount,ee.numClippingPlanes=$.numClippingPlanes,ee.numIntersection=$.numClipIntersection,ee.vertexAlphas=$.vertexAlphas,ee.vertexTangents=$.vertexTangents,ee.toneMapping=$.toneMapping}function gp(T,$,ee,te,Z){$.isScene!==!0&&($=ie),De.resetTextureUnits();let ge=$.fog,Se=te.isMeshStandardMaterial?$.environment:null,Ie=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qi,Ae=(te.isMeshStandardMaterial?ht:dt).get(te.envMap||Se),Ve=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,We=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Oe=!!ee.morphAttributes.position,et=!!ee.morphAttributes.normal,pt=!!ee.morphAttributes.color,Rt=mi;te.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Rt=b.toneMapping);let Mt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,gt=Mt!==void 0?Mt.length:0,He=Te.get(te),Tt=h.state.lights;if(Be===!0&&(ne===!0||T!==M)){let nn=T===M&&te.id===_;y.setState(te,T,nn)}let st=!1;te.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Tt.state.version||He.outputColorSpace!==Ie||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Ae||te.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==y.numPlanes||He.numIntersection!==y.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==We||He.morphTargets!==Oe||He.morphNormals!==et||He.morphColors!==pt||He.toneMapping!==Rt||He.morphTargetsCount!==gt)&&(st=!0):(st=!0,He.__version=te.version);let un=He.currentProgram;st===!0&&(un=es(te,$,Z));let dr=!1,dn=!1,jr=!1,At=un.getUniforms(),bn=He.uniforms;if(be.useProgram(un.program)&&(dr=!0,dn=!0,jr=!0),te.id!==_&&(_=te.id,dn=!0),dr||M!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",T.projectionMatrix),At.setValue(F,"viewMatrix",T.matrixWorldInverse);let sn=At.map.cameraPosition;sn!==void 0&&sn.setValue(F,K.setFromMatrixPosition(T.matrixWorld)),Ne.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,dn=!0,jr=!0)}if(Z.isSkinnedMesh){At.setOptional(F,Z,"bindMatrix"),At.setOptional(F,Z,"bindMatrixInverse");let nn=Z.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),At.setValue(F,"boneTexture",nn.boneTexture,De))}Z.isBatchedMesh&&(At.setOptional(F,Z,"batchingTexture"),At.setValue(F,"batchingTexture",Z._matricesTexture,De),At.setOptional(F,Z,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",Z._indirectTexture,De),At.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",Z._colorsTexture,De));let wn=ee.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&R.update(Z,ee,un),(dn||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,At.setValue(F,"receiveShadow",Z.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(bn.envMap.value=Ae,bn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&$.environment!==null&&(bn.envMapIntensity.value=$.environmentIntensity),dn&&(At.setValue(F,"toneMappingExposure",b.toneMappingExposure),He.needsLights&&yp(bn,jr),ge&&te.fog===!0&&he.refreshFogUniforms(bn,ge),he.refreshMaterialUniforms(bn,te,Q,fe,h.state.transmissionRenderTarget[T.id]),Yr.upload(F,Vu(He),bn,De)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Yr.upload(F,Vu(He),bn,De),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue(F,"center",Z.center),At.setValue(F,"modelViewMatrix",Z.modelViewMatrix),At.setValue(F,"normalMatrix",Z.normalMatrix),At.setValue(F,"modelMatrix",Z.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let nn=te.uniformsGroups;for(let sn=0,wl=nn.length;sn<wl;sn++){let zi=nn[sn];xe.update(zi,un),xe.bind(zi,un)}}return un}function yp(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function vp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,$,ee){let te=Te.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Te.get(T.texture).__webglTexture=$,Te.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,$){let ee=Te.get(T);ee.__webglFramebuffer=$,ee.__useDefaultFramebuffer=$===void 0};let _p=F.createFramebuffer();this.setRenderTarget=function(T,$=0,ee=0){k=T,P=$,U=ee;let te=!0,Z=null,ge=!1,Se=!1;if(T){let Ae=Te.get(T);if(Ae.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(F.FRAMEBUFFER,null),te=!1;else if(Ae.__webglFramebuffer===void 0)De.setupRenderTarget(T);else if(Ae.__hasExternalTextures)De.rebindTextures(T,Te.get(T.texture).__webglTexture,Te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(Ae.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);let We=Te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[$])?Z=We[$][ee]:Z=We[$],ge=!0):T.samples>0&&De.useMultisampledRTT(T)===!1?Z=Te.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[ee]:Z=We,N.copy(T.viewport),D.copy(T.scissor),z=T.scissorTest}else N.copy(_e).multiplyScalar(Q).floor(),D.copy(Ee).multiplyScalar(Q).floor(),z=Fe;if(ee!==0&&(Z=_p),be.bindFramebuffer(F.FRAMEBUFFER,Z)&&te&&be.drawBuffers(T,Z),be.viewport(N),be.scissor(D),be.setScissorTest(z),ge){let Ae=Te.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae.__webglTexture,ee)}else if(Se){let Ae=$;for(let Ve=0;Ve<T.textures.length;Ve++){let We=Te.get(T.textures[Ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ve,We.__webglTexture,ee,Ae)}}else if(T!==null&&ee!==0){let Ae=Te.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,ee)}_=-1},this.readRenderTargetPixels=function(T,$,ee,te,Z,ge,Se,Ie=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){be.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Ve=T.textures[Ie],We=Ve.format,Oe=Ve.type;if(!Ne.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-te&&ee>=0&&ee<=T.height-Z&&(T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie),F.readPixels($,ee,te,Z,G.convert(We),G.convert(Oe),ge))}finally{let Ve=k!==null?Te.get(k).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,$,ee,te,Z,ge,Se,Ie=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if($>=0&&$<=T.width-te&&ee>=0&&ee<=T.height-Z){be.bindFramebuffer(F.FRAMEBUFFER,Ae);let Ve=T.textures[Ie],We=Ve.format,Oe=Ve.type;if(!Ne.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie),F.readPixels($,ee,te,Z,G.convert(We),G.convert(Oe),0);let pt=k!==null?Te.get(k).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,pt);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gh(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.deleteBuffer(et),F.deleteSync(Rt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,$=null,ee=0){let te=Math.pow(2,-ee),Z=Math.floor(T.image.width*te),ge=Math.floor(T.image.height*te),Se=$!==null?$.x:0,Ie=$!==null?$.y:0;De.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,Se,Ie,Z,ge),be.unbindTexture()};let Mp=F.createFramebuffer(),Sp=F.createFramebuffer();this.copyTextureToTexture=function(T,$,ee=null,te=null,Z=0,ge=null){ge===null&&(Z!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=Z,Z=0):ge=0);let Se,Ie,Ae,Ve,We,Oe,et,pt,Rt,Mt=T.isCompressedTexture?T.mipmaps[ge]:T.image;if(ee!==null)Se=ee.max.x-ee.min.x,Ie=ee.max.y-ee.min.y,Ae=ee.isBox3?ee.max.z-ee.min.z:1,Ve=ee.min.x,We=ee.min.y,Oe=ee.isBox3?ee.min.z:0;else{let wn=Math.pow(2,-Z);Se=Math.floor(Mt.width*wn),Ie=Math.floor(Mt.height*wn),T.isDataArrayTexture?Ae=Mt.depth:T.isData3DTexture?Ae=Math.floor(Mt.depth*wn):Ae=1,Ve=0,We=0,Oe=0}te!==null?(et=te.x,pt=te.y,Rt=te.z):(et=0,pt=0,Rt=0);let gt=G.convert($.format),He=G.convert($.type),Tt;$.isData3DTexture?(De.setTexture3D($,0),Tt=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(De.setTexture2DArray($,0),Tt=F.TEXTURE_2D_ARRAY):(De.setTexture2D($,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);let st=F.getParameter(F.UNPACK_ROW_LENGTH),un=F.getParameter(F.UNPACK_IMAGE_HEIGHT),dr=F.getParameter(F.UNPACK_SKIP_PIXELS),dn=F.getParameter(F.UNPACK_SKIP_ROWS),jr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Mt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);let At=T.isDataArrayTexture||T.isData3DTexture,bn=$.isDataArrayTexture||$.isData3DTexture;if(T.isDepthTexture){let wn=Te.get(T),nn=Te.get($),sn=Te.get(wn.__renderTarget),wl=Te.get(nn.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,sn.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let zi=0;zi<Ae;zi++)At&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(T).__webglTexture,Z,Oe+zi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get($).__webglTexture,ge,Rt+zi)),F.blitFramebuffer(Ve,We,Se,Ie,et,pt,Se,Ie,F.DEPTH_BUFFER_BIT,F.NEAREST);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Te.has(T)){let wn=Te.get(T),nn=Te.get($);be.bindFramebuffer(F.READ_FRAMEBUFFER,Mp),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Sp);for(let sn=0;sn<Ae;sn++)At?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,Z,Oe+sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,Z),bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nn.__webglTexture,ge,Rt+sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nn.__webglTexture,ge),Z!==0?F.blitFramebuffer(Ve,We,Se,Ie,et,pt,Se,Ie,F.COLOR_BUFFER_BIT,F.NEAREST):bn?F.copyTexSubImage3D(Tt,ge,et,pt,Rt+sn,Ve,We,Se,Ie):F.copyTexSubImage2D(Tt,ge,et,pt,Ve,We,Se,Ie);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Tt,ge,et,pt,Rt,Se,Ie,Ae,gt,He,Mt.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,ge,et,pt,Rt,Se,Ie,Ae,gt,Mt.data):F.texSubImage3D(Tt,ge,et,pt,Rt,Se,Ie,Ae,gt,He,Mt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,et,pt,Se,Ie,gt,He,Mt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,et,pt,Mt.width,Mt.height,gt,Mt.data):F.texSubImage2D(F.TEXTURE_2D,ge,et,pt,Se,Ie,gt,He,Mt);F.pixelStorei(F.UNPACK_ROW_LENGTH,st),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,un),F.pixelStorei(F.UNPACK_SKIP_PIXELS,dr),F.pixelStorei(F.UNPACK_SKIP_ROWS,dn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,jr),ge===0&&$.generateMipmaps&&F.generateMipmap(Tt),be.unbindTexture()},this.initRenderTarget=function(T){Te.get(T).__webglFramebuffer===void 0&&De.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?De.setTextureCube(T,0):T.isData3DTexture?De.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?De.setTexture2DArray(T,0):De.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){P=0,U=0,k=null,be.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var rn=Math.PI,$a=rn*2;function Ru(n){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=512,t.fillStyle="#fffbf4",t.fillRect(0,0,512,512);let i=n==="wood";for(let a=0;a<12e3;a++){let s=yt(a,2);t.fillStyle="rgba(84,53,25,"+(i?.07:s<.05?.23:.095)*yt(a,6)+")",t.fillRect(yt(a,3)*512,yt(a,5)*512,i?yt(a,7)*78:1+s*5,yt(a,9)*2+.5)}if(n==="floor")for(let a=0;a<8;a++)for(let s=0;s<4;s++)t.fillStyle="rgba(131,97,73,"+yt(a,s)*.105+")",t.fillRect(s*128,a*64,128,64),t.strokeStyle="#948574aa",t.lineWidth=.9,t.strokeRect(s*128,a*64,128,64);let r=new tr(e);return r.wrapS=r.wrapT=Pr,r.anisotropy=4,r.colorSpace=Ft,r}function fr(n,e,t,i,r,a,s){let o=document.createElement("canvas");o.width=1024,o.height=220;let c=o.getContext("2d");c.font="145px Cormorant, Georgia, serif",c.fillStyle="#ffdfa1",c.textAlign="center",c.fillText(e,512,153,980);let l=new tr(o);l.colorSpace=Ft;let u=new ct(new Cn(t,i),new On({map:l,transparent:!0,depthWrite:!1}));u.position.set(r,a,s),n.add(u)}function $h(n,e,t,i){let r=t?Math.floor(t.id/10):-1,a=t?t.id%10:-1,s=t?t.name.toLocaleUpperCase("tr"):"M A R E A",[o,c,l,u,f]=[[1464418,11300933,4074529,14731424,15721681],[7439474,9531980,3950140,14733234,16051163],[3570609,11701602,2115434,15589571,16775921],[2193026,8737597,2435114,12099200,14734015],[4292208,8935224,3749676,13218452,16116694],[6398894,12159074,4348247,15653312,16776178],[2119310,10713425,2178392,15654863,16776178],[3497545,8932913,3878948,12690823,15983821],[9653054,9324854,4599594,13078130,15652792],[10043196,8471344,3483934,15254420,16113607]][a]||[6851470,9788213,4993831,14337961,15655627],d=16775144,p=r===2?14988116:13738592,x=2700342,S=r===0?2:r===3?5+a%2:3,m=(S-3)*3.52,h=11.285+m,E=(y,L)=>{let H=e.clone();return H.repeat.set(.324,.324),H.offset.set(.004+y/3,.004+(2-L)/3),H.needsUpdate=!0,H},C=E(0,1),b=E(1,1),A=E(2,1),P=E(2,2),U=E(0,2),k=i||E(1,2),_=document.createElement("canvas");_.width=_.height=128;let M=_.getContext("2d"),N=M.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(41,20,7,.63)"),N.addColorStop(.45,"rgba(41,20,7,.34)"),N.addColorStop(1,"rgba(41,20,7,0)"),M.fillStyle=N,M.fillRect(0,0,128,128);let D=new tr(_);function z(y,L,H,R,g=.012){j("flat","contact",16777215,y,g,L,H,R,1,-rn/2)}let q=t?(t.id+1)*12289:0,X=()=>yt(++q,665),V=(y,L)=>y+X()*(L-y),fe=Ru("floor"),Q=Ru("rock"),ue=Ru("wood"),me={contact:new On({map:D,transparent:!0,depthWrite:!1}),stone:new Wt({map:C}),trim:new Wt({map:b}),rug:new Wt({map:U}),art:new Wt({map:k}),view1:new Li({map:A,emissiveMap:A,emissive:16768154,emissiveIntensity:.42}),view2:new Li({map:P,emissiveMap:P,emissive:16768154,emissiveIntensity:.35}),wall:new Wt({map:Q}),wood:new Wt({map:ue}),solid:new Wt,cloth:new Wt({side:yn}),glass:new Nr({shininess:55,specular:12442859,transparent:!0,opacity:.29,depthWrite:!1}),light:new On,pane:new Nr({specular:11126731,shininess:44,emissive:16754513,emissiveIntensity:.03}),hill:new Wt({flatShading:!0})},_e={arch:new Pi(1,.088,8,32,rn),dome:new Jn(.5,24,12,0,$a,0,rn/2),flat:new Cn,cube:new Kn,ell:new Jn(.5,10,7),ball:new Pa(.5,0),cyl:new Zn(.5,.5,1,12),disc:new Zn(.5,.5,1,24),pot:new Zn(.5,.36,1,12),cone:new Zn(.04,.5,1,10),taper:new Zn(.3,.5,1,10)},Ee=new Map,Fe=new Ut,qe=[],Be=0,ne=[];function j(y,L,H,R,g,w,G,Y,xe,B=0,ce=0,de=0){let pe=y+":"+L+":"+Be;Ee.has(pe)||Ee.set(pe,[]),Fe.position.set(R,g,w),Fe.rotation.set(B,ce,de),Fe.scale.set(G,Y,xe),Fe.updateMatrix(),Ee.get(pe).push([Fe.matrix.clone(),H])}function K(y,L,H,R,g,w,G,Y="wall",xe=0,B=0,ce=0){j("cube",Y,G,y,L,H,R,g,w,xe,B,ce)}function se(y,L,H,R,g,w,G=c,Y=0,xe=0,B=0){K(y,L,H,R,g,w,G,"wood",Y,xe,B)}function ie(y,L,H,R,g,w,G="solid",Y="cyl"){j(Y,G,w,y,L,H,R,g,R)}function Me(y,L,H,R){qe.push([y-H/2-.21,y+H/2+.21,L-R/2-.21,L+R/2+.21])}function vt(y,L,H,R,g=f){let w=fe.clone();w.repeat.set(H/6,R/6);let G=new ct(new Cn(H,R),new Wt({map:w,color:g}));G.rotation.x=-rn/2,G.position.set(y,0,L),G.receiveShadow=!0,n.add(G),K(y,-1.06,L,H,2.1,R,u)}vt(0,-4.5,68,21),vt(0,17.75,68,3.5);for(let y of[-1,1])vt(23.5*y,11,21,10);K(0,-1.3,11,26,.1,10,4704975);for(let y of[-1,1])K(0,.016,11+5.15*y,26.6,.044,.3,d),K(13.15*y,.016,11,.3,.044,10,d);Me(0,11,26,10),K(0,3.84,-14.2,15,7.68,.5,f),K(0,7.66,-9.3,15.4,.4,11.4,u),se(0,7.14,-3.6,15.3,.82,.56,l),se(0,5.08,-3.72,14.4,.16,.3,l),K(0,5.9,-3.81,14,1.6,.045,6524825,"glass");for(let y=-6;y<=6;y++)se(y,5.94,-3.74,.065,1.72,.1,l);fr(n,s,5.3,.95,0,7.14,-3.31);for(let y=0;y<42;y++)se(-7.2+y*.35,7.38,-9,.12,.23,10.35,c);for(let y of[-1,1]){for(let[L,H]of[[-11.25,7.5],[-4.35,1.5]])K(y*7,3.63,L,.42,7.3,H,f,"stone"),Me(y*7,L,.42,H);K(y*7,4.95,-6.3,.42,4.66,2.4,f,"stone"),se(y*7,2.59,-6.3,.54,.17,2.42,c);for(let L of[-7.46,-5.14])se(y*7,1.3,L,.52,2.6,.13,l);se(y*5.65,2.8,-4.11,2.7,.55,.23,l),fr(n,y===1?"S P A   \u2192":"\u2190   S \xDC \u0130 T",2.4,.48,y*5.65,2.8,-3.98);for(let L=0;L<8;L++)se(y*(4.44+.34*L),3.43,-3.82,.14,6.86,.64,l);Me(y*5.7,-3.82,2.8,.64),se(y*3.77,2.5,-3.73,.18,5,.18,l),Me(y*3.77,-3.73,.18,.18),K(y*4.95,.36,-8.55,1.38,.56,3.5,14205348),K(y*5.49,.74,-8.55,.36,.92,3.5,f),Me(y*4.95,-8.55,1.4,3.6);for(let L=0;L<3;L++)K(y*4.98,.86,-9.58+L,.34,.59,.79,L===1?o:d,"solid",0,0,y*-.16);ie(y*3.3,.29,-8.55,1.32,.08,c,"wood","disc"),ie(y*3.3,.14,-8.55,.23,.29,l),Me(y*3.3,-8.55,1.2,1.2)}se(0,3.45,-13.8,9.8,6.8,.25,l);for(let y=-23;y<=23;y++)se(.21*y,3.48,-13.6,.06,6.8,.17,c);fr(n,s,5,1,0,3.25,-13.45),K(0,.57,-11.6,6.6,1.14,1.15,16775389,"stone"),se(0,1.17,-11.6,6.75,.09,1.24,l),Me(0,-12.5,6.68,3);for(let y=-1;y<=1;y++)K(y*2,1.5,-11.86,.65,.39,.075,x),K(y*2,1.31,-11.86,.09,.25,.09,x);for(let y=0;y<18;y++){let L=V(-3.6,3.6),H=V(-10.8,-5.2),R=V(3.36,6.4);ie(L,(7.55+R)/2,H,.022,7.55-R,l),j("ell","light",16768404,L,R,H,.36,.53,.36),ie(L,R+.25,H,.12,.13,p)}function F(y,L,H){se(y,L+.28,H,2.64,.46,2.7,c),K(y,L+.604,H,2.58,.33,2.71,d),K(y,L+.786,H+.7,2.66,.07,.72,o,"rug");for(let R of[-1,1])j("ell","solid",16774623,y+.59*R,L+.88,H-1,1.06,.38,.74,.27),se(y+1.65*R,L+.37,H-1.04,.54,.64,.63,c),ie(y+1.65*R,L+.9,H-1.04,.07,.48,p),ie(y+1.65*R,L+1.2,H-1.04,.42,.34,16768942,"light","taper")}function Ge(y,L,H=!1,R=!1){let g=L*3.52;if(K(y,g+1.76,-13.94,5.2,3.52,.34,f),!H&&!R&&K(y,g+1.76,-9.17,5.15,3.52,9.4,13151374),H){K(y,1.52,-13.64,4.6,3,.16,16773086,"trim"),K(y,2.08,-13.5,2.15,1.3,.105,l),K(y,2.08,-13.436,2.02,1.19,.03,16774895,"art"),K(y-2.18,1.68,-8.96,.08,1.4,2.16,l),K(y-2.125,1.68,-8.96,.03,1.26,2,1384741,"pane"),K(y+1.49,.19,-8.4,.51,.33,.51,p),ie(y+1.48,.67,-8.4,.18,.35,5469300);for(let w=0;w<21;w++)j("ball","solid",w%2?11674461:15882132,y+1.48+V(-.18,.18),.84+V(-.08,.17),-8.4+V(-.15,.15),.144,.17,.14);if(z(y,-11.96,4.65,4.68,.07),z(y+1.46,-8.46,1.34,1.34,.07),F(y,g,-12.05),r===0){for(let w=-2;w<=2;w++)se(y,3.24,-9.57+1.69*w,4.7,.23,.19,c);for(let w of[-1,1]){for(let G=0;G<8;G++)se(y+w*1.59,1.55+G*.15,-13.43,.66,.115,.08,o);se(y+w*1.59,2.105,-13.38,.06,1.27,.06,l)}}else if(r===1)for(let w of[-1,1]){let G=y+w*1.68;j("disc","solid",p,G,2.15,-13.42,.89,.06,.89,rn/2),j("disc","pane",o,G,2.15,-13.38,.77,.05,.77,rn/2);for(let Y=0;Y<8;Y++)j("ell","light",d,G+.41*Math.cos(Y*rn/4),2.15+.41*Math.sin(Y*rn/4),-13.38,.04,.04,.04);se(y+w*1.97,3.18,-9.1,.12,.17,8.84,c)}else if(r===2){for(let w of[-1,1]){let G=y+w*1.36;se(G,2.78,-12.05,.083,.12,2.8,p),se(y,2.78,-12.05+w*1.34,2.79,.12,.12,p);for(let Y of[-13.38,-10.72]){ie(G,1.41,Y,.078,2.82,p),j("ell","solid",p,G,2.88,Y,.159,.193,.159);for(let xe=0;xe<4;xe++)j("ell","cloth",f,G+w*.05,1.63,Y+.074*xe-.105,.16,2.51,.128,0,0,w*.03)}}K(y,2.82,-12.05,2.67,.024,2.65,f,"rug")}else if(r===3)for(let w of[-1,1]){for(let G=0;G<5;G++)K(y+w*(1.2+G*.205),1.68,-13.44,.194,3.21,.24,o,"solid");K(y+w*1.145,1.71,-13.29,.044,3.24,.024,16765594,"light"),K(y+w*1.945,3.29,-9.03,.041,.028,8.24,16768687,"light")}for(let w of[-1,1])j("ell","solid",f,y+.56*w,.937,-12.86,1.12,.42,.65,.28),j("ell","solid",o,y+.43*w,.915,-12.56,.75,.36,.42,.22);Me(y,-12,4,3),K(y,g+.04,-9.2,4,.05,3,16771269,"rug"),ie(y+1.48,g+.46,-8.4,.95,.09,f,"wall","disc"),ie(y+1.48,g+.23,-8.4,.22,.43,l),Me(y+1.48,-8.4,.95,.95),K(y-2.35,1.75,-9.3,.24,3.5,10,u),Me(y-2.35,-9.3,.24,10);for(let w=0;w<11;w++)se(y+2.36,1.75,-13.51+w*.29,.08,3.5,.11,l)}K(y,g+3.54,-8.27,5.22,.26,12.1,f);for(let w of[-1,1]){K(y+w*2.45,g+1.69,-3.52,.29,3.44,2.33,16248799,"stone"),se(y+w*2.23,g+1.68,-4.33,.13,3.35,.18,l),!H&&!R&&w===1&&K(y,g+1.68,-4.41,4.6,3.26,.058,16775935,X()<.5?"view1":"view2");for(let G=0;G<(H?5:1);G++)K(y+w*(2.12-.135*G),g+1.59,-4.24+Math.sin(G*3)*.06,.14,3.15,.23,f)}!H&&!R&&se(y,g+1.65,-4.3,.115,3.3,.19,l),se(y,g+3.17,-3.56,4.82,.23,2.75,c);for(let w=0;w<6;w++)se(y,g+3.03,-4.2+w*.38,4.66,.1,.11,l);if(L){if(K(y,g+.61,-2.28,4.95,.94,.05,10079186,"glass"),se(y,g+1.1,-2.28,5.17,.075,.095,l),R)return;ie(y+.65,g+.49,-3.45,.86,.08,c,"wood"),ie(y+.65,g+.27,-3.45,.1,.46,x),K(y-.67,g+.36,-3.44,.73,.55,.72,f),K(y-.67,g+.79,-3.78,.73,.38,.13,f)}}for(let y of[-1,1]){for(let L=0;L<4;L++){let H=y*(9.65+L*5.17),R=y===1&&L<3,g=y===-1&&L===0;for(let w=0;w<S;w++)Ge(H,w,g&&w===0,R&&w===0||y===-1&&L<3&&w===1);if(!g&&!R)Me(H,-8.28,5.17,12);else for(let w of[-1,1])Me(H+w*2.36,-3.52,.47,2.33);if(L!==1)for(let w=0;w<65;w++){let G=X(),Y=-2.14+V(0,.32);j("ball","solid",X()<.36?4745005:X()<.5?14557546:11606870,H+1.89+V(-.92,.97)*(1-G*.7),Math.min(h-.15,7.59)-3.4*G,Y,V(.17,.52),V(.27,.63),.34)}}K(y*17.39,m+10.86,-8.3,20.9,.64,12.15,u),K(y*17.39,m+11.22,-8.3,20.96,.13,12.24,d)}for(let y=1;y<=3;y++)Be=y,Ge(-30.3,y-1),y===1&&Me(-30.3,-8.28,5.17,12);Be=0;function Pe(){let y=(R,g)=>{for(let w of[-1,1]){se(R+w*1.68,1.6,-4.41,1.21,3.26,.2,l);for(let G=-2;G<=2;G++)se(R+w*1.68+G*.22,1.6,-4.293,.068,3.26,.08,c);Me(R+w*1.78,-4.41,1.42,.2),ie(R+w*1.25,1.73,-4.2,.104,.57,16767892,"light")}se(R,2.86,-4.38,2.26,.8,.28,l),fr(n,g,2,.5,R,2.85,-4.22)};for(let R of[12.24,17.405]){K(R,1.74,-10.64,.22,3.48,6.26,f,"stone"),Me(R,-10.64,.22,6.26),K(R,1.74,-4.73,.22,3.48,.9,f,"stone"),Me(R,-4.73,.22,.9),se(R,2.96,-6.35,.34,.95,2.43,l);for(let g of[-7.5,-5.17])se(R,1.4,g,.33,2.8,.12,c)}K(22.49,1.75,-9.16,.23,3.5,9.4,u,"stone"),Me(22.49,-9.16,.23,9.4);for(let R=0;R<3;R++){let g=9.65+5.17*R;y(g,["M A S A J","S P A","S A L O N"][R]),K(g,.025,-6.28,5.17,.046,1.81,o,"rug");for(let w of[-1,1])K(g,.051,-6.28+w*.83,5.17,.016,.03,p);for(let w=-6;w<=6;w++)se(g+w*.388,3.34,-9.11,.08,.11,9.1,c);for(let w of[-1,1])ie(g+w*1.36,3.13,-6.23,.028,.46,p),ie(g+w*1.36,2.89,-6.23,.36,.23,16766358,"light","disc");K(g,1.68,-13.68,5.16,3.37,.12,d,R===1?"stone":"trim"),K(g,3.18,-13.5,5.12,.035,.1,16768940,"light")}function L(R,g,w,G){ie(R,g+G/2,w,.124,G,d),j("ell","light",16758603,R,g+G+.041,w,.032,.087,.032)}for(let R=0;R<2;R++){let g=8.37+2.48*R;Me(g,-10.32,1.22,2.65),z(g,-10.28,2.4,4.05);for(let w of[-1,1])se(g,.37,-10.32+w*.86,.77,.72,.13,c);se(g,.7,-10.32,1.18,.15,2.63,l),K(g,.86,-10.32,1.19,.21,2.65,d),K(g,.985,-9.68,1.21,.06,.83,o,"rug"),j("ell","solid",d,g,1.014,-11.25,.81,.27,.58);for(let w=0;w<3;w++)j("disc","solid",f,g,1.104+(w===2?.143:0),-9.83+[-.096,.096,0][w],.18,.61,.18,0,0,rn/2)}for(let R=0;R<3;R++){se(9.69,.74+R*.6,-13.35,3.76,.073,.4,c);for(let g=0;g<10;g++){let w=8.24+g*.32,G=.15+X()*.16,Y=.8+R*.6;g%4===0?L(w,Y,-13.32,.16):(ie(w,Y+G*.5,-13.32,.125,G,[l,o,11499580][g%3]),ie(w,Y+G+.04,-13.32,.068,.078,p))}}let H=14.82;for(let R=0;R<3;R++)ie(H,.1+R*.19,-10.11,2.92-.28*R,.2,R===1?p:d,"stone","disc");Me(H,-10.11,2.64,2.64),z(H,-10.11,5.1,5.1),j("disc","solid",p,H,1.93,-13.58,2.36,.09,2.36,rn/2),j("disc","solid",o,H,1.93,-13.514,2.26,.09,2.26,rn/2),fr(n,"S P A",1.5,.49,H,1.93,-13.41);for(let R of[-1,1]){let g=H+R*1.78;ie(g,.26,-12.92,.47,.52,u,"stone"),ie(g,.62,-12.92,.85,.35,d,"stone","pot"),ie(g,.8,-12.92,.72,.02,5539466,"pane","disc"),ie(g,1.05,-13.4,.05,.54,p),j("cyl","solid",p,g,1.32,-13.16,.053,.54,.053,rn/2),Me(g,-12.92,.86,.86),K(H+R*2.21,.33,-10.11,.54,.66,4.14,f,"stone"),Me(H+R*2.21,-10.11,.54,4.14);for(let w=0;w<8;w++)L(H+R*2.21,.67,-11.85+w*.5,.09+X()*.24)}for(let R=0;R<9;R++){let g=R*$a/9,w=H+Math.cos(g)*1.21,G=-10.11+Math.sin(g)*1.21,Y=2.58+Math.sin(3*g)*.25;ie(w,(3.42+Y)/2,G,.022,3.42-Y,p),j("ell","light",16765587,w,Y,G,.31,.46,.31);for(let xe of[-1,1])ie(w,Y+.18*xe,G,.21,.075,p)}for(let R=0;R<6;R++){let g=.31+R*.49;if(se(19.97,g,-13.35,4.8,.057,.49,l),R<5)for(let w=0;w<35;w++){let G=17.74+w*.131,Y=.25+X()*.17;if(w%11===2){L(G,g+.03,-13.28,.19);continue}se(G,g+Y/2+.03,-13.31,.118,Y,.27,[o,8012595,f,3163972,c][Math.floor(X()*5)]),K(G,g+.08,-13.169,.107,.013,.01,p)}}Me(19.97,-13.35,4.8,.49);for(let R of[-1,1]){let g=19.97+R*1.936;z(g,-10.29,2.37,4.7),se(g,.24,-10.29,.95,.44,3.16,l),K(g,.54,-10.29,.97,.24,3.17,f),K(g+R*.44,.89,-10.29,.29,.78,3.17,o,"solid",0,0,-R*.16);for(let w=0;w<3;w++)K(g+R*.16,.93,-11.31+w,.31,.57,.69,w%2?d:u,"rug",0,0,-R*.35);Me(g,-10.29,.98,3.16)}K(19.98,.024,-10.21,3.8,.04,4.3,f,"rug"),ie(19.98,.31,-10.21,.28,.56,p),ie(19.98,.6,-10.21,1.22,.083,c,"wood","disc"),Me(19.98,-10.21,1.13,1.13);for(let R of[-1,1])ie(19.98+R*.47,.66,-10.16,.305,.03,d,"solid","disc"),ie(19.98+R*.47,.756,-10.16,.18,.17,d,"solid","pot"),ie(19.98+R*.47,.842,-10.16,.149,.012,l);for(let R=0;R<3;R++)L(19.83+R*.15,.643,-10.4,.12+R*.061);ie(19.98,3,-10.21,.046,1,p),ie(19.98,2.49,-10.21,1.35,.52,c,"wood","taper"),ie(19.98,2.22,-10.21,1.21,.023,16768151,"light","disc")}Pe();let Ne=[];function be(){function L(g,w,G,Y){Ne.push([g-G/2-.2,g+G/2+.2,w-Y/2-.2,w+Y/2+.2])}function H(g,w,G,Y){se(g,w+1.52,G,1.98,3.04,.16,l);for(let xe of[-1,1])K(g+.406*xe,w+1.24,G+.11,.8,2.48,.061,p,"solid"),se(g+.84*xe,w+1.26,G+.16,.064,2.57,.06,c),K(g+.755*xe,w+1.26,G+.16,.026,2.41,.03,16768930,"light");fr(n,Y,1.66,.34,g,w+2.76,G+.095),K(g+.93,w+1.16,G+.16,.084,.27,.05,2369835,"solid"),j("ell","light",16766340,g+.93,w+1.19,G+.195,.05,.05,.03)}H(-5.84,0,-13.77,"01  \u2191  S \xDC \u0130 T"),H(-9.38,3.7,-13.55,"00  \u2193  L O B \u0130"),K(-14.82,3.7-.015,-8.12,15.32,.03,11.65,16774879,"trim");for(let[g,w,G]of[[-22.42,-9.07,9.43],[-7.11,-9.09,9.43],[-17.41,-11.64,4.34],[-17.41,-5.52,2.31]])K(g,3.7+1.61,w,.19,3.24,G,f,"stone"),L(g,w,.19,G);se(-17.41,3.7+2.91,-8.08,.26,.55,2.83,l);for(let g of[-9.49,-6.68])se(-17.41,3.7+1.33,g,.26,2.68,.15,c);for(let g of[-9.65,-14.82,-19.99]){for(let w of[-1,1]){let G=g+2.27*w;L(G,-3.57,.57,2.38);for(let Y=0;Y<6;Y++)j("cyl","solid",Y%2?d:f,G-w*.103*Y,3.7+1.56,-4.61+.043*(Y%2),.136,3.13,.159);L(g+1.96*w,-4.58,.75,.22),se(g+w*1.12,3.7+1.58,-4.35,.07,3.14,.12,l),K(g+w*1.58,3.7+1.58,-4.36,.87,3.13,.025,12969710,"glass"),L(g+w*1.62,-4.35,1.09,.08)}for(let w of[-1,1])K(g+2*w,3.7+3.14,-9.06,.047,.038,8.35,16767127,"light");for(let w=0;w<6;w++)se(g,3.7+3.14,-13+w*.47,5.15,.143,.12,c);se(g,3.7+.03,-3.33,4.23,.055,1.83,c);for(let w=0;w<11;w++)se(g,3.7+.058,-4.1+w*.151,4.21,.022,.127,w%2?c:11303504)}se(-8.09,3.7+.78,-8.11,.95,.12,3.3,c);for(let g of[-9.44,-6.8])se(-8.09,3.7+.4,g,.94,.79,.11,l);L(-8.09,-8.11,1.01,3.3);for(let g=0;g<4;g++)K(-8.14,3.7+.87+.066*g,-7.36,.46,.061,.62,[o,f,l,u][g],"solid",0,.12*g);ie(-8.13,3.7+1.19,-9.03,.049,.71,p),ie(-8.13,3.7+1.53,-9.03,.62,.42,16768675,"light","taper"),se(-11.24,3.7+.21,-12.54,1.45,.087,.78,c);for(let g of[-1,1]){ie(-11.24+.65*g,3.7+.94,-12.54,.051,1.44,p);for(let w of[-1,1])j("disc","solid",x,-11.24+.54*g,3.7+.113,-12.54+.24*w,.212,.094,.212,rn/2);K(-11.24+.292*g,3.7+.65,-12.54,.515,.78,.45,g<0?o:c,"solid"),se(-11.24+.292*g,3.7+1.11,-12.54,.22,.083,.061,l)}j("arch","solid",p,-11.24,3.7+1.66,-12.54,.65,.37,.32),L(-11.24,-12.54,1.45,.78),se(-14.85,3.7+1.54,-13.54,4.62,3.09,.13,l),K(-14.85,3.7+1.85,-13.44,2.8,1.61,.095,16776182,"art"),K(-14.82,3.7+.039,-10.75,4.37,.06,4.17,f,"rug"),se(-14.82,3.7+.27,-12.36,3.81,.43,1.17,c),K(-14.82,3.7+.74,-12.86,3.91,1.06,.28,f);for(let g=-1;g<=1;g++)K(-14.82+g*1.24,3.7+.56,-12.24,1.22,.22,1,d),j("ell","solid",g?o:u,-14.82+g*1.29,3.7+.94,-12.57,.82,.75,.3,-.28);L(-14.82,-12.36,3.89,1.29),ie(-14.82,3.7+.28,-10.37,.48,.44,l),ie(-14.82,3.7+.55,-10.37,1.59,.11,d,"stone","disc"),L(-14.82,-10.37,1.46,1.46),z(-14.82,-10.37,3.2,3.2,3.7+.073);for(let g=0;g<10;g++){let w=g*$a/10,G=-14.82+.9*Math.cos(w),Y=-10.37+.9*Math.sin(w);ie(G,3.7+2.9,Y,.011,.65,p),j("ell","light",16764543,G,3.7+2.51,Y,.186,.29,.186),j("ell","solid",g%3===1?12011293:14852409,-14.82+.19*Math.cos(w),3.7+.71,Y*.22-8.09,.145,.16,.15)}for(let g of[-1,1])ie(-14.82+.49*g,3.7+.622,-10.04,.286,.03,f),ie(-14.82+.49*g,3.7+.698,-10.04,.147,.13,d,"wall","pot"),ie(-14.82+.49*g,3.7+.765,-10.04,.125,.012,l);let R=-19.99;K(R,3.7+.048,-10.76,4.44,.068,4.69,f,"rug");for(let g=-6;g<=6;g++)K(R+g*.326,3.7+1.21,-13.52,.315,2.39,.22,o,"solid");K(R,3.7+2.46,-13.5,4.27,.064,.18,p),F(R,3.7,-11.96),L(R,-11.94,3.94,3.04),z(R,-11.94,4.63,4.54,3.7+.09);for(let g of[-1,1])j("ell","solid",o,R+g*.42,3.7+.96,-12.56,.74,.45,.43,.28),ie(R+g*1.59,3.7+2.78,-13.02,.02,.89,p),j("ell","light",16767396,R+g*1.59,3.7+2.23,-13.02,.33,.34,.33);fr(n,s,3.2,.58,R,3.7+1.86,-13.38);for(let g of[-9.65,-19.99]){ie(g,3.7+.5,-3.16,.68,.085,d,"stone","disc"),ie(g,3.7+.28,-3.16,.12,.48,c),L(g,-3.16,.71,.71);for(let w of[-1,1])K(g+w*.94,3.7+.31,-3.16,.61,.49,.64,u),K(g+w*1.21,3.7+.68,-3.16,.127,.46,.64,c),L(g+w*.94,-3.16,.66,.65)}}be();for(let y of[17.7,24.3,30.9])for(let L of[.7,7.2,13.7])se(y,2.2,L,.34,4.4,.34,l),Me(y,L,.34,.34),se(y,4.19,7.24,.27,.36,14.34,l);for(let y of[.54,7.2,13.86])se(24.3,4.28,y,14.4,.43,.32,c);for(let y=0;y<48;y++)se(17.25+y*.3,4.55,7.2,.19,.19,14.37,c);for(let y of[20.9,27.6])for(let L of[3.8,10.3]){z(y,L,4.84,4.84),ie(y,.8,L,2.3,.12,f,"wall","disc"),ie(y,.4,L,.36,.86,l),Me(y,L,3.6,3.6);for(let H=0;H<6;H++){let R=H*$a/6,g=Math.cos(R),w=Math.sin(R);ie(y+g*.89,.869,L+w*.89,.43,.014,12027734),ie(y+g*1.44,.56,L+w*1.44,.59,.1,f,"solid","disc"),z(y+g*1.44,L+w*1.44,1.04,1.04),ie(y+g*.89,.88,L+w*.89,.35,.035,d),ie(y+g*.78,.99,L+w*.66,.095,.24,9485251,"glass"),ie(y+g*1.44,.47,L+w*1.44,.63,.14,c,"wood"),ie(y+g*1.44,.237,L+w*1.44,.24,.49,l),se(y+g*1.71,.83,L+w*1.71,.095,.69,.56,c,0,-R)}ie(y,1.04,L,.24,.39,10785391);for(let H=0;H<8;H++)j("ball","solid",12789090,y+V(-.19,.19),1.31+X()*.1,L+V(-.19,.19),.21,.21,.21);ie(y,3.85,L,.035,1.35,l),j("ell","light",16765588,y,3.08,L,.71,.89,.71)}for(let y=0;y<66;y++)se(0,-.1,19.62+y*.27,4,.19,.259,y%2?10053187:11369816);for(let y of[-1,1])for(let L=0;L<8;L++){let H=19.66+2.43*L;ie(y*1.9,-.75,H,.22,3.1,l,"wood"),ie(y*1.9,.83,H,.24,.105,16772029,"light"),L<7&&se(y*1.9,.57,H+1.21,.068,.068,2.42,p)}function lt(y,L){z(y,L,1.66,3.28),se(y,.27,L,.91,.19,2.1,c);for(let H of[-1,1])se(y,.12,L+H*.85,.8,.26,.09,l);K(y,.43,L+.35,.84,.14,1.41,d),K(y,.67,L-.68,.84,.16,.85,d,"solid",.62),K(y,.52,L+.71,.86,.06,.38,o)}function Te(y,L){ie(y,1.31,L,.055,2.62,l),ie(y,2.57,L,3.35,.53,r<0||r===2?d:o,"cloth","cone"),ie(y,2.87,L,.09,.15,p);for(let H=0;H<10;H++){let R=$a*H/10;j("cube","wood",u,y+.789*Math.sin(R),2.562,L+.789*Math.cos(R),.025,.035,1.56,Math.cos(R)*.29,R,-Math.sin(R)*.29)}}for(let y of[-11.2,-7.35,-3.5,3.5,7.35,11.2]){for(let L of[-1,1])lt(y+.71*L,4.6);Te(y,3.86),Me(y,4.58,2.27,2.14)}for(let y=1;y<=3;y++){Be=y+3;let L=1+5*y;for(let H of[-1.8,1.8])for(let R of[-1.8,1.8])se(-21+H,1.49,L+R,.105,3,.105,c);K(-21,3,L,3.8,.19,3.8,d),K(-21,.43,L,3,.64,3,f),K(-21,.89,L-1.2,3,.39,.59,9089707)}Be=0;for(let y=1;y<=3;y++){Be=6+y;for(let L of[-1,1])for(let H=0;H<5;H++){let R=L*(8.84+2.96*H);K(R,r===-1?13.72:h+.28,-13.06+y*1.46,2.86,.14,1.4,2442843,"solid",.19);for(let g=-2;g<=2;g++)K(R+g*.56,r===-1?13.798:h+.358,-13.06+y*1.46,.025,.015,1.39,7706794,"solid",.19)}}Be=11;for(let y of[-1,1]){se(-9.65+y*1.74,3.28,-9.05,.45,.19,8.71,l);for(let L=0;L<6;L++)ie(-9.65+y*1.74,3.175,-12.56+L*1.34,.153,.02,16765069,"light")}Be=12,se(-9.65,.29,-10.47,2.26,.36,.39,l),K(-9.65,.51,-10.47,2.29,.17,.41,o,"rug"),Be=10;for(let y of[-1,1]){let L=-9.65+y*1.69;K(L,1.45,-13.43,.6,2.82,.08,16772556,"stone"),ie(L,2.73,-13.03,.018,1.37,p),j("ell","light",16768152,L,1.91,-13.03,.24,.32,.24)}Be=0;let De=[],dt=[];function ht(y,L,H,R){De.push(...y,...L,...H);for(let g=0;g<3;g++)dt.push(R.r,R.g,R.b)}function I(y,L,H){z(y,L,3.7,3.7),Me(y,L,.72,.72),ie(y,H/2,L,.43,H,7820089,"wood","taper");for(let R=0;R<H/.19;R++)ie(y,.192*R,L,.46-R*.004,.072,R%2?7557172:9597772,"wood","pot");for(let R=0;R<19;R++){let g=R*2.4,w=Math.cos(g),G=Math.sin(g),Y=V(2.2,3.5)*(1-R*.021),xe=1.5+R*.145,B=V(2.1,3.1),ce=new ze().setHSL(.189+V(-.036,.045),.47,V(.095,.225)),de=(pe,le=0)=>[y+Y*w*pe-G*le,H+pe*xe-pe*pe*B-Math.abs(le)*.63,L+Y*G*pe+w*le];for(let pe=0;pe<17;pe++){let le=pe/17,oe=de(le),we=de(le+.066);for(let Le of[-1,1]){let Ye=(.13+.33*Math.sin(le*rn))*Le,Je=de(le+.12,Ye),Ct=de(le+.158,Ye*.91),tn=de(le+.08,Ye*.54);ht(oe,we,tn,ce),ht(oe,Je,Ct,ce),ht(Ct,we,oe,ce)}}}for(let R=0;R<14;R++){let g=R*2.4;j("ell","solid",X()<.5?5338935:7441973,y+.38*Math.cos(g),.21,L+.38*Math.sin(g),.37,.68,.41)}}for(let[y,L,H]of[[-14.85,4.35,6.1],[14.8,4.35,5.6],[-16.2,14.64,6.9],[16.2,15.6,6.5],[-6,0,5.7],[6,0,5.5],[-26,1.8,7.1],[32.3,16.25,6.3],[-27,16.3,5.6],[31,-3,7.8]])I(y,L,H);let v=new Zt;v.setAttribute("position",new mt(De,3)),v.setAttribute("color",new mt(dt,3)),v.computeVertexNormals();let J=new ct(v,new Wt({vertexColors:!0,side:yn}));J.castShadow=!0,J.receiveShadow=!0,n.add(J);function ae(y,L,H){Me(y,L,H,.92),K(y,.29,L,H,.58,.92,u);for(let R=0;R<H*9;R++){let g=y+(X()-.5)*H,w=.58+X()*.48,G=L+(X()-.5)*.62;if(j("ball","solid",X()<.6?5073203:7438905,g,w,G,.79,.78,.68),R%2)for(let Y=0;Y<4;Y++)j("ball","solid",X()<.62?14889070:11281222,g+V(-.22,.22),w+.25+X()*.14,G+.13,.23,.2,.26)}}for(let y of[-1,1]){ae(y*18.4,-.42,10.8),ae(y*8.24,18.52,10.7),j("ell","hill",9861461,40*y,-3.13,-9,20,8.3,40);for(let L=0;L<55;L++){let H=V(35,43)*y,R=V(-30,4);j("ell","hill",X()<.5?3694389:6518582,H,V(-.7,.2),R,V(3,6),V(3,5),V(3,6))}}for(let y=0;y<85;y++){let L=V(-35,35);j("ball","hill",X()<.5?11243637:8943970,L,-1.36,V(19.3,20.38),V(.46,1.51),V(.5,2.82),V(.66,2.1))}if(r>=0)for(let y of[-1,1]){let L=y*17.39;for(let H=0;H<4;H++){let R=y*(9.65+H*5.17);if(r===0){let g=a===6||a===2?15326146:10963243;for(let w of[-1,1]){K(R,h+.49,-5.13+w*1.59,5.34,.18,3.42,g,"wall",.31*w);for(let G=-8;G<=8;G++)K(R+G*.31,h+.59,-5.13+w*1.59,.074,.065,3.42,12945249,"wall",.31*w);for(let G=0;G<2;G++)for(let Y=0;Y<8;Y++)se(R+2.17*w,3.52*G+1.02+Y*.21,-2.24,.54,.17,.11,o)}for(let w=0;w<2;w++){K(R,3.52*w+2.9,-1.91,4.26,.1,1.37,f,"cloth",.33);for(let G=-4;G<=4;G++)K(R+G*.46,3.52*w+2.97,-1.91,.16,.06,1.37,o,"cloth",.33)}}else if(r===1){for(let g=1;g<=S;g++){let w=g*3.52;j("disc","wall",f,R,w,-2.17,5.41,.31,3.48),j("disc","solid",o,R,w-.11,-2.16,5.42,.083,3.5),j("disc","glass",7451592,R,w+.63,-2.17,5.28,.98,3.45),j("disc","wood",c,R,w+1.12,-2.17,5.31,.08,3.5)}for(let g=-1;g<=1;g+=2)se(R+2.27*g,h+1.27,-3,.14,2.54,.14,c);for(let g=-5;g<=5;g++)se(R+g*.46,h+2.5,-4.32,.19,.15,4.9,c)}else if(r===2){for(let g=0;g<3;g++){let w=g*3.52;j("arch","stone",d,R,w+1.87,-2.05,2.31,1.37,3.12);for(let G of[-1,1]){let Y=R+G*2.31;ie(Y,w+.97,-2.05,.39,1.94,d,"stone");for(let xe of[.16,1.74])ie(Y,w+xe,-2.05,.51,.19,p);g===0&&Me(Y,-2.05,.51,.51)}}(H===0||H===3)&&(ie(R,h+.64,-4.97,4.67,1.28,f,"stone","disc"),ie(R,h+1.28,-4.97,4.99,.19,p,"solid","disc"),j("dome","wall",o,R,h+1.35,-4.97,4.95,4.3,4.95),ie(R,h+3.93,-4.97,.1,1.13,p),j("ell","solid",p,R,h+4.29,-4.97,.29,.44,.29))}else{for(let g=1;g<=S;g++){let w=1.05+Math.cos(H*1.5+g*.71)*.56;K(R,g*3.52,-2.18,5.18,.37,w*2,f),K(R,g*3.52+.62,-2.19+w,5.17,.9,.048,5739681,"glass"),se(R,g*3.52+1.08,-2.19+w,5.17,.058,.074,l)}for(let g=-1;g<=1;g++)se(R+2.13+.175*g,h*.5,-1.18,.13,h,.46,o);Me(R+2.13,-1.18,.51,.46)}}if(r===2){K(L,h+.21,-2.26,21.26,.42,.46,d);for(let H=0;H<28;H++)ie(y*(7.48+H*.73),h+.72,-2.26,.15,.8,d);K(L,h+1.13,-2.26,21.26,.14,.36,p)}if(r===3&&y===1){for(let H=0;H<2;H++){let R=8.21+H*3.35;K(0,R,-8.55,15.45,.26,10.6,d),K(0,R+1.62,-8.96,14.6,3.07,9.26,3498345,"pane");for(let g=-10;g<=10;g++)se(g*.69,R+1.63,-4.25,.074,3.08,.22,c);K(0,R+.58,-3.29,14.95,.99,.04,6987688,"glass")}K(0,14.89,-8.55,15.45,.36,10.6,d)}}for(let y of[-1,1]){if(r===-1)for(let L=0;L<4;L++){let H=y*(9.65+L*5.17);if(K(H,11.63,-13.78,5.19,.81,.25,f),K(H,11.56,-2.39,5.19,.62,.27,f),L<3){K(H,12.28,-10.72,5.24,2.1,5.5,16381163,"stone"),K(H,13.44,-10.72,5.34,.24,5.71,d),K(H,12.25,-7.933,4.71,2.05,.09,16777215,"view2");for(let R=0;R<11;R++)se(H+(R-5)*.45,13.32,-6.4,.18,.13,3.21,c)}for(let R=0;R<6;R++)j("ell","solid",5534774,H+V(-2,2),11.72,-2.6,.63,V(.28,1.06),.88)}for(let L=0;L<3;L++)ae(y*32.84,3+L*6,1.8);for(let L=0;L<86;L++){let H=y*V(33.8,36.5),R=V(-19,19);j("ell","hill",X()<.5?9139278:7956054,H,V(-1.25,-.58),R,2.45,V(1,2.98),2.32)}for(let L=0;L<5;L++){let H=y*(3.4+L*6.5);j("ell","hill",7889991,H,-3,-17,13.6,6.4,10);for(let R=0;R<12;R++)j("ell","hill",R%2?6452789:3887909,H+V(-4,4),V(-1,.19),-19.5+V(-2,2),4.3,V(2,6),3.7)}}for(let y=0;y<4;y++){let L=-10.78+y*7.11;for(let H=0;H<5;H++)K(L,3.25+H*.89,-14.449,5.8,.55,.12,c)}z(0,-11.32,10.4,3.8);for(let y of[-1,1]){z(y*4.63,-8.65,3.4,5.6),z(y*3.3,-8.55,2.3,2.3);for(let L of[-4.83,-11.68]){if(y===-1&&L<-10)continue;let H=y*5.4;Me(H,L,.68,.68),ie(H,.49,L,.79,.98,10972225,"solid","pot");for(let R=0;R<23;R++){let g=R*2.4,w=V(.4,1);j("ell","solid",R%3?5336118:8491845,H+.33*Math.cos(g),1.37+w*.28,L+.33*Math.sin(g),.22,1.74*w,.23,Math.sin(g)*.55,0,-Math.cos(g)*.55)}z(H,L,2.46,2.46)}}for(let y of[-30.1,-25.7])for(let L of[5.34,11.87]){for(let H of[-1,1])lt(y+H*.63,L);Te(y,L-.74),Me(y,L,2.27,2.14)}for(let y=0;y<8;y++){let L=r===1&&y<4?[-14,-24,12,27][y]:V(-90,90),H=r===1&&y<4?V(27,41):V(58,112);j("ell","solid",d,L,-.97,H,7.4,1.29,2.6),ie(L,3,H,.094,8.7,f);let R=new Zt().setFromPoints([new W(L,.4,H),new W(L,7.41,H),new W(L+3.54,.49,H-.26)]);R.computeVertexNormals(),n.add(new ct(R,me.cloth))}for(let[y,L]of Ee){let[H,R,g]=y.split(":"),w=new er(_e[H],me[R],L.length);L.forEach(([G,Y],xe)=>{w.setMatrixAt(xe,G),w.setColorAt(xe,new ze(Y))}),w.castShadow=!["glass","hill","light","contact"].includes(R),w.receiveShadow=!["light","contact"].includes(R),w.computeBoundingSphere(),n.add(w),+g&&ne.push([w,+g])}qe.push([-40,-1.64,19.22,40],[1.64,40,19.22,40]);let he=qe,re=!1,Ce=()=>re?Ne:he;return{floor(y){re=y},update(y){he=qe.concat([6,11,16].slice(0,y.level[2]).map(L=>[-23.15,-18.85,L-2.15,L+2.15]));for(let[L,H]of ne)L.visible=H<=3?y.level[0]>=H:H<=6?y.level[2]>=H-3:H<=9?y.level[5]>=H-6:y.level[4]>=H-9},tint(y){me.view1.emissiveIntensity=.33+y*.74,me.view2.emissiveIntensity=.24+y*.71},canWalk(y,L){return re&&(y<-22.12||y>-7.42||L<-13.22||L>-2.56)||Math.abs(y)>32.85||L<-13.5||L>36.85?!1:!Ce().some(([H,R,g,w])=>y>H&&y<R&&L>g&&L<w)},visible(y,L){let H=L.x-y.x,R=L.z-y.z;return!Ce().some(([g,w,G,Y])=>{let xe=0,B=1;if(H){let pe=(g-y.x)/H,le=(w-y.x)/H;if(xe=Math.max(xe,Math.min(pe,le)),B=Math.min(B,Math.max(pe,le)),xe>=B)return!1}else if(y.x<=g||y.x>=w)return!1;if(!R)return y.z>G&&y.z<Y;let ce=(G-y.z)/R,de=(Y-y.z)/R;return Math.max(xe,Math.min(ce,de))<Math.min(B,Math.max(ce,de))})}}}var Ka=class n extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Bt;let i=this,r=t.color!==void 0?new ze(t.color):new ze(8355711),a=t.textureWidth||512,s=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ln,f=new W,d=new W,p=new W,x=new rt,S=new W(0,0,-1),m=new ot,h=new W,E=new W,C=new ot,b=new rt,A=this.camera,P=new En(a,s,{samples:l,type:Fi}),U=new Jt({name:c.name!==void 0?c.name:"unspecified",uniforms:fl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});U.uniforms.tDiffuse.value=P.texture,U.uniforms.color.value=r,U.uniforms.textureMatrix.value=b,this.material=U,this.onBeforeRender=function(k,_,M){if(d.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),x.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(x),h.subVectors(d,p),h.dot(f)>0===!0&&this.forceUpdate===!1)return;h.reflect(f).negate(),h.add(d),x.extractRotation(M.matrixWorld),S.set(0,0,-1),S.applyMatrix4(x),S.add(p),E.subVectors(d,S),E.reflect(f).negate(),E.add(d),A.position.copy(h),A.up.set(0,1,0),A.up.applyMatrix4(x),A.up.reflect(f),A.lookAt(E),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=A.projectionMatrix;C.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],C.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],C.z=-1,C.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(C)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-o,D.elements[14]=m.w,i.visible=!1;let z=k.getRenderTarget(),q=k.xr.enabled,X=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(P),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(_,A),k.xr.enabled=q,k.shadowMap.autoUpdate=X,k.setRenderTarget(z);let V=M.viewport;V!==void 0&&k.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),i.material.dispose()}}};Ka.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Pu=`
 varying vec3 wp;
 varying vec4 projected;
 uniform mat4 textureMatrix;
 void main(){
   projected=textureMatrix*vec4(position,1.);
   wp=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,Kh=`
 varying vec3 wp;
 varying vec4 projected;
 uniform sampler2D tDiffuse;
 uniform float time,dark,pond;
 float ripple(vec2 p){
  return sin(p.x*5.1+sin(p.y*4.2+time)+time*.85)*.5+
         sin(p.y*8.2-p.x*2.3+time*1.7)*.29+sin(p.x*11.8+p.y*13.8-time*1.6)*.13+
         sin(23.2*p.y+18.1*p.x+sin(p.x*4.-time*2.3))*.08;
 }
 void main(){
  vec3 v=normalize(cameraPosition-wp);
  float dist=length(wp-cameraPosition);
  vec2 st=wp.xz*(pond>.5?1.:.43);
  vec2 w=vec2(ripple(st),ripple(st.yx+3.51));
  vec3 normal=normalize(vec3(w.x*.085,1.,w.y*.15));
  float fres=pow(1.-max(0.,dot(normal,v)),3.);
  vec3 col;
  if(pond>.5){
   vec2 pos=projected.xy/projected.w+w*vec2(.004,.014);
   vec3 reflected=texture2D(tDiffuse,pos).rgb;
   float caustic=pow(1.-abs(sin(4.*(w.x+w.y*.2+sin(st.y*8.+time*.55)))),6.);
   vec3 bottom=mix(vec3(.015,.49,.52),vec3(.008,.3,.39),dark);
   bottom+=vec3(.18,.26,.24)*caustic*max(0.,1.-dist*.05);
   col=mix(bottom,reflected,.14+.71*fres);
  }else{
   col=mix(vec3(.002,.23,.28),vec3(.01,.10,.19),smoothstep(0.,70.,dist));
   col+=vec3(.048,.109,.197)*fres;
   col+=vec3(.014,.060,.10)*w.x*w.y;
   col=mix(col,vec3(.054,.188,.342),smoothstep(20.,110.,dist));
   col*=1.-dark*.935;
  }
  vec3 light=normalize(vec3(-.74,.46,.48));
  float spec=pow(max(0.,dot(reflect(-v,normal),light)),92.);
  col+=vec3(1.,.91,.65)*spec*2.4*(1.-dark);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`;function Zh(n,e){let t=new ct(new Jn(410,40,24),new Jt({side:qt,depthWrite:!1,uniforms:{atlas:{value:e},dark:{value:0},rain:{value:0}},vertexShader:Pu,fragmentShader:`
 varying vec3 wp;
 uniform float dark,rain;
 uniform sampler2D atlas;
 void main(){
  vec3 dir=normalize(wp-cameraPosition);
  float a=max(0.,dir.y);
  vec3 day=mix(vec3(.95,.79,.6),vec3(.32,.62,.91),smoothstep(.0,.32,a));
  day=mix(day,vec3(.045,.26,.62),smoothstep(.2,.86,a));
  float glow=max(0.,dot(dir,normalize(vec3(-.74,.46,.48))));
  day+=vec3(1.,.72,.39)*(.35*pow(glow,10.)+pow(glow,350.)+2.*smoothstep(.9996,.9999,glow));
  float lon=atan(dir.z,dir.x)*.63661977;
  float hx=abs(fract(lon*.5+.28)*2.-1.);
  vec3 panorama=texture2D(atlas,vec2(.004+hx*.992,.675+clamp(a*1.00,0.,.32))).rgb;
  day=mix(panorama,day,smoothstep(.142,.316,a));
  day=mix(day,vec3(.29,.37,.43),rain*.65);
  vec3 night=mix(vec3(.107,.09,.16),vec3(.006,.017,.054),smoothstep(.0,.3,a));
  night+=panorama*vec3(.05,.068,.091)*(1.-smoothstep(.14,.3,a));
  vec3 horizon=mix(day,night,dark);
  vec3 farSea=vec3(.054,.188,.342)*(1.-dark*.935);
  gl_FragColor=vec4(mix(farSea,horizon,smoothstep(-.014,.012,dir.y)),1.);
  #include <colorspace_fragment>
 }`}));n.add(t);let i={textureMatrix:{value:new rt},tDiffuse:{value:null},time:{value:0},dark:{value:0},pond:{value:0},color:{value:null}},r=new ct(new Cn(700,700),new Jt({uniforms:i,vertexShader:Pu,fragmentShader:Kh}));r.rotation.x=-Math.PI/2,r.position.y=-1.42,n.add(r);let a=new Ka(new Cn(26,10),{textureWidth:640,textureHeight:384,multisample:0,clipBias:.002,shader:{uniforms:i,vertexShader:Pu,fragmentShader:Kh}});a.material.uniforms.pond.value=1,a.rotation.x=-Math.PI/2,a.position.set(0,-.065,11),n.add(a);let s=a.onBeforeRender,o=!0;return a.onBeforeRender=function(...c){o&&(s.apply(a,c),o=!1)},(c,l,u,f)=>{o=f||o;for(let d of[r,a])d.material.uniforms.time.value=c,d.material.uniforms.dark.value=l;t.material.uniforms.dark.value=l,t.material.uniforms.rain.value=u?1:0}}function Jh(n,e){let a=new Uint8Array(22139),s=u=>({x:(u%169-84)*.4,z:(Math.floor(u/169)-36)*.4}),o=u=>(Math.round(u.z/.4)+36)*169+Math.round(u.x/.4)+84,c=(u,f)=>Math.hypot(f.x-u.x,f.z-u.z);for(let u=0;u<22139;u++){let{x:f,z:d}=s(u);a[u]=Number(n(f,d))}function l(u,f,d){let p=-1,x=f,S=o(u),m=Math.ceil(f/.4);for(let h=-m;h<=m;h++)for(let E=-m;E<=m;E++){let C=S+h*169+E;if(!a[C]||d?.[C]===-1)continue;let b=s(C),A=c(u,b);A<x&&(f>1||e(u,b))&&(x=A,p=C)}return p}return(u,f)=>{if(n(f.x,f.z)&&e(u,f))return[f];let d=l(u,.95),p=l(f,1.8);if(d<0||p<0)return[];let x=new Int32Array(22139).fill(-1),S=new Int32Array(22139);x[d]=d,S[0]=d;let m=1;for(let b=0;b<m&&x[p]===-1;b++){let A=S[b];for(let P of[A-1,A+1,A+169,A-169])x[P]!==-1||!a[P]||(x[P]=A,S[m++]=P)}if(x[p]===-1&&(p=l(f,2.6,x)),p<0)return[];let h=[s(p)];n(f.x,f.z)&&e(h[0],f)&&h.unshift(f);for(let b=p;b!==d;b=x[b])h.push(s(x[b]));let E=[],C=u;for(;h.length;){let b=h.findIndex(A=>e(C,A));if(b<0)return[];C=h[b],E.push(C),h.length=b}return E}}var Qt=[{x:-14.2,z:16.9,yaw:-.596,pitch:.12,title:"Havuz teras\u0131",icon:"Waves",act:"pool"},{x:1.45,z:-4.16,yaw:.205,pitch:.115,title:"Lobi",icon:"ConciergeBell",act:"lobby"},{x:12.94,z:17.69,yaw:.635,pitch:.025,title:"Havuz ba\u015F\u0131",icon:"Waves",act:"pool"},{x:18.48,z:1.67,yaw:-2.37,pitch:-.07,title:"Teras restoran",icon:"Utensils",act:"food"},{x:-10.39,z:-6.42,yaw:-.145,pitch:-.09,title:"Deniz s\xFCiti",icon:"BedDouble",act:"rates"},{x:.04,z:34.7,yaw:0,pitch:.11,title:"\u0130skele",icon:"Anchor",act:"deal"},{x:0,z:0,yaw:.48,pitch:-.42,title:"Havadan bak\u0131\u015F",icon:"Camera",act:"spots"},{x:14.82,z:-6.14,yaw:0,pitch:-.078,title:"Mermer spa",icon:"Leaf",act:"spa"},{x:19.97,z:-6.18,yaw:0,pitch:-.09,title:"Okuma salonu",icon:"BookOpen",act:"salon"},{x:9.69,z:-6.19,yaw:0,pitch:-.105,title:"Masaj odas\u0131",icon:"Heart",act:"spa"},{x:-9.49,z:-10.48,yaw:1.96,pitch:-.14,title:"Asans\xF6r hol\xFC",icon:"Layers",act:"lift",upper:!0},{x:-19.99,z:-6.56,yaw:0,pitch:-.1,title:"\u0130mza s\xFCiti",icon:"BedDouble",act:"exclusive",upper:!0},{x:-14.82,z:-3.31,yaw:-2.58,pitch:-.235,title:"Manzara balkonu",icon:"Sunset",act:"exclusive",upper:!0},{x:-13.76,z:-6.65,yaw:.25,pitch:-.07,title:"\xD6zel salon",icon:"Armchair",act:"exclusive",upper:!0},{x:-5.75,z:-11.1,yaw:0,pitch:-.07,title:"Asans\xF6r",icon:"Layers",act:"lift"}],Lu=[[-1,30,"\u0130skelenin ucunda"],[.9,-9.31,"Lobideki bankonun \xF6n\xFCnde"],[23.23,6.07,"Teras restoran\u0131n ortas\u0131nda"],[-10.22,-9.16,"S\xFCitte, yata\u011F\u0131n yan\u0131nda"],[-13.95,10,"Havuzun bat\u0131s\u0131nda"],[7.55,1.96,"G\xFCne\u015F \u015Femsiyelerinin arkas\u0131nda"],[14.78,-8.15,"Spada, mermer ta\u015F\u0131n yan\u0131nda"],[19.9,-8.64,"Okuma salonunda"],[9.58,-8.42,"Masaj odas\u0131nda"]],jh=[["Kahvalt\u0131 tepsisi","Restoran","S\xFCit",18.98,2.48,-10.39,-6.42],["Kar\u015F\u0131lama \xE7i\xE7ekleri","Lobi","\u0130skele",1.45,-4.16,0,34.7],["So\u011Fuk limonata","Restoran","Havuz",18.98,2.48,12.94,17.69],["Oda kart\u0131","Lobi","S\xFCit",1.45,-4.16,-10.39,-6.42],["Piknik sepeti","Restoran","\u0130skele",18.98,2.48,0,34.7],["Unutulan g\xF6zl\xFCk","S\xFCit","Lobi",-10.39,-6.42,1.45,-4.16],["S\u0131cak havlu","Masaj odas\u0131","Spa",9.67,-7.04,14.82,-7.06],["Bitki \xE7ay\u0131","Okuma salonu","S\xFCit",19.98,-7.26,-10.39,-6.42],["Misafir kitab\u0131","Lobi","Okuma salonu",1.45,-4.16,19.98,-7.26]];function B1(n){let e=new Bn,t=new Li({color:16761152,emissive:14848537,emissiveIntensity:.64,metalness:.25,roughness:.32}),i=new ct(new Pi(.13,.034,8,24),t);e.add(i);for(let[r,a,s,o]of[[0,-.29,.06,.38],[.066,-.45,.12,.056],[.049,-.355,.09,.05]]){let c=new ct(new Kn(s,o,.061),t);c.position.set(r,a,0),e.add(c)}return e.rotation.z=-.68,n.add(e),e}function N1(n){let e=new er(new Jn(1,9,7),new Wt,430);e.frustumCulled=!1,e.instanceMatrix.setUsage(su),n.add(e);let t=[11029556,16771792,11453361,1458516,2121074,13074258,16768690,10726080],i=new Map,r=new rt,a=new Ut,s=0;function o(c,l,u,f,d,p,x,S=0){i.has(c)||i.set(c,new ze(c)),a.position.set(l,u,f),a.rotation.set(S,0,0),a.scale.set(d,p,x),a.updateMatrix(),e.setMatrixAt(s,a.matrix.premultiply(r)),e.setColorAt(s++,i.get(c))}return(c,l,u)=>{s=0;for(let f=0;f<l;f++){let d=f===0,p=f%4,x=[11,26,17,15][p],S=x*2+3.2,m=(c*(.86+f%3*.093)+f*13.25)%S,h=m%(S/2),E=m<S/2?1:-1,C=E*(Math.min(x,h)-x/2),b=d?1.5:p===0?-.48:p===1?C:p===2?14.16:C,A=d?-12.48:p===0?-3.8+C:p===1?1.78:p===2?8.71+C:17.46;if(Math.hypot(b-u.position.x,A-u.position.z)<1.17)continue;let P=d?0:(p%2===0?0:Math.PI/2)+(E===1?0:Math.PI)+Math.PI*_t((h-x)/1.6,0,1),U=h<x&&!d,k=Math.sin(c*5.3+f)*.51*(U?1:0),_=[15118730,11892304,15516578,9920060][f%4],M=d?2373702:t[f%8],N=f%2?15194559:3426388;r.makeRotationY(P),r.setPosition(b,.012+Math.abs(k)*.044,A),o(M,0,1.112,0,.207,.336,.139),o(N,0,.84,0,.19,.147,.133),o(11699558,0,1.548,.136,.022,.032,.02);for(let D of[-1,1])o(2498851,D*.047,1.59,.122,.012,.011,.01),o(5453610,D*.047,1.619,.115,.022,.005,.007),o(_,D*.114,1.568,.002,.021,.037,.026);o(8274229,0,1.505,.124,.029,.006,.01),o(_,0,1.41,0,.073,.127,.076),o(_,0,1.569,0,.12,.167,.137),o(f%3?3680803:8607537,0,1.644,-.036,.132,.115,.131),f%2?o(3614753,0,1.56,-.112,.112,.15,.09):d||o(14859132,0,1.674,0,.214,.026,.215);for(let D of[-1,1]){let z=D*k,q=z+(z<0?-.33:0)*(U?1:0),X=Math.sin(z)*.397,V=.81-Math.cos(z)*.397;o(N,D*.099,(.81+V)/2,X/2,.089,.257,.092,-z),o(_,D*.101,V-Math.cos(q)*.182,X+Math.sin(q)*.182,.058,.224,.061,-q),o(5718832,D*.101,V-Math.cos(q)*.362,X+Math.sin(q)*.362+.047,.071,.055,.137,-q*.65),o(M,D*.218,1.177,-Math.sin(z)*.126,.073,.194,.076,z),o(_,D*.223,1.31-.44*Math.cos(z),-.44*Math.sin(z),.051,.208,.056,z)}}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}function Qh(n,e){let t=new ml({canvas:n,antialias:!0,powerPreference:"high-performance"}),i=new Ta,r=new Bt(66,1,.055,520);r.rotation.order="YXZ",t.shadowMap.enabled=!0,t.shadowMap.type=yo,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let a=new Da(16774631,11716315,1.82),s=new Fa(16771782,2.35);s.position.set(-46,37,29),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-37,right:37,top:29,bottom:-29,near:.5,far:128}),s.shadow.mapSize.setScalar(e.quality?2048:1024),s.shadow.normalBias=.029,s.shadow.bias=-23e-5,i.fog=new wa(16772316,.0071),i.add(a,s);let o=[];for(let[g,w,G]of[[0,3.5,-9],[23,3,6],[-9.7,2.15,-10],[-11,2.5,2],[14.82,2.89,-9.88],[9.65,2.5,-9.68],[19.98,2.32,-10.21],[-14.85,6.25,-10.36],[-19.99,6.16,-10.73]]){let Y=new Ua(16757342,0,14,1.48);Y.position.set(g,w,G),i.add(Y),o.push(Y)}let c=!1,l=new zr().load("assets/materials.webp",()=>{c=!0,De=!0},void 0,()=>{c=!0,De=!0});l.colorSpace=Ft,l.anisotropy=4;let u=Zh(i,l),f=B1(i),d=N1(i),p=new Bn,x=new On({color:16764777}),S=new ct(new Pi(.47,.026,6,36),x);S.rotation.x=Math.PI/2;let m=new ct(new Ra(.13,.34,8),x);m.rotation.x=Math.PI,m.position.y=1.16,p.add(S,m),i.add(p);let h=new ct(new La(.205,.264,36),x);h.rotation.x=-Math.PI/2,h.visible=!1,i.add(h);let E=!1,C=0,b,A,P,U,k=[],_,M="",N,D=!1,z=!1,q=null;function X(g){if(b){let G=new Set;b.traverse(Y=>{if(Y.isMesh){Y.isInstancedMesh&&Y.dispose(),G.add(Y.geometry),G.add(Y.material);for(let xe of["map","emissiveMap"]){let B=Y.material[xe];B&&B!==l&&G.add(B)}}}),i.remove(b);for(let Y of G)Y.dispose()}b=new Bn;let w;g>=0&&(w=new zr().load("assets/coast/"+g%10+".webp",()=>{De=!0}),w.colorSpace=Ft,w.repeat.set(.489,.385),w.offset.set(Math.floor(g/10)%2*.5+.0055,(g>=20?0:.5)+.0575),w.anisotropy=4),A=$h(b,l,St[g],w),P=g,i.add(b),A.floor(E),U=null,V(),t.shadowMap.needsUpdate=!0}function V(){k=[],_=null,M="",z=!1,D=!1,q=null,h.visible=!1}function fe(g){if(g===-1){let w=f.visible?f:p.visible?p:null;return w?{x:w.position.x,z:w.position.z,title:f.visible?"Alt\u0131n anahtar":ne.picked===ne.day?qe[2]:qe[1]}:null}return Qt[g]}function Q(g,w){let G=w||fe(g);if(!G||(be&&Ce(0),!w&&!!G.upper!==E))return;re(),U??(U=Jh(A.canWalk,A.visible));let Y=U(r.position,G);if(!Y.length){e.toast("Uygun bir zemin se\xE7.");return}if(g===-1){let B=Y.at(-1),ce=Y.at(-2)||r.position,de=Math.hypot(ce.x-B.x,ce.z-B.z);de>1.5&&Math.hypot(B.x-G.x,B.z-G.z)<.42&&(Y[Y.length-1]={x:B.x+(ce.x-B.x)*1.33/de,z:B.z+(ce.z-B.z)*1.33/de})}k=Y,_=G,M=G.title||"Se\xE7ilen nokta",z=!0;let xe=Y.at(-1);h.position.set(xe.x,C+.095,xe.z),h.visible=!0,Fe(),De=!0}let ue=new ln(new W(0,1,0),0),me=new Ba;function _e(g){if(be||!N||N.id!==g.pointerId||N.diff>7)return;let w=new W;ue.constant=-C,me.setFromCamera(new $e(2*g.clientX/innerWidth-1,1-2*g.clientY/innerHeight),r),me.ray.intersectPlane(ue,w)&&Math.abs(w.x)<34&&w.z>=-14&&w.z<38&&Q(null,w)}function Ee(g,w){let G=r.position,Y=k[0];if(!Y)return;let xe=Y.x-G.x,B=Y.z-G.z,ce=Math.hypot(xe,B),de=Math.atan2(-xe,-B),pe=Math.atan2(Math.sin(de-Ge),Math.cos(de-Ge));if(!D&&!w&&(Ge+=_t(pe,-g*3.1,g*3.1),Pe+=(-.075-Pe)*Math.min(1,g*4)),ce>.05&&!D&&!w&&Math.abs(pe)>1.12)return;let le=Math.min(1,g*4.6/Math.max(ce,.001)),oe=G.x+xe*le,we=G.z+B*le;if(!A.canWalk(oe,we)){V();return}if(G.x=oe,G.z=we,Ne+=g*8.3,G.y=C+1.64+(w?0:Math.sin(Ne)*.013),le===1&&(k.shift(),!k.length)){let Le=!D&&_.yaw!=null?_:null;G.y=C+1.64,V(),Le&&(w?(Ge=Le.yaw,Pe=Le.pitch):q=Le)}}function Fe(){let g=document.getElementById("here");if(!g)return;let w=r.position;g.setAttribute("transform","translate("+w.x+" "+w.z+") rotate("+-Ge*180/Math.PI+")"),g.style.display=be?"none":"",document.getElementById("trace").setAttribute("points",z?[w,...k].map(xe=>xe.x+","+xe.z).join(" "):"");let Y=document.getElementById("nowWalking");if(Y&&(Y.hidden=!z,z)){let xe=k.reduce((ce,de,pe)=>{let le=k[pe-1]||w;return ce+Math.hypot(le.x-de.x,le.z-de.z)},0),B=M+" \xB7 "+Math.ceil(xe)+" m";Y.firstElementChild.textContent!==B&&(Y.firstElementChild.textContent=B)}}let qe,Be=e.quality,ne,j=1,K=!1,se="",ie=0,Me=[0,0],vt=new Set,F=null,Ge=0,Pe=0,Ne=0,be=!1,lt=-1,Te=-1,De=!0,dt=Lu[0],ht=new ze(7572682),I=new ze(16771782),v=new ze(16772316),J=new ze(1517894);function ae(){let g=innerWidth,w=innerHeight;r.aspect=g/w,r.fov=g/w<.9?77:63,r.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,Be?1.58:1.1,Math.sqrt((Be?235e4:108e4)/(g*w)))),t.setSize(g,w,!1),De=!0}window.addEventListener("resize",()=>{n.hidden||ae()});function he(g){Be=g;let w=Be?2048:1024;s.shadow.mapSize.x!==w&&(s.shadow.map?.dispose(),s.shadow.map=null,s.shadow.mapSize.setScalar(w),t.shadowMap.needsUpdate=!0),ae()}function re(){V(),N=null,vt.clear(),Me=[0,0],F=null}addEventListener("blur",re),addEventListener("keydown",g=>{n.hidden||!document.getElementById("overlay").hidden||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(g.code)&&(vt.add(g.code),g.preventDefault())}),addEventListener("keyup",g=>vt.delete(g.code)),n.onpointerdown=g=>{N={x:g.clientX,y:g.clientY,id:g.pointerId,diff:0},F=[g.clientX,g.clientY,g.pointerId],n.setPointerCapture(g.pointerId)},n.onpointermove=g=>{!F||F[2]!==g.pointerId||(N&&(N.diff=Math.max(N.diff,Math.hypot(g.clientX-N.x,g.clientY-N.y)),N.diff>7&&z&&(D=!0)),Ge-=(g.clientX-F[0])*.005,Pe=_t(Pe-(g.clientY-F[1])*.0045,be?-1.29:-1.27,be?-.12:1.3),F=[g.clientX,g.clientY,g.pointerId],De=!0)},n.onpointerup=_e,n.onlostpointercapture=()=>{N=null,F=null};function Ce(g){let w=Qt[g]||Qt[0];re(),Te=-1,be=g===6,E=!!w.upper,C=E?3.7:0,A?.floor(E),U=null,Ge=w.yaw,Pe=w.pitch,r.position.set(w.x,C+1.64,w.z),r.rotation.set(Pe,Ge,0),De=!0}function y(g,w,G=-1,Y=!1){G!==P&&X(G),ne=g,K=w.m.rain,j=1+Math.round(w.occ*10),dt=Lu[(ne.day-1)%Lu.length],f.visible=!Y&&ne.found!==ne.day,f.position.set(dt[0],1.12,dt[1]),qe=jh[(ne.day-1)%jh.length],p.visible=!Y&&!f.visible&&ne.served!==ne.day;let xe=ne.picked===ne.day?5:3;p.position.set(qe[xe],.12,qe[xe+1]);let B=ne.level.join("-");A.last!==B&&(V(),U=null,A.update(ne),!be&&!A.canWalk(r.position.x,r.position.z)&&Ce(0),A.last=B,t.shadowMap.needsUpdate=!0),De=!0}function L(){let{x:g,z:w}=r.position;return be?Qt[6]:E?w>-4.36?Qt[12]:g<-17.4?Qt[11]:g>-11.66&&w<-8.3?Qt[10]:Qt[13]:g<-4.18&&g>-6.85&&w<-10.24?Qt[14]:f.visible&&Math.hypot(g-dt[0],w-dt[1])<2.7?{act:"key",title:"Anahtar\u0131 al",icon:"KeyRound"}:p.visible&&Math.hypot(g-p.position.x,w-p.position.z)<2.16?ne.picked===ne.day?{act:"deliver",title:"Teslim et",icon:"Gift"}:{act:"pickup",title:"Teslim al",icon:"ConciergeBell"}:w<-.3&&g>7&&g<22.6?Qt[g<12.24?9:g<17.4?7:8]:w>19?Qt[5]:g>16&&w>0?Qt[3]:w<.8&&g<-7?Qt[4]:w<2.4?Qt[1]:Qt[2]}let H=(g,w)=>Number(vt.has(g)||vt.has(w));function R(g,w,G,Y,xe){if(!ne||!c||Y&&!De)return;g=Math.min(.13,g);let B=Me[0]+H("KeyD","ArrowRight")-H("KeyA","ArrowLeft"),ce=Me[1]+H("KeyS","ArrowDown")-H("KeyW","ArrowUp"),de=Math.hypot(B,ce);if(!Y){if(ie+=g,q)if(de||F)q=null;else{let Le=Math.atan2(Math.sin(q.yaw-Ge),Math.cos(q.yaw-Ge)),Ye=1-Math.exp(-g*7);Ge+=Le*Ye,Pe+=(q.pitch-Pe)*Ye,Math.abs(Le)+Math.abs(q.pitch-Pe)<.003&&(q=null),De=!0}if(be)Ge+=g*(B*.68+(xe||F?0:.027)),Pe=_t(Pe+g*ce*.5,-1.29,-.12),r.position.set(Math.sin(Ge)*Math.cos(Pe)*57,4-Math.sin(Pe)*57,Math.cos(Ge)*Math.cos(Pe)*57+3),De=!0;else if(z&&!de)Ee(g,xe),De=!0;else if(de){z&&V();let Le=Math.min(g,.083)*4.42/Math.max(1,de),Ye=(Math.cos(Ge)*B+Math.sin(Ge)*ce)*Le,Je=(Math.cos(Ge)*ce-Math.sin(Ge)*B)*Le,Ct=r.position;A.canWalk(Ct.x+Ye,Ct.z)&&(Ct.x+=Ye),A.canWalk(Ct.x,Ct.z+Je)&&(Ct.z+=Je),Ne+=g*9,r.position.y=C+1.64+(xe?0:Math.sin(Ne)*.018),De=!0}}if(!De&&w-lt<(xe?90:Be?28:41))return;let pe=_t((G-1020)/198,0,1);a.intensity=1.7-pe*1.14,a.color.copy(I).lerp(ht,pe),s.color.copy(I).lerp(ht,pe),s.intensity=(K?1.38:2.22)*(1-pe*.81),i.fog.color.copy(v).lerp(J,pe),o.forEach((Le,Ye)=>Le.intensity=(Ye>=4?7.8:Ye===0||Ye===2?5:.15)+pe*28),r.rotation.set(Pe,Ge,0),m.position.y=.91+.105*Math.sin(ie*2.85);let le=L(),oe=document.getElementById("guideArrow");if(oe){let Le=(f.visible?f:p).position,Ye=Le.x-r.position.x,Je=Le.z-r.position.z;oe.style.transform="rotate("+(Math.atan2(Ye,-Je)+Ge)+"rad)";let Ct=Math.round(Math.hypot(Ye,Je))+" m",tn=document.getElementById("distance");tn.textContent!==Ct&&(tn.textContent=Ct)}se!==le.title&&(e.moveButton(le),se=le.title),Fe(),A.tint(pe),f.rotation.y=ie*1.65,f.position.y=1.19+Math.sin(ie*2.1)*.08,d(ie,j,r);let we=Te<0||w-Te>(De?Be?32:78:Be?150:350);we&&(Te=w),u(xe?0:ie,pe,K,we),t.render(i,r),De=!1,lt=w}return{navigate:Q,renderPlan:Fe,upstairs:()=>E,resize:ae,quality:he,spot:Ce,spots:Qt,nearest:L,update:y,frame:R,stop:re,joy:(g,w)=>Me=[g,w],clue:()=>dt[2],order:()=>qe}}var Qe=n=>document.getElementById(n),vi=ad(),fp="marea.hotel.v1",Xt=-1,ep=0,Bu=0,vn,Jr,ti=!1;function O1(){try{let n=localStorage.getItem(fp);if(!n)return ii();let e=JSON.parse(n);if(Il(e))return e;ti=!0}catch{ti=!0}return ii()}var O=O1(),Wn=0,Mn="",en=null,xt=!1,je,ni=!1,Sn=!0,ur=matchMedia("(prefers-reduced-motion: reduce)").matches,Ja=innerWidth>800?1:0,vl=0,tp,Pt,Iu,gl,up=!1;function ei(){try{if(ti)return;localStorage.setItem(fp,JSON.stringify(O))}catch{ti=!0,Gn("Bu taray\u0131c\u0131da kay\u0131t yap\u0131lamad\u0131.")}}function Gn(n){Qe("toast").textContent=n,Qe("toast").classList.add("up"),clearTimeout(tp),tp=setTimeout(()=>Qe("toast").classList.remove("up"),3400)}function z1(){if(!Sn)try{if(!Pt){Pt=new AudioContext;let n=Pt.createBuffer(1,Pt.sampleRate*4,Pt.sampleRate),e=n.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=Pt.createBufferSource(),i=Pt.createBiquadFilter(),r=Pt.createOscillator(),a=Pt.createGain();Iu=Pt.createGain(),gl=Pt.createGain(),gl.gain.value=.14,t.loop=!0,t.buffer=n,i.type="lowpass",i.frequency.value=550,a.gain.value=230,r.frequency.value=.128,r.connect(a).connect(i.frequency),t.connect(i).connect(Iu).connect(Pt.destination),gl.connect(Pt.destination),r.start(),t.start()}Pt.resume(),Iu.gain.value=.105,_n()}catch{Sn=!0,Gn("Bu taray\u0131c\u0131da ses a\xE7\u0131lam\u0131yor.")}}function _n(n=!1){Sn||!Pt||(n?[392,493.88,587.33,783.99]:[523.25,659.26]).forEach((e,t)=>{let i=Pt.currentTime+t*.108,r=Pt.createOscillator(),a=Pt.createGain();r.type="sine",r.frequency.value=e,a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.24,i+.018),a.gain.exponentialRampToValueAtTime(1e-4,i+1.46),r.connect(a).connect(gl),r.start(i),r.stop(i+1.5)})}var ut=(n,e,t="",i="")=>`<button type="button" data-act="${n}" class="${t}" ${i}>${e}</button>`,an=(n,e,t,i="",r=20)=>ut(n,Ue(e,r),"icon "+i,`title="${t}" aria-label="${t}"`),ke=(n,e,t="",i="primary",r=!1)=>ut(n,(t?Ue(t,17):"")+e,"action "+i,r?"disabled":""),H1=[["home","LayoutGrid","Genel"],["rates","TrendingUp","Fiyatlar"],["deal","Handshake","Kontrat"],["team","Users","Personel"],["invest","Building2","Yat\u0131r\u0131m"],["finance","ChartColumn","Finans"],["chain","Globe","Zincir"]],V1=[["lobby","ConciergeBell","Lobi",.337,.455],["rates","BedDouble","Odalar",.582,.354],["food","Utensils","Restoran",.826,.511],["pool","Waves","Havuz",.484,.651]],np='<span class="dot"></span>',Pn=n=>n>=0?"green":"bad",zt=n=>(n>0?"+":"")+Re(n),gi=n=>Math.abs(n)<1e7?Re(n):Vt(n/1e6,2)+" Mn \u20BA",Du=(n,e,t,i,r="")=>ut(n,`${Ue(e,23)}<span><small>${t}</small><b class="${r}">${i}</b></span>`,"metric"),dp=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":");function _l(){return Xt>=0?Xt:kt(O)}function Ml(){let n=_l(),e=n>=0,t=ri(O),i=e?Tn(O,n):t;vi.property(n),Qe("hotelHud").innerHTML=e&&!xt?yi.hud(O,n,i):"",Qe("hotelHud").hidden=!e||xt;let r=!O.decision||O.seen!==O.day;up=t.m.rain,Qe("app").className=(xt?"walk ":"")+(ni?"clean ":"")+(Mn?"open ":"")+(e?"branch ":"")+(Xt>=0?"preview ":""),Qe("head").innerHTML=xt?"":ut("portfolio",`<span class="emblem"></span><span>MAREA<small>${e?St[n].name.toLocaleUpperCase("tr"):"BODRUM \xB7 \u0130MZA"}</small></span>${Ue("ChevronDown",14)}`,"brand")+`<div class="stats glass">${Du("open:finance","Wallet",O.owned.length?"Grup kasas\u0131":"Kasa",gi(O.cash),O.cash<0?"bad":"")}${Du(e?"open:priceDesk":"open:rates","BedDouble","Doluluk",It(i.occ)+"<em>"+(i.sold instanceof Array?i.count:i.sold)+"/"+i.rooms+"</em>")}${Du(e?"open:serviceDesk":"open:team","Star","Puan",Vt(e?i.rating:O.rating)+"<em>/ 10</em>")}</div>
 <div class="tools">${an("sound",Sn?"VolumeX":"Volume2",Sn?"Sesi a\xE7":"Sesi kapat","glass sound")}${ut("open:news",Ue("Bell")+(r?np:""),"glass icon",'aria-label="Bildirimler" title="Bildirimler"')}${an("open:settings","Settings","Ayarlar","glass")}</div>`;let a=na(O);if(Qe("mission").innerHTML=ut("open:tasks",`<span class="medal">${Ue("Flag",19)}</span><span><small>HEDEF ${String(O.goal+1).padStart(2,"0")}</small><b>${a[0]}</b></span>${Ue("ChevronRight",16)}`,"goal glass"),Qe("pins").innerHTML=xt||e?"":V1.map(([s,o,c,l,u],f)=>ut("open:"+s,`${Ue(o,18)}<b>${c}</b>${f===0&&!O.decision?np:""}<i></i>`,"pin",`data-x="${l}" data-y="${u}" data-i="${f}" aria-label="${c}"`)).join(""),vi.position(),Qe("camera").innerHTML=xt?"":ni?an("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${an("zoom:1","Plus","Yak\u0131nla\u015F")+an("zoom:0","Minus","Uzakla\u015F")}${an("center","Focus","Kameray\u0131 ortala")}${an("clean","EyeOff","Kontrolleri gizle")}</div>`,Qe("clock").innerHTML=`<div class="clockcard glass">${ut("open:forecast",`<span class="weather">${Ue(t.m.rain?"CloudRain":O.minute>=1140?"Moon":"Sun",22)}<span>${t.m.temperature}\xB0</span></span><span class="when"><b id="date">${Lt(O.day,{day:"numeric",month:"short"})} \xB7 ${Lt(O.day,{weekday:"short"})}</b><span id="hour">${dp(O.minute)}</span></span>`,"time")}<div class="time-tools">${[0,1,3,8].map((s,o)=>ut("speed:"+s,o>1?s+"\xD7":Ue(o?"Play":"Pause",15),Wn===s?"selected":"",`aria-label="${["Duraklat","Oynat","3 kat h\u0131z","8 kat h\u0131z"][o]}"`)).join("")}</div></div>`,Qe("end").innerHTML=xt?"":ut("walk",Ue("Footprints",18)+"3B Gezinti","tour glass")+ut("open:close","G\xFCn\xFC bitir"+Ue("ChevronsRight",21),"finish"),e&&!xt&&(Qe("mission").innerHTML=ut("portfolio",Ue("Building2",16)+" Otellerim "+Ue("ChevronDown",14),"goal glass")),document.querySelector("nav").innerHTML=(e?bs:H1).map(([s,o,c])=>ut("open:"+s,Ue(o,22)+"<span>"+c+"</span>",Mn===s?"current":"")).join(""),xt&&je){Qe("camera").innerHTML=ni?an("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${an("sound",Sn?"VolumeX":"Volume2",Sn?"Sesi a\xE7":"Sesi kapat")}${an("center","Focus","Havuz teras\u0131")}${an("clean","EyeOff","Kontrolleri gizle")}</div>`,je.joy(0,0);let s=e?In(O,n):null,o=e?{...O,level:[0,0,s.projects[1],0,s.projects[0],s.projects[2],0]}:O;je.update(o,i,n,Xt>=0),q1(je.nearest())}}function G1(){return je.upstairs()?ut("open:spots",`<svg viewBox="-24 -15 18.4 14" class="tourMap" aria-hidden="true">
   <rect x="-22.48" y="-13.65" width="15.36" height="11.32" rx=".44" fill="#538284"/>
   <path d="M-22.4 -4.4H-7.2M-17.4 -13.5V-9.5M-17.4 -6.7V-4.4" fill="none" stroke="#153747" stroke-width=".24"/>
   <g fill="#b2c7b8">
   <rect x="-21.45" y="-13.25" width="2.92" height="2.65"/><rect x="-16.71" y="-12.97" width="3.78" height="1.23"/>
   <circle cx="-14.82" cy="-10.37" r=".8"/>
   <rect x="-8.61" y="-9.67" width=".99" height="3.16"/>
   </g>
   <path d="M-10.32 -13.37h1.94" stroke="#ffcf78" stroke-width=".29"/>
   <polyline id="trace" stroke="#ffe2a8" stroke-width=".28" fill="none"/>
   <g id="here"><circle r=".97" fill="#132c36"/><path fill="#ffe2a8" d="M0 -.96L.712 .72L0 .39L-.712 .72Z"/></g>
 </svg><b>${Ue("Layers",13)} 1. kat</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"'):ut("open:spots",`<svg viewBox="-34 -17 68 56" class="tourMap" aria-hidden="true">
 <rect x="-32.8" y="-14" width="65.6" height="33.4" rx="2" fill="#376168"/>
 <path d="M0 19V37" stroke="#c9a982" stroke-width="3.4"/>
 <g fill="#92aa9f"><rect x="-27.5" y="-14" width="55" height="11" rx=".8"/><rect x="17" y=".8" width="14" height="13" rx="1"/></g>
 <path d="M-12 -14V-3M-7 -14V-3M7 -14V-3M12.2 -14V-3M17.4 -14V-3M22.6 -14V-3" stroke="#163b41" stroke-width=".85"/>
 <rect x="-13" y="6" width="26" height="10" rx=".9" fill="#62cadd"/>
 <path d="M-10 -6.3H20M0 -6V2H14.1V17.4H0V19.5" fill="none" stroke="#ffedcb" stroke-width=".58" opacity=".61"/>
 <polyline id="trace" stroke="#ffe1a6" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
 <g id="here"><circle r="4.1" fill="#132c36"/><path fill="#ffe2a8" d="M0 -4L3 3L0 1.65L-3 3Z"/></g>
 </svg><b>${Ue("MapPin",13)} Kat plan\u0131</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"')}function W1(){let n=je.upstairs(),e=n?[10,13,11,12]:[1,4,7,9,8,3,0,2,5,14],t=_l()===-1?"Marea Bodrum":St[_l()].name;return nt(t)+Xe("Bir b\xF6l\xFCme y\xFCr\xFCyebilir veya do\u011Frudan ge\xE7ebilirsin. Serbest gezmek i\xE7in zemine dokun, bakmak i\xE7in s\xFCr\xFCkle.")+ke("lift",n?"Asans\xF6r \xB7 Lobiye in":"Asans\xF6r \xB7 \u0130mza s\xFCitine \xE7\u0131k","Layers")+(!n&&Xt<0&&O.served!==O.day?ke("go:-1","G\xF6reve y\xFCr\xFC","Navigation","secondary"):"")+`<div class="planRows">${e.map(i=>{let r=je.spots[i];return`<div>${Ue(r.icon,18)}<b>${r.title}</b>${ut("go:"+i,Ue("Footprints",15)+" Y\xFCr\xFC")}${ut("spot:"+i,"Ge\xE7 "+Ue("ArrowRight",14))}</div>`}).join("")}</div>`+ke("spot:6","Havadan bak\u0131\u015F","Camera","secondary")+ke("leave",Xt>=0?"Pazara d\xF6n":"Y\xF6netime d\xF6n","ArrowLeft","secondary")}function q1(n){if(!xt)return;let[e,t,i]=je.order(),r=O.found===O.day,a=O.served===O.day,s=a?"G\xFCn\xFCn g\xF6revleri tamam":r?e+" \xB7 "+(O.picked===O.day?i:t):"Anahtar \xB7 "+je.clue(),o=_l(),c=o>=0?St[o].name:"Marea Bodrum",l=n===je.spots[6],u=je.upstairs();Qe("tourHud").innerHTML=`<div class="tourTop">${ut("open:spots",Ue("Map",19)+"<span><small>"+(Xt>=0?"\xD6N \u0130ZLEME":"TES\u0130S TURU")+"</small>"+c+"</span>"+Ue("ChevronDown",14),"tourTitle glass")}${ut("leave",Ue("ArrowLeft",16)+(Xt>=0?"Pazara d\xF6n":"Otele d\xF6n"),"tourBack glass")}</div>`+(u?ut("lift",Ue("Layers",16)+" 1. kat \xB7 Lobiye in","glass",'id="walktip"'):Xt>=0?"":ut("go:-1",Ue(a?"Check":r?"ConciergeBell":"KeyRound",16)+s+(a?"":'<span id="guideArrow">'+Ue("Navigation",15)+'</span><span id="distance"></span>'),"glass",'id="walktip"'+(a?" disabled":"")))+`<div id="stick"><span></span></div><div id="walkhelp">${l?"S\xFCr\xFCkle ve tesisi incele":"Zemine dokun ve y\xFCr\xFC  \xB7  S\xFCr\xFCkle ve etrafa bak"}</div>`+ut("halt","<span></span>"+Ue("X",15),"glass",'id="nowWalking" hidden')+G1()+ut("interact","","interact glass"),hp(n),je.renderPlan();let f=Qe("stick");function d(p){let x=f.getBoundingClientRect(),S=p.clientX-x.left-x.width/2,m=p.clientY-x.top-x.height/2,h=Math.max(30,Math.hypot(S,m));f.firstElementChild.style.transform=`translate(${S/h*29}px,${m/h*29}px)`,je.joy(S/h,m/h)}f.onpointerdown=p=>{f.setPointerCapture(p.pointerId),d(p)},f.onpointermove=p=>{f.hasPointerCapture(p.pointerId)&&d(p)},f.onlostpointercapture=()=>{f.firstElementChild.style.transform="",je.joy(0,0)}}function hp(n){let e=Qe("tourHud").querySelector(".interact");e&&(e.innerHTML=n.act==="lift"?Ue("Layers",17)+(je.upstairs()?"Lobiye in":"S\xFCite \xE7\u0131k"):Xt>=0?Ue("MapPin",17)+n.title+Ue("ChevronRight",15):Ue(n.icon,19)+n.title+"<kbd>E</kbd>")}var nt=(n,e="")=>`<div class="section"><h3>${n}</h3><span>${e}</span></div>`,Xe=n=>"<p>"+n+"</p>",ve=(n,e,t="")=>`<div class="line"><span>${n}</span><b class="${t}">${e}</b></div>`,Ln=(n,e,t="")=>`<div><small>${n}</small><strong class="${t}">${e}</strong></div>`,ja=(...n)=>'<div class="tiles">'+n.join("")+"</div>",at=(n,e="")=>`<article class="${e}">${n}</article>`,Vn=(n,e,t)=>n===5&&kt(O)>=0?`<div class="postcard cover">${pr(kt(O))}<div class="cardName"><small>${t}</small><h2>${e}</h2></div></div>`:`<div class="pic pic${n}"><small>${t}</small><h2>${e}</h2></div>`,Bi=(n,e,t)=>`<div class="row"><div><b>${n}</b><p>${e}</p></div>${t}</div>`,ip=(n,e,t=!1,i=!1)=>`<div class="step">${ut(n+":-1",Ue("Minus",16),"icon",'aria-label="Azalt" '+(t?"disabled":""))}<b>${e}</b>${ut(n+":1",Ue("Plus",16),"icon",'aria-label="Art\u0131r" '+(i?"disabled":""))}</div>`,Ni=n=>`<div class="bar"><span style="width:${_t(n,0,100)}%"></span></div>`,Uu=(n,e)=>'<div class="options">'+e.map((t,i)=>ut("set:"+n+":"+i,t,O[n]===i?"on":"")).join("")+"</div>",Za=(n,e,t,i=!1)=>ke("buy:"+n,e+" \xB7 "+Re(t),"","secondary",i),X1=["lobby","deal","close","invest","rates","close","team","invest","chain","close","chain","chain","chain","chain"];function rp(){let[n,e,t,i,r]=na(O),a=_t(t(O),0,i);return at(`<small class="gold">${Ue("Flag",15)} HEDEF ${O.goal+1}</small><h2>${n}</h2>${Xe(e)}${Ni(100*a/i)}${ve("\xD6d\xFCl","+"+Re(r),"green")}${ke("open:"+(X1[O.goal]||"close"),"Hedefe git","ArrowRight")}`,"quest")}function ku(){if(O.decision)return at(Ue("Check",17)+" Bug\xFCn\xFCn karar\u0131 verildi."+Xe(ta(O.day)[O.decision===1?2:6])+ke("open:deal","Kontrat masas\u0131na ge\xE7","Handshake","secondary"));let n=ta(O.day);return at(`<small class="gold">${Ue(n[10],16)} G\xDCN\xDCN KARARI</small><h2>${n[0]}</h2>${Xe(n[1])}`+[2,6].map((e,t)=>ut("choose:"+(t+1),`<b>${n[e]} ${Ue("ChevronRight",16)}</b><span>${zt(n[e+1])} &nbsp; \xB7 &nbsp; ${n[e+2]>=0?"+":""}${Vt(n[e+2],3).replace(/0$/,"")} puan${n[e+3]?" \xB7 "+(n[e+3]>0?"+":"")+n[e+3]+" moral":""}</span>`,"choice")).join(""),"quest")}function ap(n){return at(ve("Bireysel sat\u0131\u015F",Re(n.individual))+ve("Garantili oda geliri",Re(n.deal))+ve("Ek hizmetler",Re(n.extra))+ve("Kanal komisyonu",Re(-n.fee))+ve("Oda ve servis giderleri",Re(-n.serviceCost))+ve("Maa\u015Flar",Re(-n.payroll))+ve("Sabit giderler",Re(-n.fixed))+(n.branch?ve("Di\u011Fer oteller \xB7 net",Re(n.branch)):"")+(n.installment?ve("Kredi faizi",Re(-3e3)):"")+"<hr>"+ve("Faaliyet sonucu",zt(n.profit),Pn(n.profit))+(n.offset?ve("Avans mahsubu",Re(-n.offset)):"")+(n.installment?ve("Anapara \xF6demesi",Re(-25e3)):"")+ve("Kapan\u0131\u015Fta kasaya yans\u0131yacak",zt(n.flow),Pn(n.flow)))}function Kr(n,e){return e?nt(St[e.id].name)+ja(Ln("Doluluk",It(e.occ)),Ln("Gecelik",Re(e.rate)),Ln("\u015Eube k\xE2r\u0131",zt(e.profit),Pn(e.profit)))+at(ve("Grup k\xE2r\u0131",zt(n.profit),Pn(n.profit))):ja(Ln("Doluluk",It(n.occ)),Ln("Ort. fiyat",Re(n.adr)),Ln(O.owned.length?"Grup k\xE2r\u0131":"K\xE2r",zt(n.profit),Pn(n.profit)))}function sp(){let n=O.history.slice(-30);if(!n.length)return Xe("\u0130lk kapan\u0131\u015Ftan sonra son 30 g\xFCn\xFCn k\xE2r grafi\u011Fi burada g\xF6r\xFCn\xFCr.");let e=Math.max(...n.map(t=>Math.abs(t.profit)),1);return at(`<div class="graph">${n.map(t=>`<i class="${t.profit<0?"loss":""}" title="${Lt(t.day)} \xB7 ${Re(t.profit)}" style="height:${Math.max(2,Math.abs(t.profit)*50/e)}%"></i>`).join("")}</div>`+ve(Lt(n[0].day)+" \u2013 "+Lt(n.at(-1).day),zt(wt(n.map(t=>t.profit))))+ve("Ortalama doluluk",It(wt(n.map(t=>t.occ))/n.length)))}var yi=rd({btn:ut,action:ke,box:at,section:nt,line:ve,tiles:ja,tile:Ln,bar:Ni,p:Xe,positive:Pn,cash:gi,signed:zt});function Y1(n){if(bs.slice(0,6).some(r=>r[0]===n))return yi.sitePanel(O,kt(O),n);let e=ri(O),t=e.m,i=r=>'<div class="buttons">'+r.join("")+"</div>";switch(n){case"home":return Vn(4,"Marea Bodrum","YALIKAVAK  /  "+e.rooms+" ODA")+nt("Bug\xFCn\xFCn tahmini",Lt(O.day,{day:"numeric",month:"long",year:"numeric"}))+Kr(e)+(t.fest?at(t.fest+Xe("B\xF6lgede talep y\xFCkseliyor. Fiyatlar\u0131 g\xF6zden ge\xE7ir.")):"")+rp()+nt("Tesis durumu")+at(ve("Bak\u0131m",It(O.condition/100))+Ni(O.condition)+ve("Ekip morali",It(O.morale/100))+Ni(O.morale)+ve("Hizmet beklentisi",Vt(e.satisfaction)+" / 10"))+ke("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+i([ke("open:forecast","7 g\xFCnl\xFCk tahmin","CalendarDays","secondary"),ke("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")]);case"lobby":return Vn(3,"Lobi","M\u0130SAF\u0130R \u0130L\u0130\u015EK\u0130LER\u0130")+ku()+nt("Bug\xFCnk\xFC konaklama")+at(ve("Dolu oda",e.count+" / "+e.rooms)+ve("Garantili sat\u0131\u015F",e.guaranteed+" oda")+ve("Tahmini misafir",Math.round(e.count*1.84)+" ki\u015Fi"))+ke(xt?"lift":"walk:10","Asans\xF6r \xB7 \u0130mza s\xFCiti","Layers","secondary")+ke(xt?"go:1":"walk:1","Lobiyi gez","Footprints","secondary")+ke("open:team","\xD6n b\xFCroyu y\xF6net","Users","secondary");case"tasks":return rp()+nt("S\u0131radaki hedefler")+Qr.slice(O.goal+1,O.goal+5).map(([r,a,,,s])=>Bi(r,a,'<b class="gold">+'+Re(s)+"</b>")).join("")+nt("Kariyer")+ve("Tamamlanan hedefler",O.goal)+ve("K\xE2rl\u0131 g\xFCnler",O.green)+ve("\u0130mzalanan s\xF6zle\u015Fmeler",O.signed)+ve("En y\xFCksek puan",Vt(O.best));case"rates":return Vn(0,"Oda fiyatlar\u0131","GEL\u0130R Y\xD6NET\u0130M\u0130")+ke(xt?"go:4":"walk:4","Deniz s\xFCitini gez","Footprints","secondary")+Kr(e)+nt("Gecelik fiyatlar",e.count+" / "+e.rooms+" oda")+qu.map((r,a)=>Bi(r,e.sold[a]+(a?0:e.guaranteed)+"/"+e.inv[a]+" dolu \xB7 \xD6neri "+Re(Vi(O)[a]),ip("rate:"+a,O.rates[a].toLocaleString("tr-TR")+" \u20BA",O.rates[a]<=Gi[a]*.4,O.rates[a]>=Gi[a]*2.2))).join("")+at(ve("Oda ba\u015F\u0131 gelir (RevPAR)",Re(e.revpar))+ve("Do\u011Frudan sat\u0131\u015F",It(e.direct))+ve("\xC7evrimi\xE7i acente komisyonu",Re(e.fee)))+i([ke("recommend","\xD6neriyi uygula","TrendingUp","secondary"),ke("auto","Otomatik "+(O.auto?"a\xE7\u0131k":"kapal\u0131"),O.auto?"Check":"SlidersHorizontal",O.auto?"primary":"secondary")])+Xe("Fiyatlar an\u0131nda uygulan\u0131r. Otomatik y\xF6netim her sabah piyasa ve puan\u0131na g\xF6re fiyat belirler.")+nt("Rakip fiyatlar\u0131","Bah\xE7e Deluxe")+Xn.map((r,a)=>ve(r,Re(t.competitors[a]))).join("")+ke("open:forecast","Talep takvimi","CalendarDays","secondary")+nt("Pazarlama")+Xe("4 g\xFCnl\xFCk kampanya bireysel talebi ve komisyonsuz sat\u0131\u015F pay\u0131n\u0131 art\u0131r\u0131r.")+Za("boost",O.boost?O.boost+" g\xFCn kald\u0131":"Kampanyaya ba\u015Fla",24e3,!!O.boost);case"deal":return nt("Kontrat masas\u0131",Wi(O)+" oda serbest")+Xe("Bah\xE7e Deluxe i\xE7in her gece garantili sat\u0131\u015F. \u0130mza an\u0131nda avans\u0131 al\u0131rs\u0131n. Tutar her gece e\u015Fit mahsup edilir. Kar\u015F\u0131 teklifte net fiyat %5 artar, acente masadan kalkabilir.")+(O.contracts.length?at("<b>Y\xFCr\xFCrl\xFCkteki kontratlar</b>"+O.contracts.map(r=>ve(r.agent+" \xB7 "+r.q+" oda",r.left+" gece \xD7 "+Re(r.net*r.q))).join("")):"")+ia(O).filter(r=>!O.closed.includes(r.i)).map(r=>at(`<small class="gold">${r.i===2?"GRUP":"ACENTE"} \xB7 ${r.q} ODA \xD7 ${r.n} GECE</small><h2>${r.agent}</h2>`+ve("Liste / EB / Komisyon",Re(r.rack)+" / "+It(r.eb)+" / "+It(r.commission))+ve("Net oda"+(r.counter?" (+"+r.counter*5+"%)":""),Re(r.net))+ve("Toplam garanti",Re(r.amount))+ve("Pe\u015Fin avans \xB7 "+It(r.av),Re(r.advance),"green")+i([ke("counter:"+r.i,"Kar\u015F\u0131 teklif","","secondary",r.q>Wi(O)),ke("sign:"+r.i,r.q>Wi(O)?"Yer yok":"\u0130mzala","FileSignature","primary",r.q>Wi(O))]))).join("")+(O.closed.length===3?Xe("Bug\xFCnk\xFC g\xF6r\xFC\u015Fmeler bitti. Yar\u0131n yeni teklifler gelecek."):"");case"team":return ke("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+ja(Ln("Personel",wt(O.staff)),Ln("Moral",It(O.morale/100)),Ln("G\xFCnl\xFCk \xFCcret",Re(e.payroll)))+nt("Vardiya plan\u0131","Mevcut / \u0130htiya\xE7")+Tl.map((r,a)=>Bi(r,Re(Al[a])+" / ki\u015Fi \xB7 "+(O.staff[a]<e.crew.need[a]?"Eksik ekip":"Yeterli"),ip("staff:"+a,O.staff[a]+" / "+e.crew.need[a],O.staff[a]===1,O.staff[a]===25))).join("")+Xe("\u0130\u015Fe al\u0131m ve ayr\u0131l\u0131\u015F ki\u015Fi ba\u015F\u0131 4.000 \u20BA. Eksik ekip, moral ve misafir puan\u0131n\u0131 etkiler.")+nt("Hizmet standard\u0131",Vt(e.satisfaction)+" / 10 beklenti")+Uu("service",["Ekonomik","Klasik","\u0130mza"])+nt("Ekip geli\u015Fimi","E\u011Fitim "+O.training+" / 5")+Za("teach","E\u011Fitim ver",6e4,O.training>=5)+Za("rest","Ekip primi ver",18e3,O.morale===100)+nt("Teknik servis",It(O.condition/100))+Ni(O.condition)+Za("care","Genel bak\u0131m +28",34e3,O.maintenance||O.condition===100)+nt("Son yorumlar")+(O.history.slice(-4).reverse().map(r=>at(ve(Lt(r.day),Vt(r.rating)+" / 10")+Xe("\u201C"+r.review+"\u201D"))).join("")||Xe("Misafirler ilk gece sonunda yorum b\u0131rakacak."));case"invest":return nt("Tesis geli\u015Fimi",gi(O.cash))+Xe("Her geli\u015Ftirme kal\u0131c\u0131d\u0131r. Yeni oda a\xE7t\u0131\u011F\u0131nda personel ihtiyac\u0131n\u0131 kontrol et.")+Hi.map(([r,a,,s,o],c)=>at(`<div class="line"><b>${Ue(a,19)} ${r}</b><small>${O.level[c]} / ${o}</small></div>`+Xe(s)+Ni(100*O.level[c]/o)+(O.level[c]<o?Za("build:"+c,"Geli\u015Ftir",El(O,c)):Xe("Tamamland\u0131")))).join("");case"food":return Vn(1,"Teras restoran","Y\u0130YECEK & \u0130\xC7ECEK")+Kr(e)+nt("Men\xFC")+Uu("menu",["Kahvalt\u0131","Yar\u0131m pansiyon","\u015Eef men\xFCs\xFC"])+Xe("Daha zengin men\xFC ek gelir ve memnuniyeti art\u0131r\u0131r. \u015Eef men\xFCs\xFC i\xE7in daha fazla servis personeli gerekir.")+at(ve("Mutfak & servis",O.staff[2]+" / "+e.crew.need[2])+ve("G\xFCnl\xFCk men\xFC geliri",Re(e.count*([400,820,1420][O.menu]+320*O.level[1])))+ve("Mutfak seviyesi",O.level[1]+" / 3"))+ke(xt?"go:3":"walk:3","Restoran\u0131 gez","Footprints","secondary")+ke("open:invest","Mutfa\u011F\u0131 geli\u015Ftir","Utensils","secondary")+ke("open:team","Vardiya plan\u0131","Users","secondary");case"pool":return Vn(2,"Sonsuzluk havuzu","SAH\u0130L KUL\xDCB\xDC")+Kr(e)+nt("Havuz operasyonu",t.temperature+"\xB0C")+Uu("pool",["Kapal\u0131","A\xE7\u0131k"])+Xe("Havuzu a\xE7mak g\xFCnl\xFCk 4.300 \u20BA sabit gider ekler. Kapat\u0131rsan talep ve memnuniyet d\xFC\u015Fer. Ya\u011Fmurda cabana sat\u0131\u015Flar\u0131 azal\u0131r.")+at(ve("G\xFCnl\xFCk havuz geliri",Re(O.pool?e.count*(175+(t.rain?80:420)*O.level[2]):0))+ve("Cabana seviyesi",O.level[2]+" / 3")+ve("Spa seviyesi",O.level[3]+" / 3"))+ke("open:invest","Sahile yat\u0131r\u0131m yap","Waves","secondary")+i([ke(xt?"go:2":"walk:2","Havuza git","Waves","secondary"),ke(xt?"go:7":"walk:7","Spaya git","Footprints","secondary")]);case"finance":return ja(Ln("Kasa",gi(O.cash)),Ln("Y\u0131ll\u0131k sonu\xE7",gi(O.yearProfit),Pn(O.yearProfit)))+nt(O.owned.length?"Grup tahmini":"G\xFCn sonu tahmini",Lt(O.day))+ap(e)+(O.ledger.length?nt("Kasaya i\u015Flenenler")+at(O.ledger.map(([r,a])=>ve(r,zt(a),Pn(a))).join("")):"")+nt("Faaliyet k\xE2r\u0131")+sp()+nt("\u0130\u015Fletme kredisi")+at(O.debt?ve("Kalan anapara",Re(O.debt))+ve("Kalan taksit",O.term+" \xD7 "+Re(ss))+ke("repay","Borcu kapat","Wallet","secondary",O.cash<O.debt):Xe("1.500.000 \u20BA kredi al. 60 g\xFCn boyunca g\xFCnl\xFCk 28.000 \u20BA \xF6de. Toplam faiz 180.000 \u20BA. Erken kapat\u0131rsan sadece kalan anaparay\u0131 \xF6dersin.")+ke("open:loan","Krediyi incele","Landmark","secondary"))+Xe("G\xFCn kapan\u0131\u015F\u0131nda kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ferse kariyer sona erer.");case"loan":return at(ve("Kasaya yatacak",Re(ts))+ve("Toplam geri \xF6deme",Re(ss*60))+ve("Vade","60 g\xFCn")+ke("borrow","Krediyi kullan","Landmark")+ke("open:finance","Vazge\xE7","","secondary"));case"forecast":return nt(O.owned.length?"Bodrum dolulu\u011Fu ve grup k\xE2r\u0131":"7 g\xFCnl\xFCk g\xF6r\xFCn\xFCm",Lt(O.day,{year:"numeric"}))+Xe("Mevcut fiyat, personel ve kontratlar\u0131nla tahmin. Otomatik fiyat a\xE7\u0131ksa her g\xFCn i\xE7in \xF6nerilen tarife kullan\u0131l\u0131r.")+Ju(O).map((r,a)=>at(ve(Ue(r.m.rain?"CloudRain":"Sun",16)+" "+Lt(O.day+a,{day:"numeric",month:"short",weekday:"short"})+" \xB7 "+r.m.temperature+"\xB0",It(r.occ)+" dolu")+Ni(100*r.occ)+ve(r.m.fest||(r.m.weekend?"Hafta sonu":"Faaliyet k\xE2r\u0131"),zt(r.profit),Pn(r.profit)))).join("")+ke("open:rates","Fiyatlar\u0131 ayarla","TrendingUp");case"rank":return nt("Ege s\u0131ralamas\u0131","Toplam kapasite")+Dl(O).map((r,a)=>at(ve(a+1+". "+r.name,r.rooms+" oda",r.name==="Marea"?"gold":"")+Ni(r.rooms/Dl(O)[0].rooms*100)+Xe(r.count+" otel"))).join("")+ke("open:chain","Yat\u0131r\u0131m pazar\u0131na d\xF6n","Globe","secondary");case"gm":return Vn(3,"Genel m\xFCd\xFCr","OPERASYON DEVR\u0130")+Xe("M\xFCd\xFCr se\xE7ti\u011Fin s\xFCre boyunca g\xFCnleri kapat\u0131r, misafir isteklerine yan\u0131t verir ve ihtiya\xE7 halinde bak\u0131m ve prim \xF6der. Kontrat imzalamaz, kredi kullanmaz ve kadroyu de\u011Fi\u015Ftirmez.")+nt("Karar \xF6nceli\u011Fi")+'<div class="options">'+["Denge","Nakit","Memnuniyet"].map((r,a)=>ut("mode:"+a,r,Bu===a?"on":"")).join("")+"</div>"+at(ve("G\xFCnl\xFCk \xFCcret",Re(cs))+ve("Oda fiyat\u0131",O.auto?"Otomatik":"Sabit")+Xe("Kasa 100.000 \u20BA alt\u0131na d\xFC\u015Ferse m\xFCd\xFCr yeni g\xFCn ba\u015Flatmaz. \u0130lerleme hemen kaydedilir.")+ke("auto",O.auto?"Sabit fiyata ge\xE7":"Otomatik fiyat\u0131 a\xE7","TrendingUp","secondary"))+(O.day<4?Xe("Yetki devri 4. g\xFCnde a\xE7\u0131l\u0131r."):O.cash<1e5?Xe("Kasa 100.000 \u20BA alt\u0131ndayken yetki veremezsin."):Xe("S\xFCreyi se\xE7ti\u011Finde o g\xFCnleri hemen oynars\u0131n."))+i([7,30].map(r=>ke("delegate:"+r,r+" g\xFCn ilerle","FastForward","primary",O.day<4||O.cash<1e5)));case"gmReport":return Vn(4,vn.count+" g\xFCnl\xFCk rapor","GENEL M\xDCD\xDCR")+nt(Lt(vn.first)+" \u2013 "+Lt(vn.last))+at(ve("Faaliyet sonucu",zt(vn.profit))+ve("M\xFCd\xFCr \xFCcreti",Re(-vn.count*cs))+ve("Bak\u0131m / Prim",vn.maintenance+" / "+vn.bonus)+ve("Net nakit hareketi",zt(vn.net),Pn(vn.net))+ve("Kasa",gi(O.cash))+ve("Ortalama doluluk",It(vn.occ))+ve("Puan",Vt(vn.rating,2)+" \u2192 "+Vt(O.rating,2)))+sp()+ke("dismiss","Otele d\xF6n","Hotel");case"chain":return yi.gallery(O,vl);case"property":return yi.sitePanel(O,pp,n);case"news":return(O.decision?"":ku())+nt("Bodrum g\xFCnl\xFC\u011F\xFC",Lt(O.day))+at("<b>"+(t.fest||"K\u0131y\u0131dan haberler")+"</b>"+Xe((t.rain?"Ya\u011F\u0131\u015F nedeniyle a\xE7\u0131k hava talebi zay\u0131flad\u0131. ":t.weekend?"Hafta sonu talebi g\xFC\xE7lendi. ":"")+"Bah\xE7e odalar\u0131nda piyasa ortalamas\u0131 "+Re(4600*t.index)+".")+ke("open:deal","Bug\xFCn\xFCn kontratlar\u0131","Handshake","secondary"))+O.notes.slice(0,15).map(([r,a])=>Bi(a,Lt(r),"")).join("");case"close":return Vn(5,"G\xFCn\xFC bitir",Lt(O.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+Kr(e,kt(O)<0?null:Tn(O,kt(O)))+(O.decision?"":ku())+at(ve("Mevcut kasa",gi(O.cash))+ve("Kapan\u0131\u015F hareketi",zt(e.flow))+ve("Beklenen kasa",gi(O.cash+e.flow),Pn(O.cash+e.flow)))+ke("finish","G\xFCn\xFC tamamla","ChevronsRight","primary",!O.decision)+(O.decision?"":Xe("\xD6nce g\xFCn\xFCn karar\u0131n\u0131 ver."))+ke("open:finance","Hesap d\xF6k\xFCm\xFC","Receipt","secondary");case"report":return Vn(5,en.yearly!=null?"Y\u0131l sonu":"Gece denetimi",Lt(en.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+Kr(en.q,en.site)+(en.yearly!=null?at(ve("Y\u0131ll\u0131k faaliyet sonucu",zt(en.yearly))):"")+at(ve("G\xFCnl\xFCk nakit de\u011Fi\u015Fimi",zt(en.flow),Pn(en.flow))+ve("Yeni bakiye",gi(O.cash))+ve(O.owned.length?"Marea Bodrum puan\u0131":"Misafir puan\u0131",Vt(en.rating,2)+" / 10")+Xe("\u201C"+en.review+"\u201D"))+en.earned.map(r=>Xe(r)).join("")+ke("dismiss",Lt(O.day)+" \xB7 Yeni g\xFCne ba\u015Fla","Sun")+nt("Kapan\u0131\u015F detaylar\u0131")+ap(en.q)+en.changes.map(([r,a])=>ve(r,zt(a))).join("");case"over":return Vn(5,"Sezon kapand\u0131","NAK\u0130T SINIRI A\u015EILDI")+Xe("Kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ft\xFC. Yeni kariyerinde avans ve kredi se\xE7eneklerini de\u011Ferlendir.")+ve("\u0130\u015Fletilen g\xFCn",O.day-1)+ve("Kasa",Re(O.cash))+ke("reset","Yeni kariyer ba\u015Flat","RotateCcw");case"exclusive":{let r=us(O,n),a=kt(O);return nt("\u0130mza s\xFCiti",a===-1?"Marea Bodrum":St[a].name)+at(r.done?Xe("Bug\xFCn\xFCn misafirini a\u011F\u0131rlad\u0131n. Yeni talepler yar\u0131n a\xE7\u0131lacak."):r.count?Xe("Balay\u0131 \xE7ifti deniz manzaral\u0131 s\xFCite ge\xE7mek istiyor. Oday\u0131 ek \xFCcretle verebilir veya s\xFCrpriz bir ikram yapabilirsin.")+r.choices.map(([s,o,c],l)=>ke("host:exclusive:"+l,s+" \xB7 "+zt(o),l?"Heart":"Gem",l?"secondary":"primary",o<0&&O.cash+o<0)+Xe("Misafir puan\u0131 +"+Vt(c,3))).join(""):Xe("Bug\xFCn s\xFCit talebi yok."))+ke("go:12","Balkona y\xFCr\xFC","Sunset","secondary")+ke("lift","Lobiye in","Layers","secondary")}case"spa":case"salon":{let{count:r,choices:a,done:s}=us(O,n),o=kt(O)<0?"Marea Bodrum":St[kt(O)].name;return nt(o,"G\xFCn "+O.day)+at(s?Xe("Bug\xFCnk\xFC etkinli\u011Fi tamamlad\u0131n. Yar\u0131n yeni misafirler gelecek."):r<1?Xe("Bug\xFCn etkinlik i\xE7in yeterli talep yok."):Xe(n==="spa"?r+" misafir hamam i\xE7in rezervasyon istedi. \xD6zel seans a\xE7abilir veya konaklamaya dahil edebilirsin.":r+" misafir salonda vakit ge\xE7irmek istiyor. Bug\xFCnk\xFC program\u0131 sen belirle.")+a.map(([c,l,u],f)=>ke("host:"+n+":"+f,c+" \xB7 "+zt(l),f?"Heart":"Star",f?"secondary":"primary",l<0&&O.cash+l<0)+Xe("Misafir puan\u0131 +"+Vt(u,3))).join(""))+ke("dismiss","Gezintiye d\xF6n","Footprints","secondary")}case"spots":return W1();case"guide":return Vn(3,"Marea\u2019ya ho\u015F geldin","Y\xD6NET\u0130C\u0130 EL K\u0130TABI")+["Lobide misafirin iste\u011Fine cevap ver. Sol \xFCstteki bayraktan hedefleri takip et.","Fiyatlar ekran\u0131nda rakiplerle kar\u015F\u0131la\u015Ft\u0131r. Doluluk, ciro ve personel ihtiyac\u0131n\u0131 birlikte izle.","Kontrat masas\u0131nda garantili gece sat. Acente avans\u0131 nakit sa\u011Flar, toplam gelirini ikiye katlamaz.","G\xFCn\xFC bitir ile hesab\u0131 kapat veya sol alttan zaman\u0131 ba\u015Flat. Saat 23.00\u2019te kapan\u0131\u015F a\xE7\u0131l\u0131r. Men\xFC a\xE7\u0131kken saat durur.","Yaz k\xE2r\u0131n\u0131 bak\u0131ma, e\u011Fitime ve yeni otellere yat\u0131r. K\u0131\u015F\u0131n fiyatlar\u0131 mevsime uyarla.","Zincir\u2019de tesisi se\xE7 ve sat\u0131n almadan \xF6nce 3B \xF6n izlemeyi a\xE7. Devirden sonra Otellerim\u2019den \u015Fubeler aras\u0131nda ge\xE7i\u015F yap.","3B Gezinti\u2019de zemine dokunarak, W A S D veya ekran \xE7ubu\u011Fuyla y\xFCr\xFC. Bakmak i\xE7in s\xFCr\xFCkle. Kat plan\u0131nda Y\xFCr\xFC rotay\u0131 izler, Ge\xE7 do\u011Frudan se\xE7ti\u011Fin alana g\xF6t\xFCr\xFCr.","Asans\xF6rle \xFCst kattaki \u0130mza s\xFCitine ve balkona \xE7\u0131k. Giri\u015F kat\u0131nda g\xF6rev kart\u0131na dokunarak hedefe y\xFCr\xFC. Anahtar\u0131 al, ard\u0131ndan g\xFCn\xFCn teslimat\u0131n\u0131 yap. Spa ve okuma salonunda misafirler i\xE7in etkinlik d\xFCzenleyebilirsin."].map((r,a)=>Bi("0"+(a+1),r,"")).join("")+ke("open:lobby","Lobiye git","ConciergeBell");case"import":return at("<h2>Kariyere d\xF6n</h2>"+ve("Tarih",Lt(Jr.day,{day:"numeric",month:"long",year:"numeric"}))+ve("Kasa",Re(Jr.cash))+Xe("Devam edersen dosyadaki kariyer mevcut kayd\u0131n\u0131n yerini al\u0131r.")+ke("restore","Bu kayd\u0131 y\xFCkle","Save")+ke("open:settings","Vazge\xE7","","secondary"));case"settings":return nt("Oyun se\xE7enekleri")+at(Bi("Deniz sesi",Sn?"Kapal\u0131":"A\xE7\u0131k",an("sound",Sn?"VolumeX":"Volume2","Sesi de\u011Fi\u015Ftir"))+Bi("Hareketi azalt",ur?"A\xE7\u0131k":"Kapal\u0131",an("reduce",ur?"Check":"Waves","Hareketi de\u011Fi\u015Ftir"))+Bi("3B grafikler",Ja?"Y\xFCksek":"Dengeli",an("quality","SlidersHorizontal","Kaliteyi de\u011Fi\u015Ftir")))+ke("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")+nt("Kariyer",O.day+". g\xFCn")+Xe(ti?"Otomatik kay\u0131t kullan\u0131lam\u0131yor. Bu taray\u0131c\u0131daki site verilerini kontrol et.":"Bu cihaz\u0131n taray\u0131c\u0131s\u0131na otomatik kaydedilir. Site verilerini silersen ilerlemen kaybolur.")+ke("save","\u015Eimdi kaydet","Save","secondary",ti)+ke("download","Kay\u0131t dosyas\u0131n\u0131 indir","Download","secondary")+ke("loadfile","Dosyadan geri y\xFCkle","RotateCcw","secondary")+ke("open:reset","Yeni kariyer","RotateCcw","secondary")+Xe("MAREA \xB7 SIGNATURE  1.1   /   Three.js");case"reset":return at("<h2>Yeniden ba\u015Fla</h2>"+Xe("Mevcut ilerlemen silinecek. 36 oda ve 1.250.000 \u20BA ile ba\u015Flars\u0131n.")+ke("reset","\u0130lerlemeyi sil ve ba\u015Fla","RotateCcw")+ke("open:settings","Vazge\xE7","","secondary"))}return""}var $1={exclusive:"S\xFCit y\xF6netimi",spa:"Spa ve hamam",salon:"Okuma salonu",site:"Otel y\xF6netimi",priceDesk:"Oda fiyatlar\u0131",serviceDesk:"Hizmet standard\u0131",local:"Yerel deneyim",works:"\u015Eube yat\u0131r\u0131mlar\u0131",siteCash:"\u015Eube finans\u0131",import:"Kariyeri y\xFCkle",gm:"Genel m\xFCd\xFCr",gmReport:"Devir raporu",rank:"Zincirler",home:"Genel bak\u0131\u015F",rates:"Fiyat y\xF6netimi",lobby:"\xD6n b\xFCro",tasks:"Kariyer hedefleri",deal:"Sat\u0131\u015F & kontrat",team:"Personel",invest:"Yat\u0131r\u0131mlar",food:"Restoran",pool:"Havuz & spa",finance:"Finans",forecast:"Takvim",chain:"Otel zinciri",property:"Yeni \u015Fube",loan:"Kredi",news:"Bildirimler",close:"Grup kapan\u0131\u015F\u0131",report:"G\xFCnl\xFCk rapor",over:"Kariyer \xF6zeti",settings:"Ayarlar",reset:"Yeni kariyer",guide:"Oyun rehberi",spots:"Kat plan\u0131"},pp=0;function Ht(n="",e=!1){O.over&&(n="over"),n==="chain"&&Mn!=="chain"&&Mn!=="property"&&Mn!=="rank"&&!e&&(yi.init("reset"),vl=Mn==="site"?1:0);let t=e&&Qe("body")?.scrollTop||0;Mn=n,n==="news"&&(O.seen=O.day),Qe("overlay").hidden=!n,Qe("panel").className=["close","report","reset","loan","over","property"].includes(n)?"center":"",n==="chain"&&(Qe("panel").className="portfolio"),n&&(je?.stop(),Qe("panel").innerHTML=`<div class="panelhead"><h1 id="panel-title">${$1[n]}</h1>${n==="over"?"":an("dismiss","X","Kapat")}</div><div id="body">${Y1(n)}</div>`,Qe("body").scrollTop=t),Ml()}function op(n=0,e=-1){if(!je)try{je=Qh(Qe("world"),{quality:Ja,moveButton:hp,toast:Gn})}catch(t){console.error(t),Gn("3B gezinti i\xE7in WebGL 2 destekli taray\u0131c\u0131 gerekiyor.");return}Qe("welcome").hidden=!0,Xt=e,xt=!0,ni=!1,vi.setActive(!1),je.resize(),je.spot(n),Ht()}function mp(){Xt=-1,je?.stop(),ni=!1,xt=!1,vi.setActive(!0)}function lp(n,e=!1){if(n!==-1&&!O.owned.includes(n))return;mp(),O.selected=n,Wn=0,vi.reset(),ei(),Ht(),clearTimeout(ep);let t=Qe("welcome");t.hidden=!e,e&&(t.innerHTML=yi.welcome(n),ep=setTimeout(()=>t.hidden=!0,2450))}function yl(){if(Xt>=0){mp(),Ht("property");return}je&&je.stop(),xt=!1,ni=!1,vi.setActive(!0),Ht()}function K1(){let n=kt(O)<0?null:Tn(O,kt(O));en=Ll(O),en.site=n,Wn=0,ei(),_n(!0),Ht("report")}function Zr(n){let[e,t,i]=n.split(":"),r=Number(t),a=Number(i);if(O.over&&e!=="reset"||Qe("liftDoors"))return;if(e==="lift"||xt&&e==="interact"&&je.nearest().act==="lift"){if(!xt||Qe("liftDoors"))return;let u=!je.upstairs(),f=()=>{xt&&(je.spot(u?10:1),Ht(),_n())};if(ur){f();return}je.stop();let d=document.createElement("div");d.id="liftDoors",d.innerHTML="<div></div><div></div><b>"+(u?"01  /  \u0130MZA S\xDC\u0130T\u0130":"00  /  LOB\u0130")+"</b>",Qe("app").append(d),setTimeout(f,360),setTimeout(()=>d.remove(),1040);return}if(Xt>=0&&e==="interact"){Ht("spots");return}if(Xt>=0&&!["leave","spot","open","clean","center","dismiss","go","halt","sound"].includes(e)||Xt>=0&&e==="open"&&t!=="spots")return;let s="",o=Mn,c=!0;switch(e){case"switch":lp(r);return;case"portfolio":vl=O.owned.length?1:0,yi.init("reset"),Ht("chain",!0),Qe("body").scrollTop=0;return;case"inspect":op(0,r);return;case"filter":yi.init(t,a),c=!1;break;case"manage":s=Zu(O,kt(O),t,a),!s&&t==="project"&&(_n(!0),s="Yat\u0131r\u0131m tesise eklendi.");break;case"open":Ht(t);return;case"dismiss":Ht();return;case"center":xt?je.spot(0):vi.reset();return;case"clean":ni=!ni,Ml();return;case"zoom":vi.scale(r?1.25:.8);return;case"walk":op(r||0);return;case"leave":yl();return;case"go":Mn&&Ht(),je.navigate(r);return;case"halt":je.stop(),je.renderPlan();return;case"host":if(!xt||je.nearest().act!==t||!ed(O,t,a))return;_n(!0),s="Misafir talebi kar\u015F\u0131land\u0131 \xB7 "+zt(O.ledger.at(-1)[1]),o="";break;case"spot":je.spot(r),Ht();return;case"interact":{let u=je.nearest();if(u.act==="key"&&O.found!==O.day)O.found=O.day,hn(O,"Kay\u0131p anahtar",15500),fs(O,.04),s="Anahtar\u0131 teslim ettin \xB7 +15.500 \u20BA",_n(!0);else if(u.act==="pickup")O.picked=O.day,s="Teslim ald\u0131n. Oku takip ederek misafire ula\u015Ft\u0131r.",_n();else if(u.act==="deliver"&&O.served!==O.day&&O.picked===O.day)O.served=O.day,hn(O,je.order()[0],9100),fs(O,.075),s="Sipari\u015F teslim edildi \xB7 +9.100 \u20BA",_n(!0);else{let f={rates:"priceDesk",lobby:"site",pool:"works",food:"local",deal:"siteCash"};Ht(kt(O)>=0&&f[u.act]||u.act);return}break}case"speed":Wn=r,Ml();return;case"finish":K1();return;case"sound":Sn=!Sn,Sn?Pt&&Pt.suspend():z1();break;case"quality":Ja=1-Ja,je?.quality(Ja);break;case"reduce":ur=!ur;break;case"save":ei(),ti||Gn("Kariyer kaydedildi.");return;case"mode":Bu=r;break;case"delegate":vn=Qu(O,r,Bu),vn&&(Wn=0,o="gmReport",c=!1,_n(!0));break;case"loadfile":Qe("file").click();return;case"restore":Jr&&(O=Jr,Jr=null,Wn=0,ti=!1,yl(),ei(),Gn("Kariyer y\xFCklendi."));return;case"download":{let u=URL.createObjectURL(new Blob([JSON.stringify(O)],{type:"application/json"})),f=document.createElement("a");f.href=u,f.download="marea-gun-"+O.day+".json",f.click(),setTimeout(()=>URL.revokeObjectURL(u),3e3);return}case"reset":O=ii(),Wn=0,ti=!1,en=null,yl(),ei(),Gn("Yeni kariyer ba\u015Flad\u0131.");return;case"rate":O.auto=!1,O.rates[r]=_t(O.rates[r]+a*[200,250,400][r],Gi[r]*.4,Gi[r]*2.2);break;case"recommend":O.rates=Vi(O),s="Piyasa fiyatlar\u0131 uyguland\u0131.";break;case"auto":O.auto=!O.auto,O.auto&&(O.rates=Vi(O));break;case"set":O[t]=a;break;case"staff":if(O.cash<4e3){s="Kasa yetersiz.";break}O.staff[r]+=a,hn(O,Tl[r]+" \xB7 kadro de\u011Fi\u015Fimi",-4e3);break;case"choose":as(O,r),s="Karar\u0131n uyguland\u0131.";break;case"counter":s=$u(O,r)?"Acente yeni fiyat\u0131 kabul etti. \u0130mza bekleniyor.":"Acente g\xF6r\xFC\u015Fmeyi sonland\u0131rd\u0131.";break;case"sign":Yu(O,r)&&(s="\u0130mzaland\u0131 \xB7 Avans kasaya girdi.",_n(!0));break;case"buy":if(s=ns(O,t,a),!s&&(_n(),s="\u0130\u015Flem tamamland\u0131.",t==="buy")){let u=rs(O);u.length&&Gn(u.join(" / ")),_n(!0),lp(a,!0);return}break;case"tab":vl=r,yi.init("reset"),c=!1;break;case"property":pp=r,o="property",c=!1;break;case"borrow":ju(O)&&(s="Kredi kasaya aktar\u0131ld\u0131."),o="finance",c=!1;break;case"repay":O.cash>=O.debt&&(hn(O,"Kredi erken kapama",-O.debt),O.term=0,O.debt=0,s="Borcun kapand\u0131.");break;default:return}let l=rs(O);l.length&&(s="Hedef tamamland\u0131 \xB7 "+l.join(" / "),_n(!0)),s&&Gn(s),ei(),Ht(o,c)}Qe("file").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!!e)try{if(e.size>2e6)throw Error();let t=JSON.parse(await e.text());if(!Il(t))throw Error();ri(t),na(t),ia(t),Jr=t,Ht("import")}catch{Gn("Ge\xE7erli bir Marea kay\u0131t dosyas\u0131 se\xE7.")}});document.addEventListener("click",n=>{let e=n.target.closest("button");e&&!e.disabled?Zr(e.dataset.act):n.target===Qe("overlay")&&Ht()});document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){Mn?Ht():ni?Zr("clean"):xt&&yl();return}if(Mn){if(n.key==="Tab"){let e=[...Qe("panel").querySelectorAll("button:not(:disabled)")],t=e.indexOf(document.activeElement);e.length&&(n.preventDefault(),e[t<0?0:(t+(n.shiftKey?-1:1)+e.length)%e.length].focus())}return}xt&&n.code==="KeyE"&&Zr("interact"),xt&&n.code==="KeyM"&&Zr("open:spots"),n.code==="Space"&&!n.target.closest("button")&&(n.preventDefault(),Zr("speed:"+(Wn?0:1))),n.code==="KeyH"&&Zr("clean")}});document.addEventListener("visibilitychange",()=>{document.hidden?(ei(),je?.stop(),Pt?.suspend()):Sn||Pt?.resume(),Sl=performance.now()});window.addEventListener("pagehide",ei);var Sl=performance.now(),cp=Sl,Fu=-1;function xp(n){requestAnimationFrame(xp);let e=Math.min(.25,(n-Sl)/1e3);if(Sl=n,!document.hidden){if(!Mn&&Wn&&Xt<0&&!O.over){O.minute+=e*Wn*4,O.minute>=1380&&(O.minute=1380,Wn=0,ni=!1,ei(),Ht("close"));let t=Math.floor(O.minute);Fu!==t&&(Qe("hour").textContent=dp(t),t>=1140&&Fu<1140&&Ml(),Fu=t),n-cp>5500&&(ei(),cp=n)}xt?je.frame(e,n,O.minute,!!Mn,ur):vi.paint(n,O.minute,up,ur)}}Ht();ti&&Gn("Yerel kayda eri\u015Filemiyor. Ayarlar\u0131 kontrol et.");window.addEventListener("load",()=>Qe("load").classList.add("ready"));setTimeout(()=>Qe("load").classList.add("ready"),3500);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./offline.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});requestAnimationFrame(xp);})();
