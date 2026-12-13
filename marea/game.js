(()=>{var Ux=Object.defineProperty;var Fx=(n,e)=>{for(var t in e)Ux(n,t,{get:e[t],enumerable:!0})};var Fn=[{name:"Yel de\u011Firmeni",size:1450,floor:16e4,factor:.93},{name:"Badem tepesi",size:2300,floor:255e3,factor:1.12},{name:"Kale manzaras\u0131",size:3100,floor:36e4,factor:1.33}],Un=[{name:"Ta\u015F konak",cost:3e5,n:10,wait:2,rate:4350,base:11e3},{name:"Teras oteli",cost:56e4,n:20,wait:4,rate:5200,base:26400},{name:"Panorama resort",cost:96e4,n:32,wait:6,rate:6100,base:50500}],Hr=[{name:"Marea Classic",price:0,capacity:8,premium:0,color:1060420},{name:"Mercan 32",price:215e3,capacity:10,premium:900,color:9973539},{name:"Safir 46",price:485e3,capacity:14,premium:1800,color:32385}];function Bn(n){return n.city||{supply:0,intel:0,fleet:[1,0,0],yacht:0,visits:0,ride:0,trips:0,partners:[0,0],rep:[0,0],declined:[0,0],plots:Fn.map(()=>({bid:0,paid:0,plan:0,open:0,price:0})),net:0}}var Yo=n=>Hr[Bn(n).yacht],Ma=n=>Math.ceil(n/3),sn=(n,e,t=0)=>Number.isSafeInteger(n)&&n>=t&&n<=e;function mp(n){if(n.city===void 0)return!0;let e=n.city,t=(i,r,a)=>Array.isArray(i)&&i.length===r&&i.every(a);return!!e&&sn(e.supply,n.day)&&sn(e.intel,Ma(n.day))&&t(e.fleet,3,i=>sn(i,1))&&e.fleet[0]===1&&sn(e.yacht,2)&&e.fleet[e.yacht]===1&&sn(e.visits,1023)&&sn(e.ride,n.day)&&sn(e.trips,e.ride)&&sn(e.net,1e13,-1e13)&&t(e.partners,2,i=>sn(i,n.day))&&t(e.declined,2,i=>sn(i,n.day))&&t(e.rep,2,i=>sn(i,10))&&t(e.plots,3,(i,r)=>i&&sn(i.bid,Ma(n.day))&&sn(i.paid,1e6)&&(!i.paid||i.bid&&i.paid>=Fn[r].floor)&&sn(i.plan,3)&&sn(i.price,1,-1)&&(i.plan?i.paid>0&&sn(i.open,n.day+Un[i.plan-1].wait,1):i.open===0))}function bs(n,e,t,i=n.day){let r=Bn(n).plots[e],a=Un[r.plan-1];if(!a||r.open>i)return{profit:0,rooms:0,rate:0,sold:0};let s=Math.round(a.rate*Fn[e].factor*(1+.18*r.price)),o=Math.max(.05,Math.min(1,t.demand*(.73+.045*e-.17*r.price)+(n.rating-8.6)*.05)),l=Math.round(o*a.n);return{profit:Math.round(l*s*.82-a.base-l*920),rooms:a.n,rate:s,sold:l}}function xp(n,e,t){return n.city?Fn.reduce((i,r,a)=>i+bs(n,a,e,t).profit,0):0}function gp(n,e,t){n.city&&(n.city.net+=e.district,n.city.plots.forEach((i,r)=>{i.open===n.day+1&&t(n,Fn[r].name+" \xB7 "+Un[i.plan-1].name+" yar\u0131n ilk misafirlerini a\u011F\u0131rlayacak.")}))}function yp(n,e){return n.city?n.city.partners.reduce((t,i,r)=>t+(i&&i<=e&&e<i+4?.048+.006*n.city.rep[r]:0),0):0}function Ss(n,e,t){let i=Ma(n.day),r=Fn[e],a=[0,1,2,3].map(s=>({id:s,amount:r.floor+Math.floor(t.rand(i*47+e,s+814)*16)*5e3})).sort((s,o)=>o.amount-s.amount);return{round:i,offers:a,end:i*3,top:a[0],bids:[15e3,35e3,55e3,8e4].map(s=>r.floor+s)}}function _a(n){return[["Yeni evli \xE7ift",1,18500],["Foto\u011Fraf ekibi",8,21700],["Festival konu\u011Fu",9,28500],["\u015Eef bulu\u015Fmas\u0131",3,23600],["Bas\u0131n gezisi",2,24500]][(n.day-1)%5]}function Rf(n,e,t,i){if(n.over||!sn(e,9))return"";let r=Bn(n);if(e===9&&(r.intel=Ma(n.day)),r.visits|=1<<e,n.city=r,!i?.done||!i.vip||i.from!==0||i.to!==e||i.day!==n.day||e!==_a(n)[1]||r.ride===n.day)return"";let a=_a(n)[2]+(i.rough?0:7500);t.book(n,"Bodrum \xB7 "+_a(n)[0],a),r.ride=n.day,r.trips++,i.rough||(n.rating=t.clamp(n.rating+.035,4,10));let s="Transfer tamamland\u0131 \xB7 "+t.money(a)+(i.rough?"":" \xB7 Konfor primi dahil");return t.note(n,s),s}function vp(n,e,t,i,r){if(n.over||!sn(i,3)||!sn(e,9))return;let a=Bn(n);function s(u,f=0){return n.city=a,f&&r.book(n,u,-f),r.note(n,u),u}if(e===1&&t==="yacht"&&Hr[i]){let u=Hr[i],f=a.fleet[i]?0:u.price;return a.yacht===i||f>n.cash?void 0:(a.fleet[i]=1,a.yacht=i,s(u.name+(f?" filoya kat\u0131ld\u0131.":" sefere haz\u0131r."),f))}if((e===2||e===3)&&t==="partner"&&i<=1){let u=e-2;if(a.declined[u]===n.day||a.partners[u]&&n.day-a.partners[u]<4)return;let f=i?28e3:12e3;if(n.cash<f)return;let h=i||r.rand(n.day,530+u)<.38+a.rep[u]*.055+(n.rating-8.6)*.14;return a.partners[u]=n.day,h?(a.rep[u]=Math.min(10,a.rep[u]+1),s(r.rivals[u]+" \xB7 4 gecelik y\xF6nlendirme anla\u015Fmas\u0131",f)):(a.partners[u]=0,a.declined[u]=n.day,s(r.rivals[u]+" kar\u015F\u0131 teklifi reddetti. Yar\u0131n tekrar g\xF6r\xFC\u015F."))}if(e===8&&t==="source")return n.cash<18e3||a.supply&&n.day-a.supply<5?void 0:(a.supply=n.day,s("\xC7ar\u015F\u0131 \xB7 5 g\xFCnl\xFCk yerel tedarik",18e3));if(e<5||e>7)return;let o=e-5,l=a.plots[o],c=Fn[o];if(t==="bid"&&!l.paid){let u=Ss(n,o,r),f=u.bids[i];return l.bid===u.round||f>n.cash?void 0:(l.bid=u.round,f<=u.top.amount?s(c.name+" \xB7 "+r.rivals[u.top.id]+" \xF6nde. Yeni tur "+(u.end+1)+". g\xFCn."):(l.paid=f,s(c.name+" tapusunu ald\u0131n.",f)))}if(t==="build"&&l.paid&&!l.plan&&Un[i]){let u=Un[i];return n.cash<u.cost?void 0:(l.plan=i+1,l.open=n.day+u.wait,s(c.name+" \xB7 "+u.name+" in\u015Faat\u0131 ba\u015Flad\u0131.",u.cost))}if(t==="rate"&&l.plan&&l.open<=n.day&&i<=2)return l.price=i-1,s(c.name+" tarifesi g\xFCncellendi.")}var Cn={};Fx(Cn,{active:()=>Os,advance:()=>_l,agencies:()=>pr,amenities:()=>gr,base:()=>vr,book:()=>wt,borrow:()=>wd,branchIncome:()=>$p,branchProjects:()=>pl,branchQuote:()=>_n,branchState:()=>Qt,calendar:()=>ut,capacity:()=>Ns,categories:()=>vd,choose:()=>zs,cities:()=>Kp,clamp:()=>ft,cost:()=>yl,counter:()=>Md,current:()=>Lt,date:()=>xr,delegate:()=>Td,departments:()=>xl,eventFor:()=>Ea,events:()=>yd,experiences:()=>md,forecast:()=>Sd,free:()=>Ri,fresh:()=>Pi,gmFee:()=>Vs,goals:()=>Aa,host:()=>Ad,instalment:()=>Hs,inventory:()=>vl,invitation:()=>Ws,loan:()=>Fs,manage:()=>bd,market:()=>si,mission:()=>Ca,money:()=>de,note:()=>Vt,number:()=>_t,offers:()=>ka,packagePrice:()=>Us,pct:()=>Ct,properties:()=>qe,purchase:()=>Bs,quote:()=>Kt,rand:()=>rt,recommended:()=>yr,reviewBonus:()=>Gs,reward:()=>Ra,rivals:()=>Zt,sign:()=>_d,siteCost:()=>ml,staffing:()=>Zp,standings:()=>bl,styles:()=>Ds,sum:()=>mt,tier:()=>ki,validSave:()=>Ml,wages:()=>gl});var Gr=[[59,46,27,15],[-69,8,36,22],[4,-97,32,13],[-125,134,39,17],[139,-99,36,34],[202,77,33,26],[-205,-55,39,28],[42,202,57,32],[-35,141,16,6],[-85,-155,23,18]],ws=[0,96,"Marea iskelesi"],_p=[[0,30,"Kristal ge\xE7it"],[44,-16,"Mercan s\u0131\u011Fl\u0131\u011F\u0131"],[108,5,"\xC7am burnu"],[118,68,"\u0130ncir koyu"],[67,105,"Yelkenli a\xE7\u0131klar\u0131"]],Mp=[[-19,40,"Ak\u0131nt\u0131 burnu"],[-12,-30,"Kaptan bo\u011Faz\u0131"],[-69,-65,"G\xFCn bat\u0131m\u0131"],[-137,-28,"Fener adas\u0131"],[-137,47,"Yel de\u011Firmeni"],[-73,91,"Sakl\u0131 plaj"]],qn=[{name:"Turkuaz koy",hour:"11.00",desc:"Sakin deniz \xB7 \u0130lk d\xFCmen dersi",path:[..._p,ws],extra:[72,-61,"Yunus resifi"],pay:2100},{name:"Fener rotas\u0131",hour:"18.45",desc:"G\xFCn bat\u0131m\u0131 \xB7 Yandan ak\u0131nt\u0131",path:[...Mp,ws],extra:[-19,-68,"Yunus resifi"],pay:2850},{name:"Yakamoz",hour:"22.00",desc:"Gece seyri \xB7 \u0130ki adan\u0131n \xE7evresi",path:[..._p.slice(0,2),[1,-47,"Ay \u0131\u015F\u0131\u011F\u0131"],...Mp.slice(2),ws],extra:[88,-55,"Yunus resifi"],pay:3900}],ba=(n,e,t)=>Math.max(e,Math.min(t,n)),Ko=n=>Math.atan2(Math.sin(n),Math.cos(n)),Hi=n=>n.path[n.next],kf=n=>Ko(Math.atan2(Hi(n)[0]-n.x,n.z-Hi(n)[1])-n.yaw),Pf=n=>Math.hypot(Hi(n)[0]-n.x,Hi(n)[1]-n.z);function Vr(n){return n.sea||{day:0,trips:0,net:0,stamps:[0,0,0],best:[0,0,0],mods:[0,0,0],photos:0}}var $o=[["Tik g\xFCverte","Armchair",72e3,"\u0130ki yeni koltuk. Aktif yat\u0131n kapasitesi iki ki\u015Fi artar."],["\xC7ift motor","FastForward",94e3,"S\xFCrat modunda 18 yerine 23 m/sn."],["Panoramik kamera","Camera",68e3,"Ba\u015Far\u0131l\u0131 yunus foto\u011Fraf\u0131 ba\u015F\u0131na 8.000 \u20BA ek gelir."]];function bp(n,e,t){let i=Vr(n),r=$o[e]?.[2];return!r||n.over||n.cash<r||i.mods[e]?!1:(i.mods[e]=1,n.sea=i,t(n,"Yat \xB7 "+$o[e][0],-r),!0)}function Sp(n){let e=n.sea;if(e===void 0)return!0;let t=r=>Number.isSafeInteger(r)&&r>=0,i=r=>Array.isArray(r)&&r.length===3&&r.every(t);return!!e&&t(e.day)&&e.day<=n.day&&t(e.net)&&t(e.trips)&&e.trips<=e.day&&t(e.photos)&&e.photos<=e.trips&&i(e.stamps)&&e.stamps.reduce((r,a)=>r+a,0)===e.trips&&i(e.best)&&i(e.mods)&&e.mods.every(r=>r<=1)}function Nx(n,e){let t=Vr(n);return[0,1].includes(e)||e===2&&t.stamps[0]>0&&t.stamps[1]>0}function Ts(n,e,t){if(!Nx(n,e)||n.over)return;let i=Vr(n),r=Yo(n),a=r.capacity+2*i.mods[0],s=Math.min(a,Math.ceil(t.count*(t.m.rain?.15:.28)));return{index:e,yacht:r,pay:qn[e].pay+r.premium,day:n.day,path:qn[e].path.slice(),next:0,x:ws[0],z:ws[1],yaw:0,turn:0,speed:0,t:0,hits:0,cool:0,choice:"",photo:!1,phase:"ready",guests:s,practice:i.day===n.day||!s,mods:i.mods.slice(),assist:!0,manual:0,boost:8,trip:0}}function wp(n,e){n.phase!=="choice"||!["swim","photo"].includes(e)||(n.choice=e,e==="photo"&&n.path.splice(n.next,0,qn[n.index].extra),n.phase="sail")}function Tp(n,e,t){if(n.phase!=="sail")return;let i=ba(t,0,.25);for(;i>0&&n.phase==="sail";){let r=Math.min(.016666666666666666,i);i-=r,n.t+=r,n.cool=Math.max(0,n.cool-r);let a=ba(e.steer||0,-1,1),s=kf(n),o=n.assist&&!a,l=o?ba(s*1.7,-1,1):a,c=e.fast&&n.boost>0;n.boost=ba(n.boost+r*(c?-1:.18),0,8);let u=(e.brake?2.5:c?n.mods[1]?23:18:10)*(o?ba(1.3-Math.abs(s)*.67,.17,1):1);n.speed+=(u-n.speed)*(1-Math.exp(-r*2.4)),n.turn+=(l-n.turn)*(1-Math.exp(-r*6)),n.yaw=Ko(n.yaw+n.turn*r*(1.66-.03*n.speed));let f=n.index===1?1.1*Math.sin(n.t*.27+.9):0;n.x+=r*(Math.sin(n.yaw)*n.speed+f),n.z-=r*Math.cos(n.yaw)*n.speed,n.trip+=n.speed*r,o||(n.manual+=n.speed*r);for(let[h,p,x]of Gr){let y=n.x-h,m=n.z-p;if(Math.hypot(y,m)<x+3.2){let M=Math.atan2(y,-m);n.x=h+(x+3.4)*Math.sin(M),n.z=p-(x+3.4)*Math.cos(M),n.cool||(n.hits++,n.cool=2.4),n.speed=1.2;let A=Ko(n.yaw-M);n.yaw=Ko(M+ba(A,-1.37,1.37))}}if(Math.hypot(n.x,n.z)>216&&(n.x*=.981,n.z*=.981,n.yaw=Math.atan2(-n.x,n.z),n.speed=3),Pf(n)<11){let h=Hi(n);n.next++,n.boost=Math.min(8,n.boost+1),n.next===n.path.length?n.phase="done":n.next===2?n.phase="choice":h===qn[n.index].extra&&(n.phase="photo",n.focus=0)}}}var Sa=n=>Math.sin(n.focus*2.75-1.45);function Ap(n){n.phase==="photo"&&(n.photo=Math.abs(Sa(n))<.36,n.phase="sail")}var As=n=>[30,37,43][n.index]+(n.choice==="photo"?[5,2,9][n.index]:0);function Lf(n){let e=n.guests*n.pay,t=n.photo?14500+8e3*n.mods[2]:0,i=n.hits===0?4500:0,r=Math.min(e+i+t,n.hits*3500),a=n.trip>0&&n.manual>=n.trip*.75&&!n.hits?9e3:0,s=n.t<=As(n)&&!n.hits?5500:0,o=e+i+t+a+s-r,l=Math.max(-.07,.04+(n.choice==="swim"?.1:n.photo?.04:0)-n.hits*.035);return{base:e,souvenir:t,tip:i,damage:r,paid:o,rating:l,skipper:a,sprint:s}}function Ep(n,e,t){if(e.phase!=="done"||e.practice||n.over||n.day!==e.day||Vr(n).day===n.day)return!1;let i=Vr(n),r=e.index,a=Lf(e),s=Math.round(e.t*1e3);return i.day=n.day,i.trips++,i.stamps[r]++,i.net+=a.paid,e.photo&&i.photos++,i.best[r]=i.best[r]?Math.min(i.best[r],s):s,n.sea=i,t.book(n,"Mavi Rota \xB7 "+qn[r].name,a.paid),n.rating=t.clamp(n.rating+a.rating,4,10),t.note(n,e.guests+" misafirle "+qn[r].name+" turu \xB7 "+t.money(a.paid)),!0}var If=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];var Df=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Uf=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Ff=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Bf=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Nf=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];var Of=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];var zf=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];var Hf=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Vf=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];var Gf=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var Zo=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var Wf=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];var qf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var Xf=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var jo=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];var Jo=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];var Yf=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];var Kf=[["path",{d:"M20 6 9 17l-5-5"}]];var $f=[["path",{d:"m6 9 6 6 6-6"}]];var Zf=[["path",{d:"m9 18 6-6-6-6"}]];var jf=[["path",{d:"m18 15-6-6-6 6"}]];var Jf=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];var Es=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var Qf=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var eu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var tu=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var nu=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var iu=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var ru=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var au=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"}],["path",{d:"M20 16a8 8 0 1 0-16 0"}],["path",{d:"M12 4v4"}],["path",{d:"M10 4h4"}]];var su=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1"}],["path",{d:"M17 14v7"}],["path",{d:"M7 14v7"}],["path",{d:"M17 3v3"}],["path",{d:"M7 3v3"}],["path",{d:"M10 14 2.3 6.3"}],["path",{d:"m14 6 7.7 7.7"}],["path",{d:"m8 6 8 8"}]];var ou=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Qo=[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"}],["circle",{cx:"18",cy:"16",r:"3"}],["circle",{cx:"6",cy:"19",r:"3"}]];var lu=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var cu=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var fu=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var uu=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];var el=[["path",{d:"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{d:"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{d:"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{d:"M8 18h1"}]];var du=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var hu=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var pu=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var mu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];var xu=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var gu=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var yu=[["circle",{cx:"6",cy:"15",r:"4"}],["circle",{cx:"18",cy:"15",r:"4"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"}]];var vu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var _u=[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 16 6 6"}],["circle",{cx:"16",cy:"9",r:"2.9"}],["circle",{cx:"6",cy:"5",r:"3"}]];var Mu=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"}],["path",{d:"m21 3 1 11h-2"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"}],["path",{d:"M3 4h8"}]];var bu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var Su=[["path",{d:"M10 22v-6.57"}],["path",{d:"M12 11h.01"}],["path",{d:"M12 7h.01"}],["path",{d:"M14 15.43V22"}],["path",{d:"M15 16a5 5 0 0 0-6 0"}],["path",{d:"M16 11h.01"}],["path",{d:"M16 7h.01"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 7h.01"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var wu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var Tu=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];var Au=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var tl=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Eu=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];var Cu=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var Ru=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var ku=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Pu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Lu=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var Iu=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];var Du=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var Uu=[["path",{d:"M5 12h14"}]];var Fu=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Bu=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var Nu=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var nl=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var Ou=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var zu=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]];var Hu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];var Vu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var il=[["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6"}],["path",{d:"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6"}],["path",{d:"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5"}],["circle",{cx:"16",cy:"4",r:"1",fill:"currentColor"}]];var Gu=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var Wu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var qu=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Xu=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var Yu=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var Ku=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var $u=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];var Zu=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var ju=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Ju=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];var Qu=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var ed=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];var td=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var nd=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var id=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var Cs=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];var rd=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var Rs=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];var rl=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var ad=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var al=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];var sd=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var od=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var ld=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var sl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var cd=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var fd=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Cp={CarFront:Xf,Settings:ju,ChevronUp:jf,ChevronDown:$f,ChevronRight:Zf,ChevronsRight:Jf,Wallet:ld,BedDouble:Of,Star:ed,Plus:qu,Minus:Uu,Expand:lu,Sun:td,Moon:Fu,CloudRain:tu,Volume2:sd,VolumeX:od,MapPin:Ru,Menu:Lu,Users:ad,Globe:vu,Utensils:al,Waves:sl,Gift:gu,Heart:bu,Sailboat:$u,Camera:qf,Clock:eu,MessageCircle:Iu,Coffee:nu,ConciergeBell:au,Anchor:If,Leaf:Cu,Music:Qo,Landmark:Au,SlidersHorizontal:Qu,Bell:zf,ChartNoAxesCombined:Yf,Map:ku,HandCoins:_u,Wrench:cd,FileSignature:el,TrendingUp:rd,Building2:Zo,BriefcaseBusiness:Gf,CircleHelp:Es,ChartPie:Jo,KeyRound:Tu,Footprints:pu,Hotel:Su,Pause:Vu,Play:Wu,FastForward:uu,Award:Nf,Flag:du,Boxes:Vf,Eye:fu,EyeOff:cu,Move3d:nl,Fullscreen:mu,Maximize:Pu,Minimize:Du,X:fd,Check:Kf,CalendarDays:Wf,ArrowRight:Ff,RotateCcw:Ku,RefreshCw:Yu,Save:Zu,TriangleAlert:Rs,ArrowUpRight:Bf,PanelTop:Hu,NotebookText:zu,Download:ou,Info:wu,Sunset:nd,Armchair:Df,Compass:ru,MousePointer2:Bu,Target:id,BookOpen:Hf,Handshake:Mu,Construction:su,LayoutGrid:Eu,ChartColumn:jo,ShieldCheck:Ju,Gem:xu,Layers:tl,Receipt:Xu,Coins:iu,ClipboardList:Qf,Accessibility:il,Navigation:Ou,Focus:hu,ArrowLeft:Uf,Glasses:yu,UserRound:rl,Mouse:Nu,Plane:Gu,PalmTree:Cs,Umbrella:Cs},Me=(n,e=20)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(Cp[n]||Cp.Info).map(([t,i])=>"<"+t+" "+Object.entries(i).filter(([r])=>r!=="key").map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")+"</svg>";var{round:Ci,floor:ks,min:wa,max:Rp}=Math,ud=[["Sadakat kul\xFCb\xFC","Her kademede komisyonsuz sat\u0131\u015F pay\u0131 4 puan artar.","Heart"],["Sat\u0131n alma","Her kademede oda ve servis gideri %4 azal\u0131r.","Receipt"],["Otel akademisi","Her kademede g\xFCnl\xFCk hizmet puan\u0131 0,12 artar.","Users"],["B\xF6lge ofisi","Her kademede \u015Fubelerin sabit gideri %5 azal\u0131r.","Building2"]],Ps=(n,e)=>n.season?.skills[e]||0;function mi(n){return n.season??(n.season={origin:n.day,skills:[0,0,0,0],stars:0,league:0,history:[],points:[0,0,0,0,0],plan:{},trust:[0,0,0,0,0,0],wins:0,loyal:0,guest:[],results:[],bids:[],delivery:0})}function Pp(n,e){let t=mi(n);return!ud[e]||t.skills[e]>=3||t.stars<1+t.skills[e]?!1:(t.stars-=1+t.skills[e]++,!0)}var Vi=n=>n.day-(n.season?.origin??n.day),ol=n=>1+ks(Vi(n)/28),Xn=n=>1+Vi(n)%28,dr=["Koy","Marina","Ege","Akdeniz","D\xFCnya"],ll=["Dolu odalar","Gelir ustal\u0131\u011F\u0131","Kusursuz hizmet","B\xFCy\xFCk final"],dd=[[55,25,20],[20,60,20],[20,20,60],[33,34,33]],cl=n=>ks((Xn(n)-1)/7);function Ls(n,e){let t=[e.occ,ft(e.revpar/(5900*e.m.index),0,1),ft((e.satisfaction-6)/4,0,1)];return Ci(mt(t.map((i,r)=>i*dd[cl(n)][r])))}function hd(n){return(n.season?.points||[0,0,0,0,0]).map((e,t)=>({i:t,points:e,name:t===4?"Marea":Zt[t]})).sort((e,t)=>t.points-e.points||t.i-e.i)}function Lp(n,e){let t=mi(n),i=[],r=o=>{Vt(n,o),i.push(o)};n.work?.due===n.day+1&&r(qe[n.work.id].name+" yar\u0131n teslim edilebilir.");let a=Ls(n,e);t.points[4]+=a;for(let o=0;o<4;o++){let l=66+3.8*t.league+2*o+(o===cl(n)?6:0),c=Object.values(n.owners).filter(u=>u===o).length;t.points[o]+=wa(100,Ci(l+wa(3,c/3)+16*(rt(n.day,o+830)-.5)))}delete t.plan[n.day];for(let o of n.contracts){if(o.left!==1||o.start>n.day)continue;let l=pr.indexOf(o.agent);if(o.start){let c=e.satisfaction>=o.minRating;t.trust[l]=ft(t.trust[l]+(c?2:-2),0,10),c?(t.delivery++,t.stars++):wt(n,o.agent+" \xB7 kalite kesintisi",-Ci(o.amount*.12)),r(o.agent+" \xB7 "+(c?"Grup s\xF6z\xFCn\xFC tuttun. +1 y\u0131ld\u0131z":"Hizmet hedefi ka\xE7t\u0131. Kesinti "+de(Ci(o.amount*.12))))}else t.trust[l]=wa(10,t.trust[l]+1)}let s=pn(n);if(s.stage===2){let o=Is(n),l=o>=5;l&&(t.stars++,t.loyal++,wt(n,s.name+" \xB7 etkinlik primi",42e3)),t.guest.some(c=>c>=0)&&(n.rating=ft(n.rating+(l?.12:-.06),4,10),r(s.name+" \xB7 "+(l?s.end+" +42.000 \u20BA ve 1 y\u0131ld\u0131z.":"\u201CBelki bir dahaki sefere.\u201D Puan \u22120,06.")),t.results.unshift({id:s.id,day:n.day,total:o}),t.results.length=wa(16,t.results.length)),t.guest=[]}else t.guest.length<=s.stage&&t.guest.push(-1);if(zx(n,r),Xn(n)===28){let o=hd(n).findIndex(u=>u.i===4)+1,l=[25e4,13e4,65e3,0,0][o-1]*(1+t.league),c=[4,3,2,1,1][o-1];l&&wt(n,"K\u0131y\u0131 Ligi \xF6d\xFCl\xFC",l),t.stars+=c,t.history.unshift({season:ol(n),league:t.league,points:t.points[4],rank:o,reward:l}),t.history.length=wa(24,t.history.length),t.league=ft(t.league+(o<=2?1:o===5?-1:0),0,4),r("K\u0131y\u0131 Ligi \xB7 "+o+". s\u0131ra, "+c+" y\u0131ld\u0131z ve "+de(l)+". Yeni lig \xB7 "+dr[t.league]),t.points.fill(0)}for(let o of[...n.owned])n.portfolio[o].until===n.day&&(n.owned.splice(n.owned.indexOf(o),1),delete n.portfolio[o],n.selected===o&&(n.selected=-1),r(qe[o].name+" \xB7 kira bitti, otel sahibine d\xF6nd\xFC."));return{pts:a,news:i}}var hr=n=>n.owned.filter(e=>!n.portfolio?.[e]?.until);function Gi(n){let e=qe[n],t=Ci(e.price*.075),i=Ci(e.price*.005);return{entry:t,rent:i,buyout:e.price-t}}function Ip(n,e){if(n.work?.id===e||n.over||!qe[e]||n.owned.includes(e)||n.owners[e]!=null)return!1;let{entry:t}=Gi(e);return n.cash<t?!1:(n.portfolio??(n.portfolio={}),n.portfolio[e]={...Qt(n,e),open:n.day,paid:t,until:n.day+27},n.owned.push(e),n.selected=e,wt(n,qe[e].name+" \xB7 kira giri\u015Fi",-t),Vt(n,qe[e].name+" 28 gece kiraland\u0131."),!0)}function Dp(n,e){if(!n.portfolio?.[e]?.until||n.over)return!1;let{buyout:t}=Gi(e);return n.cash<t?!1:(wt(n,qe[e].name+" \xB7 tapu",-t),n.portfolio[e].paid+=t,delete n.portfolio[e].until,Vt(n,qe[e].name+" art\u0131k senin."),!0)}var kp=[["Yelken tak\u0131m\u0131",8,4,4,8.1],["Berlin k\xFClt\xFCr turu",11,5,6,8.5],["Tasar\u0131m bienali",6,3,5,9],["\u0130skandinav y\xFCr\xFCy\xFC\u015F grubu",13,6,7,8.3],["\u0130skele d\xFC\u011F\xFCn\xFC",9,3,4,9.2],["T\u0131p kongresi",12,4,6,8.7],["Gastronomi rotas\u0131",7,5,5,8.6],["K\u0131\u015F kamp\u0131",15,7,7,8]];function Wr(n,e=0,t=30){let i=ks(Vi(n)/4),r=n.day-Vi(n)%4,a=i%6,[s,o,l,c,u]=kp[i%kp.length],f=r+c,h=n.season?.trust[a]||0,p=(i+2)%4,x=Ci(mt(Array.from({length:l},(A,b)=>si(n,f+b).index))*4600/l*.86/50)*50,y=Ci(x*(.91+rt(r,990)*.18)/50)*50,m=Ci(x*(1+e/100)/50)*50,d=y*(1+(n.rating-8.5)*.04+.012*h-(t-30)*.0016),M=o*l*m;return{key:i,title:s,q:o,n:l,start:f,agent:pr[a],k:a,trust:h,minRating:u,anchor:x,rival:p,competitor:y,net:m,amount:M,advance:ks(m*o*t/100)*l,won:m<=d,days:4-Vi(n)%4,available:Ri(n,l,f),result:n.season?.bids.find(A=>A.key===i)}}function Up(n,e,t){if(n.over||![-15,-10,-5,0,5,10,15].includes(e)||![0,30,60].includes(t))return!1;let i=Wr(n,e,t);if(i.result||i.available<i.q)return!1;let r=mi(n),{key:a,net:s,competitor:o,won:l,rival:c,agent:u,n:f,q:h,amount:p,advance:x,start:y,minRating:m,title:d}=i;return r.bids.unshift({key:a,net:s,competitor:o,won:l,rival:c,title:d,day:n.day}),r.bids.length=wa(16,r.bids.length),l&&(r.wins++,n.signed++,n.contracts.push({agent:u,q:h,n:f,net:s,advance:x,amount:p,left:f,start:y,minRating:m}),x&&wt(n,d+" \xB7 \xF6n \xF6deme",x)),Vt(n,d+" ihalesini "+(l?"Marea":Zt[c])+" kazand\u0131."),!0}function Fp(n,e,t){if(n.over||!Number.isInteger(e)||e<n.day||e>=n.day+14||![-20,-10,0,10,20,30].includes(t))return!1;let i=mi(n);return t===0?delete i.plan[e]:i.plan[e]=t,!0}var Wi=(n,e)=>n.season?.plan[e]||0,Bp=(n,e,t)=>t.map(i=>Ci(i*(100+Wi(n,e))/100)),Ta=[["Defne & Can","Kay\u0131p kaset","\u201CGelecek y\u0131l ayn\u0131 masada bulu\u015Fal\u0131m.\u201D",[1,"Babamla \xE7ekilmi\u015F son tatil videomuz bu kasette. D\xFC\u011F\xFCn provas\u0131nda oynatabilir miyiz?","Eski kameray\u0131 tamire yolla",-6800,2,"Foto\u011Fraflarla slayt haz\u0131rla",-900,1],[8,"Tamirci g\xF6r\xFCnt\xFCy\xFC kurtard\u0131 ama ses bozuk. Babam\u0131n sesini duymay\u0131 \xE7ok isterdim.","Foto\u011Fraflardan birinde babam ud \xE7al\u0131yor. Bir m\xFCzisyen bulabilir miyiz?","Ses st\xFCdyosunu ara",-8900,2,"Oteldeki piyanisti \xE7a\u011F\u0131r",-2100,1],[5,"\u0130skeledeki son dans\u0131 yaln\u0131z yapabilir miyiz?","\u0130skeleye iki sandalye koy",-700,2,"D\xFC\u011F\xFCn \xE7ekimini markaya sat",18500,-1]],["Cem Arda","R\xFCzg\xE2r\u0131 beklerken","\u201CEkibin gelecek kamp\u0131n\u0131 buraya ta\u015F\u0131yorum.\u201D",[5,"Yar\u0131\u015Fa \xFC\xE7 g\xFCn kald\u0131. Yedek yelken g\xFCmr\xFCkte. Bize kimin yard\u0131m edebilece\u011Fini biliyor musun?","Marinadan yelken kirala",-9600,2,"Deniz kul\xFCb\xFCne mesaj b\u0131rak",0,1],[3,"Yelken haz\u0131r. Yar\u0131n ilk \u0131\u015F\u0131kta denize \xE7\u0131kaca\u011F\u0131z, \u015Fef o saatte burada olur mu?","Kul\xFCp bir tekne bulmu\u015F ama kaptan sabah alt\u0131da kalk\u0131yor. Kahvalt\u0131 ne olacak?","Sandvi\xE7leri gece haz\u0131rla",-1800,2,"B\xFCfeyi a\xE7mak i\xE7in mesai yaz",-6200,1],[7,"D\xFCmeni tutan arkada\u015F\u0131m\u0131z\u0131n omzu yoruldu. Bug\xFCn bir saat bo\u015Flu\u011Funuz var m\u0131?","Masaj\u0131 ikram et",-2600,2,"Ekibe paket sat",8500,0]],["Selin Koral","Mavi saat","\u201CKapa\u011Fa sizin oteli koyuyoruz.\u201D",[12,"Derginin son say\u0131s\u0131na g\xFCn do\u011Fumunu \xE7ekiyorum. Balkondaki mobilyalar\u0131 kald\u0131rabilir miyiz?","Dekor ekibi \xE7a\u011F\u0131r",-4200,2,"Di\u011Fer balkonu g\xF6ster",0,1],[4,"A\xE7\u0131 g\xFCzel ama camda beyaz nevresim yans\u0131yor.","Di\u011Fer balkon yan cephede. Odan\u0131n i\xE7inden deneyebilir miyiz?","Koyu fon kur",-2400,2,"D\xFCzenleme hizmeti sat",6300,0],[2,"Son karede suyun hi\xE7 k\u0131p\u0131rdamamas\u0131 gerek. Havuzun a\xE7\u0131l\u0131\u015F\u0131n\u0131 bekleyeyim mi?","\u015Eafakta kap\u0131y\u0131 a\xE7",-1100,2,"Havuzu \xF6\u011Flene kadar kirala",19e3,1]],["Ege Aksoy","K\u0131rk y\u0131ll\u0131k tarif","\u201C\u015Eefinizle ortak bir men\xFC \xE7\u0131kar\u0131yoruz.\u201D",[3,"Anneannem bu koyda kabak \xE7i\xE7e\u011Fi toplard\u0131. O tad\u0131 ar\u0131yorum.","Sabah pazar\u0131na ara\xE7 yolla",-3100,2,"Tad\u0131m men\xFCs\xFCn\xFC \xF6ner",5400,0],[8,"Pazarc\u0131 aile tarifinin eski bir dergide oldu\u011Funu s\xF6yledi.","Men\xFCdeki dolma \xE7ok farkl\u0131. Eski bir tarif kitab\u0131 var m\u0131?","Yerel ar\u015Fivleri tara",-4300,2,"\u015Eefin defterini getir",0,1],[3,"Bunu herkes tats\u0131n istiyorum. Bu ak\u015Fam bir masa kurabilir miyiz?","Kom\u015Fular\u0131 davet et",-7600,2,"Biletli at\xF6lye a\xE7",12e3,1]],["Duru Tan","Sessiz kat","\u201CRoman\u0131n son sat\u0131r\u0131nda bu koy var.\u201D",[8,"Edit\xF6re \xFC\xE7 g\xFCn sonra teslimim var. Sadece sessiz bir masa istiyorum.","Salonda k\xF6\u015Fe ay\u0131r",-800,2,"\xD6zel ofis kirala",3800,1],[11,"Salondaki masada bitirdim. Yaz\u0131c\u0131 m\xFCrekkebi bitti.","Ofisin interneti kesildi. Metni k\xE2\u011F\u0131da basabilir miyiz?","K\u0131rtasiyeye kurye g\xF6nder",-1900,2,"Yar\u0131n sabaha s\u0131ra ver",0,0],[12,"Final konusunda karars\u0131z\u0131m. \u0130lk okurum olur musun?","Vardiya sonras\u0131 oku",-3e3,2,"Edit\xF6rle g\xF6r\xFC\u015Fme sat",9800,0]],["Nil & Ada","\u0130lk kula\xE7","\u201CYazlar\u0131 art\u0131k buraday\u0131z.\u201D",[2,"K\u0131z\u0131m suya al\u0131\u015Fmaya \xE7al\u0131\u015F\u0131yor. Kalabal\u0131kta \xE7ok \xE7ekiniyor.","Havuz a\xE7\u0131lmadan ders ayarla",-3200,2,"Grup kursu \xF6ner",2600,0],[5,"Art\u0131k denizi de g\xF6rmek istiyor. Koyda bal\u0131k var m\u0131?","Kalabal\u0131\u011F\u0131 sevmedi. \u0130skeleden denizi seyredebilir miyiz?","Cam tabanl\u0131 tekne ayarla",-8200,2,"D\xFCrb\xFCn getir",-400,1],[4,"Bug\xFCn\xFC unutmamak i\xE7in odada k\xFC\xE7\xFCk bir s\xFCrpriz haz\u0131rlayabilir miyiz?","\u0130lk kula\xE7 madalyas\u0131 yapt\u0131r",-1200,2,"Hat\u0131ra alb\xFCm\xFC sat",4100,1]],["Mert Ekin","Son vapur","\u201CTurnenin kapan\u0131\u015F konseri sizin.\u201D",[1,"\xC7ellom vapurda kalm\u0131\u015F. Yar\u0131n \xF6zel bir prova yapmam gerekiyor.","Kaptana ula\u015F",-500,2,"Kiral\u0131k enstr\xFCman \xF6ner",5100,0],[13,"Kaptan buldu. \xC7ello bu gece limana inecek.","Kiral\u0131k \xE7ello yar\u0131n gelecek, hi\xE7 zaman\u0131m kalmayacak.","\xD6zel prova salonu a\xE7",-3900,2,"Salona sabah rezervasyonu yap",0,1],[5,"Kaptana te\u015Fekk\xFCr etmek i\xE7in iskelede \xE7almak istiyorum.","K\xFC\xE7\xFCk bir dinleti kur",-5600,2,"Sponsorlu sahne teklif et",17400,0]],["Lara Deniz","Mercan defteri","\u201CK\u0131y\u0131 izleme istasyonumuz burada olacak.\u201D",[5,"Koydaki deniz \xE7ay\u0131rlar\u0131n\u0131 harital\u0131yorum. K\u0131y\u0131ya zarar vermeden nas\u0131l a\xE7\u0131l\u0131r\u0131z?","Kano ver",-700,2,"B\xFCy\xFCk tekne kirala",8700,0],[9,"K\xFCrek \xE7ekmek beni yordu. Biraz dinlenebilir miyim?","Dalgalar y\xFCz\xFCnden \xE7al\u0131\u015Famad\u0131m. Sessiz bir yer var m\u0131?","Sessiz seans ay\u0131r",-2400,2,"Bekleme salonunu g\xF6ster",0,1],[8,"Yerel \xE7ocuklara su alt\u0131 foto\u011Fraflar\u0131mla bir sunum yapmak istiyorum.","Mahalle okuluna servis g\xF6nder",-7200,2,"\xDCcretli sergi a\xE7",11400,1]]];function pn(n){let e=ks(Vi(n)/3)%Ta.length,t=Vi(n)%3,[i,r,a,...s]=Ta[e],o=n.season?.guest||[],[l,c,...u]=s[t];if(t===1){let f=u.shift();c=o[0]>=0&&o[0]%2===0?c:f}return{id:e,name:i,title:r,end:a,stage:t,spot:l,text:c,done:o.length>t,choices:[u.slice(0,3),u.slice(3)]}}function Is(n){return mt((n.season?.guest||[]).map((e,t)=>e<0?0:Ta[pn(n).id][3+t].at(e%2?-1:-4)+(e>=2?1:0)))}function fl(n,e,t=-1){let i=pn(n);if(n.over||i.done||![0,1].includes(e))return!1;let[r,a]=i.choices[e];return a<0&&n.cash+a<0?!1:(mi(n).guest.push(e+(t===i.spot&&Lt(n)===-1?2:0)),wt(n,i.name+" \xB7 "+r,a),Vt(n,i.title+" \xB7 "+r),!0)}function Np(n){let e=n.season,t=(a,s,o)=>Number.isInteger(a)&&a>=s&&a<=o,i=(a,s,o)=>Array.isArray(a)&&a.length<=s&&a.every(o),r=(a,s,o,l)=>i(a,s,c=>t(c,o,l))&&a.length===s;return!n.owned.every(a=>{let s=n.portfolio?.[a];return s?.until===void 0||t(s.until,n.day,n.day+27)&&s.until===s.open+27})||!n.contracts.every(a=>a.start===void 0||t(a.start,1,n.day+7)&&t(a.amount,1,1e9)&&a.amount===a.q*a.net*a.n&&t(a.n,1,7)&&a.left===a.n-Rp(0,n.day-a.start)&&a.minRating>=8&&a.minRating<=10&&Number.isFinite(a.minRating))?!1:e===void 0?!0:e?.licenses!==void 0&&(!e.licenses||typeof e.licenses!="object"||Array.isArray(e.licenses)||!Object.entries(e.licenses).every(([a,s])=>["0","1","2"].includes(a)&&s&&t(s.begin,Rp(1,n.day-27),n.day)&&t(s.ok,0,(n.day-s.begin)%7)))?!1:!!e&&t(e.origin,1,n.day)&&r(e.skills,4,0,3)&&r(e.trust,6,0,10)&&r(e.points,5,0,2800)&&t(e.league,0,4)&&[e.stars,e.wins,e.delivery,e.loyal].every(a=>t(a,0,1e7))&&i(e.guest,3,a=>t(a,-1,3))&&[Vi(n)%3,Vi(n)%3+1].includes(e.guest.length)&&e.plan&&typeof e.plan=="object"&&!Array.isArray(e.plan)&&Object.entries(e.plan).every(([a,s])=>t(+a,n.day,n.day+13)&&[-20,-10,10,20,30].includes(s))&&i(e.history,24,a=>a&&t(a.league,0,4)&&t(a.rank,1,5)&&[a.season,a.points,a.reward].every(Number.isFinite))&&i(e.bids,16,a=>a&&Number.isInteger(a.key)&&t(a.rival,0,3)&&typeof a.title=="string"&&[a.net,a.competitor,a.day].every(Number.isFinite)&&typeof a.won=="boolean")&&i(e.results,16,a=>a&&t(a.id,0,Ta.length-1)&&t(a.day,1,n.day)&&t(a.total,-3,9))}var ur=[["Sak\u0131z","Limandaki han","Klasik",2,8.5,0,32e4,26e3],["Kotor","K\xF6rfez oteli","Koleksiyon",4,8.9,1,74e4,59e3],["Taormina","Kayal\u0131k saray","\u0130mza",7,9.2,2,136e4,114e3]];function ul(n){let e=hr(n);return(n.rating+mt(e.map(t=>Qt(n,t).rating)))/(e.length+1)}function pd(n,e){let t=ur[e];return!!t&&hr(n).length>=t[3]&&ul(n)>=t[4]&&(n.season?.league||0)>=t[5]}function Op(n,e){if(n.over||!pd(n,e)||n.season?.licenses?.[e]||n.cash<ur[e][6])return!1;let t=mi(n);return t.licenses??(t.licenses={}),t.licenses[e]={begin:n.day,ok:0},wt(n,ur[e][0]+" \xB7 marka kurulumu",-ur[e][6]),Vt(n,ur[e][0]+" ile 28 g\xFCnl\xFCk isim hakk\u0131 s\xF6zle\u015Fmesi."),!0}function zx(n,e){let t=mi(n);for(let i of Object.keys(t.licenses||{})){let r=ur[i],a=t.licenses[i],s=n.day-a.begin+1;if(ul(n)>=r[4]&&a.ok++,s%7===0){let o=a.ok>=5,l=o?7*r[7]:0;o?wt(n,r[0]+" \xB7 isim hakk\u0131",l):n.rating=ft(n.rating-.12,4,10),e(r[0]+" denetimi \xB7 "+a.ok+"/7 g\xFCn. "+(o?"\u0130sim hakk\u0131 +"+de(l):"\xD6deme yok, ana otel puan\u0131 \u22120,12.")+(s===28?" S\xF6zle\u015Fme bitti.":"")),a.ok=0,s===28&&delete t.licenses[i]}}}var Hx=n=>"assets/coast/"+n%10+".webp";function mr(n){let e=ki(n);return`<span class="facade"><i style="background-image:url('${Hx(n)}');background-position:${e%2?99.5:.5}% ${e>=2?99.5:.5}%"></i></span>`}var zp=["Marinadan kalkan guletlerle sakin koylara yelken a\xE7\u0131l\u0131yor.","Badem a\u011Fa\xE7lar\u0131n\u0131n alt\u0131nda yerel \xFCreticilerle tad\u0131m sofralar\u0131 kuruluyor.","R\xFCzg\xE2rl\u0131 koyda ilk kez s\xF6rf yapacak misafirlere ders veriliyor.","Dal\u0131\u015F ekibi k\xFC\xE7\xFCk gruplar\u0131 sabah teknesiyle a\xE7\u0131k denize \xE7\u0131kar\u0131yor.","Misafirler lag\xFCn\xFCn sakin sular\u0131nda rehberli bir geziye kat\u0131l\u0131yor.","Plajda \xF6zel servisli g\xF6lgelikler g\xFCnl\xFCk rezerve ediliyor.","G\xFCn bat\u0131m\u0131n\u0131n ard\u0131ndan terasta akustik konser ba\u015Fl\u0131yor.","Sabah y\xFCr\xFCy\xFC\u015F\xFC \xE7am orman\u0131ndan ge\xE7ip tenha bir koyda bitiyor.","Zeytinya\u011F\u0131 tad\u0131m\u0131nda misafirlere yerel \xFCreticiler e\u015Flik ediyor.","Rehberler g\xFCn\xFCn ilk \u0131\u015F\u0131\u011F\u0131yla kanyon rotas\u0131na \xE7\u0131k\u0131yor."],hl=[["site","Hotel","Otelim"],["priceDesk","TrendingUp","Fiyatlar"],["local","Compass","Deneyim"],["serviceDesk","Users","Hizmet"],["works","Building2","Yat\u0131r\u0131m"],["siteCash","ChartColumn","Finans"],["chain","Globe","Zincir"]];function Hp(n){let{btn:e,action:t,box:i,section:r,line:a,tiles:s,tile:o,bar:l,p:c,positive:u,cash:f,signed:h}=n,p=-1,x=0,y=(v,k)=>{v==="class"&&(p=k),v==="sort"&&(x=k),v==="reset"&&(p=-1)},m=v=>`<div class="buttons">${v.join("")}</div>`;function d(v,k){let L=qe[v];return`<div class="handover">${Me("KeyRound",40)}<small>${k?"28 GECE K\u0130RALANDI":"DEV\u0130R TAMAMLANDI"}</small><h2>${L.name}</h2><p>${L.rooms} oda art\u0131k senin y\xF6netiminde.</p></div>`}function M(v,k,L){let E=qe[k];return`<div class="overline">${Me("MapPin",15)} ${Ds[ki(k)].toLocaleUpperCase("tr")} &nbsp; / &nbsp; ${E.rooms} ODA</div><h2>${E.name}</h2>
   <div class="heroInfo"><span>${L.sold} oda dolu</span> <i></i> ${e("open:siteCash",h(L.profit)+" bug\xFCn "+Me("ArrowUpRight",14))}</div>
   <div class="heroActions">${e("open:site",Me("SlidersHorizontal",17)+" Oteli y\xF6net","glass")}${e("switch:-1",Me("ArrowLeft",16)+" Bodrum\u2019a d\xF6n","glass")}</div>`}function A(v,k){let L=Lt(v),E=qe.filter(S=>k===1?v.owned.includes(S.id):k===2?v.owners[S.id]!=null:!v.owned.includes(S.id)&&v.owners[S.id]==null);E=E.filter(S=>p<0||ki(S.id)===p);let _=si(v),g=Kt(v),T=E.map(S=>({...S,q:_n(v,S.id,v.day,_),cost:Us(v,S.id)}));T.sort((S,B)=>x===1?B.q.profit-S.q.profit:x===2?B.rooms-S.rooms:S.cost-B.cost);function R(S){let B=S.id,W=k===1,U=B===-1;return e(W?"switch:"+B:"property:"+B,`<div class="postcard">${U?'<span class="originalHotel"></span>':mr(B)}
    <small class="stamp">${Me(U?"Star":W?"KeyRound":v.owners[B]!=null?"Award":"BedDouble",14)}${U?"Ana otel":v.work?.id===B?"\u015Eantiyen":W?v.portfolio?.[B]?.until?"Kiral\u0131k":"Portf\xF6y\xFCm":Zt[v.owners[B]]||Ds[ki(B)]}</small>
    <div class="cardName"><h2>${S.name}</h2><span>${S.rooms} oda &nbsp; \xB7 &nbsp; ${Ct(S.q.occ)} doluluk</span></div></div>
    <div class="cardBase"><div><small>${W?"G\xFCnl\xFCk k\xE2r":"Devir bedeli"}</small><b>${W?h(S.q.profit):de(S.cost)}</b></div>
    <span>${W?L===B?"Aktif":"Ge\xE7":"\u0130ncele"} ${Me("ArrowRight",14)}</span></div>`,"propertyCard"+(B===L?" active":""))}return`<div class="shelf">
    <div class="shelfTop"><div><small>MAREA &nbsp; / &nbsp; COLLECTION</small>
    <h2>K\u0131y\u0131daki oteller</h2></div>
    ${e("open:rank",Me("Award",17)+" S\u0131ralama","rankLink")}</div>
    <div class="totals">${Me("Building2",16)} ${1+v.owned.length} otel <i></i>${g.rooms+mt(v.owned.map(S=>qe[S].rooms))} oda<i></i>${Me("Wallet",15)} ${f(v.cash)}</div>
    ${v.work?t("design:"+v.work.id,"\u015Eantiye \xB7 "+qe[v.work.id].name,"Construction","secondary"):""}
    <div class="options">${["Pazar","Otellerim","Rakipler"].map((S,B)=>e("tab:"+B,S+" "+[40-v.owned.length-Object.keys(v.owners).length,v.owned.length+1,Object.keys(v.owners).length][B],B===k?"on":"")).join("")}</div>
    <div class="filterRow">${["T\xFCm\xFC","Maison","Marina","Palace","Grand"].map((S,B)=>e("filter:class:"+(B-1),S,B-1===p?"on":"")).join("")}</div>
    <div class="sortRow"><small>${k===2?"Rakip devir pay\u0131 %35":k===1?"Y\xF6netmek i\xE7in bir otel se\xE7":"Sat\u0131n al veya 28 gece kirala"}</small>${e("filter:sort:"+(x+1)%3,["Fiyat \u2191","K\xE2r \u2193","Oda \u2193"][x])}</div>
    <div class="shelfCards">${k===1&&p===-1?R({id:-1,name:"Marea Bodrum",rooms:g.rooms,q:{...g,profit:g.profit-g.branch}}):""}${T.map(R).join("")}</div>
    ${!T.length&&!(k===1&&p===-1)?c("Bu se\xE7imde otel yok. Di\u011Fer gruplar\u0131 inceleyebilirsin."):""}</div>`}function b(v,k,L){let E=qe[k],_=_n(v,k),g=Qt(v,k),T=k%10,[R,S,B]=md[T],W=Us(v,k),U=`<div class="postcard cover">${mr(k)}<div class="cardName"><small>${Ds[ki(k)].toLocaleUpperCase("tr")} \xB7 ${_.rooms} ODA</small><h2>${E.name}</h2></div></div>`,K=s(o("Doluluk",Ct(_.occ)),o("Gecelik",de(_.rate)),o("G\xFCnl\xFCk k\xE2r",h(_.profit),u(_.profit))),Z=hl.slice(1,6).map(([ee,q,Y])=>e("open:"+ee,Me(q,18)+Y+Me("ChevronRight",15),"siteRow")).join(""),se=r(E.name,_t(_.rating,2)+" / 10")+K,oe=t("open:site","Otel \xF6zetine d\xF6n","ArrowLeft","secondary"),{entry:he,rent:ve,buyout:Te}=Gi(k),Ne=g.until?i(a("Kiral\u0131k \xB7 "+ut(g.until)+" son gece",de(ve)+" / g\xFCn")+c("Kira bitmeden sat\u0131n al\u0131rsan giri\u015F bedeli fiyattan d\xFC\u015Fer. Aksi halde yat\u0131r\u0131mlarla birlikte sahibine d\xF6ner.")+t("convert:"+k,"Tapuyu al \xB7 "+de(Te),"KeyRound","primary",v.cash<Te),"quest"):"",Ee=i(a("Oda cirosu",de(_.roomRevenue))+a("Ek hizmetler",de(_.extra))+a(S,de(_.tours))+a("Giderler",de(-_.costs+_.rent))+(_.rent?a("G\xFCnl\xFCk kira",de(-_.rent)):"")+"<hr>"+a("G\xFCnl\xFCk net",h(_.profit),u(_.profit)));if(L==="property")return v.work?.id===k?U+t("design:"+k,"Yenileme projesine d\xF6n","Construction"):U+K+(!v.work&&v.owners[k]==null?t("design:"+k,"Yenileyerek devral \xB7 Plan \xE7iz","Construction","secondary"):"")+m([t("inspect:"+k,"3B \xF6n izleme","Footprints","secondary"),t("open:chain","Pazara d\xF6n","ArrowLeft","secondary")])+i(a("Sat\u0131c\u0131",Zt[v.owners[k]]||"Ba\u011F\u0131ms\u0131z i\u015Fletme")+a("Devir bedeli",de(W))+a("Kalan b\xFCt\xE7e",de(v.cash-W),u(v.cash-W))+t("buy:buy:"+k,"Sat\u0131n al ve otele ge\xE7","KeyRound","primary",W>v.cash))+(v.owners[k]==null?i(r("28 gece kirala")+a("Giri\u015F bedeli",de(he))+a("G\xFCnl\xFCk kira",de(ve))+a("Bug\xFCn kira sonras\u0131",h(_.profit-ve),u(_.profit-ve))+a("28 gece tahmini",h(mt(Array.from({length:28},(ee,q)=>_n(v,k,v.day+q).profit-ve))-he))+c("Tahmine giri\u015F bedeli d\xE2hil. Bu bedeli 28 gece i\xE7inde tapu fiyat\u0131ndan d\xFC\u015Febilirsin. Sat\u0131n almazsan yapt\u0131\u011F\u0131n yat\u0131r\u0131mlar otelde kal\u0131r, giri\u015F bedeli iade edilmez.")+t("lease:"+k,"Kirala \xB7 "+de(he),"FileSignature","primary",v.cash<he),"quest"):"")+(W>v.cash?c("Bu tesisi devralmak i\xE7in "+de(W-v.cash)+" daha gerekiyor."):"")+r(R)+c(zp[T])+r("Bug\xFCnk\xFC tahmin")+Ee;if(L==="site")return U+K+Ne+t("open:season","Sezon merkezi","Award","secondary")+t("walk:1","Lobiden tura ba\u015Fla","Footprints","secondary")+r("\u015Eube y\xF6netimi",_t(_.rating,2)+" / 10")+Z+t("open:chain","Otellerim","Globe","secondary")+t("switch:-1","Marea Bodrum\u2019a d\xF6n","ArrowLeft","secondary");if(L==="priceDesk")return se+i(a("Piyasa \xF6nerisi",de(_.guide))+a("Dolu oda",_.sold+" / "+_.rooms)+l(_.occ*100)+r("Gecelik fiyat")+`<div class="priceControl">${e("manage:price:-1",Me("Minus",18),"icon",'aria-label="250 lira azalt"')}<h2>${de(_.rate)}</h2>${e("manage:price:1",Me("Plus",18),"icon",'aria-label="250 lira art\u0131r"')}</div>`+c(g.rate?"Bu \u015Fubede sabit fiyat kullan\u0131l\u0131yor.":"Fiyat piyasa ve puanla birlikte g\xFCncelleniyor.")+t("manage:auto:0","Otomatik fiyat","RefreshCw","secondary",!g.rate))+r("Yedi g\xFCnl\xFCk tahmin")+Array.from({length:7},(ee,q)=>{if(g.until<v.day+q)return"";let Y=_n(v,k,v.day+q);return a(ut(v.day+q)+" \xB7 "+Ct(Y.occ),h(Y.profit),u(Y.profit))}).join("")+oe;if(L==="serviceDesk")return se+r("Hizmet standard\u0131")+`<div class="options">${["Ekonomik","Klasik","\u0130mza"].map((ee,q)=>e("manage:service:"+q,ee,g.service===q?"on":"")).join("")}</div>`+c("Hizmet seviyesi maliyeti, talebi ve kapan\u0131\u015Fta misafir puan\u0131n\u0131 etkiler.")+i(a("Bug\xFCnk\xFC puan",_t(_.rating,2))+a("Beklenen hizmet puan\u0131",_t(_.target,2))+l(_.target*10))+Ee+oe;if(L==="local")return U+r(R)+c(zp[T])+i(a("G\xFCnl\xFCk organizasyon",de(200*Math.round(_.rooms*.7)))+a("Kat\u0131l\u0131mc\u0131",_.guests+" ki\u015Fi")+a("Kat\u0131l\u0131mc\u0131 ba\u015F\u0131na",de(820+30*T))+a("Beklenen ciro",de(_.tours))+t("manage:experience:0",S+(g.experience?" \xB7 Kapat":" \xB7 A\xE7"),B,g.experience?"secondary":"primary"))+K+oe;if(L==="works")return se+Ne+r("Kal\u0131c\u0131 yat\u0131r\u0131mlar",f(v.cash))+pl.map(([ee,q,Y],te)=>{let ie=g.projects[te],ge=ml(v,k,te);return i(a(Me(Y,18)+" "+ee,ie+" / 3")+l(ie*100/3)+c(q)+(ie===3?c("Tamamland\u0131"):t("manage:project:"+te,"Geli\u015Ftir \xB7 "+de(ge),"","secondary",ge>v.cash)))}).join("")+oe;if(L==="siteCash")return se+Ee+Ne+r("Yat\u0131r\u0131m\u0131n geri d\xF6n\xFC\u015F\xFC")+i(a("Takip edilen g\xFCn",g.nights)+a("Toplam yat\u0131r\u0131m",de(g.paid))+a("Birikmi\u015F k\xE2r",h(g.earned),u(g.earned))+(g.paid?a("Kar\u015F\u0131lanan pay",Ct(g.earned/g.paid))+l(100*g.earned/g.paid):c("Mali takip bu s\xFCr\xFCmde ba\u015Flad\u0131.")))+c("Net sonu\xE7 grup kasas\u0131na otomatik eklenir. Grup raporu t\xFCm tesislerin toplam\u0131n\u0131 g\xF6sterir.")+t("open:finance","Grup finans\u0131","ChartColumn","secondary")+oe}return{gallery:A,sitePanel:b,hud:M,init:y,welcome:d}}var xd=[["Bo\u015F","Plus"],["S\xFCit","BedDouble"],["Cabana","PalmTree"],["Enerji","Sun"],["Lobi","ConciergeBell"],["Havuz","Waves"]],gd=(n,e)=>n.work?.id===e;function Vp(n){let e=Array(12).fill(0);return e[n%4]=4,e[4+(n*3+1)%4]=5,e}function qr(n,e){let t=qe[n],i=[0,0,0],r=[],a=e.indexOf(4),s=e.indexOf(5),o=(h,p)=>Math.abs(h%4-p%4)+Math.abs(Math.floor(h/4)-Math.floor(p/4))===1,l=0;e.forEach((h,p)=>{if(!h||h>3)return;l++,(h===1?p>=8||o(p,a):h===2?o(p,s):p<4)&&i[h-1]<3&&(i[h-1]++,r.push(p))});let c=7+l*2+ki(n)*3,u=Math.round(t.price*.25),f=Math.round(t.price*(.64+.04*l));return{projects:i,good:r,size:l,days:c,deposit:u,total:f,balance:f-u}}function Gp(n,e){return qe[n]&&Array.isArray(e)&&e.length===12&&Vp(n).every((t,i)=>t?e[i]===t:[0,1,2,3].includes(e[i]))}function Wp(n){let e=n.work;if(e===void 0)return!0;if(!e||!Number.isInteger(e.id)||!Gp(e.id,e.grid)||n.owners[e.id]!=null||n.owned.includes(e.id))return!1;let t=qr(e.id,e.grid);return t.size>=4&&t.size<=6&&Number.isInteger(e.begin)&&e.begin>=1&&e.begin<=n.day&&e.due===e.begin+t.days}function Vx(n,e,t){if(n.work||n.over||n.owned.includes(e)||n.owners[e]!=null||!Gp(e,t))return!1;let i=qr(e,t);return i.size<4||i.size>6||i.deposit>n.cash?!1:(n.work={id:e,grid:[...t],begin:n.day,due:n.day+i.days},wt(n,qe[e].name+" \xB7 yenileme avans\u0131",-i.deposit),Vt(n,qe[e].name+" kapand\u0131. Yenileme "+ut(n.work.due)+" tarihinde bitecek."),!0)}function qp(n){if(!n.work||n.over||n.day<n.work.due)return!1;let{id:e,grid:t}=n.work,i=qr(e,t);return n.cash<i.balance?!1:(wt(n,qe[e].name+" \xB7 teslim",-i.balance),n.portfolio??(n.portfolio={}),n.portfolio[e]={...Qt(n,e),projects:i.projects,open:n.day,paid:i.total,blueprint:t},n.owned.push(e),n.selected=e,Vt(n,qe[e].name+" yenilendi ve hizmete girdi."),delete n.work,!0)}function Xp(n){return!n.work||n.over?!1:(Vt(n,qe[n.work.id].name+" projesinden vazge\xE7ildi. Avans iade edilmedi."),delete n.work,!0)}function Yp({btn:n,action:e,section:t,line:i,bar:r,box:a,p:s,signed:o}){let l,c,u,f=(x,y)=>{l=x.work?.id??y,c=x.work?.grid??Vp(l),u=1},h=(x,y)=>{if(!(x.work||c[y]>=4)){if(!c[y]&&qr(l,c).size>=6)return"En fazla 6 alan. Kald\u0131rmak i\xE7in se\xE7ili par\xE7aya tekrar dokun.";c[y]=c[y]===u?0:u}};function p(x){let y=qr(l,c),m=qe[l],d=x.work,M={...Qt(x,l),projects:y.projects},A=_n({...x,portfolio:{...x.portfolio,[l]:M}},l,Math.max(d?.due||x.day+y.days,x.day)),v='<div class="blueprint"><small>KUZEY &nbsp; / &nbsp; \xC7ATI</small><div>'+c.map((E,_)=>n("plot:"+_,Me(xd[E][1],21)+"<span>"+(E?xd[E][0]:String.fromCharCode(65+Math.floor(_/4))+(_%4+1))+"</span>",E>3?"fixed":y.good.includes(_)?"fits":E?"poor":"",E>3||d?"disabled":"")).join("")+"</div><small>G\xDCNEY &nbsp; / &nbsp; DEN\u0130Z</small></div>",k='<div class="options">'+xd.slice(1,4).map(([E,_],g)=>n("material:"+(g+1),Me(_,15)+E,u===g+1?"on":"")).join("")+"</div>",L=d?a(i(d.due>x.day?"\u015Eantiye \xB7 "+(d.due-x.day)+" g\xFCn kald\u0131":"Teslim haz\u0131r",ut(d.due))+r((x.day-d.begin)*100/y.days)+s("Avans \xF6dendi. Teslim alana kadar kalan \xF6deme bekler ve tesis gelir \xFCretmez.")):"";return'<div class="spread"><div>'+t(m.name,y.size+" / 6 alan")+(d?L:k)+v+(d?"":s("Par\xE7ay\u0131 se\xE7ip plana dokun. Ayn\u0131 par\xE7ayla tekrar dokunursan kald\u0131r\u0131rs\u0131n. Ye\u015Fil alanlar a\xE7\u0131l\u0131\u015Fta yat\u0131r\u0131m seviyesi kazand\u0131r\u0131r. Turuncu alanlar yaln\u0131zca maliyet getirir."))+i("S\xFCit \xB7 deniz hatt\u0131 veya lobi yan\u0131",y.projects[0]+" / 3")+i("Cabana \xB7 havuz yan\u0131",y.projects[1]+" / 3")+i("Enerji \xB7 kuzey hatt\u0131",y.projects[2]+" / 3")+s("Kom\u015Fulukta \xE7apraz say\u0131lmaz.")+'</div><div><div class="postcard cover">'+mr(l)+'<div class="cardName"><small>TESL\u0130M HEDEF\u0130 \xB7 '+m.rooms+" ODA</small><h2>"+m.name+"</h2></div></div>"+i("Do\u011Frudan sat\u0131n alma",de(m.price))+i("Proje maliyeti \xB7 "+y.days+" g\xFCn",de(y.total),"green")+i("\u0130lk \xF6deme",de(y.deposit))+i("Teslimde kalan",de(y.balance))+i("Ortak kasa",de(x.cash))+i("A\xE7\u0131l\u0131\u015F g\xFCn\xFC tahmini k\xE2r",o(A.profit))+(d?e("handover","Teslim al \xB7 "+de(y.balance),"KeyRound","primary",x.day<d.due||x.cash<y.balance)+e("open:season","Sezona d\xF6n","ArrowLeft","secondary")+e("open:cancelWork","Projeden vazge\xE7","X","secondary"):s("4\u20136 alan yerle\u015Ftir. Proje boyunca tesis kapal\u0131 kal\u0131r, rakipler alamaz. Tek seferde bir yenileme yapabilirsin. Vazge\xE7ersen avans yanar.")+e("construct","Ba\u015Flat \xB7 "+de(y.deposit),"Construction","primary",y.size<4||x.cash<y.deposit)+e("property:"+l,"Teklife d\xF6n","ArrowLeft","secondary"))+"</div></div>"}return{init:f,paint:h,select:x=>u=x,render:p,submit:x=>Vx(x,l,c)}}var ft=(n,e,t)=>Math.min(t,Math.max(e,n)),mt=n=>n.reduce((e,t)=>e+t,0),Dt=Math.round,de=n=>Dt(n).toLocaleString("tr-TR")+" \u20BA",Ct=n=>"%"+Dt(n*100),_t=(n,e=1)=>n.toFixed(e).replace(".",","),xr=n=>new Date(Date.UTC(2027,5,n)),ut=(n,e={day:"numeric",month:"long"})=>xr(n).toLocaleDateString("tr-TR",{...e,timeZone:"UTC"});function rt(n,e=0){let t=Math.imul(2654435761,n+1)^Math.imul(1597334677,e+9);return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}var vd=["Bah\xE7e Deluxe","Deniz Deluxe","Panorama S\xFCit"],vr=[4600,6800,10200],xl=["\xD6n b\xFCro","Kat hizmetleri","Mutfak & servis","Teknik servis"],gl=[1580,1360,1650,1850],gr=[["Sahil kanad\u0131","BedDouble",142e4,"Her katta 6 bah\xE7e, 3 deniz odas\u0131 ve 1 s\xFCit a\xE7ar.",3],["Ala\xE7at\u0131 mutfa\u011F\u0131","Utensils",335e3,"Konaklayan oda ba\u015F\u0131na 320 \u20BA ek sat\u0131\u015F ve daha y\xFCksek talep.",3],["Cabana kul\xFCb\xFC","Umbrella",48e4,"Havuzda \xF6zel alan a\xE7ar. G\xFCne\u015Fli g\xFCnlerde oda ba\u015F\u0131na 420 \u20BA ek sat\u0131\u015F.",3],["Ta\u015F spa","Waves",65e4,"Oda ba\u015F\u0131na 380 \u20BA ek sat\u0131\u015F, k\u0131\u015F aylar\u0131nda daha g\xFC\xE7l\xFC talep.",3],["Tasar\u0131m s\xFCitler","Gem",715e3,"T\xFCm oda s\u0131n\u0131flar\u0131n\u0131n piyasa de\u011Ferini %6 art\u0131r\u0131r.",4],["G\xFCne\u015F panelleri","Sun",49e4,"G\xFCnl\xFCk sabit giderleri %16 d\xFC\u015F\xFCr\xFCr.",3],["Do\u011Frudan sat\u0131\u015F","Globe",375e3,"Her a\u015Famada sat\u0131\u015Flar\u0131n 10 puan\u0131n\u0131 komisyonsuz kanala ta\u015F\u0131r.",4]],yl=(n,e)=>Dt(gr[e][2]*1.65**n.level[e]/1e3)*1e3,vl=n=>[22+6*n.level[0],10+3*n.level[0],4+n.level[0]],Ns=n=>mt(vl(n)),pr=["Poyraz Travel","Nereid Holidays","Lale Turizm","Opal Reisen","Maris Events","Atlas Escapes"],Zt=["Luna Collection","Riva Hotels","Vento Group","Solis Resorts"],Kp=["G\xF6cek","Dat\xE7a","Ala\xE7at\u0131","Ka\u015F","Fethiye","\xC7e\u015Fme","Bodrum","Marmaris","Ayval\u0131k","Antalya"],qe=Array.from({length:40},(n,e)=>{let t=Math.floor(e/10),i=18+t*42+Math.floor(rt(e,23)*20);return{id:e,rooms:i,name:Kp[e%10]+" "+["Maison","Marina","Palace","Grand"][t],price:Dt(i*(123e3+t*31e3+rt(e,25)*46e3)/1e4)*1e4}}),yd=[["\u0130skelede bir ak\u015Fam","Bir tekne kaptan\u0131, 24 konu\u011Funa g\xFCn bat\u0131m\u0131 sofras\u0131 ay\u0131rmak istiyor. \u015Eefin ekibi ek mesai yapacak.","\xD6zel men\xFC haz\u0131rla",18500,.06,-5,"Sadece i\xE7ecek sun",6200,.01,0,"Utensils"],["S\xFCitte klima ar\u0131zas\u0131","Balay\u0131 \xE7ifti geceyi s\u0131cakta ge\xE7irmi\u015F. \xC7\u0131k\u0131\u015F \xF6ncesi telafi bekliyorlar.","Tekne turu hediye et",-9600,.09,0,"\xD6z\xFCr notu b\u0131rak",0,-.1,0,"Wrench"],["Sezonun ilk d\xFC\u011F\xFCn\xFC","Bir \xE7ift, iskelede d\xFC\u011F\xFCn provas\u0131 talep ediyor. Sessizlik isteyen m\xFCdavimler de otelde.","\u0130skeleyi kapat",34e3,-.09,-4,"Sakin bir kokteyl d\xFCzenle",8700,.035,-2,"Heart"],["Erken var\u0131\u015F","Sabah u\xE7a\u011F\u0131yla gelen bir grup odalar\u0131n\u0131 bekliyor. Havuz hen\xFCz a\xE7\u0131lmad\u0131.","Ekibe mesai yaz",-5200,.075,3,"Normal saati beklet",0,-.07,0,"Clock"],["Usta \u015Fefin daveti","Yerel \xFCreticilerin kat\u0131laca\u011F\u0131 bir tad\u0131m gecesi i\xE7in karar vermen gerekiyor.","Teras\u0131 a\xE7",12100,.04,-5,"Ekibe izin ver",-2500,0,9,"Utensils"],["\u0130skelede bak\u0131m","Ah\u015Fap iskeledeki y\u0131pranmay\u0131 teknik ekip bildirdi.","Bug\xFCn onar",-11e3,.04,-1,"\u0130skeleyi kapat",-1200,-.09,2,"Anchor"],["Son dakika \xE7ekimi","Bir moda markas\u0131 havuz ba\u015F\u0131nda \xFC\xE7 saatlik \xE7ekim yapmak istiyor.","\xC7ekime izin ver",25500,-.08,-3,"Havuzu a\xE7\u0131k tut",0,.025,0,"Camera"],["Y\u0131ld\xF6n\xFCm\xFC s\xFCrprizi","Be\u015Finci kez gelen misafirlerimiz bu ak\u015Fam evlilik y\u0131ld\xF6n\xFCm\xFCn\xFC kutluyor.","Odalar\u0131na \xE7i\xE7ek yolla",-3300,.065,1,"Kart imzala",-250,.01,0,"Gift"],["Tedarik s\u0131k\u0131nt\u0131s\u0131","Kahvalt\u0131da kulland\u0131\u011F\u0131m\u0131z mandalina re\xE7eli t\xFCkeniyor. K\xF6y kooperatifinde stok var.","Yerel \xFCr\xFCn al",-5800,.07,3,"Men\xFCy\xFC daralt",3100,-.055,0,"Coffee"],["Servis plan\u0131","Ge\xE7 u\xE7u\u015Fu olan konuklar\u0131m\u0131z otelden ayr\u0131lmadan \xF6nce dinlenmek istiyor.","Lobide ikram yap",-2100,.045,-1,"\xDCcretli transfer sat",6700,-.02,1,"ConciergeBell"],["Marinada yar\u0131\u015F","Yelkenciler sabah 05.00\u2019te kahvalt\u0131 talep ediyor.","\xD6zel b\xFCfe a\xE7",16e3,.045,-7,"Paket haz\u0131rla",2400,.005,0,"Sailboat"],["Gece vardiyas\u0131","Gece m\xFCd\xFCr\xFC yo\u011Fun vardiya sonras\u0131 iki \xE7al\u0131\u015Fan\u0131n\u0131n dinlenmesini istiyor.","Takviye personel \xE7a\u011F\u0131r",-7400,.025,11,"Ekibi vardiyada tut",0,-.025,-5,"Users"],["Zeytin hasad\u0131","Bir \xFCretici, bah\xE7esinde misafirlerimize \xF6zel hasat gezisi teklif etti.","Tur d\xFCzenle",12400,.025,-4,"Personel gezisi yap",-4800,0,12,"Leaf"],["Misafir yorumu","\xC7ocu\u011Funun kaybolan oyunca\u011F\u0131 i\xE7in bir aile resepsiyondan yard\u0131m bekliyor.","Yeni oyuncak al",-1700,.06,1,"Arama kayd\u0131 a\xE7",0,-.01,0,"MessageCircle"],["K\u0131y\u0131 temizli\u011Fi","Yak\u0131ndaki koyun temizli\u011Fi i\xE7in g\xF6n\xFCll\xFC ekip toplan\u0131yor.","Ula\u015F\u0131m\u0131 \xFCstlen",-6500,.075,6,"Sadece su g\xF6nder",-900,.01,1,"Waves"],["Terasta konser","Akustik m\xFCzik grubu bir gecelik sahne teklif ediyor.","Biletli etkinlik yap",19800,-.055,-3,"Dinleti d\xFCzenle",-4500,.055,2,"Music"]],Ea=n=>yd[n===1?0:Math.floor(rt(n,51)*yd.length)],Aa=[["\u0130lk misafirler","Lobide bug\xFCn\xFCn karar\u0131n\u0131 ver.",n=>+!!n.decision,1,12e3],["Masada ilk imza","Bir acente veya grup kontrat\u0131 imzala.",n=>n.signed,1,35e3],["S\xF6z\xFCn\xFC tut","K\xE2rl\u0131 bir g\xFCn kapat.",n=>n.green,1,25e3],["\u0130z b\u0131rak","\u0130lk kal\u0131c\u0131 yat\u0131r\u0131m\u0131 tamamla.",n=>mt(n.level),1,55e3],["Dolu dolu","En az %85 dolulukla \xFC\xE7 g\xFCn kapat.",n=>n.full,3,7e4],["Ev sahibi","On g\xFCn boyunca k\xE2r et.",n=>n.green,10,12e4],["M\xFCdavimler","Bir g\xFCn\xFC 9,0 ve \xFCzeri puanla kapat.",n=>n.best*10,90,15e4],["Yeni kanat","Otelini 46 odaya \xE7\u0131kar.",Ns,46,2e5],["\u0130lk \u015Fube","\u0130kinci tesisi sat\u0131n al.",n=>hr(n).length,1,25e4],["Ad\u0131n\u0131 duyur","Otuz g\xFCn k\xE2r et.",n=>n.green,30,38e4],["Ege zinciri","Ana otelinle birlikte 4 tesise ula\u015F.",n=>n.owned.length+1,4,5e5],["K\u0131y\u0131lar\u0131n sahibi","10 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,10,1e6],["Marea miras\u0131","20 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,20,25e5],["T\xFCm k\u0131y\u0131","K\u0131rk tesisi de portf\xF6y\xFCne kat.",n=>hr(n).length,40,5e6]];function Ca(n){if(n.goal<Aa.length)return Aa[n.goal];let e=(n.goal-Aa.length+1)*365;return["Bir y\u0131l daha","\u0130\u015Fletmeni "+e+" g\xFCn a\xE7\u0131k tut.",t=>t.day-1,e,1e6]}function Pi(){return{v:1,day:1,minute:540,cash:125e4,rates:vr.slice(),staff:[3,5,5,2],level:gr.map(()=>0),rating:8.6,condition:94,morale:84,training:0,decision:0,boost:0,contracts:[],closed:[],talk:{},signed:0,goal:0,best:0,full:0,green:0,history:[],notes:[],owned:[],owners:{},debt:0,term:0,service:1,menu:1,pool:1,ledger:[],auto:!1,maintenance:!1,seen:0,over:!1,total:0,yearProfit:0}}function wt(n,e,t){n.cash+=t,n.ledger.push([e,t])}function Vt(n,e){n.notes.unshift([n.day,e]),n.notes.length=Math.min(40,n.notes.length)}function Ra(n){let e=[];for(;;){let[t,,i,r,a]=Ca(n);if(i(n)+1e-8<r)break;n.goal++,wt(n,t,a),e.push(t+" \xB7 +"+de(a)),Vt(n,e.at(-1))}return e}function si(n,e=n.day){let t=xr(e).getUTCMonth(),i=[5,6].includes(xr(e).getUTCDay()),r=e!==1&&rt(e,34)<[.38,.35,.24,.18,.13,.05,.01,.025,.08,.16,.29,.42][t],a=[14,15,18,22,25,29,33,34,29,24,19,15][t]+Math.floor(rt(e,98)*5)-2-(r?3:0),s=e%27>=23?"Yelken haftas\u0131":e%19===8?"Gastronomi festivali":e%39===16?"Marina konseri":"",o=[.49,.5,.58,.7,.84,1,1.13,1.16,.99,.78,.6,.56][t],l=o+(i?.105:0)+(s?.21:0)-(r?.08:0)+(e===1?0:(rt(e,13)-.5)*.13),c=.53+o*.47+(i?.09:0)+(s?.15:0)+(rt(e,16)-.5)*.06,u=Zt.map((f,h)=>Dt(4600*(c+(h-1.5)*.058+(rt(e,54+h)-.5)*.085)/50)*50);return{rain:r,temperature:a,fest:s,demand:l,competitors:u,index:mt(u)/4/4600,weekend:i,season:o}}var yr=(n,e=n.day)=>vr.map(t=>Dt(t*si(n,e).index*(1+n.level[4]*.06+(n.rating-8.5)*.03)/50)*50);function ka(n){return[0,1,2].map(e=>{let t=n.day,i=e+32,r=Dt(rt(t,i)*3)+[4,6,8][e],a=[7,14,3][e],s=[.16,.2,.06][e],o=Dt(4600*si(n).index*(1+n.level[4]*.06)*(1+.05*rt(t,i+3))/50)*50,l=[.1,.14,0][e],c=[.3,.6,.15][e],u=n.talk[e]||0,f=Dt(o*(1-l)*(1-s)*(1+u*.05));return{i:e,agent:pr[(t-1+e*2)%6],q:r,n:a,rack:o,eb:l,av:c,commission:s,counter:u,net:f,amount:r*f*a,advance:Math.floor(f*r*c)*a,limit:1+Math.floor(rt(t,i+10)*3)}})}var Os=(n,e,t)=>t>=Math.max(n.day,e.start||0)&&t<Math.max(n.day,e.start||0)+e.left;function Ri(n,e=14,t=n.day){let i=0;for(let r=t;r<t+e;r++)i=Math.max(i,mt(n.contracts.filter(a=>Os(n,a,r)).map(a=>a.q)));return vl(n)[0]-i}function _d(n,e){let t=ka(n)[e];return!t||Ri(n,t.n)<t.q||n.closed.includes(e)?!1:(n.contracts.push({...t,left:t.n}),n.signed++,n.closed.push(e),wt(n,t.agent+" avans\u0131",t.advance),Vt(n,t.agent+" ile "+t.q+" oda, "+t.n+" gece garantili sat\u0131\u015F."),!0)}function Md(n,e){let t=ka(n)[e];return!t||n.closed.includes(e)?!1:t.counter>=t.limit?(n.closed.push(e),!1):(n.talk[e]=t.counter+1,!0)}function zs(n,e){if(n.decision||![1,2].includes(e))return;let t=Ea(n.day),i=e===1?2:6;n.decision=e,wt(n,t[i],t[i+1]),n.rating=ft(n.rating+t[i+2],4,10),n.morale=ft(n.morale+t[i+3],15,100),Vt(n,t[0]+" \xB7 "+t[i])}var Fs=15e5,Hs=28e3,Us=(n,e)=>Dt(qe[e].price*(n.owners[e]!==void 0?1.35:1)),md=[["Koyda g\xFCn bat\u0131m\u0131","Yelken turu","Sailboat"],["Badem bah\xE7esi","Bah\xE7ede tad\u0131m","Leaf"],["R\xFCzg\xE2r kul\xFCb\xFC","S\xF6rf dersi","Waves"],["Sualt\u0131 ke\u015Ffi","Dal\u0131\u015F turu","Anchor"],["\xD6l\xFCdeniz rotas\u0131","Lag\xFCn turu","Sun"],["Plaj kul\xFCb\xFC","Cabana servisi","PalmTree"],["Marina geceleri","Teras konseri","Music"],["\xC7am orman\u0131","Orman y\xFCr\xFCy\xFC\u015F\xFC","Leaf"],["Zeytin hasad\u0131","Zeytinya\u011F\u0131 tad\u0131m\u0131","Utensils"],["Toros rotas\u0131","Kanyon gezisi","Compass"]],Ds=["Butik otel","Yat oteli","Saray oteli","B\xFCy\xFCk resort"],pl=[["Tasar\u0131m odalar","Piyasa fiyat\u0131n\u0131 her seviyede %7 y\xFCkseltir.","Armchair"],["\xD6zel cabana","Her dolu oda i\xE7in 240 \u20BA net ek sat\u0131\u015F sa\u011Flar.","PalmTree"],["G\xFCne\u015F enerjisi","Sabit gideri her seviyede %12 d\xFC\u015F\xFCr\xFCr.","Sun"]],ki=n=>Math.floor(n/10),Lt=n=>n.owned.includes(n.selected)?n.selected:-1,Qt=(n,e)=>n.portfolio?.[e]||{rate:0,service:1,projects:[0,0,0],rating:8.2+rt(e,50)*.63,open:0,experience:!1,nights:0,earned:0,paid:0};function _n(n,e,t=n.day,i=si(n,t)){let r=qe[e],a=Qt(n,e),s=ki(e),o=e%10,{rooms:l}=r,{projects:c,service:u,rating:f}=a,h=i,p=h.demand+(rt(t,236+o)-.5)*.135+(o===9&&h.season<.8?.19:0),x=50*Dt((4050+s*680+o*48)*h.index*(1+.07*c[0]+.028*(f-8.5))/50),y=a.rate||x,m=(p*.815+.052*(f-8.4)+.014*(n.rating-8)+.034*(u-1))*Math.exp(-1.63*(y/x-1)),d=ft(Dt(l*m),0,l),M=d/l,A=d*y,b=d*(c[1]*240+[190,410,735][u]),v=Dt(d*(a.experience?(h.rain?.11:.35)+rt(e,t+152)*.26:0)),k=v*(820+30*o),L=Dt(l*(920+s*115)*(1-.12*c[2])*(1-.05*Ps(n,3)))+(a.experience?200*Dt(l*.7):0),E=a.until?Gi(e).rent:0,_=E+Dt(A*.137)+L+d*(1240+s*145+[0,395,886][u]),g=A+b+k-_,T=ft(8.55+.56*(u-1)+c[0]*.13+c[1]*.08+(a.experience?.21:0)-Math.max(0,y/x-1)*2.3-Math.max(0,M-.93)*2.2,4,10);return{id:e,rooms:l,guide:x,rate:y,sold:d,occ:M,profit:g,roomRevenue:A,extra:b,tours:k,rent:E,costs:_,guests:v,target:T,rating:f,m:h}}function $p(n,e,t=n.day){return mt(n.owned.map(i=>n.portfolio?.[i]?.until<t?0:_n(n,i,t,e).profit))}function ml(n,e,t){let i=Qt(n,e);return 1e3*Dt(qe[e].rooms*[19,12,15][t]*(1+i.projects[t]*.7))}function bd(n,e,t,i){if(!n.owned.includes(e)||n.over)return"\xD6nce tesisi devral.";let r=Qt(n,e);if(t==="service"&&[0,1,2].includes(i))r.service=i;else if(t==="experience")r.experience=!r.experience;else if(t==="auto")r.rate=0;else if(t==="price"&&[-1,1].includes(i))r.rate=ft(_n(n,e).rate+i*250,1500,21500);else if(t==="project"&&[0,1,2].includes(i)){if(r.projects[i]>=3)return"Bu yat\u0131r\u0131m tamamland\u0131.";let a=ml(n,e,i);if(n.cash<a)return"Ortak kasada yeterli para yok.";let s=qe[e].name+" \xB7 "+pl[i][0];wt(n,s,-a),Vt(n,s),r.projects[i]++,r.paid+=a}else return"Ge\xE7ersiz se\xE7im.";return n.portfolio??(n.portfolio={}),n.portfolio[e]=r,""}function Wx(n,e){if(n.owned.length){n.portfolio??(n.portfolio={});for(let t of n.owned){let i=Qt(n,t),r=_n(n,t,n.day,e);i.earned+=r.profit,i.nights++,i.rating=ft(i.rating+(r.target-i.rating)*.19,4,10),n.portfolio[t]=i}}}function qx(n){return n.selected!==void 0&&n.selected!==-1&&!n.owned.includes(n.selected)?!1:n.portfolio?Array.isArray(n.portfolio)||typeof n.portfolio!="object"?!1:Object.entries(n.portfolio).every(([e,t])=>String(+e)===e&&n.owned.includes(Number(e))&&t&&typeof t=="object"&&Number.isInteger(t.rate)&&(t.rate===0||t.rate>=1500&&t.rate<=21500)&&[0,1,2].includes(t.service)&&Array.isArray(t.projects)&&t.projects.length===3&&t.projects.every(i=>Number.isInteger(i)&&i>=0&&i<=3)&&typeof t.experience=="boolean"&&[t.rating,t.nights,t.paid,t.earned,t.open].every(Number.isFinite)&&t.rating>=4&&t.rating<=10):n.portfolio===void 0}function Zp(n,e){let t=[Math.ceil(e/12),Math.ceil(e/6),Math.ceil(e*(n.menu===2?.205:.166)),Math.ceil(Ns(n)/22)],i=t.map((r,a)=>ft(n.staff[a]/Math.max(1,r),0,1.12));return{need:t,coverage:i,eff:mt(i)/4}}function Kt(n,e=n.day){let t=si(n,e),i=vl(n),r=Ns(n),a=n.contracts.filter(B=>Os(n,B,e)),s=mt(a.map(B=>B.q)),o=mt(a.map(B=>B.net*B.q)),l=mt(a.map(B=>B.advance/B.n)),c=Bp(n,e,n.auto&&e>n.day?yr(n,e):n.rates),u=yr(n,e),f=i.map((B,W)=>{let U=.78*t.demand+yp(n,e)+(n.rating-8.6)*.055+(n.condition-90)*.0025+(n.service-1)*.034+Math.max(0,n.boost-(e-n.day))*.025+n.level[1]*.013+n.level[3]*(t.season<.86?.052:.009)+(n.pool?0:-.042),K=c[W]/u[W],Z=U*Math.exp(-1.72*(K-1))*(.97+rt(e,9+W)*.07);return ft(Dt(B*Z),0,B-(W?0:s))}),h=mt(f)+s,p=h/r,x=mt(f.map((B,W)=>B*c[W])),y=x+o,m=ft(.32+Ps(n,0)*.04+Math.min(.12,(n.season?.loyal||0)*.01)+.1*n.level[6]+(n.rating-8.5)*.035+(n.boost>e-n.day?.17:0),0,.94),d=Dt(x*(1-m)*.18),M=h*([400,820,1420][n.menu]+320*n.level[1]+(n.pool?(t.rain?80:420)*n.level[2]+175:0)+380*n.level[3]),A=Dt((1-.04*Ps(n,1))*(n.city?.supply&&e>=n.city.supply&&e-n.city.supply<5?.83:1)*h*([590,780,1020][n.service]+[230,450,850][n.menu]+n.level[1]*125+n.level[3]*125+n.level[2]*88)),b=mt(n.staff.map((B,W)=>B*gl[W])),v=Dt((14200+r*2480/10+(n.pool?4300:0))*(1-.16*n.level[5])),k=$p(n,t,e),L=xp(n,t,e),E=n.term>e-n.day?Hs:0,_=y+M-d-A-b-v+k+L-(E?3e3:0),g=_-l-(E?25e3:0),T=Zp(n,h),R=h===s?1:x/Math.max(1,mt(f.map((B,W)=>B*u[W]))),S=ft(8.95+.12*Ps(n,2)+(T.eff-1)*3.8+(n.condition-90)*.022+(n.morale-80)*.018+(n.service-1)*.38+(n.menu-1)*.18+n.training*.11+n.level[4]*.035-(n.pool?0:.36)-Math.max(0,R-1.02)*2.6,4,10);return{m:t,inv:i,rooms:r,sold:f,count:h,rates:c,guaranteed:s,occ:p,deal:o,individual:x,fee:d,direct:m,extra:M,serviceCost:A,payroll:b,fixed:v,revenue:y,profit:_,branch:k,district:L,flow:g,offset:l,crew:T,satisfaction:S,installment:E,adr:Dt(y/Math.max(1,h)),revpar:Dt(y/r)}}function Bs(n,e,t){let i=e==="buy"?Us(n,t):e==="build"?yl(n,t):{care:34e3,teach:6e4,boost:24e3,rest:18e3}[e];if(!i||i>n.cash)return"Bu i\u015Flem i\xE7in kasada yeterli para yok.";let r;if(e==="build"){if(n.level[t]>=gr[t][4])return"Son a\u015Famaya ula\u015Ft\u0131n.";r=gr[t][0],n.level[t]++}else if(e==="buy"){if(gd(n,t))return"Tesis yenileniyor.";if(n.owned.includes(t))return"Bu tesis zaten sana ait.";r=qe[t].name,n.owned.push(t),n.selected=t,n.portfolio??(n.portfolio={}),n.portfolio[t]={...Qt(n,t),paid:i,open:n.day},delete n.owners[t]}else if(e==="care"){if(n.condition>=100||n.maintenance)return"Bak\u0131m tamamland\u0131.";r="Genel bak\u0131m",n.condition=Math.min(100,n.condition+28),n.maintenance=!0}else if(e==="teach"){if(n.training>=5)return"T\xFCm e\u011Fitimleri tamamlad\u0131n.";r="Ekip e\u011Fitimi",n.training++,n.morale=ft(n.morale+8,15,100)}else if(e==="boost"){if(n.boost)return"Kampanya h\xE2l\xE2 aktif.";r="Dijital kampanya",n.boost=4}else if(e==="rest"){if(n.morale>=100)return"Ekip morali tam.";r="Ekip primi",n.morale=Math.min(100,n.morale+18)}else return"Ge\xE7ersiz i\u015Flem.";return wt(n,r,-i),Vt(n,r+" \xB7 "+de(-i)),""}function Sd(n){return Array.from({length:7},(e,t)=>Kt(n,n.day+t))}function _l(n){if(n.over)return;n.decision||zs(n,2);let e=Kt(n),t=n.cash-mt(n.ledger.map(c=>c[1]));Wx(n,e.m),gp(n,e,Vt),n.cash+=e.flow,n.total+=e.profit,n.yearProfit+=e.profit,n.debt&&(n.term--,n.debt-=25e3),n.rating=ft(n.rating+(e.satisfaction-n.rating)*.16,4,10),n.morale=ft(n.morale+ft((e.crew.eff-1)*16,-8,2)+n.training*.18-.65,15,100),n.condition=ft(n.condition-(.65+.8*e.occ)/e.crew.coverage[3],10,100);let i=Lp(n,e);n.contracts=n.contracts.filter(c=>c.start>n.day?!0:--c.left===0?(Vt(n,c.agent+" anla\u015Fmas\u0131 tamamland\u0131. "+c.q+" oda serbest."),!1):!0),e.profit>0&&n.green++,e.occ>=.85&&n.full++,n.best=Math.max(n.best,n.rating);let r=Ra(n);if(n.day%6===0){let c=qe.filter(u=>!gd(n,u.id)&&!n.owned.includes(u.id)&&n.owners[u.id]===void 0);if(c.length){let u=c[Math.floor(rt(n.day,8)*c.length)],f=Math.floor(rt(n.day,10)*Zt.length);n.owners[u.id]=f,Vt(n,Zt[f]+", "+u.name+" tesisini sat\u0131n ald\u0131.")}}let a=n.condition<67?"Konum g\xFCzel ama odan\u0131n bak\u0131ma ihtiyac\u0131 var.":e.crew.eff<.9?"Manzara harika, servisi epey bekledik.":e.satisfaction>9.15?["Kahvalt\u0131da herkes bizi ismimizle kar\u015F\u0131lad\u0131. Yine gelece\u011Fiz!","G\xFCn bat\u0131m\u0131nda iskelede olmak unutulmazd\u0131.","Ekibin ilgisine hayran kald\u0131k."][n.day%3]:e.satisfaction>8.3?"Havuz ve odam\u0131z \xE7ok g\xFCzeldi. Tekrar gelmek isteriz.":"Fiyat\u0131na g\xF6re hizmeti biraz zay\u0131f bulduk.",s={day:n.day,profit:e.profit,flow:n.cash-t,occ:e.occ,rating:n.rating,adr:e.adr,revpar:e.revpar,revenue:e.revenue+e.extra,review:a};n.history.push(s),n.history.length>365&&n.history.shift();let o;xr(n.day).getUTCMonth()===4&&xr(n.day).getUTCDate()===31&&(o=n.yearProfit,Vt(n,"Y\u0131l sonu faaliyet sonucu \xB7 "+de(o)),n.yearProfit=0);let l=n.ledger;return n.decision=0,n.maintenance=!1,n.talk={},n.closed=[],n.ledger=[],n.boost=Math.max(0,n.boost-1),n.day++,n.minute=480,n.auto&&(n.rates=yr(n)),n.cash<-5e5&&(n.over=!0),{...s,q:e,earned:r,changes:l,yearly:o,season:i}}function wd(n){return n.debt||n.over?!1:(n.term=60,n.debt=Fs,wt(n,"\u0130\u015Fletme kredisi",Fs),!0)}function Ml(n){if(!n||typeof n!="object"||!Array.isArray(n.contracts))return!1;let e=i=>typeof i=="number"?Number.isFinite(i)&&Math.abs(i)<1e15:typeof i=="string"?i.length<400&&!/[<>]/.test(i):typeof i=="boolean"?!0:i===null||typeof i!="object"?!1:Object.keys(i).every(r=>/^[a-zA-Z0-9]+$/.test(r)&&r!=="constructor"&&e(i[r]));if(!e(n))return!1;let t=(i,r,a,s)=>Array.isArray(i)&&i.length===r&&i.every(o=>Number.isInteger(o)&&o>=a&&o<=s);return!Object.keys(Pi()).every(i=>Array.isArray(Pi()[i])?Array.isArray(n[i]):typeof n[i]==typeof Pi()[i])||!t(n.owned,n.owned.length,0,39)||new Set(n.owned).size!==n.owned.length||n.history.length>365||!n.contracts.every(i=>i&&pr.includes(i.agent)&&t([i.q,i.n,i.left,i.net],4,1,1e8)&&t([i.advance],1,0,1e8)&&i.advance<=i.net*i.q*i.n&&i.left<=i.n&&i.advance%i.n===0)||!n.history.every(i=>i&&[i.day,i.profit,i.occ,i.rating].every(Number.isFinite)&&typeof i.review=="string")||!n.notes.every(i=>Array.isArray(i)&&Number.isInteger(i[0])&&typeof i[1]=="string")||!n.ledger.every(i=>Array.isArray(i)&&typeof i[0]=="string"&&Number.isFinite(i[1]))||!t([n.service,n.menu,n.decision],3,0,2)||![0,1].includes(n.pool)||!Number.isInteger(n.goal)||n.goal<0||n.goal>1e4||n.term*25e3!==n.debt||!n.level.every((i,r)=>i<=gr[r]?.[4])||!Object.keys(n.owners).every(i=>qe[i]&&Zt[n.owners[i]]&&!n.owned.includes(+i))?!1:qx(n)&&n.v===1&&mp(n)&&Sp(n)&&Wp(n)&&Np(n)&&Ri(n)>=0&&Number.isInteger(n.day)&&n.day>=1&&n.day<1e6&&Number.isFinite(n.cash)&&Number.isFinite(n.rating)&&Number.isFinite(n.minute)&&t(n.staff,4,1,25)&&t(n.rates,3,1e3,42e3)&&t(n.level,7,0,4)&&Array.isArray(n.history)&&Array.isArray(n.ledger)&&Array.isArray(n.notes)&&Array.isArray(n.contracts)&&Array.isArray(n.owned)&&Object.keys(Pi()).every(i=>typeof n[i]==typeof Pi()[i])}var Vs=6500;function Td(n,e,t=0){if(![7,30].includes(e)||n.over||n.day<4||n.cash<1e5)return null;let i=n.cash,r=n.rating,a=[],s=n.day,o=0,l=0;for(let u=0;u<e&&!n.over&&n.cash>=1e5;u++){if(!n.decision){let f=Ea(n.day),h=p=>f[p+1]+f[p+2]*[145e3,35e3,37e4][t]+f[p+3]*(n.morale<60?2200:690);zs(n,h(2)>h(6)?1:2)}n.season?.autoGuest&&!pn(n).done&&fl(n,t===1?1:0),n.condition<73&&!n.maintenance&&!Bs(n,"care")&&o++,n.morale<54&&!Bs(n,"rest")&&l++,wt(n,"Genel m\xFCd\xFCr \xFCcreti",-Vs),a.push(_l(n))}let c={notices:a.flatMap(u=>u.season.news),first:s,last:n.day-1,count:a.length,net:n.cash-i,rating:r,profit:mt(a.map(u=>u.profit)),occ:mt(a.map(u=>u.occ))/a.length,maintenance:o,bonus:l};return Vt(n,"Genel m\xFCd\xFCr \xB7 "+c.count+" g\xFCn, net nakit de\u011Fi\u015Fimi "+de(c.net)),c}function bl(n){let e=Zt.map((t,i)=>{let r=Object.keys(n.owners).filter(a=>n.owners[a]===i).map(Number);return{name:t,rooms:36+i*5+mt(r.map(a=>qe[a].rooms)),count:1+r.length}});return e.push({name:"Marea",rooms:Ns(n)+mt(n.owned.map(t=>qe[t].rooms)),count:n.owned.length+1}),e.sort((t,i)=>i.rooms-t.rooms)}function Gs(n,e){let t=Lt(n),i=t===-1?n:Qt(n,t);i.rating=ft(i.rating+e,4,10),t!==-1&&(n.portfolio??(n.portfolio={}),n.portfolio[t]=i)}function Ws(n,e){let t=Lt(n),i=t<0?n:Qt(n,t),r=t<0?Kt(n):_n(n,t),a=Math.min(e==="spa"?8:12,Math.floor((t<0?r.count:r.sold)*(.24+rt(n.day,t+98)*.16)));if(e==="exclusive"){let l=t<0?r.adr:r.rate;return{count:a?1:0,choices:[["\xDCcretli y\xFCkseltme",Dt(l*.68/50)*50,.016],["Balay\u0131 ikram\u0131",-920,.1]],done:i[e]===n.day}}let o=e==="spa"?[["\xD6zel hamam seans\u0131",a*950,.015],["Misafirlere ikram et",-a*180,.085]]:[["\xC7ay ve kitap saati",a*380,.03],["Yerel yazar bulu\u015Fmas\u0131",-a*145,.07]];return{count:a,choices:o,done:i[e]===n.day}}function Ad(n,e,t){if(n.over||!["spa","salon","exclusive"].includes(e)||![0,1].includes(t))return!1;let{count:i,choices:r,done:a}=Ws(n,e),[s,o,l]=r[t];if(!i||a||n.cash+o<0&&o<0)return!1;Gs(n,l);let c=Lt(n),u=c<0?n:n.portfolio[c];u[e]=n.day;let f=(c<0?"Marea Bodrum":qe[c].name)+" \xB7 "+s;return wt(n,f,o),Vt(n,f+" \xB7 "+i+" ki\u015Fi"),!0}var mn=[["Marea Bodrum","Otel",-90,0,"Hotel"],["Yat liman\u0131","Marina",71,0,"Sailboat"],["Luna Collection","Rakip otel",-144,-56,"Handshake"],["Riva Hotels","Rakip otel",144,-56,"Handshake"],["Belediye","Arsa ihaleleri",-68,-112,"Landmark"],["Yel de\u011Firmeni","Arsa 01",-69,-224,"Construction"],["Badem tepesi","Arsa 02",66,-224,"Construction"],["Kale manzaras\u0131","Arsa 03",144,-166,"Construction"],["Kale meydan\u0131","\xC7ar\u015F\u0131",70,-112,"MapPin"],["De\u011Firmenler","Seyir teras\u0131",-144,-170,"Sunset"]],jt=mn.map(n=>n.slice(2,4)),La=[-144,0,144],Ia=[0,-112,-224];for(let n of Ia)for(let e of La)jt.push([e,n]);var Sl=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1]),Pa=(n,e)=>[(e[0]-n[0])/Sl(n,e),(e[1]-n[1])/Sl(n,e)],qs=([n,e],[t,i],r,a=0)=>[n+r*t-a*i,e+r*i+a*t],wl=jt.map(([n,e],t)=>jt.flatMap(([i,r],a)=>t===a||!(i===n&&La.includes(n)||r===e&&Ia.includes(e))?[]:jt.some(([s,o])=>i===n?s===n&&(e-o)*(r-o)<0:o===e&&(n-s)*(i-s)<0)?[]:[a]));function Xs(n,e,t=-1){let i=jt.map(()=>1/0),r=jt.map(()=>[]),a=new Set;i[n]=0,r[n]=[n];for(let s=0;s<jt.length;s++){let o=-1;for(let l=0;l<jt.length;l++)!a.has(l)&&i[l]<(i[o]??1/0)&&(o=l);if(o<0)break;if(o===e)return r[o];a.add(o);for(let l of wl[o]){if(o===n&&l===t)continue;let c=i[o]+Sl(jt[o],jt[l]);c<i[l]&&(i[l]=c,r[l]=r[o].concat(l))}}return[]}var Ed=(n,e,t)=>{let[i,r]=Pa(jt[n],jt[e]),[a,s]=Pa(jt[e],jt[t]);return i*s-r*a};function qi(n,e=1.95){let t=[],i=[],r=0;function a(l){let c=t.at(-1);c&&(r+=Sl(c,l)),t.push([...l,r])}let s=jt[n[0]],o=jt[n.at(-1)];a(qs(s,Pa(s,jt[n[1]]),0,e));for(let l=1;l<n.length-1;l++){let c=jt[n[l-1]],u=jt[n[l]],f=jt[n[l+1]],h=Pa(c,u),p=Pa(u,f),x=Ed(n[l-1],n[l],n[l+1]),y=qs(u,h,-11,e),m=qs(u,p,11,e);if(a(y),n[l]>=10&&i.push({at:r,index:l,sign:x}),!x){a(m);continue}let d=qs(u,h,-x*e,e);for(let M=1;M<=24;M++){let A=M/24;a(y.map((b,v)=>b*(1-A)**2+2*A*(1-A)*d[v]+A*A*m[v]))}}return a(qs(o,Pa(jt[n.at(-2)],o),0,e)),{seq:n,points:t,turns:i,len:r}}function Xr(n,e){let t=n.points,i=0,r=t.length-1;for(;r-i>1;){let f=i+r>>1;t[f][2]<=e?i=f:r=f}let[a,s,o]=t[i],l=t[r][0]-a,c=t[r][1]-s,u=Math.max(0,Math.min(1,(e-o)/(t[r][2]-o)));return{x:a+l*u,z:s+c*u,yaw:Math.atan2(l,-c)}}function jp(n,e,t,i=!1){if(!(n===e||!mn[n]||!mn[e]))return{day:t,from:n,to:e,vip:i,path:qi(Xs(n,e)),d:0,speed:0,rough:0,done:!1,cruise:!0}}var Da=n=>n.path.turns.find(e=>e.at>n.d+.1);function Tl(n){let e=Da(n);if(!e)return[];let t=n.path.seq[e.index-1],i=n.path.seq[e.index];return wl[i].filter(r=>r!==t).map(r=>({next:r,sign:Ed(t,i,r)}))}function Jp(n,e){let t=Da(n),i=Tl(n).find(s=>s.sign===e)?.next;if(i===void 0||n.done)return!1;let r=n.path.seq.slice(0,t.index+1);if(n.roam)return n.path=qi(em([...r,i])),n.to=n.path.seq.at(-1),!0;let a=n.to===i?[i]:Xs(i,n.to,r.at(-1));return a.length?(n.path=qi(r.concat(a)),!0):!1}function Qp(n,e,t,i){if(n.done)return;let r=Math.min(.25,i);for(;r>0;){let a=Math.min(.016666666666666666,r);r-=a;let s=t?0:e?23:n.cruise?12:0;n.speed+=Math.max(-19*a,Math.min(8*a,s-n.speed));let o=Da(n);if(n.d+=n.speed*a,o&&n.d>=o.at-.1&&n.speed>16.67&&n.rough++,n.d>=n.path.len)if(n.roam&&!n.park){let l=n.d-n.path.len;Object.assign(n,Cd(n.to,n.day,n.path.seq.at(-2)),{d:l,speed:n.speed,cruise:n.cruise})}else{n.done=!0,n.d=n.path.len,n.speed=0;break}}}function em(n){for(;n.at(-1)>=10;){let e=n.at(-2),t=n.at(-1),i=wl[t].filter(a=>a!==e),r=i.find(a=>!Ed(e,t,a));n.push(r??i[0])}return n}function Cd(n,e,t=-1){let i=wl[n].find(a=>a!==t&&(t!==-1||n!==0||a===11)),r=qi(em([n,i]));return{day:e,from:n,to:r.seq.at(-1),vip:!1,path:r,d:0,speed:0,rough:0,done:!1,cruise:!0,roam:!0,park:!1}}var Em=0,uh=1,Cm=2;var wo=1,gc=2,Di=3,Ji=0,on=1,ln=2,ir=0,Jr=1,dh=2,hh=3,ph=4,Rm=5,Cr=100,km=101,Pm=102,Lm=103,Im=104,Dm=200,Um=201,Fm=202,Bm=203,$l=204,Zl=205,Nm=206,Om=207,zm=208,Hm=209,Vm=210,Gm=211,Wm=212,qm=213,Xm=214,yc=0,vc=1,_c=2,Qr=3,Mc=4,bc=5,Sc=6,wc=7,To=0,Ym=1,Km=2,rr=0,$m=1,Zm=2,jm=3,Jm=4,Qm=5,e0=6,t0=7;var mh=300,la=301,ca=302,Tc=303,Ac=304,Ao=306,Rr=1e3,Er=1001,jl=1002,zn=1003,n0=1004;var Eo=1005;var _i=1006,Ec=1007;var Ir=1008;var Si=1009,xh=1010,gh=1011,os=1012,Cc=1013,Dr=1014,wi=1015,Ur=1016,Rc=1017,kc=1018,ls=1020,yh=35902,vh=35899,_h=1021,Mh=1022,ui=1023,Za=1026,cs=1027,Pc=1028,Lc=1029,bh=1030,Ic=1031;var Dc=1033,Co=33776,Ro=33777,ko=33778,Po=33779,Uc=35840,Fc=35841,Bc=35842,Nc=35843,Oc=36196,zc=37492,Hc=37496,Vc=37808,Gc=37809,Wc=37810,qc=37811,Xc=37812,Yc=37813,Kc=37814,$c=37815,Zc=37816,jc=37817,Jc=37818,Qc=37819,ef=37820,tf=37821,nf=36492,rf=36494,af=36495,sf=36283,of=36284,lf=36285,cf=36286;var to=2300,Jl=2301,Yl=2302,eh=2400,th=2401,nh=2402;var i0=3200,r0=3201;var Lo=0,a0=1,ar="",Ut="srgb",ea="srgb-linear",no="linear",bt="srgb";var jr=7680;var ih=519,s0=512,o0=513,l0=514,Sh=515,c0=516,f0=517,u0=518,d0=519,rh=35044,wh=35048;var Th="300 es",vi=2e3,io=2001;var Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rd=Math.PI/180,ro=180/Math.PI;function Io(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Yx(n,e){return(n%e+e)%e}function kd(n,e,t){return(1-t)*n+t*e}function Ys(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},er=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=a[s+0],p=a[s+1],x=a[s+2],y=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==h||c!==p||u!==x){let m=1-o,d=l*h+c*p+u*x+f*y,M=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let v=Math.sqrt(A),k=Math.atan2(v,d*M);m=Math.sin(m*k)/v,o=Math.sin(o*k)/v}let b=o*M;if(l=l*m+h*b,c=c*m+p*b,u=u*m+x*b,f=f*m+y*b,m===1-o){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=a[s],h=a[s+1],p=a[s+2],x=a[s+3];return e[t]=o*x+u*f+l*p-c*h,e[t+1]=l*x+u*h+c*f-o*p,e[t+2]=c*x+u*p+o*h-l*f,e[t+3]=u*x-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(a/2),h=l(i/2),p=l(r/2),x=l(a/2);switch(s){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=s*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=a*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+l*c+s*f-o*u,this.y=i+l*u+o*c-a*f,this.z=r+l*f+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pd=new j,tm=new er,Je=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],x=i[8],y=r[0],m=r[3],d=r[6],M=r[1],A=r[4],b=r[7],v=r[2],k=r[5],L=r[8];return a[0]=s*y+o*M+l*v,a[3]=s*m+o*A+l*k,a[6]=s*d+o*b+l*L,a[1]=c*y+u*M+f*v,a[4]=c*m+u*A+f*k,a[7]=c*d+u*b+f*L,a[2]=h*y+p*M+x*v,a[5]=h*m+p*A+x*k,a[8]=h*d+p*b+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*s-o*c,h=o*l-u*a,p=c*a-s*l,x=t*f+i*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(o*i-r*s)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*a-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ld.makeScale(e,t)),this}rotate(e){return this.premultiply(Ld.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ld.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ld=new Je;function Ah(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=ja("canvas");return n.style.display="block",n}var nm={};function Ja(n){n in nm||(nm[n]=!0,console.warn(n))}function p0(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var im=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kx(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===bt&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bt&&(r.r=$a(r.r),r.g=$a(r.g),r.b=$a(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?no:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Ja("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Ja("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:e,whitePoint:i,transfer:no,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var xt=Kx();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ua,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ua===void 0&&(Ua=ja("canvas")),Ua.width=e.width,Ua.height=e.height;let r=Ua.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ua}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=ji(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$x=0,Qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Io(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Id(r[s].image)):a.push(Id(r[s]))}else a=Id(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zx=0,Dd=new j,wn=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Er,r=Er,a=_i,s=Ir,o=ui,l=Si,c=n.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Io(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dd).x}get height(){return this.source.getSize(Dd).y}get depth(){return this.source.getSize(Dd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=mh;wn.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(p+1)/2,v=(d+1)/2,k=(u+h)/4,L=(f+y)/4,E=(x+m)/4;return A>b&&A>v?A<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(A),r=k/i,a=L/i):b>v?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=k/r,a=E/r):v<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(v),i=L/a,r=E/a),this.set(i,r,a,t),this}let M=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new wn(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ao=class extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,xi):xi.fromBufferAttribute(a,s),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),El.subVectors(this.max,Ks),Fa.subVectors(e.a,Ks),Ba.subVectors(e.b,Ks),Na.subVectors(e.c,Ks),_r.subVectors(Ba,Fa),Mr.subVectors(Na,Ba),Yr.subVectors(Fa,Na);let t=[0,-_r.z,_r.y,0,-Mr.z,Mr.y,0,-Yr.z,Yr.y,_r.z,0,-_r.x,Mr.z,0,-Mr.x,Yr.z,0,-Yr.x,-_r.y,_r.x,0,-Mr.y,Mr.x,0,-Yr.y,Yr.x,0];return!Ud(t,Fa,Ba,Na,El)||(t=[1,0,0,0,1,0,0,0,1],!Ud(t,Fa,Ba,Na,El))?!1:(Cl.crossVectors(_r,Mr),t=[Cl.x,Cl.y,Cl.z],Ud(t,Fa,Ba,Na,El))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new j,new j,new j,new j,new j,new j,new j,new j],xi=new j,Al=new Li,Fa=new j,Ba=new j,Na=new j,_r=new j,Mr=new j,Yr=new j,Ks=new j,El=new j,Cl=new j,Kr=new j;function Ud(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Kr.fromArray(n,a);let o=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),l=e.dot(Kr),c=t.dot(Kr),u=i.dot(Kr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var jx=new Li,$s=new j,Fd=new j,tr=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jx.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Fd)),this.expandByPoint($s.copy(e.center).sub(Fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yi=new j,Bd=new j,Rl=new j,br=new j,Nd=new j,kl=new j,Od=new j,es=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bd.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Bd);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Rl),o=br.dot(this.direction),l=-br.dot(Rl),c=br.lengthSq(),u=Math.abs(1-s*s),f,h,p,x;if(u>0)if(f=s*l-o,h=s*o-l,x=a*u,f>=0)if(h>=-x)if(h<=x){let y=1/u;f*=y,h*=y,p=f*(f+s*h+2*o)+h*(s*f+h+2*l)+c}else h=a,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-s*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(f=Math.max(0,-(s*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c);else h=s>0?-a:a,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Bd).addScaledVector(Rl,h),p}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,r,a){Nd.subVectors(t,e),kl.subVectors(i,e),Od.crossVectors(Nd,kl);let s=this.direction.dot(Od),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;br.subVectors(this.origin,e);let l=o*this.direction.dot(kl.crossVectors(br,kl));if(l<0)return null;let c=o*this.direction.dot(Nd.cross(br));if(c<0||l+c>s)return null;let u=-o*br.dot(Od);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class n{constructor(e,t,i,r,a,s,o,l,c,u,f,h,p,x,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,f,h,p,x,y,m)}set(e,t,i,r,a,s,o,l,c,u,f,h,p,x,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Oa.setFromMatrixColumn(e,0).length(),a=1/Oa.setFromMatrixColumn(e,1).length(),s=1/Oa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let h=s*u,p=s*f,x=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+p*c,t[10]=s*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,x=c*u,y=c*f;t[0]=h+y*o,t[4]=x*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-x,t[6]=y+h*o,t[10]=s*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,x=c*u,y=c*f;t[0]=h-y*o,t[4]=-s*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=s*u,t[9]=y-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let h=s*u,p=s*f,x=o*u,y=o*f;t[0]=l*u,t[4]=x*c-p,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let h=s*l,p=s*c,x=o*l,y=o*c;t[0]=l*u,t[4]=y-h*f,t[8]=x*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+x,t[10]=h-y*f}else if(e.order==="XZY"){let h=s*l,p=s*c,x=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=s*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jx,e,Qx)}lookAt(e,t,i){let r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Sr.crossVectors(i,Yn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Sr.crossVectors(i,Yn)),Sr.normalize(),Pl.crossVectors(Yn,Sr),r[0]=Sr.x,r[4]=Pl.x,r[8]=Yn.x,r[1]=Sr.y,r[5]=Pl.y,r[9]=Yn.y,r[2]=Sr.z,r[6]=Pl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],x=i[2],y=i[6],m=i[10],d=i[14],M=i[3],A=i[7],b=i[11],v=i[15],k=r[0],L=r[4],E=r[8],_=r[12],g=r[1],T=r[5],R=r[9],S=r[13],B=r[2],W=r[6],U=r[10],K=r[14],Z=r[3],se=r[7],oe=r[11],he=r[15];return a[0]=s*k+o*g+l*B+c*Z,a[4]=s*L+o*T+l*W+c*se,a[8]=s*E+o*R+l*U+c*oe,a[12]=s*_+o*S+l*K+c*he,a[1]=u*k+f*g+h*B+p*Z,a[5]=u*L+f*T+h*W+p*se,a[9]=u*E+f*R+h*U+p*oe,a[13]=u*_+f*S+h*K+p*he,a[2]=x*k+y*g+m*B+d*Z,a[6]=x*L+y*T+m*W+d*se,a[10]=x*E+y*R+m*U+d*oe,a[14]=x*_+y*S+m*K+d*he,a[3]=M*k+A*g+b*B+v*Z,a[7]=M*L+A*T+b*W+v*se,a[11]=M*E+A*R+b*U+v*oe,a[15]=M*_+A*S+b*K+v*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],y=e[7],m=e[11],d=e[15];return x*(+a*l*f-r*c*f-a*o*h+i*c*h+r*o*p-i*l*p)+y*(+t*l*p-t*c*h+a*s*h-r*s*p+r*c*u-a*l*u)+m*(+t*c*f-t*o*p-a*s*f+i*s*p+a*o*u-i*c*u)+d*(-r*o*u-t*l*f+t*o*h+r*s*f-i*s*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],y=e[13],m=e[14],d=e[15],M=f*m*c-y*h*c+y*l*p-o*m*p-f*l*d+o*h*d,A=x*h*c-u*m*c-x*l*p+s*m*p+u*l*d-s*h*d,b=u*y*c-x*f*c+x*o*p-s*y*p-u*o*d+s*f*d,v=x*f*l-u*y*l-x*o*h+s*y*h+u*o*m-s*f*m,k=t*M+i*A+r*b+a*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/k;return e[0]=M*L,e[1]=(y*h*a-f*m*a-y*r*p+i*m*p+f*r*d-i*h*d)*L,e[2]=(o*m*a-y*l*a+y*r*c-i*m*c-o*r*d+i*l*d)*L,e[3]=(f*l*a-o*h*a-f*r*c+i*h*c+o*r*p-i*l*p)*L,e[4]=A*L,e[5]=(u*m*a-x*h*a+x*r*p-t*m*p-u*r*d+t*h*d)*L,e[6]=(x*l*a-s*m*a-x*r*c+t*m*c+s*r*d-t*l*d)*L,e[7]=(s*h*a-u*l*a+u*r*c-t*h*c-s*r*p+t*l*p)*L,e[8]=b*L,e[9]=(x*f*a-u*y*a-x*i*p+t*y*p+u*i*d-t*f*d)*L,e[10]=(s*y*a-x*o*a+x*i*c-t*y*c-s*i*d+t*o*d)*L,e[11]=(u*o*a-s*f*a-u*i*c+t*f*c+s*i*p-t*o*p)*L,e[12]=v*L,e[13]=(u*y*r-x*f*r+x*i*h-t*y*h-u*i*m+t*f*m)*L,e[14]=(x*o*r-s*y*r-x*i*l+t*y*l+s*i*m-t*o*m)*L,e[15]=(s*f*r-u*o*r+u*i*l-t*f*l-s*i*h+t*o*h)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,f=o+o,h=a*c,p=a*u,x=a*f,y=s*u,m=s*f,d=o*f,M=l*c,A=l*u,b=l*f,v=i.x,k=i.y,L=i.z;return r[0]=(1-(y+d))*v,r[1]=(p+b)*v,r[2]=(x-A)*v,r[3]=0,r[4]=(p-b)*k,r[5]=(1-(h+d))*k,r[6]=(m+M)*k,r[7]=0,r[8]=(x+A)*L,r[9]=(m-M)*L,r[10]=(1-(h+y))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Oa.set(r[0],r[1],r[2]).length(),s=Oa.set(r[4],r[5],r[6]).length(),o=Oa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],gi.copy(this);let c=1/a,u=1/s,f=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,t.setFromRotationMatrix(gi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=vi,l=!1){let c=this.elements,u=2*a/(t-e),f=2*a/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),x,y;if(l)x=a/(s-a),y=s*a/(s-a);else if(o===vi)x=-(s+a)/(s-a),y=-2*s*a/(s-a);else if(o===io)x=-s/(s-a),y=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=vi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r),x,y;if(l)x=1/(s-a),y=s/(s-a);else if(o===vi)x=-2/(s-a),y=-(s+a)/(s-a);else if(o===io)x=-1/(s-a),y=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Oa=new j,gi=new ot,Jx=new j(0,0,0),Qx=new j(1,1,1),Sr=new j,Pl=new j,Yn=new j,am=new ot,sm=new er,$n=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eg=0,om=new j,za=new er,Ki=new ot,Ll=new j,Zs=new j,tg=new j,ng=new er,lm=new j(1,0,0),cm=new j(0,1,0),fm=new j(0,0,1),um={type:"added"},ig={type:"removed"},Ha={type:"childadded",child:null},zd={type:"childremoved",child:null},Rt=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new $n,i=new er,r=new j(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Je}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return za.setFromAxisAngle(e,t),this.quaternion.multiply(za),this}rotateOnWorldAxis(e,t){return za.setFromAxisAngle(e,t),this.quaternion.premultiply(za),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(fm,e)}translateOnAxis(e,t){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ll.copy(e):Ll.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Zs,Ll,this.up):Ki.lookAt(Ll,Zs,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),za.setFromRotationMatrix(Ki),this.quaternion.premultiply(za.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(um),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ig),zd.child=e,this.dispatchEvent(zd),zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(um),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),f=s(e.shapes),h=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new j(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new j,$i=new j,Hd=new j,Zi=new j,Va=new j,Ga=new j,dm=new j,Vd=new j,Gd=new j,Wd=new j,qd=new Mt,Xd=new Mt,Yd=new Mt,Ar=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yi.subVectors(e,t),r.cross(yi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){yi.subVectors(r,t),$i.subVectors(i,t),Hd.subVectors(e,t);let s=yi.dot(yi),o=yi.dot($i),l=yi.dot(Hd),c=$i.dot($i),u=$i.dot(Hd),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,x=(s*u-o*l)*h;return a.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zi.x),l.addScaledVector(s,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return qd.setScalar(0),Xd.setScalar(0),Yd.setScalar(0),qd.fromBufferAttribute(e,t),Xd.fromBufferAttribute(e,i),Yd.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(qd,a.x),s.addScaledVector(Xd,a.y),s.addScaledVector(Yd,a.z),s}static isFrontFacing(e,t,i,r){return yi.subVectors(i,t),$i.subVectors(e,t),yi.cross($i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),yi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Va.subVectors(r,i),Ga.subVectors(a,i),Vd.subVectors(e,i);let l=Va.dot(Vd),c=Ga.dot(Vd);if(l<=0&&c<=0)return t.copy(i);Gd.subVectors(e,r);let u=Va.dot(Gd),f=Ga.dot(Gd);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Va,s);Wd.subVectors(e,a);let p=Va.dot(Wd),x=Ga.dot(Wd);if(x>=0&&p<=x)return t.copy(a);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ga,o);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return dm.subVectors(a,r),o=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(dm,o);let d=1/(m+y+h);return s=y*d,o=h*d,t.copy(i).addScaledVector(Va,s).addScaledVector(Ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Kd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=Yx(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Kd(s,a,e+1/3),this.g=Kd(s,a,e),this.b=Kd(s,a,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=m0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return xt.workingToColorSpace(bn.copy(this),e),Math.round(dt(bn.r*255,0,255))*65536+Math.round(dt(bn.g*255,0,255))*256+Math.round(dt(bn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(bn.copy(this),t);let i=bn.r,r=bn.g,a=bn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let f=s-o;switch(c=u<=.5?f/(s+o):f/(2-s-o),s){case i:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-i)/f+2;break;case a:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Ut){xt.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,r=bn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Il);let i=kd(wr.h,Il.h,t),r=kd(wr.s,Il.s,t),a=kd(wr.l,Il.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Oe;Oe.NAMES=m0;var rg=0,Mi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=Jr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Zl,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Zl&&(i.blendDst=this.blendDst),this.blendEquation!==Cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new j,Dl=new je,ag=0,Sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ys(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ys(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ys(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ys(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ys(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),r=Nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),r=Nn(r,this.array),a=Nn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rh&&(e.usage=this.usage),e}};var so=class extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var oo=class extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},sg=0,oi=new ot,$d=new Rt,Wa=new j,Kn=new Li,js=new Li,xn=new j,Gt=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?oo:so)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return $d.lookAt(e),$d.updateMatrix(),this.applyMatrix4($d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Kn.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];js.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(Kn.min,js.min),Kn.expandByPoint(xn),xn.addVectors(Kn.max,js.max),Kn.expandByPoint(xn)):(Kn.expandByPoint(js.min),Kn.expandByPoint(js.max))}Kn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)xn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(xn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xn.fromBufferAttribute(o,c),l&&(Wa.fromBufferAttribute(e,c),xn.add(Wa)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new j,l[E]=new j;let c=new j,u=new j,f=new j,h=new je,p=new je,x=new je,y=new j,m=new j;function d(E,_,g){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,_),f.fromBufferAttribute(i,g),h.fromBufferAttribute(a,E),p.fromBufferAttribute(a,_),x.fromBufferAttribute(a,g),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let T=1/(p.x*x.y-x.x*p.y);isFinite(T)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(T),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(T),o[E].add(y),o[_].add(y),o[g].add(y),l[E].add(m),l[_].add(m),l[g].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,_=M.length;E<_;++E){let g=M[E],T=g.start,R=g.count;for(let S=T,B=T+R;S<B;S+=3)d(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let A=new j,b=new j,v=new j,k=new j;function L(E){v.fromBufferAttribute(r,E),k.copy(v);let _=o[E];A.copy(_),A.sub(v.multiplyScalar(v.dot(_))).normalize(),b.crossVectors(k,_);let T=b.dot(l[E])<0?-1:1;s.setXYZW(E,A.x,A.y,A.z,T)}for(let E=0,_=M.length;E<_;++E){let g=M[E],T=g.start,R=g.count;for(let S=T,B=T+R;S<B;S+=3)L(e.getX(S+0)),L(e.getX(S+1)),L(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new j,a=new j,s=new j,o=new j,l=new j,c=new j,u=new j,f=new j;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new Sn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],f=a[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hm=new ot,$r=new es,Ul=new tr,pm=new j,Fl=new j,Bl=new j,Nl=new j,Zd=new j,Ol=new j,mm=new j,zl=new j,Qe=class extends Rt{constructor(e=new Gt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ol.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],f=a[l];u!==0&&(Zd.fromBufferAttribute(f,e),s?Ol.addScaledVector(Zd,u):Ol.addScaledVector(Zd.sub(t),u))}t.add(Ol)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(a),$r.copy(e.ray).recast(e.near),!(Ul.containsPoint($r.origin)===!1&&($r.intersectSphere(Ul,pm)===null||$r.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(hm.copy(a).invert(),$r.copy(e.ray).applyMatrix4(hm),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,y=h.length;x<y;x++){let m=h[x],d=s[m.materialIndex],M=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,v=A;b<v;b+=3){let k=o.getX(b),L=o.getX(b+1),E=o.getX(b+2);r=Hl(this,d,e,i,c,u,f,k,L,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=x,d=y;m<d;m+=3){let M=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);r=Hl(this,s,e,i,c,u,f,M,A,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,y=h.length;x<y;x++){let m=h[x],d=s[m.materialIndex],M=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,v=A;b<v;b+=3){let k=b,L=b+1,E=b+2;r=Hl(this,d,e,i,c,u,f,k,L,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,d=y;m<d;m+=3){let M=m,A=m+1,b=m+2;r=Hl(this,s,e,i,c,u,f,M,A,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function og(n,e,t,i,r,a,s,o){let l;if(e.side===on?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===Ji,o),l===null)return null;zl.copy(o),zl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zl);return c<t.near||c>t.far?null:{distance:c,point:zl.clone(),object:n}}function Hl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Fl),n.getVertexPosition(l,Bl),n.getVertexPosition(c,Nl);let u=og(n,e,t,i,Fl,Bl,Nl,mm);if(u){let f=new j;Ar.getBarycoord(mm,Fl,Bl,Nl,f),r&&(u.uv=Ar.getInterpolatedAttribute(r,o,l,c,f,new je)),a&&(u.uv1=Ar.getInterpolatedAttribute(a,o,l,c,f,new je)),s&&(u.normal=Ar.getInterpolatedAttribute(s,o,l,c,f,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new j,materialIndex:0};Ar.getNormal(Fl,Bl,Nl,h.normal),u.face=h,u.barycoord=f}return u}var gn=class n extends Gt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,i,t,e,s,a,0),x("z","y","x",1,-1,i,t,-e,s,a,1),x("x","z","y",1,1,e,i,t,r,s,2),x("x","z","y",1,-1,e,i,-t,r,s,3),x("x","y","z",1,-1,e,t,i,r,a,4),x("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function x(y,m,d,M,A,b,v,k,L,E,_){let g=b/L,T=v/E,R=b/2,S=v/2,B=k/2,W=L+1,U=E+1,K=0,Z=0,se=new j;for(let oe=0;oe<U;oe++){let he=oe*T-S;for(let ve=0;ve<W;ve++){let Te=ve*g-R;se[y]=Te*M,se[m]=he*A,se[d]=B,c.push(se.x,se.y,se.z),se[y]=0,se[m]=0,se[d]=k>0?1:-1,u.push(se.x,se.y,se.z),f.push(ve/L),f.push(1-oe/E),K+=1}}for(let oe=0;oe<E;oe++)for(let he=0;he<L;he++){let ve=h+he+W*oe,Te=h+he+W*(oe+1),Ne=h+(he+1)+W*(oe+1),Ee=h+(he+1)+W*oe;l.push(ve,Te,Ee),l.push(Te,Ne,Ee),Z+=6}o.addGroup(p,Z,_),p+=Z,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function An(n){let e={};for(let t=0;t<n.length;t++){let i=fa(n[t]);for(let r in i)e[r]=i[r]}return e}function lg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var ff={clone:fa,merge:An},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},lo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tr=new j,xm=new je,gm=new je,Ft=class extends lo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,xm,gm),t.subVectors(gm,xm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qa=-90,Xa=1,nc=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(qa,Xa,e,t);r.layers=this.layers,this.add(r);let a=new Ft(qa,Xa,e,t);a.layers=this.layers,this.add(a);let s=new Ft(qa,Xa,e,t);s.layers=this.layers,this.add(s);let o=new Ft(qa,Xa,e,t);o.layers=this.layers,this.add(o);let l=new Ft(qa,Xa,e,t);l.layers=this.layers,this.add(l);let c=new Ft(qa,Xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},co=class extends wn{constructor(e=[],t=la,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ic=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new co(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),a=new Jt({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:ir});a.uniforms.tEquirect.value=t;let s=new Qe(r,a),o=t.minFilter;return t.minFilter===Ir&&(t.minFilter=_i),new nc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},$t=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ta=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var rc=class extends wn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=zn,u=zn,f,h){super(null,s,o,l,c,u,r,a,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends Sn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ya=new ot,ym=new ot,Vl=[],vm=new Li,dg=new ot,Js=new Qe,Qs=new tr,bi=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ya),vm.copy(e.boundingBox).applyMatrix4(Ya),this.boundingBox.union(vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ya),Qs.copy(e.boundingSphere).applyMatrix4(Ya),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),e.ray.intersectsSphere(Qs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ya),ym.multiplyMatrices(i,Ya),Js.matrixWorld=ym,Js.raycast(e,Vl);for(let s=0,o=Vl.length;s<o;s++){let l=Vl[s];l.instanceId=a,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(r*this.count),r,this.count,Pc,wi));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jd=new j,hg=new j,pg=new Je,On=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=jd.subVectors(i,t).cross(hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(jd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pg.getNormalMatrix(e),r=this.coplanarPoint(jd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new tr,mg=new je(.5,.5),Gl=new j,is=class{constructor(e=new On,t=new On,i=new On,r=new On,a=new On,s=new On){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],h=a[6],p=a[7],x=a[8],y=a[9],m=a[10],d=a[11],M=a[12],A=a[13],b=a[14],v=a[15];if(r[0].setComponents(c-s,p-u,d-x,v-M).normalize(),r[1].setComponents(c+s,p+u,d+x,v+M).normalize(),r[2].setComponents(c+o,p+f,d+y,v+A).normalize(),r[3].setComponents(c-o,p-f,d-y,v-A).normalize(),i)r[4].setComponents(l,h,m,b).normalize(),r[5].setComponents(c-l,p-h,d-m,v-b).normalize();else if(r[4].setComponents(c-l,p-h,d-m,v-b).normalize(),t===vi)r[5].setComponents(c+l,p+h,d+m,v+b).normalize();else if(t===io)r[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=mg.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Gl.x=r.normal.x>0?e.max.x:e.min.x,Gl.y=r.normal.y>0?e.max.y:e.min.y,Gl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_m=new ot,ah=new es,Wl=new tr,ql=new j,uo=class extends Rt{constructor(e=new Gt,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Wl.radius+=a,e.ray.intersectsSphere(Wl)===!1)return;_m.copy(r).invert(),ah.copy(e.ray).applyMatrix4(_m);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let x=h,y=p;x<y;x++){let m=c.getX(x);ql.fromBufferAttribute(f,m),Mm(ql,m,l,r,e,t,this)}}else{let h=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let x=h,y=p;x<y;x++)ql.fromBufferAttribute(f,x),Mm(ql,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Mm(n,e,t,i,r,a,s){let o=ah.distanceSqToPoint(n);if(o<t){let l=new j;ah.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var ci=class extends wn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ho=class extends wn{constructor(e,t,i=Dr,r,a,s,o=zn,l=zn,c,u=Za,f=1){if(u!==Za&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},po=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Zn=class n extends Gt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],f=[],h=[],p=[],x=0,y=[],m=i/2,d=0;M(),s===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(p,2));function M(){let b=new j,v=new j,k=0,L=(t-e)/i;for(let E=0;E<=a;E++){let _=[],g=E/a,T=g*(t-e)+e;for(let R=0;R<=r;R++){let S=R/r,B=S*l+o,W=Math.sin(B),U=Math.cos(B);v.x=T*W,v.y=-g*i+m,v.z=T*U,f.push(v.x,v.y,v.z),b.set(W,L,U).normalize(),h.push(b.x,b.y,b.z),p.push(S,1-g),_.push(x++)}y.push(_)}for(let E=0;E<r;E++)for(let _=0;_<a;_++){let g=y[_][E],T=y[_+1][E],R=y[_+1][E+1],S=y[_][E+1];(e>0||_!==0)&&(u.push(g,T,S),k+=3),(t>0||_!==a-1)&&(u.push(T,R,S),k+=3)}c.addGroup(d,k,0),d+=k}function A(b){let v=x,k=new je,L=new j,E=0,_=b===!0?e:t,g=b===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,m*g,0),h.push(0,g,0),p.push(.5,.5),x++;let T=x;for(let R=0;R<=r;R++){let B=R/r*l+o,W=Math.cos(B),U=Math.sin(B);L.x=_*U,L.y=m*g,L.z=_*W,f.push(L.x,L.y,L.z),h.push(0,g,0),k.x=W*.5+.5,k.y=U*.5*g+.5,p.push(k.x,k.y),x++}for(let R=0;R<r;R++){let S=v+R,B=T+R;b===!0?u.push(B,B+1,S):u.push(B+1,B,S),E+=3}c.addGroup(d,E,b===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},na=class n extends Zn{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class n extends Gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(a.slice(),3)),this.setAttribute("uv",new gt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new j,b=new j,v=new j;for(let k=0;k<t.length;k+=3)p(t[k+0],A),p(t[k+1],b),p(t[k+2],v),l(A,b,v,M)}function l(M,A,b,v){let k=v+1,L=[];for(let E=0;E<=k;E++){L[E]=[];let _=M.clone().lerp(b,E/k),g=A.clone().lerp(b,E/k),T=k-E;for(let R=0;R<=T;R++)R===0&&E===k?L[E][R]=_:L[E][R]=_.clone().lerp(g,R/T)}for(let E=0;E<k;E++)for(let _=0;_<2*(k-E)-1;_++){let g=Math.floor(_/2);_%2===0?(h(L[E][g+1]),h(L[E+1][g]),h(L[E][g])):(h(L[E][g+1]),h(L[E+1][g+1]),h(L[E+1][g]))}}function c(M){let A=new j;for(let b=0;b<a.length;b+=3)A.x=a[b+0],A.y=a[b+1],A.z=a[b+2],A.normalize().multiplyScalar(M),a[b+0]=A.x,a[b+1]=A.y,a[b+2]=A.z}function u(){let M=new j;for(let A=0;A<a.length;A+=3){M.x=a[A+0],M.y=a[A+1],M.z=a[A+2];let b=m(M)/2/Math.PI+.5,v=d(M)/Math.PI+.5;s.push(b,1-v)}x(),f()}function f(){for(let M=0;M<s.length;M+=6){let A=s[M+0],b=s[M+2],v=s[M+4],k=Math.max(A,b,v),L=Math.min(A,b,v);k>.9&&L<.1&&(A<.2&&(s[M+0]+=1),b<.2&&(s[M+2]+=1),v<.2&&(s[M+4]+=1))}}function h(M){a.push(M.x,M.y,M.z)}function p(M,A){let b=M*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function x(){let M=new j,A=new j,b=new j,v=new j,k=new je,L=new je,E=new je;for(let _=0,g=0;_<a.length;_+=9,g+=6){M.set(a[_+0],a[_+1],a[_+2]),A.set(a[_+3],a[_+4],a[_+5]),b.set(a[_+6],a[_+7],a[_+8]),k.set(s[g+0],s[g+1]),L.set(s[g+2],s[g+3]),E.set(s[g+4],s[g+5]),v.copy(M).add(A).add(b).divideScalar(3);let T=m(v);y(k,g+0,M,T),y(L,g+2,A,T),y(E,g+4,b,T)}}function y(M,A,b,v){v<0&&M.x===1&&(s[A]=M.x-1),b.x===0&&b.z===0&&(s[A]=v/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},mo=class n extends as{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var xo=class n extends as{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ia=class n extends as{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nn=class n extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,p=[],x=[],y=[],m=[];for(let d=0;d<u;d++){let M=d*h-s;for(let A=0;A<c;A++){let b=A*f-a;x.push(b,-M,0),y.push(0,0,1),m.push(A/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let A=M+c*d,b=M+c*(d+1),v=M+1+c*(d+1),k=M+1+c*d;p.push(A,b,k),p.push(b,v,k)}this.setIndex(p),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},go=class n extends Gt{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],u=[],f=e,h=(t-e)/r,p=new j,x=new je;for(let y=0;y<=r;y++){for(let m=0;m<=i;m++){let d=a+m/i*s;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let y=0;y<r;y++){let m=y*(i+1);for(let d=0;d<i;d++){let M=d+m,A=M,b=M+i+1,v=M+i+2,k=M+1;o.push(A,b,k),o.push(b,v,k)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var jn=class n extends Gt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],f=new j,h=new j,p=[],x=[],y=[],m=[];for(let d=0;d<=i;d++){let M=[],A=d/i,b=0;d===0&&s===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let v=0;v<=t;v++){let k=v/t;f.x=-e*Math.cos(r+k*a)*Math.sin(s+A*o),f.y=e*Math.cos(s+A*o),f.z=e*Math.sin(r+k*a)*Math.sin(s+A*o),x.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(k+b,1-A),M.push(c++)}u.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){let A=u[d][M+1],b=u[d][M],v=u[d+1][M],k=u[d+1][M+1];(d!==0||s>0)&&p.push(A,b,k),(d!==i-1||l<Math.PI)&&p.push(b,v,k)}this.setIndex(p),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fi=class n extends Gt{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],u=new j,f=new j,h=new j;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let y=x/r*a,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,M=(r+1)*p+x;s.push(y,m,M),s.push(m,d,M)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ii=class extends Mi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wt=class extends Mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ac=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ra=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends ra{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case th:a=e,o=2*t-i;break;case nh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case th:s=e,l=2*i-t;break;case nh:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),y=x*x,m=y*x,d=-h*m+2*h*y-h*x,M=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*x+1,A=(-1-p)*m+(1.5+p)*y+.5*x,b=p*m-p*y;for(let v=0;v!==o;++v)a[v]=d*s[u+v]+M*s[c+v]+A*s[l+v]+b*s[f+v];return a}},lc=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)a[h]=s[c+h]*f+s[l+h]*u;return a}},cc=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xl(t,this.TimeBufferType),this.values=Xl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xl(e.times,Array),values:Xl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Jl:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&xg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,p=f+i;for(let x=0;x!==i;++x){let y=t[f+x];if(y!==t[h+x]||y!==t[p+x]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,h=s*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Jl;var kr=class extends Jn{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=to;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Jn{constructor(e,t,i,r){super(e,t,i,r)}};fc.prototype.ValueTypeName="color";var uc=class extends Jn{constructor(e,t,i,r){super(e,t,i,r)}};uc.prototype.ValueTypeName="number";var dc=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)er.slerpFlat(a,0,s,c-o,s,c,l);return a}},yo=class extends Jn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Jn{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=to;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Jn{constructor(e,t,i,r){super(e,t,i,r)}};hc.prototype.ValueTypeName="vector";var Kl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},pc=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},x0=new pc,ss=class{constructor(e){this.manager=e!==void 0?e:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=new WeakMap,mc=class extends ss{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Kl.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=Ka.get(s);f===void 0&&(f=[],Ka.set(s,f)),f.push({onLoad:t,onError:r})}return s}let o=ja("img");function l(){u(),t&&t(this);let f=Ka.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Ka.delete(this),a.manager.itemEnd(e)}function c(f){u(),r&&r(f),Kl.remove(`image:${e}`);let h=Ka.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}Ka.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kl.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}};var Lr=class extends ss{constructor(e){super(e)}load(e,t,i,r){let a=new wn,s=new mc(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},aa=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sa=class extends aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jd=new ot,bm=new j,Sm=new j,vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),Jd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sh=class extends vo{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ro*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_o=class extends aa{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wm=new ot,eo=new j,Qd=new j,oh=class extends vo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),i.position.copy(eo),Qd.copy(i.position),Qd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Qd),i.updateMatrixWorld(),r.makeTranslation(-eo.x,-eo.y,-eo.z),wm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wm,i.coordinateSystem,i.reversedDepth)}},Mo=class extends aa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bo=class extends lo{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends vo{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ch="\\[\\]\\.:\\/",gg=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",yg="[^"+Ch.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",Rh),_g=/(WCOD+)?/.source.replace("WCOD",yg),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Sg=new RegExp("^"+vg+_g+Mg+bg+"$"),wg=["material","materials","bones","map"],ch=class{constructor(e,t,i){let r=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);wg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=ch;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aw=new Float32Array(1);var Tm=new ot,So=class{constructor(e,t,i=0,r=1/0){this.ray=new es(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tm),this}intersectObject(e,t=!0,i=[]){return fh(e,this,i,t),i.sort(Am),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)fh(e[r],this,i,t);return i.sort(Am),i}};function Am(n,e){return n.distance-e.distance}function fh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)fh(a[s],e,t,!0)}}function kh(n,e,t,i){let r=Tg(i);switch(t){case _h:return n*e;case Pc:return n*e/r.components*r.byteLength;case Lc:return n*e/r.components*r.byteLength;case bh:return n*e*2/r.components*r.byteLength;case Ic:return n*e*2/r.components*r.byteLength;case Mh:return n*e*3/r.components*r.byteLength;case ui:return n*e*4/r.components*r.byteLength;case Dc:return n*e*4/r.components*r.byteLength;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ko:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Uc:case Bc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ef:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case tf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nf:case rf:case af:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sf:case of:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lf:case cf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(n){switch(n){case Si:case xh:return{byteLength:1,components:1};case os:case gh:case Ur:return{byteLength:2,components:1};case Rc:case kc:return{byteLength:2,components:4};case Dr:case Cc:case wi:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function z0(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Eg(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let y=f[p];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,A1=`struct PhysicalMaterial {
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
}`,E1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,N1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,W1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Uy=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,qy=`#define MATCAP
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
}`,Xy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,Ky=`#define NORMAL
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
}`,$y=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Cg,alphahash_pars_fragment:Rg,alphamap_fragment:kg,alphamap_pars_fragment:Pg,alphatest_fragment:Lg,alphatest_pars_fragment:Ig,aomap_fragment:Dg,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:Bg,begin_vertex:Ng,beginnormal_vertex:Og,bsdfs:zg,iridescence_fragment:Hg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Xg,color_fragment:Yg,color_pars_fragment:Kg,color_pars_vertex:$g,color_vertex:Zg,common:jg,cube_uv_reflection_fragment:Jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:e1,displacementmap_vertex:t1,emissivemap_fragment:n1,emissivemap_pars_fragment:i1,colorspace_fragment:r1,colorspace_pars_fragment:a1,envmap_fragment:s1,envmap_common_pars_fragment:o1,envmap_pars_fragment:l1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:_1,envmap_vertex:f1,fog_vertex:u1,fog_pars_vertex:d1,fog_fragment:h1,fog_pars_fragment:p1,gradientmap_pars_fragment:m1,lightmap_pars_fragment:x1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:y1,lights_pars_begin:v1,lights_toon_fragment:M1,lights_toon_pars_fragment:b1,lights_phong_fragment:S1,lights_phong_pars_fragment:w1,lights_physical_fragment:T1,lights_physical_pars_fragment:A1,lights_fragment_begin:E1,lights_fragment_maps:C1,lights_fragment_end:R1,logdepthbuf_fragment:k1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:I1,map_fragment:D1,map_pars_fragment:U1,map_particle_fragment:F1,map_particle_pars_fragment:B1,metalnessmap_fragment:N1,metalnessmap_pars_fragment:O1,morphinstance_vertex:z1,morphcolor_vertex:H1,morphnormal_vertex:V1,morphtarget_pars_vertex:G1,morphtarget_vertex:W1,normal_fragment_begin:q1,normal_fragment_maps:X1,normal_pars_fragment:Y1,normal_pars_vertex:K1,normal_vertex:$1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:J1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:ry,dithering_fragment:ay,dithering_pars_fragment:sy,roughnessmap_fragment:oy,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:fy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:hy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:xy,specularmap_fragment:gy,specularmap_pars_fragment:yy,tonemapping_fragment:vy,tonemapping_pars_fragment:_y,transmission_fragment:My,transmission_pars_fragment:by,uv_pars_fragment:Sy,uv_pars_vertex:wy,uv_vertex:Ty,worldpos_vertex:Ay,background_vert:Ey,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:ky,cube_vert:Py,cube_frag:Ly,depth_vert:Iy,depth_frag:Dy,distanceRGBA_vert:Uy,distanceRGBA_frag:Fy,equirect_vert:By,equirect_frag:Ny,linedashed_vert:Oy,linedashed_frag:zy,meshbasic_vert:Hy,meshbasic_frag:Vy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:qy,meshmatcap_frag:Xy,meshnormal_vert:Yy,meshnormal_frag:Ky,meshphong_vert:$y,meshphong_frag:Zy,meshphysical_vert:jy,meshphysical_frag:Jy,meshtoon_vert:Qy,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:rv,sprite_vert:av,sprite_frag:sv},Ae={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ui={basic:{uniforms:An([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:An([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:An([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:An([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:An([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:An([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:An([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:An([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:An([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:An([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:An([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:An([Ae.common,Ae.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:An([Ae.lights,Ae.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ui.physical={uniforms:An([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var uf={r:0,b:0,g:0},ua=new $n,ov=new ot;function lv(n,e,t,i,r,a,s){let o=new Oe(0),l=a===!0?0:1,c,u,f=null,h=0,p=null;function x(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?t:e).get(b)),b}function y(A){let b=!1,v=x(A);v===null?d(o,l):v&&v.isColor&&(d(v,1),b=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,s):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,b){let v=x(b);v&&(v.isCubeTexture||v.mapping===Ao)?(u===void 0&&(u=new Qe(new gn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:fa(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ua.copy(b.backgroundRotation),ua.x*=-1,ua.y*=-1,ua.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ua.y*=-1,ua.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(ua)),u.material.toneMapped=xt.getTransfer(v.colorSpace)!==bt,(f!==v||h!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,h=v.version,p=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Qe(new nn(2,2),new Jt({name:"BackgroundMaterial",uniforms:fa(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=xt.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function d(A,b){A.getRGB(uf,Eh(n)),i.buffers.color.setClear(uf.r,uf.g,uf.b,b,s)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,d(o,l)},render:y,addToRenderList:m,dispose:M}}function cv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),a=r,s=!1;function o(g,T,R,S,B){let W=!1,U=f(S,R,T);a!==U&&(a=U,c(a.object)),W=p(g,S,R,B),W&&x(g,S,R,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,b(g,T,R,S),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function u(g){return n.deleteVertexArray(g)}function f(g,T,R){let S=R.wireframe===!0,B=i[g.id];B===void 0&&(B={},i[g.id]=B);let W=B[T.id];W===void 0&&(W={},B[T.id]=W);let U=W[S];return U===void 0&&(U=h(l()),W[S]=U),U}function h(g){let T=[],R=[],S=[];for(let B=0;B<t;B++)T[B]=0,R[B]=0,S[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:S,object:g,attributes:{},index:null}}function p(g,T,R,S){let B=a.attributes,W=T.attributes,U=0,K=R.getAttributes();for(let Z in K)if(K[Z].location>=0){let oe=B[Z],he=W[Z];if(he===void 0&&(Z==="instanceMatrix"&&g.instanceMatrix&&(he=g.instanceMatrix),Z==="instanceColor"&&g.instanceColor&&(he=g.instanceColor)),oe===void 0||oe.attribute!==he||he&&oe.data!==he.data)return!0;U++}return a.attributesNum!==U||a.index!==S}function x(g,T,R,S){let B={},W=T.attributes,U=0,K=R.getAttributes();for(let Z in K)if(K[Z].location>=0){let oe=W[Z];oe===void 0&&(Z==="instanceMatrix"&&g.instanceMatrix&&(oe=g.instanceMatrix),Z==="instanceColor"&&g.instanceColor&&(oe=g.instanceColor));let he={};he.attribute=oe,oe&&oe.data&&(he.data=oe.data),B[Z]=he,U++}a.attributes=B,a.attributesNum=U,a.index=S}function y(){let g=a.newAttributes;for(let T=0,R=g.length;T<R;T++)g[T]=0}function m(g){d(g,0)}function d(g,T){let R=a.newAttributes,S=a.enabledAttributes,B=a.attributeDivisors;R[g]=1,S[g]===0&&(n.enableVertexAttribArray(g),S[g]=1),B[g]!==T&&(n.vertexAttribDivisor(g,T),B[g]=T)}function M(){let g=a.newAttributes,T=a.enabledAttributes;for(let R=0,S=T.length;R<S;R++)T[R]!==g[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function A(g,T,R,S,B,W,U){U===!0?n.vertexAttribIPointer(g,T,R,B,W):n.vertexAttribPointer(g,T,R,S,B,W)}function b(g,T,R,S){y();let B=S.attributes,W=R.getAttributes(),U=T.defaultAttributeValues;for(let K in W){let Z=W[K];if(Z.location>=0){let se=B[K];if(se===void 0&&(K==="instanceMatrix"&&g.instanceMatrix&&(se=g.instanceMatrix),K==="instanceColor"&&g.instanceColor&&(se=g.instanceColor)),se!==void 0){let oe=se.normalized,he=se.itemSize,ve=e.get(se);if(ve===void 0)continue;let Te=ve.buffer,Ne=ve.type,Ee=ve.bytesPerElement,ee=Ne===n.INT||Ne===n.UNSIGNED_INT||se.gpuType===Cc;if(se.isInterleavedBufferAttribute){let q=se.data,Y=q.stride,te=se.offset;if(q.isInstancedInterleavedBuffer){for(let ie=0;ie<Z.locationSize;ie++)d(Z.location+ie,q.meshPerAttribute);g.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<Z.locationSize;ie++)m(Z.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ie=0;ie<Z.locationSize;ie++)A(Z.location+ie,he/Z.locationSize,Ne,oe,Y*Ee,(te+he/Z.locationSize*ie)*Ee,ee)}else{if(se.isInstancedBufferAttribute){for(let q=0;q<Z.locationSize;q++)d(Z.location+q,se.meshPerAttribute);g.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let q=0;q<Z.locationSize;q++)m(Z.location+q);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let q=0;q<Z.locationSize;q++)A(Z.location+q,he/Z.locationSize,Ne,oe,he*Ee,he/Z.locationSize*q*Ee,ee)}}else if(U!==void 0){let oe=U[K];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(Z.location,oe);break;case 3:n.vertexAttrib3fv(Z.location,oe);break;case 4:n.vertexAttrib4fv(Z.location,oe);break;default:n.vertexAttrib1fv(Z.location,oe)}}}}M()}function v(){E();for(let g in i){let T=i[g];for(let R in T){let S=T[R];for(let B in S)u(S[B].object),delete S[B];delete T[R]}delete i[g]}}function k(g){if(i[g.id]===void 0)return;let T=i[g.id];for(let R in T){let S=T[R];for(let B in S)u(S[B].object),delete S[B];delete T[R]}delete i[g.id]}function L(g){for(let T in i){let R=i[T];if(R[g.id]===void 0)continue;let S=R[g.id];for(let B in S)u(S[B].object),delete S[B];delete R[g.id]}}function E(){_(),s=!0,a!==r&&(a=r,c(a.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:_,dispose:v,releaseStatesOfGeometry:k,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function fv(n,e,t){let i;function r(c){i=c}function a(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)s(c[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*h[y];t.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function uv(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(L){return!(L!==ui&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let E=L===Ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Si&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==wi&&!E)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:v,maxSamples:k}}function dv(n){let e=this,t=null,i=0,r=!1,a=!1,s=new On,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||x===null||x.length===0||a&&!m)a?u(null):c();else{let M=a?0:i,A=M*4,b=d.clippingState||null;l.value=b,b=u(x,h,A,p);for(let v=0;v!==A;++v)b[v]=t[v];d.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,x){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let d=p+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,b=p;A!==y;++A,b+=4)s.copy(f[A]).applyMatrix4(M,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function hv(n){let e=new WeakMap;function t(s,o){return o===Tc?s.mapping=la:o===Ac&&(s.mapping=ca),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===Tc||o===Ac)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new ic(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var us=4,g0=[.125,.215,.35,.446,.526,.582],pa=20,Ph=new bo,y0=new Oe,Lh=null,Ih=0,Dh=0,Uh=!1,ha=(1+Math.sqrt(5))/2,fs=1/ha,v0=[new j(-ha,fs,0),new j(ha,fs,0),new j(-fs,0,ha),new j(fs,0,ha),new j(0,ha,-fs),new j(0,ha,fs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],pv=new j,pf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=pv}=a;Lh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Ih,Dh),this._renderer.xr.enabled=Uh,e.scissorTest=!1,df(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===la||e.mapping===ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Ur,format:ui,colorSpace:ea,depthBuffer:!1},r=_0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_0(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(a)),this._blurMaterial=xv(a,e,t)}return r}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,i,r,a){let l=new Ft(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(y0),f.toneMapping=rr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new tn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new Qe(new gn,y),d=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,d=!0):(y.color.copy(y0),d=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[A],a.y,a.z)):b===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[A]));let v=this._cubeSize;df(r,b*v,A>2?v:0,v,v),f.setRenderTarget(r),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===la||e.mapping===ca;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M0());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Qe(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;df(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Ph)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=v0[(r-a-1)%v0.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Qe(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*pa-1),y=a/x,m=isFinite(a)?1+Math.floor(u*y):pa;m>pa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pa}`);let d=[],M=0;for(let L=0;L<pa;++L){let E=L/y,_=Math.exp(-E*E/2);d.push(_),L===0?M+=_:L<m&&(M+=2*_)}for(let L=0;L<d.length;L++)d[L]=d[L]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=x,h.mipInt.value=A-i;let b=this._sizeLods[r],v=3*b*(r>A-us?r-A+us:0),k=4*(this._cubeSize-b);df(t,v,k,3*b,2*b),l.setRenderTarget(t),l.render(f,Ph)}};function mv(n){let e=[],t=[],i=[],r=n,a=n-us+1+g0.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let l=1/o;s>n-us?l=g0[s-n+us-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,m=2,d=1,M=new Float32Array(y*x*p),A=new Float32Array(m*x*p),b=new Float32Array(d*x*p);for(let k=0;k<p;k++){let L=k%3*2/3-1,E=k>2?0:-1,_=[L,E,0,L+2/3,E,0,L+2/3,E+1,0,L,E,0,L+2/3,E+1,0,L,E+1,0];M.set(_,y*x*k),A.set(h,m*x*k);let g=[k,k,k,k,k,k];b.set(g,d*x*k)}let v=new Gt;v.setAttribute("position",new Sn(M,y)),v.setAttribute("uv",new Sn(A,m)),v.setAttribute("faceIndex",new Sn(b,d)),e.push(v),r>us&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _0(n,e,t){let i=new li(n,e,t);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function df(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function xv(n,e,t){let i=new Float32Array(pa),r=new j(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:pa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function M0(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function b0(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function gv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Tc||l===Ac,u=l===la||l===ca;if(c||u){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new pf(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new pf(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function yv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ja("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function vv(n,e,t,i){let r={},a=new WeakMap;function s(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",s),delete r[h.id];let p=a.get(h);p&&(e.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let M=p.array;y=p.version;for(let A=0,b=M.length;A<b;A+=3){let v=M[A+0],k=M[A+1],L=M[A+2];h.push(v,k,k,L,L,v)}}else if(x!==void 0){let M=x.array;y=x.version;for(let A=0,b=M.length/3-1;A<b;A+=3){let v=A+0,k=A+1,L=A+2;h.push(v,k,k,L,L,v)}}else return;let m=new(Ah(h)?oo:so)(h,1);m.version=y;let d=a.get(f);d&&e.remove(d),a.set(f,m)}function u(f){let h=a.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function _v(n,e,t){let i;function r(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function l(h,p){n.drawElements(i,p,a,h*s),t.update(p,i,1)}function c(h,p,x){x!==0&&(n.drawElementsInstanced(i,p,a,h*s,x),t.update(p,i,x))}function u(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,i,1)}function f(h,p,x,y){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/s,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,y,0,x);let d=0;for(let M=0;M<x;M++)d+=p[M]*y[M];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Mv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function bv(n,e,t){let i=new WeakMap,r=new Mt;function a(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let _=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let k=new Float32Array(b*v*4*f),L=new ao(k,b,v,f);L.type=wi,L.needsUpdate=!0;let E=A*4;for(let g=0;g<f;g++){let T=m[g],R=d[g],S=M[g],B=b*v*4*g;for(let W=0;W<T.count;W++){let U=W*E;p===!0&&(r.fromBufferAttribute(T,W),k[B+U+0]=r.x,k[B+U+1]=r.y,k[B+U+2]=r.z,k[B+U+3]=0),x===!0&&(r.fromBufferAttribute(R,W),k[B+U+4]=r.x,k[B+U+5]=r.y,k[B+U+6]=r.z,k[B+U+7]=0),y===!0&&(r.fromBufferAttribute(S,W),k[B+U+8]=r.x,k[B+U+9]=r.y,k[B+U+10]=r.z,k[B+U+11]=S.itemSize===4?r.w:1)}}h={count:f,texture:L,size:new je(b,v)},i.set(o,h),o.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Sv(n,e,t,i){let r=new WeakMap;function a(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function s(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}var H0=new wn,S0=new ho(1,1),V0=new ao,G0=new tc,W0=new co,w0=[],T0=[],A0=new Float32Array(16),E0=new Float32Array(9),C0=new Float32Array(4);function hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=w0[r];if(a===void 0&&(a=new Float32Array(r),w0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mf(n,e){let t=T0[e];t===void 0&&(t=new Int32Array(e),T0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function Cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(cn(t,i))return;C0.set(i),n.uniformMatrix2fv(this.addr,!1,C0),fn(t,i)}}function Rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(cn(t,i))return;E0.set(i),n.uniformMatrix3fv(this.addr,!1,E0),fn(t,i)}}function kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(cn(t,i))return;A0.set(i),n.uniformMatrix4fv(this.addr,!1,A0),fn(t,i)}}function Pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function Uv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function Ov(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(S0.compareFunction=Sh,a=S0):a=H0,t.setTexture2D(e||a,r)}function zv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||G0,r)}function Hv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||W0,r)}function Vv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||V0,r)}function Gv(n){switch(n){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return kv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Iv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Fv;case 36295:return Bv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Wv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){let t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function Xv(n,e){let t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function Yv(n,e){let t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function Kv(n,e){let t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $v(n,e){let t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zv(n,e){let t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jv(n,e){n.uniform1iv(this.addr,e)}function Jv(n,e){n.uniform2iv(this.addr,e)}function Qv(n,e){n.uniform3iv(this.addr,e)}function e_(n,e){n.uniform4iv(this.addr,e)}function t_(n,e){n.uniform1uiv(this.addr,e)}function n_(n,e){n.uniform2uiv(this.addr,e)}function i_(n,e){n.uniform3uiv(this.addr,e)}function r_(n,e){n.uniform4uiv(this.addr,e)}function a_(n,e,t){let i=this.cache,r=e.length,a=mf(t,r);cn(i,a)||(n.uniform1iv(this.addr,a),fn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||H0,a[s])}function s_(n,e,t){let i=this.cache,r=e.length,a=mf(t,r);cn(i,a)||(n.uniform1iv(this.addr,a),fn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||G0,a[s])}function o_(n,e,t){let i=this.cache,r=e.length,a=mf(t,r);cn(i,a)||(n.uniform1iv(this.addr,a),fn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||W0,a[s])}function l_(n,e,t){let i=this.cache,r=e.length,a=mf(t,r);cn(i,a)||(n.uniform1iv(this.addr,a),fn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||V0,a[s])}function c_(n){switch(n){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return Yv;case 35674:return Kv;case 35675:return $v;case 35676:return Zv;case 5124:case 35670:return jv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}var Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function R0(n,e){n.seq.push(e),n.map[e.id]=e}function f_(n,e,t){let i=n.name,r=i.length;for(Fh.lastIndex=0;;){let a=Fh.exec(i),s=Fh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){R0(t,c===void 0?new Bh(o,n,e):new Nh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Oh(o),R0(t,f)),t=f}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);f_(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function k0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var u_=37297,d_=0;function h_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var P0=new Je;function p_(n){xt._getMatrix(P0,xt.workingColorSpace,n);let e=`mat3( ${P0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function L0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+h_(n.getShaderSource(e),o)}else return a}function m_(n,e){let t=p_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x_(n,e){let t;switch(e){case $m:t="Linear";break;case Zm:t="Reinhard";break;case jm:t="Cineon";break;case Jm:t="ACESFilmic";break;case e0:t="AgX";break;case t0:t="Neutral";break;case Qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hf=new j;function g_(){xt.getLuminanceCoefficients(hf);let n=hf.x.toFixed(4),e=hf.y.toFixed(4),t=hf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function v_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function __(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Do(n){return n!==""}function I0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function D0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(n){return n.replace(M_,S_)}var b_=new Map;function S_(n,e){let t=nt[e];if(t===void 0){let i=b_.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(n){return n.replace(w_,T_)}function T_(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function F0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function A_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function E_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case la:case ca:e="ENVMAP_TYPE_CUBE";break;case Ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ca&&(e="ENVMAP_MODE_REFRACTION"),e}function R_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case To:e="ENVMAP_BLENDING_MULTIPLY";break;case Ym:e="ENVMAP_BLENDING_MIX";break;case Km:e="ENVMAP_BLENDING_ADD";break}return e}function k_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function P_(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=A_(t),c=E_(t),u=C_(t),f=R_(t),h=k_(t),p=y_(t),x=v_(a),y=r.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Do).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Do).join(`
`),d.length>0&&(d+=`
`)):(m=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),d=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?nt.tonemapping_pars_fragment:"",t.toneMapping!==rr?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),s=zh(s),s=I0(s,t),s=D0(s,t),o=zh(o),o=I0(o,t),o=D0(o,t),s=U0(s),o=U0(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=M+m+s,b=M+d+o,v=k0(r,r.VERTEX_SHADER,A),k=k0(r,r.FRAGMENT_SHADER,b);r.attachShader(y,v),r.attachShader(y,k),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function L(T){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(y)||"",S=r.getShaderInfoLog(v)||"",B=r.getShaderInfoLog(k)||"",W=R.trim(),U=S.trim(),K=B.trim(),Z=!0,se=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,v,k);else{let oe=L0(r,v,"vertex"),he=L0(r,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+oe+`
`+he)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(U===""||K==="")&&(se=!1);se&&(T.diagnostics={runnable:Z,programLog:W,vertexShader:{log:U,prefix:m},fragmentShader:{log:K,prefix:d}})}r.deleteShader(v),r.deleteShader(k),E=new ds(r,y),_=__(r,y)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(y,u_)),g},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=k,this}var L_=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vh(e),t.set(e,i)),i}},Vh=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};function I_(n,e,t,i,r,a,s){let o=new ts,l=new Hh,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,g,T,R,S){let B=R.fog,W=S.geometry,U=_.isMeshStandardMaterial?R.environment:null,K=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),Z=K&&K.mapping===Ao?K.image.height:null,se=x[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=oe!==void 0?oe.length:0,ve=0;W.morphAttributes.position!==void 0&&(ve=1),W.morphAttributes.normal!==void 0&&(ve=2),W.morphAttributes.color!==void 0&&(ve=3);let Te,Ne,Ee,ee;if(se){let Ke=Ui[se];Te=Ke.vertexShader,Ne=Ke.fragmentShader}else Te=_.vertexShader,Ne=_.fragmentShader,l.update(_),Ee=l.getVertexShaderID(_),ee=l.getFragmentShaderID(_);let q=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),te=S.isInstancedMesh===!0,ie=S.isBatchedMesh===!0,ge=!!_.map,Fe=!!_.matcap,V=!!K,ze=!!_.aoMap,Re=!!_.lightMap,Le=!!_.bumpMap,Pe=!!_.normalMap,Ze=!!_.displacementMap,Ie=!!_.emissiveMap,Ye=!!_.metalnessMap,st=!!_.roughnessMap,yt=_.anisotropy>0,O=_.clearcoat>0,C=_.dispersion>0,ne=_.iridescence>0,fe=_.sheen>0,xe=_.transmission>0,le=yt&&!!_.anisotropyMap,Ue=O&&!!_.clearcoatMap,w=O&&!!_.clearcoatNormalMap,N=O&&!!_.clearcoatRoughnessMap,X=ne&&!!_.iridescenceMap,I=ne&&!!_.iridescenceThicknessMap,D=fe&&!!_.sheenColorMap,z=fe&&!!_.sheenRoughnessMap,H=!!_.specularMap,$=!!_.specularColorMap,ye=!!_.specularIntensityMap,G=xe&&!!_.transmissionMap,ue=xe&&!!_.thicknessMap,me=!!_.gradientMap,_e=!!_.alphaMap,pe=_.alphaTest>0,ce=!!_.alphaHash,Ce=!!_.extensions,Ge=rr;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let lt={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Te,fragmentShader:Ne,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ie,batchingColor:ie&&S._colorsTexture!==null,instancing:te,instancingColor:te&&S.instanceColor!==null,instancingMorph:te&&S.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ea,alphaToCoverage:!!_.alphaToCoverage,map:ge,matcap:Fe,envMap:V,envMapMode:V&&K.mapping,envMapCubeUVHeight:Z,aoMap:ze,lightMap:Re,bumpMap:Le,normalMap:Pe,displacementMap:h&&Ze,emissiveMap:Ie,normalMapObjectSpace:Pe&&_.normalMapType===a0,normalMapTangentSpace:Pe&&_.normalMapType===Lo,metalnessMap:Ye,roughnessMap:st,anisotropy:yt,anisotropyMap:le,clearcoat:O,clearcoatMap:Ue,clearcoatNormalMap:w,clearcoatRoughnessMap:N,dispersion:C,iridescence:ne,iridescenceMap:X,iridescenceThicknessMap:I,sheen:fe,sheenColorMap:D,sheenRoughnessMap:z,specularMap:H,specularColorMap:$,specularIntensityMap:ye,transmission:xe,transmissionMap:G,thicknessMap:ue,gradientMap:me,opaque:_.transparent===!1&&_.blending===Jr&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:pe,alphaHash:ce,combine:_.combine,mapUv:ge&&y(_.map.channel),aoMapUv:ze&&y(_.aoMap.channel),lightMapUv:Re&&y(_.lightMap.channel),bumpMapUv:Le&&y(_.bumpMap.channel),normalMapUv:Pe&&y(_.normalMap.channel),displacementMapUv:Ze&&y(_.displacementMap.channel),emissiveMapUv:Ie&&y(_.emissiveMap.channel),metalnessMapUv:Ye&&y(_.metalnessMap.channel),roughnessMapUv:st&&y(_.roughnessMap.channel),anisotropyMapUv:le&&y(_.anisotropyMap.channel),clearcoatMapUv:Ue&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:I&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:D&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:z&&y(_.sheenRoughnessMap.channel),specularMapUv:H&&y(_.specularMap.channel),specularColorMapUv:$&&y(_.specularColorMap.channel),specularIntensityMapUv:ye&&y(_.specularIntensityMap.channel),transmissionMapUv:G&&y(_.transmissionMap.channel),thicknessMapUv:ue&&y(_.thicknessMap.channel),alphaMapUv:_e&&y(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||yt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!W.attributes.uv&&(ge||_e),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:S.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ve,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ge&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ce&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&_.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function d(_){let g=[];if(_.shaderID?g.push(_.shaderID):(g.push(_.customVertexShaderID),g.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)g.push(T),g.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(M(g,_),A(g,_),g.push(n.outputColorSpace)),g.push(_.customProgramCacheKey),g.join()}function M(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)}function A(_,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let g=x[_.type],T;if(g){let R=Ui[g];T=ff.clone(R.uniforms)}else T=_.uniforms;return T}function v(_,g){let T;for(let R=0,S=u.length;R<S;R++){let B=u[R];if(B.cacheKey===g){T=B,++T.usedTimes;break}}return T===void 0&&(T=new P_(n,g,_,a),u.push(T)),T}function k(_){if(--_.usedTimes===0){let g=u.indexOf(_);u[g]=u[u.length-1],u.pop(),_.destroy()}}function L(_){l.remove(_)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:v,releaseProgram:k,releaseShaderCache:L,programs:u,dispose:E}}function D_(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function U_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function B0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function N0(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f,h,p,x,y,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function o(f,h,p,x,y,m){let d=s(f,h,p,x,y,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(f,h,p,x,y,m){let d=s(f,h,p,x,y,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||U_),i.length>1&&i.sort(h||B0),r.length>1&&r.sort(h||B0)}function u(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:c}}function F_(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new N0,n.set(i,[s])):r>=a.length?(s=new N0,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function B_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Oe};break;case"SpotLight":t={position:new j,direction:new j,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function N_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var O_=0;function z_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function H_(n){let e=new B_,t=N_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let r=new j,a=new ot,s=new ot;function o(c){let u=0,f=0,h=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,x=0,y=0,m=0,d=0,M=0,A=0,b=0,v=0,k=0,L=0;c.sort(z_);for(let _=0,g=c.length;_<g;_++){let T=c[_],R=T.color,S=T.intensity,B=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=R.r*S,f+=R.g*S,h+=R.b*S;else if(T.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(T.sh.coefficients[U],S);L++}else if(T.isDirectionalLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,Z=t.get(T);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=T.shadow.matrix,M++}i.directional[p]=U,p++}else if(T.isSpotLight){let U=e.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(R).multiplyScalar(S),U.distance=B,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,i.spot[y]=U;let K=T.shadow;if(T.map&&(i.spotLightMap[v]=T.map,v++,K.updateMatrices(T),T.castShadow&&k++),i.spotLightMatrix[y]=K.matrix,T.castShadow){let Z=t.get(T);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=W,b++}y++}else if(T.isRectAreaLight){let U=e.get(T);U.color.copy(R).multiplyScalar(S),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=U,m++}else if(T.isPointLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let K=T.shadow,Z=t.get(T);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,i.pointShadow[x]=Z,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=T.shadow.matrix,A++}i.point[x]=U,x++}else if(T.isHemisphereLight){let U=e.get(T);U.skyColor.copy(T.color).multiplyScalar(S),U.groundColor.copy(T.groundColor).multiplyScalar(S),i.hemi[d]=U,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let E=i.hash;(E.directionalLength!==p||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==M||E.numPointShadows!==A||E.numSpotShadows!==b||E.numSpotMaps!==v||E.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=b+v-k,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=L,E.directionalLength=p,E.pointLength=x,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=M,E.numPointShadows=A,E.numSpotShadows=b,E.numSpotMaps=v,E.numLightProbes=L,i.version=O_++)}function l(c,u){let f=0,h=0,p=0,x=0,y=0,m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let A=c[d];if(A.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(A.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),s.identity(),a.copy(A.matrixWorld),a.premultiply(m),s.extractRotation(a),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),x++}else if(A.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),h++}else if(A.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function O0(n){let e=new H_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function V_(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new O0(n),e.set(r,[o])):a>=s.length?(o=new O0(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`;function q_(n,e,t){let i=new is,r=new je,a=new je,s=new Mt,o=new ac({depthPacking:r0}),l=new sc,c={},u=t.maxTextureSize,f={[Ji]:on,[on]:Ji,[ln]:ln},h=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Gt;x.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qe(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let d=this.type;this.render=function(k,L,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||k.length===0)return;let _=n.getRenderTarget(),g=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ir),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let S=d!==Di&&this.type===Di,B=d===Di&&this.type!==Di;for(let W=0,U=k.length;W<U;W++){let K=k[W],Z=K.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let se=Z.getFrameExtents();if(r.multiply(se),a.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/se.x),r.x=a.x*se.x,Z.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/se.y),r.y=a.y*se.y,Z.mapSize.y=a.y)),Z.map===null||S===!0||B===!0){let he=this.type!==Di?{minFilter:zn,magFilter:zn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new li(r.x,r.y,he),Z.map.texture.name=K.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let oe=Z.getViewportCount();for(let he=0;he<oe;he++){let ve=Z.getViewport(he);s.set(a.x*ve.x,a.y*ve.y,a.x*ve.z,a.y*ve.w),R.viewport(s),Z.updateMatrices(K,he),i=Z.getFrustum(),b(L,E,Z.camera,K,this.type)}Z.isPointLightShadow!==!0&&this.type===Di&&M(Z,E),Z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(_,g,T)};function M(k,L){let E=e.update(y);h.defines.VSM_SAMPLES!==k.blurSamples&&(h.defines.VSM_SAMPLES=k.blurSamples,p.defines.VSM_SAMPLES=k.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new li(r.x,r.y)),h.uniforms.shadow_pass.value=k.map.texture,h.uniforms.resolution.value=k.mapSize,h.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(L,null,E,h,y,null),p.uniforms.shadow_pass.value=k.mapPass.texture,p.uniforms.resolution.value=k.mapSize,p.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(L,null,E,p,y,null)}function A(k,L,E,_){let g=null,T=E.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(T!==void 0)g=T;else if(g=E.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let R=g.uuid,S=L.uuid,B=c[R];B===void 0&&(B={},c[R]=B);let W=B[S];W===void 0&&(W=g.clone(),B[S]=W,L.addEventListener("dispose",v)),g=W}if(g.visible=L.visible,g.wireframe=L.wireframe,_===Di?g.side=L.shadowSide!==null?L.shadowSide:L.side:g.side=L.shadowSide!==null?L.shadowSide:f[L.side],g.alphaMap=L.alphaMap,g.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,g.map=L.map,g.clipShadows=L.clipShadows,g.clippingPlanes=L.clippingPlanes,g.clipIntersection=L.clipIntersection,g.displacementMap=L.displacementMap,g.displacementScale=L.displacementScale,g.displacementBias=L.displacementBias,g.wireframeLinewidth=L.wireframeLinewidth,g.linewidth=L.linewidth,E.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let R=n.properties.get(g);R.light=E}return g}function b(k,L,E,_,g){if(k.visible===!1)return;if(k.layers.test(L.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&g===Di)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,k.matrixWorld);let S=e.update(k),B=k.material;if(Array.isArray(B)){let W=S.groups;for(let U=0,K=W.length;U<K;U++){let Z=W[U],se=B[Z.materialIndex];if(se&&se.visible){let oe=A(k,se,_,g);k.onBeforeShadow(n,k,L,E,S,oe,Z),n.renderBufferDirect(E,null,S,oe,k,Z),k.onAfterShadow(n,k,L,E,S,oe,Z)}}}else if(B.visible){let W=A(k,B,_,g);k.onBeforeShadow(n,k,L,E,S,W,null),n.renderBufferDirect(E,null,S,W,k,null),k.onAfterShadow(n,k,L,E,S,W,null)}}let R=k.children;for(let S=0,B=R.length;S<B;S++)b(R[S],L,E,_,g)}function v(k){k.target.removeEventListener("dispose",v);for(let E in c){let _=c[E],g=k.target.uuid;g in _&&(_[g].dispose(),delete _[g])}}}var X_={[yc]:vc,[_c]:Sc,[Mc]:wc,[Qr]:bc,[vc]:yc,[Sc]:_c,[wc]:Mc,[bc]:Qr};function Y_(n,e){function t(){let G=!1,ue=new Mt,me=null,_e=new Mt(0,0,0,0);return{setMask:function(pe){me!==pe&&!G&&(n.colorMask(pe,pe,pe,pe),me=pe)},setLocked:function(pe){G=pe},setClear:function(pe,ce,Ce,Ge,lt){lt===!0&&(pe*=Ge,ce*=Ge,Ce*=Ge),ue.set(pe,ce,Ce,Ge),_e.equals(ue)===!1&&(n.clearColor(pe,ce,Ce,Ge),_e.copy(ue))},reset:function(){G=!1,me=null,_e.set(-1,0,0,0)}}}function i(){let G=!1,ue=!1,me=null,_e=null,pe=null;return{setReversed:function(ce){if(ue!==ce){let Ce=e.get("EXT_clip_control");ce?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ue=ce;let Ge=pe;pe=null,this.setClear(Ge)}},getReversed:function(){return ue},setTest:function(ce){ce?q(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(ce){me!==ce&&!G&&(n.depthMask(ce),me=ce)},setFunc:function(ce){if(ue&&(ce=X_[ce]),_e!==ce){switch(ce){case yc:n.depthFunc(n.NEVER);break;case vc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=ce}},setLocked:function(ce){G=ce},setClear:function(ce){pe!==ce&&(ue&&(ce=1-ce),n.clearDepth(ce),pe=ce)},reset:function(){G=!1,me=null,_e=null,pe=null,ue=!1}}}function r(){let G=!1,ue=null,me=null,_e=null,pe=null,ce=null,Ce=null,Ge=null,lt=null;return{setTest:function(Ke){G||(Ke?q(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(Ke){ue!==Ke&&!G&&(n.stencilMask(Ke),ue=Ke)},setFunc:function(Ke,kt,hn){(me!==Ke||_e!==kt||pe!==hn)&&(n.stencilFunc(Ke,kt,hn),me=Ke,_e=kt,pe=hn)},setOp:function(Ke,kt,hn){(ce!==Ke||Ce!==kt||Ge!==hn)&&(n.stencilOp(Ke,kt,hn),ce=Ke,Ce=kt,Ge=hn)},setLocked:function(Ke){G=Ke},setClear:function(Ke){lt!==Ke&&(n.clearStencil(Ke),lt=Ke)},reset:function(){G=!1,ue=null,me=null,_e=null,pe=null,ce=null,Ce=null,Ge=null,lt=null}}}let a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],x=null,y=!1,m=null,d=null,M=null,A=null,b=null,v=null,k=null,L=new Oe(0,0,0),E=0,_=!1,g=null,T=null,R=null,S=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Z)[1]),U=K>=1):Z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),U=K>=2);let se=null,oe={},he=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),Te=new Mt().fromArray(he),Ne=new Mt().fromArray(ve);function Ee(G,ue,me,_e){let pe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(G,ce),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<me;Ce++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ue+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ce}let ee={};ee[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),q(n.DEPTH_TEST),s.setFunc(Qr),Le(!1),Pe(uh),q(n.CULL_FACE),ze(ir);function q(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function Y(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function te(G,ue){return f[G]!==ue?(n.bindFramebuffer(G,ue),f[G]=ue,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function ie(G,ue){let me=p,_e=!1;if(G){me=h.get(ue),me===void 0&&(me=[],h.set(ue,me));let pe=G.textures;if(me.length!==pe.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ce=pe.length;ce<Ce;ce++)me[ce]=n.COLOR_ATTACHMENT0+ce;me.length=pe.length,_e=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,_e=!0);_e&&n.drawBuffers(me)}function ge(G){return x!==G?(n.useProgram(G),x=G,!0):!1}let Fe={[Cr]:n.FUNC_ADD,[km]:n.FUNC_SUBTRACT,[Pm]:n.FUNC_REVERSE_SUBTRACT};Fe[Lm]=n.MIN,Fe[Im]=n.MAX;let V={[Dm]:n.ZERO,[Um]:n.ONE,[Fm]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[Vm]:n.SRC_ALPHA_SATURATE,[zm]:n.DST_COLOR,[Nm]:n.DST_ALPHA,[Bm]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[Hm]:n.ONE_MINUS_DST_COLOR,[Om]:n.ONE_MINUS_DST_ALPHA,[Gm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[Xm]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(G,ue,me,_e,pe,ce,Ce,Ge,lt,Ke){if(G===ir){y===!0&&(Y(n.BLEND),y=!1);return}if(y===!1&&(q(n.BLEND),y=!0),G!==Rm){if(G!==m||Ke!==_){if((d!==Cr||b!==Cr)&&(n.blendEquation(n.FUNC_ADD),d=Cr,b=Cr),Ke)switch(G){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,A=null,v=null,k=null,L.set(0,0,0),E=0,m=G,_=Ke}return}pe=pe||ue,ce=ce||me,Ce=Ce||_e,(ue!==d||pe!==b)&&(n.blendEquationSeparate(Fe[ue],Fe[pe]),d=ue,b=pe),(me!==M||_e!==A||ce!==v||Ce!==k)&&(n.blendFuncSeparate(V[me],V[_e],V[ce],V[Ce]),M=me,A=_e,v=ce,k=Ce),(Ge.equals(L)===!1||lt!==E)&&(n.blendColor(Ge.r,Ge.g,Ge.b,lt),L.copy(Ge),E=lt),m=G,_=!1}function Re(G,ue){G.side===ln?Y(n.CULL_FACE):q(n.CULL_FACE);let me=G.side===on;ue&&(me=!me),Le(me),G.blending===Jr&&G.transparent===!1?ze(ir):ze(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),a.setMask(G.colorWrite);let _e=G.stencilWrite;o.setTest(_e),_e&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ie(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(G){g!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),g=G)}function Pe(G){G!==Em?(q(n.CULL_FACE),G!==T&&(G===uh?n.cullFace(n.BACK):G===Cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),T=G}function Ze(G){G!==R&&(U&&n.lineWidth(G),R=G)}function Ie(G,ue,me){G?(q(n.POLYGON_OFFSET_FILL),(S!==ue||B!==me)&&(n.polygonOffset(ue,me),S=ue,B=me)):Y(n.POLYGON_OFFSET_FILL)}function Ye(G){G?q(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function st(G){G===void 0&&(G=n.TEXTURE0+W-1),se!==G&&(n.activeTexture(G),se=G)}function yt(G,ue,me){me===void 0&&(se===null?me=n.TEXTURE0+W-1:me=se);let _e=oe[me];_e===void 0&&(_e={type:void 0,texture:void 0},oe[me]=_e),(_e.type!==G||_e.texture!==ue)&&(se!==me&&(n.activeTexture(me),se=me),n.bindTexture(G,ue||ee[G]),_e.type=G,_e.texture=ue)}function O(){let G=oe[se];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function w(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function I(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function D(G){Te.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Te.copy(G))}function z(G){Ne.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Ne.copy(G))}function H(G,ue){let me=c.get(ue);me===void 0&&(me=new WeakMap,c.set(ue,me));let _e=me.get(G);_e===void 0&&(_e=n.getUniformBlockIndex(ue,G.name),me.set(G,_e))}function $(G,ue){let _e=c.get(ue).get(G);l.get(ue)!==_e&&(n.uniformBlockBinding(ue,_e,G.__bindingPointIndex),l.set(ue,_e))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,oe={},f={},h=new WeakMap,p=[],x=null,y=!1,m=null,d=null,M=null,A=null,b=null,v=null,k=null,L=new Oe(0,0,0),E=0,_=!1,g=null,T=null,R=null,S=null,B=null,Te.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:q,disable:Y,bindFramebuffer:te,drawBuffers:ie,useProgram:ge,setBlending:ze,setMaterial:Re,setFlipSided:Le,setCullFace:Pe,setLineWidth:Ze,setPolygonOffset:Ie,setScissorTest:Ye,activeTexture:st,bindTexture:yt,unbindTexture:O,compressedTexImage2D:C,compressedTexImage3D:ne,texImage2D:X,texImage3D:I,updateUBOMapping:H,uniformBlockBinding:$,texStorage2D:w,texStorage3D:N,texSubImage2D:fe,texSubImage3D:xe,compressedTexSubImage2D:le,compressedTexSubImage3D:Ue,scissor:D,viewport:z,reset:ye}}function K_(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,C){return p?new OffscreenCanvas(O,C):ja("canvas")}function y(O,C,ne){let fe=1,xe=yt(O);if((xe.width>ne||xe.height>ne)&&(fe=ne/Math.max(xe.width,xe.height)),fe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let le=Math.floor(fe*xe.width),Ue=Math.floor(fe*xe.height);f===void 0&&(f=x(le,Ue));let w=C?x(le,Ue):f;return w.width=le,w.height=Ue,w.getContext("2d").drawImage(O,0,0,le,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+le+"x"+Ue+")."),w}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),O;return O}function m(O){return O.generateMipmaps}function d(O){n.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(O,C,ne,fe,xe=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let le=C;if(C===n.RED&&(ne===n.FLOAT&&(le=n.R32F),ne===n.HALF_FLOAT&&(le=n.R16F),ne===n.UNSIGNED_BYTE&&(le=n.R8)),C===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(le=n.R8UI),ne===n.UNSIGNED_SHORT&&(le=n.R16UI),ne===n.UNSIGNED_INT&&(le=n.R32UI),ne===n.BYTE&&(le=n.R8I),ne===n.SHORT&&(le=n.R16I),ne===n.INT&&(le=n.R32I)),C===n.RG&&(ne===n.FLOAT&&(le=n.RG32F),ne===n.HALF_FLOAT&&(le=n.RG16F),ne===n.UNSIGNED_BYTE&&(le=n.RG8)),C===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(le=n.RG8UI),ne===n.UNSIGNED_SHORT&&(le=n.RG16UI),ne===n.UNSIGNED_INT&&(le=n.RG32UI),ne===n.BYTE&&(le=n.RG8I),ne===n.SHORT&&(le=n.RG16I),ne===n.INT&&(le=n.RG32I)),C===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(le=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(le=n.RGB16UI),ne===n.UNSIGNED_INT&&(le=n.RGB32UI),ne===n.BYTE&&(le=n.RGB8I),ne===n.SHORT&&(le=n.RGB16I),ne===n.INT&&(le=n.RGB32I)),C===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),ne===n.UNSIGNED_INT&&(le=n.RGBA32UI),ne===n.BYTE&&(le=n.RGBA8I),ne===n.SHORT&&(le=n.RGBA16I),ne===n.INT&&(le=n.RGBA32I)),C===n.RGB&&(ne===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),C===n.RGBA){let Ue=xe?no:xt.getTransfer(fe);ne===n.FLOAT&&(le=n.RGBA32F),ne===n.HALF_FLOAT&&(le=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(le=Ue===bt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function b(O,C){let ne;return O?C===null||C===Dr||C===ls?ne=n.DEPTH24_STENCIL8:C===wi?ne=n.DEPTH32F_STENCIL8:C===os&&(ne=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Dr||C===ls?ne=n.DEPTH_COMPONENT24:C===wi?ne=n.DEPTH_COMPONENT32F:C===os&&(ne=n.DEPTH_COMPONENT16),ne}function v(O,C){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==zn&&O.minFilter!==_i?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function k(O){let C=O.target;C.removeEventListener("dispose",k),E(C),C.isVideoTexture&&u.delete(C)}function L(O){let C=O.target;C.removeEventListener("dispose",L),g(C)}function E(O){let C=i.get(O);if(C.__webglInit===void 0)return;let ne=O.source,fe=h.get(ne);if(fe){let xe=fe[C.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&_(O),Object.keys(fe).length===0&&h.delete(ne)}i.remove(O)}function _(O){let C=i.get(O);n.deleteTexture(C.__webglTexture);let ne=O.source,fe=h.get(ne);delete fe[C.__cacheKey],s.memory.textures--}function g(O){let C=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(C.__webglFramebuffer[fe]))for(let xe=0;xe<C.__webglFramebuffer[fe].length;xe++)n.deleteFramebuffer(C.__webglFramebuffer[fe][xe]);else n.deleteFramebuffer(C.__webglFramebuffer[fe]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[fe])}else{if(Array.isArray(C.__webglFramebuffer))for(let fe=0;fe<C.__webglFramebuffer.length;fe++)n.deleteFramebuffer(C.__webglFramebuffer[fe]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let fe=0;fe<C.__webglColorRenderbuffer.length;fe++)C.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[fe]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ne=O.textures;for(let fe=0,xe=ne.length;fe<xe;fe++){let le=i.get(ne[fe]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(ne[fe])}i.remove(O)}let T=0;function R(){T=0}function S(){let O=T;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),T+=1,O}function B(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function W(O,C){let ne=i.get(O);if(O.isVideoTexture&&Ye(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ne.__version!==O.version){let fe=O.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ne,O,C);return}}else O.isExternalTexture&&(ne.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+C)}function U(O,C){let ne=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){ee(ne,O,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+C)}function K(O,C){let ne=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){ee(ne,O,C);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+C)}function Z(O,C){let ne=i.get(O);if(O.version>0&&ne.__version!==O.version){q(ne,O,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+C)}let se={[Rr]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},oe={[zn]:n.NEAREST,[n0]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[_i]:n.LINEAR,[Ec]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},he={[s0]:n.NEVER,[d0]:n.ALWAYS,[o0]:n.LESS,[Sh]:n.LEQUAL,[l0]:n.EQUAL,[u0]:n.GEQUAL,[c0]:n.GREATER,[f0]:n.NOTEQUAL};function ve(O,C){if(C.type===wi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===_i||C.magFilter===Ec||C.magFilter===Eo||C.magFilter===Ir||C.minFilter===_i||C.minFilter===Ec||C.minFilter===Eo||C.minFilter===Ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,se[C.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,se[C.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,se[C.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,oe[C.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,oe[C.minFilter]),C.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,he[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zn||C.minFilter!==Eo&&C.minFilter!==Ir||C.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Te(O,C){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",k));let fe=C.source,xe=h.get(fe);xe===void 0&&(xe={},h.set(fe,xe));let le=B(C);if(le!==O.__cacheKey){xe[le]===void 0&&(xe[le]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,ne=!0),xe[le].usedTimes++;let Ue=xe[O.__cacheKey];Ue!==void 0&&(xe[O.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(C)),O.__cacheKey=le,O.__webglTexture=xe[le].texture}return ne}function Ne(O,C,ne){return Math.floor(Math.floor(O/ne)/C)}function Ee(O,C,ne,fe){let le=O.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,ne,fe,C.data);else{le.sort((I,D)=>I.start-D.start);let Ue=0;for(let I=1;I<le.length;I++){let D=le[Ue],z=le[I],H=D.start+D.count,$=Ne(z.start,C.width,4),ye=Ne(D.start,C.width,4);z.start<=H+1&&$===ye&&Ne(z.start+z.count-1,C.width,4)===$?D.count=Math.max(D.count,z.start+z.count-D.start):(++Ue,le[Ue]=z)}le.length=Ue+1;let w=n.getParameter(n.UNPACK_ROW_LENGTH),N=n.getParameter(n.UNPACK_SKIP_PIXELS),X=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let I=0,D=le.length;I<D;I++){let z=le[I],H=Math.floor(z.start/4),$=Math.ceil(z.count/4),ye=H%C.width,G=Math.floor(H/C.width),ue=$,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,ye,G,ue,me,ne,fe,C.data)}O.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,w),n.pixelStorei(n.UNPACK_SKIP_PIXELS,N),n.pixelStorei(n.UNPACK_SKIP_ROWS,X)}}function ee(O,C,ne){let fe=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(fe=n.TEXTURE_3D);let xe=Te(O,C),le=C.source;t.bindTexture(fe,O.__webglTexture,n.TEXTURE0+ne);let Ue=i.get(le);if(le.version!==Ue.__version||xe===!0){t.activeTexture(n.TEXTURE0+ne);let w=xt.getPrimaries(xt.workingColorSpace),N=C.colorSpace===ar?null:xt.getPrimaries(C.colorSpace),X=C.colorSpace===ar||w===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let I=y(C.image,!1,r.maxTextureSize);I=st(C,I);let D=a.convert(C.format,C.colorSpace),z=a.convert(C.type),H=A(C.internalFormat,D,z,C.colorSpace,C.isVideoTexture);ve(fe,C);let $,ye=C.mipmaps,G=C.isVideoTexture!==!0,ue=Ue.__version===void 0||xe===!0,me=le.dataReady,_e=v(C,I);if(C.isDepthTexture)H=b(C.format===cs,C.type),ue&&(G?t.texStorage2D(n.TEXTURE_2D,1,H,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,H,I.width,I.height,0,D,z,null));else if(C.isDataTexture)if(ye.length>0){G&&ue&&t.texStorage2D(n.TEXTURE_2D,_e,H,ye[0].width,ye[0].height);for(let pe=0,ce=ye.length;pe<ce;pe++)$=ye[pe],G?me&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,$.width,$.height,D,z,$.data):t.texImage2D(n.TEXTURE_2D,pe,H,$.width,$.height,0,D,z,$.data);C.generateMipmaps=!1}else G?(ue&&t.texStorage2D(n.TEXTURE_2D,_e,H,I.width,I.height),me&&Ee(C,I,D,z)):t.texImage2D(n.TEXTURE_2D,0,H,I.width,I.height,0,D,z,I.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){G&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,H,ye[0].width,ye[0].height,I.depth);for(let pe=0,ce=ye.length;pe<ce;pe++)if($=ye[pe],C.format!==ui)if(D!==null)if(G){if(me)if(C.layerUpdates.size>0){let Ce=kh($.width,$.height,C.format,C.type);for(let Ge of C.layerUpdates){let lt=$.data.subarray(Ge*Ce/$.data.BYTES_PER_ELEMENT,(Ge+1)*Ce/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ge,$.width,$.height,1,D,lt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,I.depth,D,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,H,$.width,$.height,I.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,I.depth,D,z,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,H,$.width,$.height,I.depth,0,D,z,$.data)}else{G&&ue&&t.texStorage2D(n.TEXTURE_2D,_e,H,ye[0].width,ye[0].height);for(let pe=0,ce=ye.length;pe<ce;pe++)$=ye[pe],C.format!==ui?D!==null?G?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,$.width,$.height,D,$.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,H,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?me&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,$.width,$.height,D,z,$.data):t.texImage2D(n.TEXTURE_2D,pe,H,$.width,$.height,0,D,z,$.data)}else if(C.isDataArrayTexture)if(G){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,H,I.width,I.height,I.depth),me)if(C.layerUpdates.size>0){let pe=kh(I.width,I.height,C.format,C.type);for(let ce of C.layerUpdates){let Ce=I.data.subarray(ce*pe/I.data.BYTES_PER_ELEMENT,(ce+1)*pe/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,I.width,I.height,1,D,z,Ce)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,D,z,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,I.width,I.height,I.depth,0,D,z,I.data);else if(C.isData3DTexture)G?(ue&&t.texStorage3D(n.TEXTURE_3D,_e,H,I.width,I.height,I.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,D,z,I.data)):t.texImage3D(n.TEXTURE_3D,0,H,I.width,I.height,I.depth,0,D,z,I.data);else if(C.isFramebufferTexture){if(ue)if(G)t.texStorage2D(n.TEXTURE_2D,_e,H,I.width,I.height);else{let pe=I.width,ce=I.height;for(let Ce=0;Ce<_e;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,H,pe,ce,0,D,z,null),pe>>=1,ce>>=1}}else if(ye.length>0){if(G&&ue){let pe=yt(ye[0]);t.texStorage2D(n.TEXTURE_2D,_e,H,pe.width,pe.height)}for(let pe=0,ce=ye.length;pe<ce;pe++)$=ye[pe],G?me&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,D,z,$):t.texImage2D(n.TEXTURE_2D,pe,H,D,z,$);C.generateMipmaps=!1}else if(G){if(ue){let pe=yt(I);t.texStorage2D(n.TEXTURE_2D,_e,H,pe.width,pe.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,D,z,I)}else t.texImage2D(n.TEXTURE_2D,0,H,D,z,I);m(C)&&d(fe),Ue.__version=le.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function q(O,C,ne){if(C.image.length!==6)return;let fe=Te(O,C),xe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+ne);let le=i.get(xe);if(xe.version!==le.__version||fe===!0){t.activeTexture(n.TEXTURE0+ne);let Ue=xt.getPrimaries(xt.workingColorSpace),w=C.colorSpace===ar?null:xt.getPrimaries(C.colorSpace),N=C.colorSpace===ar||Ue===w?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let X=C.isCompressedTexture||C.image[0].isCompressedTexture,I=C.image[0]&&C.image[0].isDataTexture,D=[];for(let ce=0;ce<6;ce++)!X&&!I?D[ce]=y(C.image[ce],!0,r.maxCubemapSize):D[ce]=I?C.image[ce].image:C.image[ce],D[ce]=st(C,D[ce]);let z=D[0],H=a.convert(C.format,C.colorSpace),$=a.convert(C.type),ye=A(C.internalFormat,H,$,C.colorSpace),G=C.isVideoTexture!==!0,ue=le.__version===void 0||fe===!0,me=xe.dataReady,_e=v(C,z);ve(n.TEXTURE_CUBE_MAP,C);let pe;if(X){G&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,ye,z.width,z.height);for(let ce=0;ce<6;ce++){pe=D[ce].mipmaps;for(let Ce=0;Ce<pe.length;Ce++){let Ge=pe[Ce];C.format!==ui?H!==null?G?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,Ge.width,Ge.height,H,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,ye,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,Ge.width,Ge.height,H,$,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,ye,Ge.width,Ge.height,0,H,$,Ge.data)}}}else{if(pe=C.mipmaps,G&&ue){pe.length>0&&_e++;let ce=yt(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,ye,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(I){G?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,D[ce].width,D[ce].height,H,$,D[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ye,D[ce].width,D[ce].height,0,H,$,D[ce].data);for(let Ce=0;Ce<pe.length;Ce++){let lt=pe[Ce].image[ce].image;G?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,lt.width,lt.height,H,$,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,ye,lt.width,lt.height,0,H,$,lt.data)}}else{G?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,H,$,D[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ye,H,$,D[ce]);for(let Ce=0;Ce<pe.length;Ce++){let Ge=pe[Ce];G?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,H,$,Ge.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,ye,H,$,Ge.image[ce])}}}m(C)&&d(n.TEXTURE_CUBE_MAP),le.__version=xe.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Y(O,C,ne,fe,xe,le){let Ue=a.convert(ne.format,ne.colorSpace),w=a.convert(ne.type),N=A(ne.internalFormat,Ue,w,ne.colorSpace),X=i.get(C),I=i.get(ne);if(I.__renderTarget=C,!X.__hasExternalTextures){let D=Math.max(1,C.width>>le),z=Math.max(1,C.height>>le);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,le,N,D,z,C.depth,0,Ue,w,null):t.texImage2D(xe,le,N,D,z,0,Ue,w,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),Ie(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,xe,I.__webglTexture,0,Ze(C)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,xe,I.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(O,C,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,O),C.depthBuffer){let fe=C.depthTexture,xe=fe&&fe.isDepthTexture?fe.type:null,le=b(C.stencilBuffer,xe),Ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=Ze(C);Ie(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,w,le,C.width,C.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,w,le,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,le,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,O)}else{let fe=C.textures;for(let xe=0;xe<fe.length;xe++){let le=fe[xe],Ue=a.convert(le.format,le.colorSpace),w=a.convert(le.type),N=A(le.internalFormat,Ue,w,le.colorSpace),X=Ze(C);ne&&Ie(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,N,C.width,C.height):Ie(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,N,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,N,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=i.get(C.depthTexture);fe.__renderTarget=C,(!fe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);let xe=fe.__webglTexture,le=Ze(C);if(C.depthTexture.format===Za)Ie(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xe,0);else if(C.depthTexture.format===cs)Ie(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function ge(O){let C=i.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let fe=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),fe){let xe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,fe.removeEventListener("dispose",xe)};fe.addEventListener("dispose",xe),C.__depthDisposeCallback=xe}C.__boundDepthTexture=fe}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let fe=O.texture.mipmaps;fe&&fe.length>0?ie(C.__webglFramebuffer[0],O):ie(C.__webglFramebuffer,O)}else if(ne){C.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[fe]),C.__webglDepthbuffer[fe]===void 0)C.__webglDepthbuffer[fe]=n.createRenderbuffer(),te(C.__webglDepthbuffer[fe],O,!1);else{let xe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,le)}}else{let fe=O.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),te(C.__webglDepthbuffer,O,!1);else{let xe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(O,C,ne){let fe=i.get(O);C!==void 0&&Y(fe.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&ge(O)}function V(O){let C=O.texture,ne=i.get(O),fe=i.get(C);O.addEventListener("dispose",L);let xe=O.textures,le=O.isWebGLCubeRenderTarget===!0,Ue=xe.length>1;if(Ue||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=C.version,s.memory.textures++),le){ne.__webglFramebuffer=[];for(let w=0;w<6;w++)if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer[w]=[];for(let N=0;N<C.mipmaps.length;N++)ne.__webglFramebuffer[w][N]=n.createFramebuffer()}else ne.__webglFramebuffer[w]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer=[];for(let w=0;w<C.mipmaps.length;w++)ne.__webglFramebuffer[w]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let w=0,N=xe.length;w<N;w++){let X=i.get(xe[w]);X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture(),s.memory.textures++)}if(O.samples>0&&Ie(O)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let w=0;w<xe.length;w++){let N=xe[w];ne.__webglColorRenderbuffer[w]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[w]);let X=a.convert(N.format,N.colorSpace),I=a.convert(N.type),D=A(N.internalFormat,X,I,N.colorSpace,O.isXRRenderTarget===!0),z=Ze(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,D,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.RENDERBUFFER,ne.__webglColorRenderbuffer[w])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),te(ne.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),ve(n.TEXTURE_CUBE_MAP,C);for(let w=0;w<6;w++)if(C.mipmaps&&C.mipmaps.length>0)for(let N=0;N<C.mipmaps.length;N++)Y(ne.__webglFramebuffer[w][N],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+w,N);else Y(ne.__webglFramebuffer[w],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+w,0);m(C)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let w=0,N=xe.length;w<N;w++){let X=xe[w],I=i.get(X),D=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(D=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,I.__webglTexture),ve(D,X),Y(ne.__webglFramebuffer,O,X,n.COLOR_ATTACHMENT0+w,D,0),m(X)&&d(D)}t.unbindTexture()}else{let w=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(w=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(w,fe.__webglTexture),ve(w,C),C.mipmaps&&C.mipmaps.length>0)for(let N=0;N<C.mipmaps.length;N++)Y(ne.__webglFramebuffer[N],O,C,n.COLOR_ATTACHMENT0,w,N);else Y(ne.__webglFramebuffer,O,C,n.COLOR_ATTACHMENT0,w,0);m(C)&&d(w),t.unbindTexture()}O.depthBuffer&&ge(O)}function ze(O){let C=O.textures;for(let ne=0,fe=C.length;ne<fe;ne++){let xe=C[ne];if(m(xe)){let le=M(O),Ue=i.get(xe).__webglTexture;t.bindTexture(le,Ue),d(le),t.unbindTexture()}}}let Re=[],Le=[];function Pe(O){if(O.samples>0){if(Ie(O)===!1){let C=O.textures,ne=O.width,fe=O.height,xe=n.COLOR_BUFFER_BIT,le=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(O),w=C.length>1;if(w)for(let X=0;X<C.length;X++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let N=O.texture.mipmaps;N&&N.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let X=0;X<C.length;X++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),w){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[X]);let I=i.get(C[X]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,ne,fe,0,0,ne,fe,xe,n.NEAREST),l===!0&&(Re.length=0,Le.length=0,Re.push(n.COLOR_ATTACHMENT0+X),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Re.push(le),Le.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),w)for(let X=0;X<C.length;X++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[X]);let I=i.get(C[X]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let C=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Ze(O){return Math.min(r.maxSamples,O.samples)}function Ie(O){let C=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ye(O){let C=s.render.frame;u.get(O)!==C&&(u.set(O,C),O.update())}function st(O,C){let ne=O.colorSpace,fe=O.format,xe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==ea&&ne!==ar&&(xt.getTransfer(ne)===bt?(fe!==ui||xe!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),C}function yt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=S,this.resetTextureUnits=R,this.setTexture2D=W,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=Z,this.rebindTextures=Fe,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Ie}function $_(n,e){function t(i,r=ar){let a,s=xt.getTransfer(r);if(i===Si)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return n.BYTE;if(i===gh)return n.SHORT;if(i===os)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Ur)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===Mh)return n.RGB;if(i===ui)return n.RGBA;if(i===Za)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Pc)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Co||i===Ro||i===ko||i===Po)if(s===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Co)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Co)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===Fc||i===Bc||i===Nc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Uc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===zc||i===Hc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Oc||i===zc)return s===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Hc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===Yc||i===Kc||i===$c||i===Zc||i===jc||i===Jc||i===Qc||i===ef||i===tf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Vc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ef)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tf)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nf||i===rf||i===af)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===nf)return s===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===af)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sf||i===of||i===lf||i===cf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===sf)return a.COMPRESSED_RED_RGTC1_EXT;if(i===of)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:Z_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Qi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new Gh,d={},M=t.getContextAttributes(),A=null,b=null,v=[],k=[],L=new je,E=null,_=new Ft;_.viewport=new Mt;let g=new Ft;g.viewport=new Mt;let T=[_,g],R=new xc,S=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let q=v[ee];return q===void 0&&(q=new ns,v[ee]=q),q.getTargetRaySpace()},this.getControllerGrip=function(ee){let q=v[ee];return q===void 0&&(q=new ns,v[ee]=q),q.getGripSpace()},this.getHand=function(ee){let q=v[ee];return q===void 0&&(q=new ns,v[ee]=q),q.getHandSpace()};function W(ee){let q=k.indexOf(ee.inputSource);if(q===-1)return;let Y=v[q];Y!==void 0&&(Y.update(ee.inputSource,ee.frame,c||s),Y.dispatchEvent({type:ee.type,data:ee.inputSource}))}function U(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",K);for(let ee=0;ee<v.length;ee++){let q=k[ee];q!==null&&(k[ee]=null,v[ee].disconnect(q))}S=null,B=null,m.reset();for(let ee in d)delete d[ee];e.setRenderTarget(A),p=null,h=null,f=null,r=null,b=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",U),r.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,te=null,ie=null;M.depth&&(ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=M.stencil?cs:Za,te=M.stencil?ls:Dr);let ge={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(ge),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new li(h.textureWidth,h.textureHeight,{format:ui,type:Si,depthTexture:new ho(h.textureWidth,h.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new li(p.framebufferWidth,p.framebufferHeight,{format:ui,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(ee){for(let q=0;q<ee.removed.length;q++){let Y=ee.removed[q],te=k.indexOf(Y);te>=0&&(k[te]=null,v[te].disconnect(Y))}for(let q=0;q<ee.added.length;q++){let Y=ee.added[q],te=k.indexOf(Y);if(te===-1){for(let ge=0;ge<v.length;ge++)if(ge>=k.length){k.push(Y),te=ge;break}else if(k[ge]===null){k[ge]=Y,te=ge;break}if(te===-1)break}let ie=v[te];ie&&ie.connect(Y)}}let Z=new j,se=new j;function oe(ee,q,Y){Z.setFromMatrixPosition(q.matrixWorld),se.setFromMatrixPosition(Y.matrixWorld);let te=Z.distanceTo(se),ie=q.projectionMatrix.elements,ge=Y.projectionMatrix.elements,Fe=ie[14]/(ie[10]-1),V=ie[14]/(ie[10]+1),ze=(ie[9]+1)/ie[5],Re=(ie[9]-1)/ie[5],Le=(ie[8]-1)/ie[0],Pe=(ge[8]+1)/ge[0],Ze=Fe*Le,Ie=Fe*Pe,Ye=te/(-Le+Pe),st=Ye*-Le;if(q.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(st),ee.translateZ(Ye),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ie[10]===-1)ee.projectionMatrix.copy(q.projectionMatrix),ee.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let yt=Fe+Ye,O=V+Ye,C=Ze-st,ne=Ie+(te-st),fe=ze*V/O*yt,xe=Re*V/O*yt;ee.projectionMatrix.makePerspective(C,ne,fe,xe,yt,O),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function he(ee,q){q===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(q.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let q=ee.near,Y=ee.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),R.near=g.near=_.near=q,R.far=g.far=_.far=Y,(S!==R.near||B!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),S=R.near,B=R.far),R.layers.mask=ee.layers.mask|6,_.layers.mask=R.layers.mask&3,g.layers.mask=R.layers.mask&5;let te=ee.parent,ie=R.cameras;he(R,te);for(let ge=0;ge<ie.length;ge++)he(ie[ge],te);ie.length===2?oe(R,_,g):R.projectionMatrix.copy(_.projectionMatrix),ve(ee,R,te)};function ve(ee,q,Y){Y===null?ee.matrix.copy(q.matrixWorld):(ee.matrix.copy(Y.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(q.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(q.projectionMatrix),ee.projectionMatrixInverse.copy(q.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ro*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(ee){return d[ee]};let Te=null;function Ne(ee,q){if(u=q.getViewerPose(c||s),x=q,u!==null){let Y=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let te=!1;Y.length!==R.cameras.length&&(R.cameras.length=0,te=!0);for(let V=0;V<Y.length;V++){let ze=Y[V],Re=null;if(p!==null)Re=p.getViewport(ze);else{let Pe=f.getViewSubImage(h,ze);Re=Pe.viewport,V===0&&(e.setRenderTargetTextures(b,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(b))}let Le=T[V];Le===void 0&&(Le=new Ft,Le.layers.enable(V),Le.viewport=new Mt,T[V]=Le),Le.matrix.fromArray(ze.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ze.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Re.x,Re.y,Re.width,Re.height),V===0&&(R.matrix.copy(Le.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),te===!0&&R.cameras.push(Le)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let V=f.getDepthInformation(Y[0]);V&&V.isValid&&V.texture&&m.init(V,r.renderState)}if(ie&&ie.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let V=0;V<Y.length;V++){let ze=Y[V].camera;if(ze){let Re=d[ze];Re||(Re=new po,d[ze]=Re);let Le=f.getCameraImage(ze);Re.sourceTexture=Le}}}}for(let Y=0;Y<v.length;Y++){let te=k[Y],ie=v[Y];te!==null&&ie!==void 0&&ie.update(te,q,c||s)}Te&&Te(ee,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let Ee=new z0;Ee.setAnimationLoop(Ne),this.setAnimationLoop=function(ee){Te=ee},this.dispose=function(){}}},da=new $n,J_=new ot;function Q_(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Eh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,A,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(m,d):d.isMeshToonMaterial?(a(m,d),f(m,d)):d.isMeshPhongMaterial?(a(m,d),u(m,d)):d.isMeshStandardMaterial?(a(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(a(m,d),x(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),y(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),A=M.envMap,b=M.envMapRotation;A&&(m.envMap.value=A,da.copy(b),da.x*=-1,da.y*=-1,da.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(da.y*=-1,da.z*=-1),m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(da)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=A*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function e2(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){let b=A.program;i.uniformBlockBinding(M,b)}function c(M,A){let b=r[M.id];b===void 0&&(x(M),b=u(M),r[M.id]=b,M.addEventListener("dispose",m));let v=A.program;i.updateUBOMapping(M,v);let k=e.render.frame;a[M.id]!==k&&(h(M),a[M.id]=k)}function u(M){let A=f();M.__bindingPointIndex=A;let b=n.createBuffer(),v=M.__size,k=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,b),b}function f(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let A=r[M.id],b=M.uniforms,v=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let k=0,L=b.length;k<L;k++){let E=Array.isArray(b[k])?b[k]:[b[k]];for(let _=0,g=E.length;_<g;_++){let T=E[_];if(p(T,k,_,v)===!0){let R=T.__offset,S=Array.isArray(T.value)?T.value:[T.value],B=0;for(let W=0;W<S.length;W++){let U=S[W],K=y(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,R+B,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,A,b,v){let k=M.value,L=A+"_"+b;if(v[L]===void 0)return typeof k=="number"||typeof k=="boolean"?v[L]=k:v[L]=k.clone(),!0;{let E=v[L];if(typeof k=="number"||typeof k=="boolean"){if(E!==k)return v[L]=k,!0}else if(E.equals(k)===!1)return E.copy(k),!0}return!1}function x(M){let A=M.uniforms,b=0,v=16;for(let L=0,E=A.length;L<E;L++){let _=Array.isArray(A[L])?A[L]:[A[L]];for(let g=0,T=_.length;g<T;g++){let R=_[g],S=Array.isArray(R.value)?R.value:[R.value];for(let B=0,W=S.length;B<W;B++){let U=S[B],K=y(U),Z=b%v,se=Z%K.boundary,oe=Z+se;b+=se,oe!==0&&v-oe<K.storage&&(b+=v-oe),R.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=K.storage}}}let k=b%v;return k>0&&(b+=v-k),M.__size=b,M.__cache={},this}function y(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),A}function m(M){let A=M.target;A.removeEventListener("dispose",m);let b=s.indexOf(A.__bindingPointIndex);s.splice(b,1),n.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function d(){for(let M in r)n.deleteBuffer(r[M]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}var Fr=class{constructor(e={}){let{canvas:t=h0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let x=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,M=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,v=!1;this._outputColorSpace=Ut;let k=0,L=0,E=null,_=-1,g=null,T=new Mt,R=new Mt,S=null,B=new Oe(0),W=0,U=t.width,K=t.height,Z=1,se=null,oe=null,he=new Mt(0,0,U,K),ve=new Mt(0,0,U,K),Te=!1,Ne=new is,Ee=!1,ee=!1,q=new ot,Y=new j,te=new Mt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Fe(){return E===null?Z:1}let V=i;function ze(P,J){return t.getContext(P,J)}try{let P={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",pe,!1),V===null){let J="webgl2";if(V=ze(J,P),V===null)throw ze(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Re,Le,Pe,Ze,Ie,Ye,st,yt,O,C,ne,fe,xe,le,Ue,w,N,X,I,D,z,H,$,ye;function G(){Re=new yv(V),Re.init(),H=new $_(V,Re),Le=new uv(V,Re,e,H),Pe=new Y_(V,Re),Le.reversedDepthBuffer&&h&&Pe.buffers.depth.setReversed(!0),Ze=new Mv(V),Ie=new D_,Ye=new K_(V,Re,Pe,Ie,Le,H,Ze),st=new hv(b),yt=new gv(b),O=new Eg(V),$=new cv(V,O),C=new vv(V,O,Ze,$),ne=new Sv(V,C,O,Ze),I=new bv(V,Le,Ye),w=new dv(Ie),fe=new I_(b,st,yt,Re,Le,$,w),xe=new Q_(b,Ie),le=new F_,Ue=new V_(Re),X=new lv(b,st,yt,Pe,ne,p,l),N=new q_(b,ne,Le),ye=new e2(V,Ze,Le,Pe),D=new fv(V,Re,Ze),z=new _v(V,Re,Ze),Ze.programs=fe.programs,b.capabilities=Le,b.extensions=Re,b.properties=Ie,b.renderLists=le,b.shadowMap=N,b.state=Pe,b.info=Ze}G();let ue=new Wh(b,V);this.xr=ue,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=Re.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Re.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(U,K,!1))},this.getSize=function(P){return P.set(U,K)},this.setSize=function(P,J,re=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,K=J,t.width=Math.floor(P*Z),t.height=Math.floor(J*Z),re===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(U*Z,K*Z).floor()},this.setDrawingBufferSize=function(P,J,re){U=P,K=J,Z=re,t.width=Math.floor(P*re),t.height=Math.floor(J*re),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(he)},this.setViewport=function(P,J,re,ae){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,J,re,ae),Pe.viewport(T.copy(he).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(ve)},this.setScissor=function(P,J,re,ae){P.isVector4?ve.set(P.x,P.y,P.z,P.w):ve.set(P,J,re,ae),Pe.scissor(R.copy(ve).multiplyScalar(Z).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(P){Pe.setScissorTest(Te=P)},this.setOpaqueSort=function(P){se=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(P=!0,J=!0,re=!0){let ae=0;if(P){let Q=!1;if(E!==null){let be=E.texture.format;Q=be===Dc||be===Ic||be===Lc}if(Q){let be=E.texture.type,ke=be===Si||be===Dr||be===os||be===ls||be===Rc||be===kc,Be=X.getClearColor(),De=X.getClearAlpha(),Xe=Be.r,$e=Be.g,Ve=Be.b;ke?(x[0]=Xe,x[1]=$e,x[2]=Ve,x[3]=De,V.clearBufferuiv(V.COLOR,0,x)):(y[0]=Xe,y[1]=$e,y[2]=Ve,y[3]=De,V.clearBufferiv(V.COLOR,0,y))}else ae|=V.COLOR_BUFFER_BIT}J&&(ae|=V.DEPTH_BUFFER_BIT),re&&(ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),X.dispose(),le.dispose(),Ue.dispose(),Ie.dispose(),st.dispose(),yt.dispose(),ne.dispose(),$.dispose(),ye.dispose(),fe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",hn),ue.removeEventListener("sessionend",ii),Ei.stop()};function me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let P=Ze.autoReset,J=N.enabled,re=N.autoUpdate,ae=N.needsUpdate,Q=N.type;G(),Ze.autoReset=P,N.enabled=J,N.autoUpdate=re,N.needsUpdate=ae,N.type=Q}function pe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){let J=P.target;J.removeEventListener("dispose",ce),Ce(J)}function Ce(P){Ge(P),Ie.remove(P)}function Ge(P){let J=Ie.get(P).programs;J!==void 0&&(J.forEach(function(re){fe.releaseProgram(re)}),P.isShaderMaterial&&fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,re,ae,Q,be){J===null&&(J=ie);let ke=Q.isMesh&&Q.matrixWorld.determinant()<0,Be=Rx(P,J,re,ae,Q);Pe.setMaterial(ae,ke);let De=re.index,Xe=1;if(ae.wireframe===!0){if(De=C.getWireframeAttribute(re),De===void 0)return;Xe=2}let $e=re.drawRange,Ve=re.attributes.position,ct=$e.start*Xe,St=($e.start+$e.count)*Xe;be!==null&&(ct=Math.max(ct,be.start*Xe),St=Math.min(St,(be.start+be.count)*Xe)),De!==null?(ct=Math.max(ct,0),St=Math.min(St,De.count)):Ve!=null&&(ct=Math.max(ct,0),St=Math.min(St,Ve.count));let Yt=St-ct;if(Yt<0||Yt===1/0)return;$.setup(Q,ae,Be,re,De);let Pt,Et=D;if(De!==null&&(Pt=O.get(De),Et=z,Et.setIndex(Pt)),Q.isMesh)ae.wireframe===!0?(Pe.setLineWidth(ae.wireframeLinewidth*Fe()),Et.setMode(V.LINES)):Et.setMode(V.TRIANGLES);else if(Q.isLine){let We=ae.linewidth;We===void 0&&(We=1),Pe.setLineWidth(We*Fe()),Q.isLineSegments?Et.setMode(V.LINES):Q.isLineLoop?Et.setMode(V.LINE_LOOP):Et.setMode(V.LINE_STRIP)}else Q.isPoints?Et.setMode(V.POINTS):Q.isSprite&&Et.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ja("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let We=Q._multiDrawStarts,zt=Q._multiDrawCounts,vt=Q._multiDrawCount,Gn=De?O.get(De).bytesPerElement:1,va=Ie.get(ae).currentProgram.getUniforms();for(let Wn=0;Wn<vt;Wn++)va.setValue(V,"_gl_DrawID",Wn),Et.render(We[Wn]/Gn,zt[Wn])}else if(Q.isInstancedMesh)Et.renderInstances(ct,Yt,Q.count);else if(re.isInstancedBufferGeometry){let We=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,zt=Math.min(re.instanceCount,We);Et.renderInstances(ct,Yt,zt)}else Et.render(ct,Yt)};function lt(P,J,re){P.transparent===!0&&P.side===ln&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,Xo(P,J,re),P.side=Ji,P.needsUpdate=!0,Xo(P,J,re),P.side=ln):Xo(P,J,re)}this.compile=function(P,J,re=null){re===null&&(re=P),d=Ue.get(re),d.init(J),A.push(d),re.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),P!==re&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),d.setupLights();let ae=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let be=Q.material;if(be)if(Array.isArray(be))for(let ke=0;ke<be.length;ke++){let Be=be[ke];lt(Be,re,Q),ae.add(Be)}else lt(be,re,Q),ae.add(be)}),d=A.pop(),ae},this.compileAsync=function(P,J,re=null){let ae=this.compile(P,J,re);return new Promise(Q=>{function be(){if(ae.forEach(function(ke){Ie.get(ke).currentProgram.isReady()&&ae.delete(ke)}),ae.size===0){Q(P);return}setTimeout(be,10)}Re.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ke=null;function kt(P){Ke&&Ke(P)}function hn(){Ei.stop()}function ii(){Ei.start()}let Ei=new z0;Ei.setAnimationLoop(kt),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(P){Ke=P,ue.setAnimationLoop(P),P===null?Ei.stop():Ei.start()},ue.addEventListener("sessionstart",hn),ue.addEventListener("sessionend",ii),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(J),J=ue.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,J,E),d=Ue.get(P,A.length),d.init(J),A.push(d),q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Ne.setFromProjectionMatrix(q,vi,J.reversedDepth),ee=this.localClippingEnabled,Ee=w.init(this.clippingPlanes,ee),m=le.get(P,M.length),m.init(),M.push(m),ue.enabled===!0&&ue.isPresenting===!0){let be=b.xr.getDepthSensingMesh();be!==null&&Ef(be,J,-1/0,b.sortObjects)}Ef(P,J,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(se,oe),ge=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ge&&X.addToRenderList(m,P),this.info.render.frame++,Ee===!0&&w.beginShadows();let re=d.state.shadowsArray;N.render(re,P,J),Ee===!0&&w.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,Q=m.transmissive;if(d.setupLights(),J.isArrayCamera){let be=J.cameras;if(Q.length>0)for(let ke=0,Be=be.length;ke<Be;ke++){let De=be[ke];up(ae,Q,P,De)}ge&&X.render(P);for(let ke=0,Be=be.length;ke<Be;ke++){let De=be[ke];fp(m,P,De,De.viewport)}}else Q.length>0&&up(ae,Q,P,J),ge&&X.render(P),fp(m,P,J);E!==null&&L===0&&(Ye.updateMultisampleRenderTarget(E),Ye.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(b,P,J),$.resetDefaultState(),_=-1,g=null,A.pop(),A.length>0?(d=A[A.length-1],Ee===!0&&w.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ef(P,J,re,ae){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Ne.intersectsSprite(P)){ae&&te.setFromMatrixPosition(P.matrixWorld).applyMatrix4(q);let ke=ne.update(P),Be=P.material;Be.visible&&m.push(P,ke,Be,re,te.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Ne.intersectsObject(P))){let ke=ne.update(P),Be=P.material;if(ae&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),te.copy(P.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),te.copy(ke.boundingSphere.center)),te.applyMatrix4(P.matrixWorld).applyMatrix4(q)),Array.isArray(Be)){let De=ke.groups;for(let Xe=0,$e=De.length;Xe<$e;Xe++){let Ve=De[Xe],ct=Be[Ve.materialIndex];ct&&ct.visible&&m.push(P,ke,ct,re,te.z,Ve)}}else Be.visible&&m.push(P,ke,Be,re,te.z,null)}}let be=P.children;for(let ke=0,Be=be.length;ke<Be;ke++)Ef(be[ke],J,re,ae)}function fp(P,J,re,ae){let Q=P.opaque,be=P.transmissive,ke=P.transparent;d.setupLightsView(re),Ee===!0&&w.setGlobalState(b.clippingPlanes,re),ae&&Pe.viewport(T.copy(ae)),Q.length>0&&qo(Q,J,re),be.length>0&&qo(be,J,re),ke.length>0&&qo(ke,J,re),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function up(P,J,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ae.id]===void 0&&(d.state.transmissionRenderTarget[ae.id]=new li(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Ur:Si,minFilter:Ir,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let be=d.state.transmissionRenderTarget[ae.id],ke=ae.viewport||T;be.setSize(ke.z*b.transmissionResolutionScale,ke.w*b.transmissionResolutionScale);let Be=b.getRenderTarget(),De=b.getActiveCubeFace(),Xe=b.getActiveMipmapLevel();b.setRenderTarget(be),b.getClearColor(B),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),ge&&X.render(re);let $e=b.toneMapping;b.toneMapping=rr;let Ve=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),d.setupLightsView(ae),Ee===!0&&w.setGlobalState(b.clippingPlanes,ae),qo(P,re,ae),Ye.updateMultisampleRenderTarget(be),Ye.updateRenderTargetMipmap(be),Re.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let St=0,Yt=J.length;St<Yt;St++){let Pt=J[St],Et=Pt.object,We=Pt.geometry,zt=Pt.material,vt=Pt.group;if(zt.side===ln&&Et.layers.test(ae.layers)){let Gn=zt.side;zt.side=on,zt.needsUpdate=!0,dp(Et,re,ae,We,zt,vt),zt.side=Gn,zt.needsUpdate=!0,ct=!0}}ct===!0&&(Ye.updateMultisampleRenderTarget(be),Ye.updateRenderTargetMipmap(be))}b.setRenderTarget(Be,De,Xe),b.setClearColor(B,W),Ve!==void 0&&(ae.viewport=Ve),b.toneMapping=$e}function qo(P,J,re){let ae=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,be=P.length;Q<be;Q++){let ke=P[Q],Be=ke.object,De=ke.geometry,Xe=ke.group,$e=ke.material;$e.allowOverride===!0&&ae!==null&&($e=ae),Be.layers.test(re.layers)&&dp(Be,J,re,De,$e,Xe)}}function dp(P,J,re,ae,Q,be){P.onBeforeRender(b,J,re,ae,Q,be),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(b,J,re,ae,P,be),Q.transparent===!0&&Q.side===ln&&Q.forceSinglePass===!1?(Q.side=on,Q.needsUpdate=!0,b.renderBufferDirect(re,J,ae,Q,P,be),Q.side=Ji,Q.needsUpdate=!0,b.renderBufferDirect(re,J,ae,Q,P,be),Q.side=ln):b.renderBufferDirect(re,J,ae,Q,P,be),P.onAfterRender(b,J,re,ae,Q,be)}function Xo(P,J,re){J.isScene!==!0&&(J=ie);let ae=Ie.get(P),Q=d.state.lights,be=d.state.shadowsArray,ke=Q.state.version,Be=fe.getParameters(P,Q.state,be,J,re),De=fe.getProgramCacheKey(Be),Xe=ae.programs;ae.environment=P.isMeshStandardMaterial?J.environment:null,ae.fog=J.fog,ae.envMap=(P.isMeshStandardMaterial?yt:st).get(P.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,Xe===void 0&&(P.addEventListener("dispose",ce),Xe=new Map,ae.programs=Xe);let $e=Xe.get(De);if($e!==void 0){if(ae.currentProgram===$e&&ae.lightsStateVersion===ke)return pp(P,Be),$e}else Be.uniforms=fe.getUniforms(P),P.onBeforeCompile(Be,b),$e=fe.acquireProgram(Be,De),Xe.set(De,$e),ae.uniforms=Be.uniforms;let Ve=ae.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ve.clippingPlanes=w.uniform),pp(P,Be),ae.needsLights=Px(P),ae.lightsStateVersion=ke,ae.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.lightProbe.value=Q.state.probe,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.directionalShadowMap.value=Q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotShadowMap.value=Q.state.spotShadowMap,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMap.value=Q.state.pointShadowMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),ae.currentProgram=$e,ae.uniformsList=null,$e}function hp(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=ds.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function pp(P,J){let re=Ie.get(P);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function Rx(P,J,re,ae,Q){J.isScene!==!0&&(J=ie),Ye.resetTextureUnits();let be=J.fog,ke=ae.isMeshStandardMaterial?J.environment:null,Be=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ea,De=(ae.isMeshStandardMaterial?yt:st).get(ae.envMap||ke),Xe=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,$e=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ve=!!re.morphAttributes.position,ct=!!re.morphAttributes.normal,St=!!re.morphAttributes.color,Yt=rr;ae.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Yt=b.toneMapping);let Pt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,We=Ie.get(ae),zt=d.state.lights;if(Ee===!0&&(ee===!0||P!==g)){let En=P===g&&ae.id===_;w.setState(ae,P,En)}let vt=!1;ae.version===We.__version?(We.needsLights&&We.lightsStateVersion!==zt.state.version||We.outputColorSpace!==Be||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==De||ae.fog===!0&&We.fog!==be||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==w.numPlanes||We.numIntersection!==w.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==$e||We.morphTargets!==Ve||We.morphNormals!==ct||We.morphColors!==St||We.toneMapping!==Yt||We.morphTargetsCount!==Et)&&(vt=!0):(vt=!0,We.__version=ae.version);let Gn=We.currentProgram;vt===!0&&(Gn=Xo(ae,J,Q));let va=!1,Wn=!1,Ms=!1,Ht=Gn.getUniforms(),ri=We.uniforms;if(Pe.useProgram(Gn.program)&&(va=!0,Wn=!0,Ms=!0),ae.id!==_&&(_=ae.id,Wn=!0),va||g!==P){Pe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ht.setValue(V,"projectionMatrix",P.projectionMatrix),Ht.setValue(V,"viewMatrix",P.matrixWorldInverse);let Dn=Ht.map.cameraPosition;Dn!==void 0&&Dn.setValue(V,Y.setFromMatrixPosition(P.matrixWorld)),Le.logarithmicDepthBuffer&&Ht.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ht.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),g!==P&&(g=P,Wn=!0,Ms=!0)}if(Q.isSkinnedMesh){Ht.setOptional(V,Q,"bindMatrix"),Ht.setOptional(V,Q,"bindMatrixInverse");let En=Q.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ht.setValue(V,"boneTexture",En.boneTexture,Ye))}Q.isBatchedMesh&&(Ht.setOptional(V,Q,"batchingTexture"),Ht.setValue(V,"batchingTexture",Q._matricesTexture,Ye),Ht.setOptional(V,Q,"batchingIdTexture"),Ht.setValue(V,"batchingIdTexture",Q._indirectTexture,Ye),Ht.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ht.setValue(V,"batchingColorTexture",Q._colorsTexture,Ye));let ai=re.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&I.update(Q,re,Gn),(Wn||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,Ht.setValue(V,"receiveShadow",Q.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(ri.envMap.value=De,ri.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&J.environment!==null&&(ri.envMapIntensity.value=J.environmentIntensity),Wn&&(Ht.setValue(V,"toneMappingExposure",b.toneMappingExposure),We.needsLights&&kx(ri,Ms),be&&ae.fog===!0&&xe.refreshFogUniforms(ri,be),xe.refreshMaterialUniforms(ri,ae,Z,K,d.state.transmissionRenderTarget[P.id]),ds.upload(V,hp(We),ri,Ye)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(ds.upload(V,hp(We),ri,Ye),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ht.setValue(V,"center",Q.center),Ht.setValue(V,"modelViewMatrix",Q.modelViewMatrix),Ht.setValue(V,"normalMatrix",Q.normalMatrix),Ht.setValue(V,"modelMatrix",Q.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let En=ae.uniformsGroups;for(let Dn=0,Cf=En.length;Dn<Cf;Dn++){let zr=En[Dn];ye.update(zr,Gn),ye.bind(zr,Gn)}}return Gn}function kx(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function Px(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,J,re){let ae=Ie.get(P);ae.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Ie.get(P.texture).__webglTexture=J,Ie.get(P.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,J){let re=Ie.get(P);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0};let Lx=V.createFramebuffer();this.setRenderTarget=function(P,J=0,re=0){E=P,k=J,L=re;let ae=!0,Q=null,be=!1,ke=!1;if(P){let De=Ie.get(P);if(De.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(V.FRAMEBUFFER,null),ae=!1;else if(De.__webglFramebuffer===void 0)Ye.setupRenderTarget(P);else if(De.__hasExternalTextures)Ye.rebindTextures(P,Ie.get(P.texture).__webglTexture,Ie.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ve=P.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&Ie.has(Ve)&&(P.width!==Ve.image.width||P.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ke=!0);let $e=Ie.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[J])?Q=$e[J][re]:Q=$e[J],be=!0):P.samples>0&&Ye.useMultisampledRTT(P)===!1?Q=Ie.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?Q=$e[re]:Q=$e,T.copy(P.viewport),R.copy(P.scissor),S=P.scissorTest}else T.copy(he).multiplyScalar(Z).floor(),R.copy(ve).multiplyScalar(Z).floor(),S=Te;if(re!==0&&(Q=Lx),Pe.bindFramebuffer(V.FRAMEBUFFER,Q)&&ae&&Pe.drawBuffers(P,Q),Pe.viewport(T),Pe.scissor(R),Pe.setScissorTest(S),be){let De=Ie.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+J,De.__webglTexture,re)}else if(ke){let De=J;for(let Xe=0;Xe<P.textures.length;Xe++){let $e=Ie.get(P.textures[Xe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,re,De)}}else if(P!==null&&re!==0){let De=Ie.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,re)}_=-1},this.readRenderTargetPixels=function(P,J,re,ae,Q,be,ke,Be=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),De){Pe.bindFramebuffer(V.FRAMEBUFFER,De);try{let Xe=P.textures[Be],$e=Xe.format,Ve=Xe.type;if(!Le.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-ae&&re>=0&&re<=P.height-Q&&(P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Be),V.readPixels(J,re,ae,Q,H.convert($e),H.convert(Ve),be))}finally{let Xe=E!==null?Ie.get(E).__webglFramebuffer:null;Pe.bindFramebuffer(V.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,J,re,ae,Q,be,ke,Be=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),De)if(J>=0&&J<=P.width-ae&&re>=0&&re<=P.height-Q){Pe.bindFramebuffer(V.FRAMEBUFFER,De);let Xe=P.textures[Be],$e=Xe.format,Ve=Xe.type;if(!Le.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.bufferData(V.PIXEL_PACK_BUFFER,be.byteLength,V.STREAM_READ),P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Be),V.readPixels(J,re,ae,Q,H.convert($e),H.convert(Ve),0);let St=E!==null?Ie.get(E).__webglFramebuffer:null;Pe.bindFramebuffer(V.FRAMEBUFFER,St);let Yt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await p0(V,Yt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,be),V.deleteBuffer(ct),V.deleteSync(Yt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,J=null,re=0){let ae=Math.pow(2,-re),Q=Math.floor(P.image.width*ae),be=Math.floor(P.image.height*ae),ke=J!==null?J.x:0,Be=J!==null?J.y:0;Ye.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,re,0,0,ke,Be,Q,be),Pe.unbindTexture()};let Ix=V.createFramebuffer(),Dx=V.createFramebuffer();this.copyTextureToTexture=function(P,J,re=null,ae=null,Q=0,be=null){be===null&&(Q!==0?(Ja("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=Q,Q=0):be=0);let ke,Be,De,Xe,$e,Ve,ct,St,Yt,Pt=P.isCompressedTexture?P.mipmaps[be]:P.image;if(re!==null)ke=re.max.x-re.min.x,Be=re.max.y-re.min.y,De=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,$e=re.min.y,Ve=re.isBox3?re.min.z:0;else{let ai=Math.pow(2,-Q);ke=Math.floor(Pt.width*ai),Be=Math.floor(Pt.height*ai),P.isDataArrayTexture?De=Pt.depth:P.isData3DTexture?De=Math.floor(Pt.depth*ai):De=1,Xe=0,$e=0,Ve=0}ae!==null?(ct=ae.x,St=ae.y,Yt=ae.z):(ct=0,St=0,Yt=0);let Et=H.convert(J.format),We=H.convert(J.type),zt;J.isData3DTexture?(Ye.setTexture3D(J,0),zt=V.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ye.setTexture2DArray(J,0),zt=V.TEXTURE_2D_ARRAY):(Ye.setTexture2D(J,0),zt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,J.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,J.unpackAlignment);let vt=V.getParameter(V.UNPACK_ROW_LENGTH),Gn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),va=V.getParameter(V.UNPACK_SKIP_PIXELS),Wn=V.getParameter(V.UNPACK_SKIP_ROWS),Ms=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Pt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),V.pixelStorei(V.UNPACK_SKIP_ROWS,$e),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ve);let Ht=P.isDataArrayTexture||P.isData3DTexture,ri=J.isDataArrayTexture||J.isData3DTexture;if(P.isDepthTexture){let ai=Ie.get(P),En=Ie.get(J),Dn=Ie.get(ai.__renderTarget),Cf=Ie.get(En.__renderTarget);Pe.bindFramebuffer(V.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Cf.__webglFramebuffer);for(let zr=0;zr<De;zr++)Ht&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ie.get(P).__webglTexture,Q,Ve+zr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ie.get(J).__webglTexture,be,Yt+zr)),V.blitFramebuffer(Xe,$e,ke,Be,ct,St,ke,Be,V.DEPTH_BUFFER_BIT,V.NEAREST);Pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||Ie.has(P)){let ai=Ie.get(P),En=Ie.get(J);Pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ix),Pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dx);for(let Dn=0;Dn<De;Dn++)Ht?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ai.__webglTexture,Q,Ve+Dn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ai.__webglTexture,Q),ri?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,En.__webglTexture,be,Yt+Dn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,En.__webglTexture,be),Q!==0?V.blitFramebuffer(Xe,$e,ke,Be,ct,St,ke,Be,V.COLOR_BUFFER_BIT,V.NEAREST):ri?V.copyTexSubImage3D(zt,be,ct,St,Yt+Dn,Xe,$e,ke,Be):V.copyTexSubImage2D(zt,be,ct,St,Xe,$e,ke,Be);Pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ri?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(zt,be,ct,St,Yt,ke,Be,De,Et,We,Pt.data):J.isCompressedArrayTexture?V.compressedTexSubImage3D(zt,be,ct,St,Yt,ke,Be,De,Et,Pt.data):V.texSubImage3D(zt,be,ct,St,Yt,ke,Be,De,Et,We,Pt):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,be,ct,St,ke,Be,Et,We,Pt.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,be,ct,St,Pt.width,Pt.height,Et,Pt.data):V.texSubImage2D(V.TEXTURE_2D,be,ct,St,ke,Be,Et,We,Pt);V.pixelStorei(V.UNPACK_ROW_LENGTH,vt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Gn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,va),V.pixelStorei(V.UNPACK_SKIP_ROWS,Wn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ms),be===0&&J.generateMipmaps&&V.generateMipmap(zt),Pe.unbindTexture()},this.initRenderTarget=function(P){Ie.get(P).__webglFramebuffer===void 0&&Ye.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ye.setTextureCube(P,0):P.isData3DTexture?Ye.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ye.setTexture2DArray(P,0):Ye.setTexture2D(P,0),Pe.unbindTexture()},this.resetState=function(){k=0,L=0,E=null,Pe.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Fo=new j;function di(n,e,t,i,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),l=Math.PI/4;Fo.copy(e),Fo[i]=0,Fo.normalize();let c=.5*s/(s+o),u=1-Fo.angleTo(n)/l;return Math.sign(Fo[t])===1?u*c:o/(s+o)+c+c*(1-u)}var xf=class n extends gn{constructor(e=1,t=1,i=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new j,c=new j,u=new j(e,t,i).divideScalar(2).subScalar(a),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,y=new j,m=.5/s;for(let d=0,M=0;d<f.length;d+=3,M+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[d+0]=u.x*Math.sign(l.x)+c.x*a,f[d+1]=u.y*Math.sign(l.y)+c.y*a,f[d+2]=u.z*Math.sign(l.z)+c.z*a,h[d+0]=c.x,h[d+1]=c.y,h[d+2]=c.z,Math.floor(d/x)){case 0:y.set(1,0,0),p[M+0]=di(y,c,"z","y",a,i),p[M+1]=1-di(y,c,"y","z",a,t);break;case 1:y.set(-1,0,0),p[M+0]=1-di(y,c,"z","y",a,i),p[M+1]=1-di(y,c,"y","z",a,t);break;case 2:y.set(0,1,0),p[M+0]=1-di(y,c,"x","z",a,e),p[M+1]=di(y,c,"z","x",a,i);break;case 3:y.set(0,-1,0),p[M+0]=1-di(y,c,"x","z",a,e),p[M+1]=1-di(y,c,"z","x",a,i);break;case 4:y.set(0,0,1),p[M+0]=1-di(y,c,"x","y",a,e),p[M+1]=1-di(y,c,"y","x",a,t);break;case 5:y.set(0,0,-1),p[M+0]=di(y,c,"x","y",a,e),p[M+1]=1-di(y,c,"y","x",a,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ma=class n extends Qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ft;let i=this,r=t.color!==void 0?new Oe(t.color):new Oe(8355711),a=t.textureWidth||512,s=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new On,f=new j,h=new j,p=new j,x=new ot,y=new j(0,0,-1),m=new Mt,d=new j,M=new j,A=new Mt,b=new ot,v=this.camera,k=new li(a,s,{samples:c,type:Ur}),L=new Jt({name:l.name!==void 0?l.name:"unspecified",uniforms:ff.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});L.uniforms.tDiffuse.value=k.texture,L.uniforms.color.value=r,L.uniforms.textureMatrix.value=b,this.material=L,this.onBeforeRender=function(E,_,g){if(h.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(g.matrixWorld),x.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(x),d.subVectors(h,p),d.dot(f)>0===!0&&this.forceUpdate===!1)return;d.reflect(f).negate(),d.add(h),x.extractRotation(g.matrixWorld),y.set(0,0,-1),y.applyMatrix4(x),y.add(p),M.subVectors(h,y),M.reflect(f).negate(),M.add(h),v.position.copy(d),v.up.set(0,1,0),v.up.applyMatrix4(x),v.up.reflect(f),v.lookAt(M),v.far=g.far,v.updateMatrixWorld(),v.projectionMatrix.copy(g.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(v.projectionMatrix),b.multiply(v.matrixWorldInverse),b.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(v.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=v.projectionMatrix;A.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],A.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],A.z=-1,A.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(A)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-o,R.elements[14]=m.w,i.visible=!1;let S=E.getRenderTarget(),B=E.xr.enabled,W=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(k),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(_,v),E.xr.enabled=B,E.shadowMap.autoUpdate=W,E.setRenderTarget(S);let U=g.viewport;U!==void 0&&E.state.viewport(U),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),i.material.dispose()}}};ma.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var{PI:sr,sin:Qn,cos:ps}=Math,Xh=sr*2,q0=`
uniform mat4 textureMatrix;
varying vec4 uvp;
varying vec3 wp;
void main(){
 uvp=textureMatrix*vec4(position,1.);
 wp=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,X0=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 v){
 vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}`;function Yh(n,e,t=!1){let i=new Lr().load("assets/materials.webp");i.colorSpace=Ut;let r=e===1,a=e===2,s=new j(r?-.19:.24,r?.155:.38,-1).normalize();t&&s.set(1,a?.23:r?.13:.375,.21).normalize();let o={sun:{value:s},mode:{value:e},time:{value:0},pan:{value:i},textureMatrix:{value:new ot}},l=new Qe(new jn(820,48,24),new Jt({side:on,depthWrite:!1,vertexShader:q0,uniforms:o,fragmentShader:`
 varying vec3 wp;
 uniform float mode;
 uniform sampler2D pan;
 uniform vec3 sun;
 ${X0}
 void main(){
 vec3 d=normalize(wp-cameraPosition);
 float e=max(d.y,0.),h=max(dot(sun,d),0.);
 float u=abs(fract(atan(d.z,d.x)*.31831+.22)*2.-1.);
 vec3 land=texture2D(pan,vec2(.008+.984*u,.675+min(e,.31))).rgb;
 vec3 col=mix(vec3(.84,.85,.8),vec3(.035,.31,.7),smoothstep(.0,.53,e));
 if(mode>.5){
 col=mix(vec3(1.,.52,.22),vec3(.11,.145,.35),smoothstep(.05,.55,e));
 land=land*vec3(.9,.47,.42)+vec3(.05,.013,.025);
 }
 vec2 c=d.xz/(.12+e)*1.7;
 float cl=noise(c)*.56+noise(c*3.)*.27+noise(c*7.)*.17;
 col=mix(col,mode>.5?vec3(1.,.5,.3):vec3(1.),smoothstep(.53,.8,cl)*.66);
 if(mode>1.5){
 col=mix(vec3(.036,.086,.19),vec3(.003,.004,.035),smoothstep(.0,.6,e));
 land*=vec3(.055,.13,.25);
 vec2 stars=vec2(atan(d.x,d.z),asin(d.y))*290.;
 col+=smoothstep(.997,.9999,hash(floor(stars)))*(1.-smoothstep(.015,.33,length(fract(stars)-.5)));
 }
 col=mix(land,col,smoothstep(.118,.27,e));
 vec3 tint=mode>1.5?vec3(.56,.77,1.):mode>.5?vec3(1.,.57,.2):vec3(1.,.94,.73);
 col+=tint*((mode>1.5?.12:.42)*pow(h,15.)+.57*pow(h,450.)+3.*smoothstep(.99955,.9998,h));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));n.add(l);let c=`
 varying vec3 wp;
 varying vec4 uvp;
 uniform sampler2D tDiffuse;
 uniform vec3 sun,boat;
 uniform float time,mode,velocity;
 uniform vec3 banks[10];
 ${X0}
 void main(){
 vec2 v=wp.xz;
 vec3 eye=normalize(cameraPosition-wp);
 float dst=distance(wp,cameraPosition);
 float shore=190.;
 for(int i=0;i<10;i++){shore=min(shore,distance(banks[i].xy,v)-banks[i].z);}
 float wave=noise(v*.44+time*.45);
 vec2 p=v*1.3+wave;
 vec2 n=vec2(sin(p.x*2.7+time+p.y*.36)+sin(p.y*5.1-time*1.6),sin(p.y*2.2+time)+sin(p.x*4.7-time*1.3+p.y*4.1))*.52;
 n+=vec2(noise(p*4.+time),noise(p*4.-time))-.5;
 n*=1.-.97*smoothstep(38.,148.,dst);
 vec3 normal=normalize(vec3(n.x*.121,1.,n.y*.142));
 float fres=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
 vec2 st=uvp.xy/uvp.w+n*vec2(.008,.018);
 vec3 reflected=texture2D(tDiffuse,clamp(st,.001,.999)).rgb;
 vec3 col=mix(vec3(.003,.415,.435),vec3(.004,.112,.22),smoothstep(4.,65.,shore+wave*7.));
 col+=wave*n.y*.038;
 float edge=1.-smoothstep(-1.,3.5,shore+wave*2.);
 col=mix(col,vec3(.58,.87,.72),edge*wave);
 if(mode>.5)col*=vec3(.61,.46,.56);
 if(mode>1.5)col*=vec3(.18,.3,.46);
 col=mix(col,reflected,.095+.69*fres);
 float spec=max(dot(reflect(-eye,normal),sun),0.);
 col+=(mode>1.5?vec3(.41,.71,1.):mode>.5?vec3(1.,.47,.17):vec3(1.,.94,.76))*(.19*pow(spec,45.)+3.1*pow(spec,430.));
 vec2 local=vec2(dot(v-boat.xy,vec2(cos(boat.z),sin(boat.z))),dot(v-boat.xy,vec2(-sin(boat.z),cos(boat.z))));
 float beam=abs(local.x),z=local.y;
 float wake=(1.-smoothstep(.05,.8+.07*max(z,0.),abs(beam-(1.25+.34*z))))*smoothstep(-2.,1.,z)*(1.-smoothstep(2.,18.,z));
 wake+=smoothstep(2.7,3.7,z)*(1.-smoothstep(1.,14.,z))*(1.-smoothstep(.3,2.5,beam));
 float foam=noise(local*4.+vec2(time,-time*5.));
 col=mix(col,mode>1.5?vec3(.02,.93,.92):vec3(.83,.96,.93),min(1.,wake*(foam+.17)*velocity));
 col*=.61+.39*smoothstep(.46,1.,length(local/vec2(2.6,5.)));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,u=new ma(new nn(1450,1450),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.002,shader:{vertexShader:q0,fragmentShader:c,uniforms:{sun:{value:s},mode:{value:e},textureMatrix:{value:new ot},time:{value:0},tDiffuse:{value:null},color:{value:null},banks:{value:Gr.map(([h,p,x])=>new j(h,p,x))},velocity:{value:0},boat:{value:new j}}}});u.rotation.x=-sr/2,t||n.add(u);let f=new oa(a?11980543:r?16760707:16773074,a?1.1:2.25);return f.position.set(-.5,.85,-.45),n.add(f,new sa(a?7446233:r?16767182:16317439,10469580,a?.68:1.8)),n.fog=new ta(a?2503769:r?15643539:13231856,.0033),{update(h,p){let x=u.material.uniforms;x.time.value=p,x.boat.value.set(h.x,h.z,h.yaw),x.velocity.value=h.speed/11},dispose(){u.dispose(),i.dispose()}}}function Ti(n){let e={block:new gn,rock:new mo(.5),cone:new na(.5,1,8),pole:new Zn(.5,.5,1,14),oval:new jn(.5,16,10),light:new gn},t={},i=new Rt;function r(s,o,l,c,u,f,h,p,x=0,y=0,m=0){i.position.set(l,c,u),i.rotation.set(x,y,m),i.scale.set(f,h,p),i.updateMatrix(),(t[s]??(t[s]=[])).push([i.matrix.clone(),new Oe(o)])}function a(){for(let[s,o]of Object.entries(t)){let l=new bi(e[s],s==="light"?new tn:new Tn({roughness:.64,flatShading:s==="rock"}),o.length);o.forEach(([c,u],f)=>{l.setMatrixAt(f,c),l.setColorAt(f,u)}),n.add(l)}}return{part:r,flush:a}}function t2(n,e){let{part:t,flush:i}=Ti(n),r=e===2,a=4,s=()=>rt(++a,515);for(let o=0;o<Gr.length;o++){let[l,c,u,f]=Gr[o],h=new Zn(1,1,1,56,8,!0),p=h.attributes.position,x=m=>f*(1-m*m)*.92;for(let m=0;m<p.count;m++){let d=.5-p.getY(m),M=p.getX(m),A=p.getZ(m),b=d*u*(1+.046*Qn(M*11+A*5)+.028*Qn(A*19));p.setXYZ(m,b*M,x(d)+d*(s()-.57)*1.3,b*A)}h.computeVertexNormals();let y=new Qe(h,new Wt({color:8944988}));y.position.set(l,0,c),n.add(y);for(let m=0;m<92;m++){let d=s()*Xh,M=.86+s()*.105;t("rock",[15325113,11445133,10062201,13218970][m%4],l+u*M*Qn(d),s()*1.3,c+u*M*ps(d),u*.23,2+s()*f*.38,u*.26,s(),s(),s())}for(let m=0;m<135;m++){let d=s()*Xh,M=.22+s()*.67,A=l+u*M*Qn(d),b=c+u*M*ps(d),v=x(M),k=2+s()*4;o%3===1&&A>l-5&&b>c-5||(t("pole",6441780,A,v+.84,b,.24,2.7,.24),m%4?t("rock",[3824437,5401658,6912068,3429696][m%4],A,v+1.7,b,k,k*.7,k*.87,0,d,.22):t("cone",2114861,A,v+k*.47,b,1.35,k*1.7,1.35))}if(o%3===1)for(let m=0;m<16;m++){let d=l+m%4*6,M=c+Math.floor(m/4)*5.2,A=x(Math.hypot(d-l,M-c)/u)+3+s()*2;t("block",16773079,d,A-4,M,5.95,8,5.3),t("block",15655624,d,A,M,6.23,.27,5.6);for(let b of[-1.7,0,1.7])t(r?"light":"block",r?16763770:2446186,d+b,A-1.6,M+2.66,.9,1.55,.08),t(r?"light":"block",r?16764033:2446186,d+3,A-1.6,M+b,.09,1.55,.87);t("block",4489889,d,A-1,M+3.26,5.7,.13,1.3,-.16)}if(o===0||o===2||o===6){let m=x(0);t("pole",16772821,l,m+4,c,4,10,4),t("pole",11815221,l,m+6,c,4.05,1.35,4.05),t("pole",2701383,l,m+9,c,5.1,.55,5.1),t("light",16768133,l,m+10.4,c,2.22,2.6,2.22),t("cone",11483690,l,m+12.4,c,4.2,2,4.2);for(let d=0;d<8;d++)t("pole",2899275,l+1.5*Qn(d*sr/4),m+10.4,c+1.5*ps(d*sr/4),.14,2.4,.14)}}for(let o=0;o<20;o++){let l=-38+o*1.02;if(t("block",o%2?9528388:10054985,l,.64,121,1,.32,3.3),o%4===0||o===19)for(let c of[-1,1])t("pole",5652015,l,.31,121+c*1.57,.32,2.48,.32),t("light",16768927,l,1.59,121+c*1.57,.31,.22,.31)}for(let o=0;o<4;o++)t("pole",16051936,-36+o%2*5,2.54,119.56+Math.floor(o/2)*3,.2,4.14,.2);t("block",15916986,-33.5,4.59,121,6,.21,4);for(let o=0;o<8;o++)t("block",10187595,-36.3+.8*o,4.8,121,.18,.21,4.5);for(let o=0;o<23;o++){let l=o*Xh/23,c=Qn(l)*244,u=ps(l)*244;t("oval",16775400,c,.7,u,11,2.2,3,0,l),t("pole",3294039,c,7,u,.1,14,.1);let f=new Gt;f.setAttribute("position",new gt([0,14,0,-6,2,0,0,2,1,.35,12,0,.35,2,0,4,2,.5],3));let h=new Qe(f,new tn({color:o%4?16576727:13333071,side:ln}));h.rotation.y=l,h.position.set(c,0,u),n.add(h)}i()}function Kh(n,e){let t=new $t,{part:i,flush:r}=Ti(t);n.add(t);let a=e.yacht?.color||1060420,s=16774102,o=13076040,l=11425328,c=[[-4.65,.028],[-4.25,.44],[-3.1,1.12],[-2.1,1.43],[-1.05,1.56],[1,1.57],[3.36,1.42],[3.62,1.27]],u=m=>.83+Math.max(0,-m-1)*.09;function f(m,d,M={}){let A=[],b=[],v=m.length;for(let L=0;L<c.length;L++){let[E,_]=c[L];for(let g=0;g<v;g++){let[T,R]=m[g];if(A.push(_*T,u(E)+R,E),L&&g){let S=L*v+g;b.push(S-v-1,S-1,S,S-v-1,S,S-v)}}}let k=new Gt;k.setAttribute("position",new gt(A,3)),k.setIndex(b),k.computeVertexNormals(),t.add(new Qe(k,new Tn({color:d,side:ln,roughness:.31,...M})))}f([[-1,0],[-.99,-.26],[-.92,-.73],[-.68,-1.12],[0,-1.53],[.68,-1.12],[.92,-.73],[.99,-.26],[1,0]],a),f([[-1,.01],[1,.01]],o);for(let m of[-1,1]){f([[m*.82,.025],[m*1.01,.025],[m*1.01,-.115]],s),f([[m*.97,-.52],[m*.965,-.57]],s),f([[m*.77,.034],[m*.8,.034]],a);for(let d=1;d<=10;d++)f([[m*d*.071,.019],[m*(d*.071+.009),.019]],6502436)}i("block",a,0,.37,3.5,2.5,.88,.23),i("block",o,0,.47,3.82,2.43,.14,.57);for(let m=0;m<4;m++)i("block",7881509,0,.547,3.6+m*.13,2.4,.012,.016);for(let m of[-1,1]){i("block",s,m*1.17,1.015,.68,.19,.43,4.45),i("block",l,m*1.06,1.02,.52,.055,.21,3.16),i("pole",12500928,m*.97,1.485,-1.36,.045,.86,.045,.39),i("block",s,m*.56,1.22,.19,.81,.77,.21,.135),i("block",l,m*.56,1.22,.32,.7,.64,.065,.135),i("oval",s,m*.56,1.54,.26,.79,.27,.25);for(let d=0;d<3;d++)i("pole",13096149,m*1.25,1.055,.65+d,.043,.45,.043);i("pole",13882837,m*1.25,1.28,1.65,.054,2.16,.054,sr/2)}i("block",a,0,1.15,-1.52,2.35,.53,.49),i("block",10181689,0,1.36,-1.25,2.14,.19,.2);let h=new Qe(new gn(2.23,.58,.035),new Ii({color:6728379,opacity:.57,transparent:!0}));h.position.set(0,1.575,-1.41),h.rotation.x=.39,t.add(h),i("pole",13819360,0,1.838,-1.3,.055,2.25,.055,0,0,sr/2);for(let m=0;m<(e.guests?2:1);m++){let d=m?-.56:.56,M=13142882;i("oval",m?12867897:s,d,1.47,-.15,.58,.74,.41),i("oval",M,d,1.94,-.18,.295,.37,.32),i("oval",4663578,d,2.02,-.145,.322,.26,.34),i("pole",m?15580787:a,d,2.095,-.19,.47,.04,.45),i("oval",m?15580787:s,d,2.12,-.18,.33,.2,.32);for(let A of[-1,1])i("oval",M,d+A*.27,1.447,-.44,.126,.16,.64,-.33)}i("block",s,0,1.095,1.48,2.29,.38,1.64),i("block",s,0,1.304,2.22,2.32,.62,.22,.16);for(let m=0;m<6;m++){let d=(m-2.5)*.375;i("block",m%2?s:15982529,d,1.04,2.79,.36,.22,.92),i("block",l,d,1.306,2.36,.344,.44,.055,.16)}if(i("pole",13615532,1.05,1.56,3.36,.033,1.49,.033),i("block",12267559,1.26,2.08,3.59,.66,.39,.026,0,-.81),i("oval",16773325,1.26,2.08,3.63,.155,.155,.034,0,-.81),i("light",16559954,0,.79,3.64,2.33,.033,.035),e.mods[0])for(let m of[-1,1])i("block",1800572,.8*m,1.24,2.66,.62,.18,.52);if(e.yacht?.premium){for(let m of[-1,1])for(let d of[-.88,1.06])i("pole",14539980,m*1.17,1.84,d,.054,1.96,.054);i("block",a,0,2.83,.1,2.68,.12,2.51),i("block",s,0,2.92,.1,2.72,.08,2.57),e.yacht.premium>1e3&&(i("pole",s,0,3.16,.62,.48,.52,.48),i("block",a,0,3.45,.62,1.12,.16,.32),i("light",16435812,0,3.58,.62,.21,.12,.21))}let p=document.createElement("canvas");p.width=512,p.height=92;let x=p.getContext("2d");x.font="bold 71px Georgia, serif",x.fillStyle="#ffedbb",x.textAlign="center",x.fillText("M A R E A",256,72);let y=new Qe(new nn(1.69,.32),new tn({map:new ci(p),transparent:!0}));return y.position.set(0,.64,3.632),t.add(y),r(),t}function n2(n){let e=new $t,{part:t,flush:i}=Ti(e);for(let r=-1;r<2;r++){let a=r*2,s=r?-.7:0,o=r?-1:0;t("oval",6322053,a,s,o,2.69,.72,.69),t("oval",12308179,a,s-.159,o,2.34,.48,.66),t("oval",7638429,a+1.31,s-.07,o,.9,.22,.29),t("cone",4348265,a-.16,s+.5,o,.43,.64,.12,0,0,.34),t("oval",5071476,a-1.35,s-.038,o,.64,.15,1.04),t("oval",1778990,a+.94,s+.08,o+.238,.065,.072,.065);for(let l of[-1,1])t("oval",5071476,a+.18,s-.27,o+.44*l,.28,.22,.83,.43*l,-.36*l)}return i(),n.add(e),e}function Y0(n,e){let t=new Fr({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=new nr,r=new Ft(58,1,.14,1200),a=Yh(i,e.index);t2(i,e.index);let s=Kh(i,e),o=n2(i),l=new $t,c=new tn({color:16763483}),u=new Qe(new fi(10,.12,6,80),c);u.rotation.x=sr/2,l.add(u);let{part:f,flush:h}=Ti(l);for(let v=0;v<8;v++){let k=10*Qn(v*sr/4),L=10*ps(v*sr/4);f("pole",16022310,k,.57,L,.68,1.26,.68),f("pole",16775386,k,.72,L,.7,.34,.7),f("light",16763483,k,1.29,L,.23,.24,.23)}h(),i.add(l);let p=new Qe(new ia(1.28),c);l.add(p);let x=new Gt,y=new Float32Array(720);x.setAttribute("position",new Sn(y,3));let m=new uo(x,new rs({size:.06,color:e.index===2?5175021:16318463,transparent:!0,opacity:.66,depthWrite:!1}));m.frustumCulled=!1,s.add(m);let d=0,M=0,A;function b(v,k,L){let E=["ready","choice","done"].includes(e.phase);(d!==innerWidth||M!==innerHeight||A!==e.phase)&&(A=e.phase,d=innerWidth,M=innerHeight,r.aspect=d/M,r.fov=r.aspect<.7?69:55,r.clearViewOffset(),E?d/M<1?r.setViewOffset(d,M,0,M*.175,d,M):r.setViewOffset(d,M,Math.min(d*.23,193),0,d,M):e.phase==="photo"&&M<=520&&d>M&&r.setViewOffset(d,M,Math.min(d*.2,133),0,d,M),t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(145e4/(d*M)),1.8)),t.setSize(d,M,!1));let _=L?0:1;s.position.set(e.x,.044*Qn(v*2.5)*_,e.z),s.rotation.order="YXZ",s.rotation.set((e.speed*.004+Qn(2.3*v)*.009)*_,-e.yaw,(-e.turn*.13+Qn(v*1.7)*.02)*_);let g=Hi(e)||e.path.at(-1);if(l.position.set(g[0],.18+.055*Qn(v*2),g[1]),p.position.y=4.4+Qn(v*2)*.48,p.rotation.y=v,l.visible=e.phase!=="photo"&&e.phase!=="done",a.update(e,v),m.visible=e.speed>.9&&e.phase==="sail",m.visible){for(let S=0;S<240;S++){let B=(v*1.68+S*.618)%1;y[S*3]=(S%2?1:-1)*(1.35+B*(1.6+rt(S,449)*2.8)),y[S*3+1]=.14+B*(1-B)*rt(S,21)*e.speed*.32,y[S*3+2]=B*(5+e.speed*.23)-.25+rt(S,17)*1.44}x.attributes.position.needsUpdate=!0}let T=Qn(e.yaw),R=ps(e.yaw);if(o.visible=e.phase==="photo",o.visible){let S=Sa(e);o.position.set(g[0]+S*4.3*R,2.2-S*S*3.35,g[1]+S*4.3*T),o.rotation.set(0,-e.yaw,-S*.99,"YXZ"),r.position.set(g[0]-T*13,2.75,g[1]+R*13),r.lookAt(g[0],1.57,g[1])}else{let S=k===1&&!E,B=k===2&&!E,W=S?-1.73:B?19:E?14:r.aspect<.7?11.4:12,U=S?2.16:B?20:5.45;r.position.set(e.x-T*W,U,e.z+R*W),r.lookAt(e.x+T*6,S?1.58:B?.66:r.aspect<.7?1.92:2.15,e.z-R*6)}return t.render(i,r),r.view?.enabled?r.view.offsetX/d:0}return{paint:b,dispose(){a.dispose(),i.traverse(v=>{v.isInstancedMesh&&v.dispose(),v.geometry?.dispose(),v.material?.map?.dispose(),v.material?.dispose()}),t.dispose(),t.forceContextLoss()}}}var{PI:Tt,sin:un,cos:hi}=Math,K0=2*Tt;function i2(n,e="#13394b",t="#fff2c9",i=5){let r=document.createElement("canvas");r.width=768,r.height=Math.round(768/i);let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,r.width,r.height),a.fillStyle=a.strokeStyle=t,a.lineWidth=4,a.strokeRect(9,9,r.width-18,r.height-18),a.textBaseline="middle",a.textAlign="center",a.font="bold "+Math.floor(r.height*.55)+"px Georgia,serif",a.fillText(n,384,r.height*.54,694);let s=new ci(r);return s.colorSpace=Ut,s.anisotropy=4,s}function Br(n,e,t,i,r,a,s=0){let o=new Qe(e,t);return n.add(o),o.position.set(i,r,a),o.rotation.y=s,o}function Bo(n,e,t,i,r,a,s=0,o){return Br(n,new nn(a,a/5),new tn({map:i2(e,o),side:ln}),t,i,r,s)}function r2(n,e,t){let i=new $t;n.add(i);let{part:r,flush:a}=Ti(i),s=new Tn({color:e,metalness:.24,roughness:.27}),o=(p,x,y,m,d,M,A,b=s)=>Br(i,new xf(m,d,M,3,A),b,p,x,y),l=new Tn({color:1055267,roughness:.5}),c=new Tn({color:14867144,roughness:.27}),u=new Tn({color:12215098});o(0,.55,0,2.04,.67,4.32,.23),o(0,.87,-1.42,1.97,.32,1.47,.14).rotation.x=-.06,o(0,.85,1.42,2.01,.39,1.53,.16),o(0,.85,.01,1.77,.18,1.89,.08,l),o(0,.31,0,2.05,.13,4.23,.06,l),o(0,.78,2.136,1.94,.23,.1,.05,l),o(0,.48,2.16,1.96,.083,.1,.04,c),o(0,.99,2.05,1.87,.05,.2,.02,l);for(let p of[-1,1]){o(p*.93,.9,0,.19,.28,2.16,.08),o(p*.45,1.055,.43,.667,.61,.28,.12,u).rotation.x=.16,o(p*.45,1.348,.487,.42,.28,.19,.085,u),o(p*1.06,1.084,-.53,.3,.138,.21,.055),o(p*.879,1.226,-.57,.048,.56,.06,.015,c).rotation.x=.63,r("light",t?16725027:15473956,p*.593,.793,2.193,.683,.084,.042),r("light",16773073,p*.682,.775,-2.139,.47,.095,.045);for(let x of[-1.31,1.34]){r("pole",726041,p*.96,.372,x,.755,.248,.755,0,0,Tt/2),r("pole",13555415,p*1.088,.372,x,.56,.026,.56,0,0,Tt/2),r("pole",1648176,p*1.105,.372,x,.494,.02,.494,0,0,Tt/2);for(let y=0;y<Tt;y+=Tt/6)r("block",14278109,p*1.119,.372,x,.024,.488,.037,y);r("pole",11504984,p*1.13,.372,x,.159,.019,.159,0,0,Tt/2)}r("pole",3292226,p*.66,.295,2.155,.152,.2,.152,Tt/2)}let f=new Ii({color:5802393,transparent:!0,opacity:.64});o(0,1.225,-.57,1.74,.545,.047,.02,f).rotation.x=.63,o(0,1.461,-.403,1.81,.051,.08,.018,c),r("oval",15788239,-.46,1.163,.15,.594,.534,.39),r("oval",11893332,-.46,1.512,.094,.32,.399,.36),r("oval",3548959,-.46,1.605,.115,.357,.279,.392),r("oval",16427861,-.46,1.659,.092,.38,.198,.41),r("light",16438656,0,.78,2.198,.106,.076,.023),Bo(i,"M A R E A",0,.602,2.194,.623);let h=Br(i,new nn(3.66,5.88),new Jt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; void main(){vec2 p=abs(v-.5);float k=length(max(p-vec2(.18,.28),0.));gl_FragColor=vec4(.008,.014,.023,.67*(1.-smoothstep(.02,.24,k)));}"}),0,.049,0);if(h.rotation.x=-Tt/2,t){let p=new _o(16769963,100,27,.63,.7,1.24);p.position.set(0,.91,-2.3),p.target.position.set(0,0,-8),i.add(p,p.target)}return a(),i}function a2(n,e){let t=Br(n,new nn(1300,700),new Jt({uniforms:{clock:{value:0},shade:{value:e}},vertexShader:`
 varying vec3 pos;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`
 varying vec3 pos;
 uniform float clock,shade;
 void main(){
 vec2 p=pos.xz;
 vec3 ray=normalize(pos-cameraPosition);
 float wave=sin(p.x*.91+p.y*3.7+clock)+sin(p.x*1.6-p.y*2.36+clock*1.4)+sin(p.y*7.+sin(p.x*.48+clock)*3.);
 vec3 base=mix(vec3(.003,.43,.4),vec3(.017,.17,.32),smoothstep(14.,74.,p.y+wave*3.));
 vec3 col=mix(base,vec3(.58,.73,.82),clamp(.54+ray.y*2.7+.09*wave,0.,.72));
 if(shade>.5) col*=vec3(.97,.53,.4);
 if(shade>1.5) col*=vec3(.12,.25,.48);
 col+=vec3(1.,.83,.6)*pow(max(0.,dot(normalize(vec3(1.,0.,.32)),normalize(vec3(ray.x,wave*.05,ray.z)))),70.)*smoothstep(.8,2.7,wave)*2.;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),0,-.56,350);return t.rotation.x=-Tt/2,t.material.uniforms.clock}function s2(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4){let a=94+rt(r,1)*28+un(r*.001)*2;t.data.set([a-6,a-3,a,255],r)}e.putImageData(t,0,0);let i=new ci(n);return i.colorSpace=Ut,i.wrapS=i.wrapT=Rr,i.repeat.set(25,20),i.anisotropy=4,i}function o2(n,e,t){let i=Bn(e),{part:r,flush:a}=Ti(n),s=(...g)=>r("block",...g),o=t===2,l=16643814,c=2387106,u=10974028,f=14865597,h=o?16764033:2179160,p=191,x=()=>rt(p++,315),y=Br(n,new nn(318,254),new Wt({map:s2()}),0,0,-112);y.rotation.x=-Tt/2,y.receiveShadow=!0,s(11246455,0,-2.1,-185,470,4,400);for(let g of[-72,72])for(let T of[-56,-168])s(f,g,.078,T,130,.16,98),s(9610342,g,.16,T,123,.08,91);s(f,0,.077,11,320,.16,8),s(f,0,.077,-239,331,.16,16);for(let g of[-159,159])s(f,g,.08,-112,16,.16,238);for(let g of La){for(let T=-218;T<0;T+=6)Ia.every(R=>Math.abs(T-R)>9)&&s(16446422,g,.015,T,.136,.018,2.85);for(let T of[-56,-168])for(let R of[-1,1]){s(l,g+R*6.5,.012,T,.154,.019,98);for(let S=-3;S<=3;S++)for(let B of[-1,1])s(l,g+S*1.57,.02,T+B*46,.79,.018,3.34)}}for(let g of Ia){for(let T=-138;T<=138;T+=6)La.every(R=>Math.abs(T-R)>9)&&s(16773056,T,.015,g,2.9,.018,.153);for(let T of[-72,72])for(let R of[-1,1]){s(l,T,.011,g+R*6.5,130,.018,.143);for(let S=-3;S<=3;S++)for(let B of[-1,1])s(l,T+B*62,.02,g+S*1.57,3.33,.018,.864)}}for(let g=-152;g<=152;g+=4)r("pole",3495259,g,.71,14.47,.085,1.46,.085),s(u,g,1.38,14.47,4.06,.112,.128),s(5404544,g,.79,14.47,4,.057,.057);let m=new Gt,d=[],M=[];for(let g=0;g<=9;g++){let T=g/9,R=2.84*T,S=1.35*un(T*2.65)-T*T*1.38;for(let B of[-1,0,1])d.push(R,S-Math.abs(B)*.21*un(T*Tt),B*.48*un(T*Tt)**.65);if(g)for(let B=0;B<2;B++){let W=g*3+B;M.push(W,W+1,W-3,W-3,W+1,W-2)}}m.setAttribute("position",new gt(d,3)),m.setIndex(M),m.computeVertexNormals();let A=[];function b(g,T,R){r("pole",9594695,g,R/2,T,.338,R,.338);for(let S=0;S<9;S++)r("pole",6572852,g,R-S*.245,T,.406,.084,.41);for(let S=0;S<13;S++){let B=new Rt;B.position.set(g,R,T),B.rotation.set(0,S*2.4,x()*.67-.35,"YXZ"),B.scale.setScalar(.74+x()*.59),B.updateMatrix(),A.push([B.matrix,new Oe([2650696,6130487,4618036,9939019][S%4])])}}function v(g,T){s(12157795,g,.49,T,2.66,.68,.76),r("rock",2651735,g,1.06,T,2.78,1.24,.98);for(let R=0;R<10;R++)r("rock",[15151236,16213651,12262240][R%3],g+(x()-.5)*2.31,1.22+x()*.49,T+x()*.51,.61,.55,.52)}function k(g,T){r("pole",3425862,g,2.37,T,.125,4.6,.125),r("pole",3294803,g,.51,T,.32,.87,.32),r("light",16770721,g,4.71,T,.49,.78,.49),r("cone",2310214,g,5.26,T,.83,.44,.83)}for(let g of Ia)for(let T=-132;T<140;T+=24)Math.abs(T)<8||(b(T,g-8.73,5+x()*3.1),k(T+3,g+8.4),g===0&&(b(T+7,11.4,5.9+x()*2.67),v(T+3,-8.15)));for(let g of La)for(let T of[-22,-76,-134,-202])b(g+8.43,T,6.33),k(g-8.3,T+5.2);let L=new bi(m,new Wt({side:ln}),A.length);A.forEach(([g,T],R)=>{L.setMatrixAt(R,g),L.setColorAt(R,T)}),n.add(L);function E(g,T,R,S,B,W="",U=0){let K=hi(B),Z=-un(B),se=(Ee,ee)=>[g+Ee*K-ee*Z,T+Ee*Z+ee*K];function oe(Ee,ee,q,Y,te,ie,ge,Fe="block"){let[V,ze]=se(ee,Y);r(Fe,Ee,V,q,ze,te,ie,ge,0,B)}let he=[16644334,15787215,16774115,16379613][Math.floor(x()*4)],ve=[c,1402467,3702432,12149315][U],Te=S*3.35;oe(he,0,Te/2,0,R,Te,11),oe(l,0,Te,0,R+.39,.32,11.43),oe(he,-R*.18,Te+.84,0,R*.37,1.66,6.66);let Ne=Math.floor(R/3.67);for(let Ee=0;Ee<S;Ee++){let ee=Ee*3.35;for(let q=0;q<Ne;q++){let Y=R*((q+.5)/Ne-.5);oe(h,Y,ee+1.61,5.53,1.64,2.32,.13,o&&q%3?"light":"block"),oe(l,Y,ee+1.61,5.63,.062,2.35,.08);for(let te of[-1,1])oe(ve,Y+te*1.134,ee+1.66,5.59,.47,2.24,.19);if(Ee){oe(l,Y,ee+.16,6.12,3.47,.32,1.51),oe(ve,Y,ee+1.14,6.84,3.44,.093,.09);for(let te of[-1,0,1])oe(ve,Y+te*1.55,ee+.65,6.84,.061,.94,.073)}}}if(W){oe(ve,0,3.27,7.57,12,.41,4.43);for(let q of[-1,1])oe(l,q*5.41,1.8,9.33,.54,3.6,.59);let[Ee,ee]=se(0,10);Bo(n,W,Ee,4.11,ee,10.7,B,U===3?"#893d2b":"#114958")}else{for(let q=0;q<10;q++)oe(q%2?ve:l,(q-4.5)*R*.095,2.91,6.68,R*.096,.25,2.44);let[Ee,ee]=se(R*.31,7.35);v(Ee,ee)}}for(let g of[-144,0,144])for(let T of[-1,1])for(let R of[-27,-89,-135,-198])g===-144&&T===-1&&R<-110||E(g+T*19,R,15,1+Math.floor(x()*3),-T*Tt/2,"",Math.floor(x()*4));for(let g of[-112,-62,-41,40,64,89,111])E(g,-20,18,2+Math.floor(x()*2),0,"",Math.floor(x()*4)),E(g,-203,17,2,Tt,"",2);for(let g of[-106,-32,37,110])E(g,-92,17,2,Tt,"",1);for(let g of[-71,69])for(let T=0;T<11;T++){let R=g+(x()-.5)*67,S=-41-x()*32;r("cone",3170630,R,4,S,2.44,10,2.44)}E(-90,-21,23,3,0,"M A R E A",1),E(-166,-56,32,4,Tt/2,"L U N A"),E(166,-56,35,3,-Tt/2,"R I V A",3),E(-68,-134,31,2,0,"B E L E D \u0130 Y E",1),s(12033145,70,5,-141,37,10,20);for(let g of[52,88]){r("pole",11835770,g,7,-131,13,14,13);for(let T=0;T<14;T++){let R=K0*T/14;s(12428161,g+5.86*un(R),14.51,-131+5.86*hi(R),1.45,1.34,1.41,0,R)}}Bo(n,"K A L E",70,4.52,-130.83,8);let _=[];for(let g=0;g<3;g++){let T=-170-g*5,R=-153-g*18;r("pole",l,T,5,R,8,10,8),r("cone",11358514,T,11,R,9,4,9);let S=new $t;S.position.set(T+4.5,8,R),n.add(S);let B=Ti(S);for(let W=0;W<10;W++){let U=W*K0/10;B.part("block",u,0,3*hi(U),3*un(U),.128,6.67,.11,U),B.part("block",l,.05,4.47*hi(U),4.47*un(U),.074,3.7,.8,U)}B.flush(),_.push(S)}for(let g=0;g<3;g++){let[,,T,R]=mn[g+5],S=i.plots[g],B=g===2?-Tt/2:0,W=T+22*un(-B),U=R-22*hi(B);if(S.open&&e.day>=S.open)E(W,U,18+S.plan*6,S.plan+1,B,["","M A R E A   I","M A R E A   I I","M A R E A   I I I"][g+1],S.plan);else{if(s(13086593,W,.1,U,23,.18,27),S.plan){let K=Math.min(S.plan+1,Math.max(1,1+Math.floor((S.plan*2-(S.open-e.day))*.8)));for(let Z=0;Z<K;Z++){s(11576722,W,3.18*Z+3.2,U,19,.38,15);for(let se of[-8,0,8])for(let oe of[-6,6])s(10786951,W+se,3.18*Z+1.6,U+oe,.63,3.22,.71)}s(16755492,W+6,9,U,1.13,18,1.13),s(16755492,W,17,U,24,1.11,1.05),s(3161668,W-10,14,U,.14,6,.16)}for(let K of[-1,1])r("pole",u,T-10.6*un(B)+K*3*hi(B),1.37,R-10.6*hi(B)-K*3*un(B),.166,2.74,.166);Bo(n,S.plan?"\u0130N\u015EAAT":S.paid?"M A R E A":"SATILIK",T-10.4*un(B),2.49,R-10.4*hi(B),7.62,B,S.paid?"#226356":"#a74729")}}for(let g=0;g<150;g++){let T=x()*700-350,R=-296-82*x(),S=x()*29+9;r("rock",6783064,T,S*.09,R,69,S*1.87,65);for(let B=0;B<4;B++)s(l,T+x()*23,S*.77+B*1.19,R+14,8,5.45,6)}for(let g=0;g<18;g++)r("rock",7963997,400*x()-200,0,198+x()*65,86,32+x()*61,80);for(let g=0;g<7;g++){let T=27+16*g;s(u,T,.09,31,2,.33,34);for(let R of[21,33])r("oval",l,T+4,.22,R,4,2,10),s(l,T+4,1.34,R,3,.96,4),s(h,T+4,1.72,R,3.05,.42,4.14),r("pole",l,T+4,7,R,.14,14,.14)}Bo(n,"M A R \u0130 N A",71,3.12,14,8,Tt);for(let g of[67.2,74.8])r("pole",u,g,1.62,14.15,.23,3.24,.23);return a(),_}var l2=n=>Bn(n).visits===1023?12153904:821126;function $0(n,e,t){let i=new Fr({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),r=new nr,a=new Ft(60,1,.13,1100),s=Yh(r,t,!0);r.fog.density=.0039;let o=a2(r,t),l=o2(r,e,t),c=r.children.find(v=>v.isDirectionalLight);c.position.set(136,197,94),i.shadowMap.enabled=!0,i.shadowMap.type=wo,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.target.position.set(0,0,-111),r.add(c.target),Object.assign(c.shadow.camera,{left:-217,right:217,bottom:-207,top:207,near:.5,far:620}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-34e-5,c.shadow.normalBias=.055,r.traverse(v=>{v.isInstancedMesh&&(v.castShadow=!0,v.receiveShadow=!0)});let u=Kh(r,{index:0,guests:0,mods:[0],yacht:Yo(e)});u.position.set(70,0,19),u.rotation.y=Tt;let f=[];for(let v=0;v<15;v++){let k=new $t,L=Ti(k),E=[9656382,14655080,14328193][v%3];L.part("oval",E,0,1.64,0,.32,.41,.36),L.part("oval",5126445,0,1.74,0,.34,.284,.37),L.part("oval",[13385792,16446440,2460561,14856514][v%4],0,1.156,0,.48,.78,.38);for(let g of[-1,1])L.part("pole",E,g*.264,1.105,0,.116,.68,.128);L.flush();let _=[-1,1].map(g=>Br(k,new gn(.155,.79,.18).translate(0,-.394,0),new Wt({color:2574441}),g*.123,.82,0));r.add(k),f.push({person:k,legs:_})}let h=[];for(let v=0;v<2;v++){let k=[10,13,16,17,18,15,12,11,10],L=qi(v?k.slice().reverse():k,4.85);for(let E=0;E<4;E++){let _=new $t,g=Ti(_),T=[16758569,2708852,16248526,12008754][E];g.part("block",T,0,.611,0,1.79,.62,3.91),g.part("block",2308164,0,1.11,.15,1.6,.51,2.41),g.part("block",T,0,1.422,.15,1.68,.126,2.42);for(let R of[-1.21,1.21])g.part("pole",1384226,0,.37,R,.68,1.87,.68,0,0,Tt/2);for(let R of[-.68,.68])g.part("light",16772539,R,.69,-1.97,.34,.16,.06);g.flush(),r.add(_),h.push({g:_,circuit:L,bias:E*.25+.06+v*.14})}}let p=r2(r,l2(e),t===2),x=new $t,y=Ti(x);y.part("oval",16774125,.47,1.128,.174,.54,.62,.39),y.part("oval",11298114,.47,1.481,.131,.34,.42,.337),y.part("oval",6434335,.47,1.517,.18,.39,.433,.367),y.part("pole",16179132,.47,1.707,.118,.579,.063,.58),y.part("oval",16771801,.47,1.762,.118,.377,.269,.377),y.flush(),p.add(x);let m=new $t;Br(m,new ia(.93),new tn({color:16764783}),0,0,0),Br(m,new fi(1.31,.065,6,40),new tn({color:16769187}),0,0,0),r.add(m);let d=0,M=0,A;function b(v,k,L,E,_){let g=E&&_===0;(d!==innerWidth||M!==innerHeight||A!==g)&&(A=g,d=innerWidth,M=innerHeight,a.aspect=d/M,a.fov=d<M?68:54,a.clearViewOffset(),g&&a.setViewOffset(d,M,d<M?0:Math.min(179,d*.22),d<M?M*.163:0,d,M),i.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(117e4/(d*M)),1.65)),i.setSize(d,M,!1));let{x:T,z:R,yaw:S}=k,B=un(S),W=hi(S);x.visible=!!k.vip,p.position.set(T,0,R),p.rotation.y=-S,f.forEach(({person:he,legs:ve},Te)=>{let Ne=Te%2?1:-1;he.position.set(((Te*43+v*(1+Te%3*.17))%288-144)*Ne,.155,Te%2?9.64:12.9),he.rotation.y=Ne*Tt/2,ve[0].rotation.x=.41*un(v*4+Te),ve[1].rotation.x=-ve[0].rotation.x});for(let he of h){let ve=Xr(he.circuit,(v*9+he.bias*he.circuit.len)%he.circuit.len);he.g.position.set(ve.x,0,ve.z),he.g.rotation.y=-ve.yaw}l.forEach((he,ve)=>he.rotation.x=v*.38+ve),o.value=v,u.position.y=.082*un(v*1.52),m.visible=!E,m.position.set(mn[_][2],3.75+.24*un(v*2),mn[_][3]),m.rotation.y=-S,m.children[0].rotation.y=v;let U=L===1,K=L===2,Z=d<M,se=U?-.82:K?13:g?10.5:Z?8.67:8.6,oe=U?1.44:K?19:Z?3.78:3.32;if(a.position.set(T-se*B,oe,R+se*W),a.lookAt(T+B*7,U?1.29:K?.62:2.22,R-W*7),E&&_!==0){let he=[0,Tt,Tt/2,-Tt/2,0,0,0,-Tt/2,0,Tt/2][_],ve=mn[_][2],Te=mn[_][3],Ne=_>=5&&_<=7;a.position.set(ve+hi(he)*6.3+un(he)*(Ne?10:5),Ne?6.28:4.8,Te-un(he)*6.3+hi(he)*(Ne?10:5)),a.lookAt(ve-un(he)*12,Z?1.24:4,Te-hi(he)*12)}i.render(r,a)}return{paint:b,dispose(){s.dispose(),r.traverse(v=>{v.shadow?.dispose(),v.isInstancedMesh&&v.dispose(),v.geometry?.dispose(),v.material?.map?.dispose(),v.material?.dispose()}),i.dispose(),i.forceContextLoss()}}}var Z0=n=>"marea.album."+n;function j0(n,e,t){let i=document.createElement("canvas"),r=Math.min(n.width,n.height,960);i.width=i.height=r;let a=i.getContext("2d"),s=Math.min(n.width,n.height),o=Math.max(0,(n.width-s)/2-t*n.width);a.drawImage(n,o,(n.height-s)/2,s,s,0,0,r,r),a.scale(r/720,r/720);let l=a.createLinearGradient(0,490,0,720);return l.addColorStop(0,"#031e3400"),l.addColorStop(1,"#031e34ee"),a.fillStyle=l,a.fillRect(0,490,720,230),a.strokeStyle="#fff4d3ac",a.lineWidth=2,a.strokeRect(16,16,688,688),a.fillStyle="#ffda93",a.font="bold 16px system-ui",a.fillText("M A R E A    /    B O D R U M",44,598),a.fillStyle="#fff9ea",a.font="italic 46px Georgia,serif",a.fillText(qn[e.index].name,42,658),a.textAlign="right",a.font="bold 17px system-ui",a.fillText("G\xDCN  "+e.day,676,656),i.toDataURL("image/jpeg",.89)}function J0(n,e){try{localStorage.setItem(Z0(n.index),e)}catch{}}function $h(n,e){return!e||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(e)?"":'<a class="seaCard" download="Marea-'+(n+1)+'.jpg" href="'+e+'"><img alt="'+qn[n].name+' kartpostal\u0131" src="'+e+'"><span>Kartpostal\u0131 indir</span></a>'}function Q0(){try{return qn.map((n,e)=>$h(e,localStorage.getItem(Z0(e)))).join("")}catch{return""}}var tx=n=>n?(n/1e3).toFixed(1).replace(".",",")+" sn":"\u2014";function nx(n,e){let{action:t,box:i,p:r,section:a,line:s,tiles:o,tile:l}=e,c=Vr(n),u=Kt(n),f=Q0(),h=c.day===n.day?"Bug\xFCn\xFCn seferi tamam. Serbest turlar kasay\u0131 ve puan\u0131 etkilemez.":u.count?"Alt\u0131n \u015Famand\u0131ralar\u0131 takip edip otele d\xF6n. Her oyun g\xFCn\xFCnde ilk tamamlanan sefer gelir ve puan kazand\u0131r\u0131r.":"Otelde misafir yok. Bug\xFCn serbest tur yapabilirsin.";return'<div class="marinaHero"><div>'+Me("Sailboat",24)+"<small>MAREA &nbsp; / &nbsp; BODRUM</small></div><h2>Mavi Rota</h2></div>"+r(h)+s("Aktif yat",Ts(n,0,u).yacht.name)+t("city:1","Yat pazar\u0131na git","Anchor","secondary")+qn.map((p,x)=>{let y=Ts(n,x,u);return i('<small class="gold">'+p.hour+" &nbsp; / &nbsp; "+(c.stamps[x]?c.stamps[x]+" TUR \xB7 "+tx(c.best[x]):"\u0130LK SEFER")+"</small><h2>"+p.name+"</h2>"+r(p.desc)+(y?(y.practice?"":s(y.guests+" misafir \xB7 Tur bedeli",de(y.guests*y.pay)))+t("launch:"+x,y.practice?"Serbest tur":"Denize a\xE7\u0131l","Sailboat",x===0?"primary":"secondary"):r("Gece rotas\u0131n\u0131 a\xE7mak i\xE7in di\u011Fer iki rotada birer \xFCcretli sefer tamamla.")),"marinaCard")}).join("")+a("Kaptan g\xFCnl\xFC\u011F\xFC")+o(l("Sefer",c.trips),l("Foto\u011Fraf",c.photos),l("Toplam gelir",de(c.net)))+r("Hasars\u0131z d\xF6nersen 4.500 \u20BA al\u0131rs\u0131n. Ayn\u0131 turda s\xFCre hedefine yeti\u015Firsen 5.500 \u20BA, mesafenin en az %75\u2019ini kendin y\xF6netirsen 9.000 \u20BA daha kazan\u0131rs\u0131n.")+(f?a("Koy alb\xFCm\xFC")+f+r("Bu cihazda her rotan\u0131n son kartpostal\u0131 saklan\u0131r. Kartpostallar kay\u0131t dosyas\u0131na eklenmez."):"")+a("Tersane",de(n.cash))+$o.map(([p,x,y,m],d)=>i(s(Me(x)+p,c.mods[d]?"Tak\u0131ld\u0131":de(y))+r(m)+(c.mods[d]?"":t("refit:"+d,"Tekneye ekle","Plus","secondary",y>n.cash)))).join("")+r("T\xFCm \xF6demeler oyun paras\u0131ndad\u0131r. Saatler rotan\u0131n \u0131\u015F\u0131\u011F\u0131n\u0131 belirler. Turda otelin saati durur. Tamamlamadan ayr\u0131l\u0131rsan \xFCcret veya ceza i\u015Flemez.")}var xa=(n,e,t="",i="")=>'<button type="button" data-sail="'+n+'" class="'+i+'" '+(t?'aria-label="'+t+'"':"")+">"+e+"</button>",ex=(n,e,t)=>xa(n,Me(e),t,"helmIcon");function c2(n){return'<div id="helmTop">'+ex("pause","Pause","Duraklat")+'<div class="course"><i id="bearing">'+Me("Navigation",21)+'</i><span><small id="leg"></small><b id="waypoint"></b></span></div>'+ex("view","Camera","Kamera de\u011Fi\u015Ftir")+'</div><div id="instrument"><span id="knots"></span><span id="clockSea"></span><span id="bumps"></span></div><div id="sonar"><svg viewBox="-240 -240 480 480">'+Gr.map(([e,t,i])=>'<circle cx="'+e+'" cy="'+t+'" r="'+i+'" fill="#8eac88"/>').join("")+'<path id="trail" fill="none" stroke="#e8f7ff" stroke-width="5" stroke-dasharray="9 11"/><circle id="beacon" r="21" fill="#ffcf75" stroke="#463c23" stroke-width="5"/><path id="pointerBoat" fill="#fff" stroke="#133f45" stroke-width="4" d="M0 -37 L24 22 L0 12 L-24 22 Z"/></svg></div><div id="navText" role="status"></div><div id="throttle"><div>'+xa("left",Me("ChevronRight",26),"Sola d\xF6n")+xa("right",Me("ChevronRight",26),"Sa\u011Fa d\xF6n")+"</div><div>"+xa("brake",Me("ChevronsRight",22),"Yava\u015Fla")+xa("fast",Me("FastForward",23)+'<i id="power"></i>',"H\u0131zlan")+"</div></div>"+xa("assist","","D\xFCmen yard\u0131m\u0131","pilot")+'<div id="seaSheet"></div>'}function Zh(n){if(!n)return()=>{};let e=n.createGain();e.gain.value=0;let t=n.createOscillator(),i=n.createOscillator();return t.type="triangle",t.connect(e),i.connect(e),e.connect(n.destination),t.start(),i.start(),r=>{let a=n.currentTime;if(r<0){t.stop(),i.stop(),e.disconnect();return}e.gain.setTargetAtTime(r?.013+r*67e-5:0,a,.12),t.frequency.setTargetAtTime(42+r*2.5,a,.14),i.frequency.setTargetAtTime(85+r*5.1,a,.14)}}function ix(n,e,t){let i=document.createElement("section");i.id="voyage",i.innerHTML='<canvas aria-label="\xDC\xE7 boyutlu Marea koylar\u0131"></canvas><div id="controlsSea">'+c2(e)+"</div>";let r=S=>i.querySelector("#"+S),a=r("seaSheet");document.body.appendChild(i);let s=document.getElementById("app");s.inert=!0;let o;try{o=Y0(i.querySelector("canvas"),e)}catch(S){throw console.error(S),s.inert=!1,i.remove(),S}let l=Zh(t.ac),c="",u=0,f=!1,h=!1,p="",x=0,y=-1,m=0,d=new Map,M=new AbortController,A=(S,B,W)=>S.addEventListener(B,W,{signal:M.signal}),b=(S,B)=>{r(S).textContent!==B&&(r(S).textContent=B)},v=S=>{b("navText",S),m=x+2};function k(){l(-1),h=!0,M.abort(),d.clear(),o.dispose(),i.remove(),s.inert=!1,t.leave()}function L(){e.phase!=="done"&&(l(0),d.clear(),f=!0,T())}function E(S){if(!h){if(S==="leave"){k();return}if(S==="pause"){L();return}if(S==="resume"&&(f=!1),S==="start"&&e.phase==="ready"&&(e.phase="sail",v("Alt\u0131n halkadan ge\xE7")),S==="view"&&!f&&e.phase==="sail"&&(u=(u+1)%3,v(["Takip","D\xFCmen","Havadan"][u])),S==="assist"&&(e.assist=!e.assist,R(),v(e.assist?"D\xFCmen yard\u0131m\u0131 a\xE7\u0131k":"D\xFCmen sende")),(S==="swim"||S==="photo")&&(wp(e,S),v(S==="photo"?"Yeni durak \xB7 Yunus resifi":e.practice?"Y\xFCzme molas\u0131":"Y\xFCzme molas\u0131 \xB7 +0,10 puan"),t.chime()),S==="snap"&&e.phase==="photo"){if(Math.abs(Sa(e))<.36)try{let B=o.paint(x,u,t.reduce);c=j0(i.querySelector("canvas"),e,B)}catch{}Ap(e),v(e.photo?"Foto\u011Fraf\u0131 yakalad\u0131n!":"Yunuslar dald\u0131"),e.photo&&t.chime(!0)}T()}}let _={ArrowRight:"right",KeyD:"right",ArrowLeft:"left",KeyA:"left",ArrowUp:"fast",KeyW:"fast",ArrowDown:"brake",KeyS:"brake"};A(i,"pointerdown",S=>{let B=S.target.closest("button");!B||!["left","right","fast","brake"].includes(B.dataset.sail)||(S.preventDefault(),B.setPointerCapture(S.pointerId),d.set(S.pointerId,B.dataset.sail))});for(let S of["pointercancel","pointerup","lostpointercapture"])A(i,S,B=>d.delete(B.pointerId));A(i,"click",S=>{S.stopPropagation();let B=S.target.closest("button");B&&E(B.dataset.sail)}),A(document,"keydown",S=>{S.repeat&&!_[S.code]||(_[S.code]?(d.set(S.code,_[S.code]),S.preventDefault()):S.code==="Escape"?E(f?"resume":"pause"):S.code==="Space"?(S.preventDefault(),E(f?"resume":e.phase==="ready"?"start":e.phase==="photo"?"snap":"pause")):S.code==="KeyC"&&E("view"))}),A(document,"keyup",S=>d.delete(S.code)),A(document,"visibilitychange",()=>{document.hidden&&L()}),A(window,"blur",L);let g=(S,B,W=!1)=>xa(S,B,"","action "+(W?"secondary":"primary"));function T(){let S=f?"paused":e.phase;if(S===p)return;p=S,d.clear(),i.dataset.phase=S;let B=qn[e.index].name,W="",U=g("leave","Marinaya d\xF6n",!0);if(f)W="<small>SEFER DURAKLATILDI</small><h2>"+B+"</h2><p>Oklarla veya A ve D ile y\xF6n ver. H\u0131zlanmak i\xE7in sa\u011Fdaki d\xFC\u011Fmeyi ya da W tu\u015Funu bas\u0131l\u0131 tut. Virajlarda yava\u015Fla. Yard\u0131m\u0131 kapat\u0131p mesafenin %75\u2019ini kendin y\xF6netirsen hasars\u0131z turda 9.000 \u20BA ek prim var.</p>"+g("resume","Devam et")+g("leave","Seferi iptal et",!0);else if(S==="ready")W="<small>"+(e.practice?"SERBEST TUR":e.guests+" M\u0130SAF\u0130R")+" &nbsp; / &nbsp; "+e.path.length+" DURAK</small><h2>"+B+"</h2><p>Sol oklarla y\xF6n ver, sa\u011Fdan h\u0131zlan veya yava\u015Fla. D\xFCmeni b\u0131rakt\u0131\u011F\u0131nda yard\u0131mc\u0131 seni alt\u0131n halkaya y\xF6neltir. "+(e.practice?"Bu tur serbest.":"Hasars\u0131z "+As(e)+" sn i\xE7inde d\xF6n, 5.500 \u20BA prim al.")+"</p>"+g("start",Me("Anchor",17)+" Demir al")+U;else if(S==="choice")W="<small>2. DURAK &nbsp; / &nbsp; KAPTANIN KARARI</small><h2>Koyda bir mola</h2><p>Misafirlerin y\xFCzmek istiyor. Biraz a\xE7\u0131kta ise yunuslar g\xF6r\xFCnd\xFC. Hangisini se\xE7iyorsun?</p>"+g("swim",e.practice?"Y\xFCzme molas\u0131":"Y\xFCzme molas\u0131 \xB7 +0,10 puan")+g("photo",e.practice?"Yunuslar\u0131 \xE7ek":"Yunuslar\u0131 \xE7ek \xB7 +"+de(14500+8e3*e.mods[2]),!0);else if(S==="photo")W='<small>YUNUS RES\u0130F\u0130</small><p>\u0130\u015Faret alt\u0131n b\xF6lgedeyken \xE7ek.</p><div class="timing"><b></b><i id="cursorSea"></i></div>'+g("snap",Me("Camera",18)+" Foto\u011Fraf\u0131 \xE7ek");else if(S==="done"){let K=Lf(e),Z=(se,oe)=>'<div class="line"><span>'+se+"</span><b>"+oe+"</b></div>";W="<small>"+(e.practice?"SERBEST TUR":"SEFER TAMAMLANDI")+" &nbsp; / &nbsp; "+tx(e.t*1e3)+"</small><h2>"+B+"</h2>"+(e.practice?"<p>Serbest tur tamamland\u0131. Kasa ve misafir puan\u0131 de\u011Fi\u015Fmedi.</p>":Z("Biletler",de(K.base))+(K.tip?Z("Hasars\u0131z tur",de(K.tip)):"")+(K.sprint?Z("S\xFCre primi",de(K.sprint)):"")+(K.skipper?Z("Usta kaptan",de(K.skipper)):"")+(K.souvenir?Z("Foto\u011Fraf",de(K.souvenir)):"")+(K.damage?Z("Onar\u0131m",de(-K.damage)):"")+Z("Kasaya giren",de(K.paid))+Z("Otel puan\u0131",(K.rating>0?"+":"")+_t(K.rating,3))+(e.index!==2&&n.sea.stamps[e.index]===1&&n.sea.stamps[1-e.index]?"<p>Yakamoz rotas\u0131 a\xE7\u0131ld\u0131.</p>":""))+$h(e.index,c)+g("leave","Marinaya d\xF6n")}a.innerHTML=W?"<article>"+W+"</article>":""}function R(){let S=Hi(e);if(!S)return;b("leg",e.next+1+" / "+e.path.length+"  \xB7  "+Math.round(Pf(e))+" m"),b("waypoint",S[2]),r("bearing").style.transform="rotate("+(kf(e)-Math.PI/4)+"rad)",b("knots",Math.round(e.speed*1.944)+" kn"),b("clockSea",Math.floor(e.t/60)+":"+String(Math.floor(e.t)%60).padStart(2,"0")+(e.practice||e.hits||e.t>As(e)?"":" / "+As(e)+" sn")),b("bumps",e.hits?"Hasar \xD7 "+e.hits:"Hasars\u0131z"),r("power").style.width=e.boost*12.5+"%";let B=i.querySelector(".pilot");B.textContent=e.assist?"Yard\u0131m a\xE7\u0131k":"Manuel",B.classList.toggle("active",e.assist),r("trail").setAttribute("d","M"+e.x+" "+e.z+e.path.slice(e.next).map(W=>" L"+W[0]+" "+W[1]).join("")),r("beacon").setAttribute("cx",S[0]),r("beacon").setAttribute("cy",S[1]),r("pointerBoat").setAttribute("transform","translate("+e.x+" "+e.z+") rotate("+e.yaw*180/Math.PI+")"),x>=m&&b("navText",""),r("cursorSea")&&(r("cursorSea").style.left=50+Sa(e)*49+"%")}return T(),S=>{if(!h){if(!f){x+=S;let B=[...d.values()],W={steer:Number(B.includes("right"))-Number(B.includes("left")),brake:B.includes("brake"),fast:B.includes("fast")},U=e.next,K=e.hits;e.phase==="photo"&&(e.focus+=S),Tp(e,W,S),l(e.phase==="sail"?e.speed:0),e.hits>K&&v("S\u0131\u011Fl\u0131k \xB7 Yava\u015Fla ve d\xF6n"),e.next!==U&&(e.phase==="done"?(Ep(n,e,Cn),t.save(),c&&J0(e,c),t.chime(!0)):t.chime()),T()}(!f||x!==y)&&(R(),o.paint(x,u,t.reduce),y=x)}}}var rn=de,Bt=(n,e,t="secondary",i=!1)=>'<button data-road="'+n+'" class="action '+t+'" '+(i?"disabled":"")+">"+e+"</button>",or=(n,e,t,i="")=>'<button data-road="'+n+'" class="roadIcon '+i+'" aria-label="'+t+'">'+Me(e,20)+"</button>",Nt=(n,e)=>'<div class="line"><span>'+n+"</span><b>"+e+"</b></div>",dn=n=>"<p>"+n+"</p>",ax=n=>"<small>"+n+"</small>",yf=n=>'<div class="roadGroup">'+n+"</div>",jh=n=>'<div class="roadBox">'+n+"</div>",Fi=(n,e)=>ax(n)+"<h2>"+e+"</h2>",ga=n=>mn[n][0];function gf(n,e,t=!1){let i=mn.map(([r,,a,s],o)=>t?'<button data-road="go:'+o+'" aria-label="'+r+'" style="left:'+(a+170)/340*100+"%;top:"+(s+246)/268*100+'%" class="'+(o===n?"here":"")+'">'+Me(mn[o][4],16)+"</button>":"").join("");return'<div class="townMap '+(t?"large":"mini")+'"><svg viewBox="-170 -246 340 268"><path d="M-170 11H170V22H-170Z" fill="#319da6"/><path d="M-144 0H144V-224H-144ZM0 -224V0M-144 -112H144" fill="none" stroke="#b1d2d0" stroke-width="8"/>'+(e?'<polyline points="'+e.path.points.map(([r,a])=>r+","+a).join(" ")+'" stroke="#ffce78" stroke-width="10" stroke-linejoin="round" fill="none"/><circle r="15" fill="#ffbd66" cx="'+mn[e.to][2]+'" cy="'+mn[e.to][3]+'"/><g id="carDot"><path d="M0 -21 L15 16 L0 10 L-15 16Z" fill="white" stroke="#043743" stroke-width="4"/></g>':"")+"</svg>"+i+"</div>"}function rx(n,e,t,i){let r=Bn(n),a=r.plots[i],s=Ss(n,i,Cn),o=Fi("PARSEL 0"+(i+1)+"  /  "+t.size.toLocaleString("tr-TR")+" m\xB2",t.name);if(e===4&&a.paid)return o+Nt("Tapu sende",rn(a.paid))+Bt("go:"+(i+5),"Arsaya git");if(!a.paid)return e!==4?o+dn("Belediye bu arsa i\xE7in kapal\u0131 teklif al\u0131yor. Bu tur "+s.end+". g\xFCn\xFCn sonunda kapan\u0131yor.")+Bt("go:4","Belediyeye git"):a.bid===s.round?o+Nt("Bu turu "+Zt[s.top.id]+" ald\u0131",rn(s.top.amount))+dn("Yeni teklif d\xF6nemi "+(s.end+1)+". g\xFCn ba\u015Fl\u0131yor."):o+Nt("Taban fiyat",rn(t.floor))+(r.intel===s.round?Nt("En y\xFCksek rakip teklifi",rn(s.top.amount)):dn("Rakip teklifini \xF6\u011Frenmek i\xE7in De\u011Firmenler\u2019e u\u011Fra."))+yf(s.bids.map((u,f)=>Bt("ask:bid:"+f+":"+i,rn(u),"secondary",n.cash<u)).join(""));if(!a.plan)return o+dn("\u0130n\u015Faat bedeli bug\xFCn \xF6denir. A\xE7\u0131l\u0131\u015Ftan sonra tarifeyi de\u011Fi\u015Ftirebilirsin.")+Un.map((u,f)=>jh("<h3>"+u.name+"</h3>"+Nt(u.n+" oda \xB7 "+u.wait+" g\xFCn",rn(u.cost))+Bt("ask:build:"+f,"\u0130n\u015Faat\u0131 se\xE7","secondary",n.cash<u.cost))).join("");let l=Un[a.plan-1];if(a.open>n.day)return o+Nt(l.name,l.n+" oda")+dn("A\xE7\u0131l\u0131\u015Fa "+(a.open-n.day)+" g\xFCn kald\u0131. \u0130n\u015Faat\u0131n ilerlemesi i\xE7in otelde g\xFCn\xFC bitir.");let c=bs(n,i,si(n));return o+Nt(l.name,c.sold+" / "+l.n+" oda")+Nt("Gecelik fiyat",rn(c.rate))+Nt("Bug\xFCnk\xFC faaliyet k\xE2r\u0131",rn(c.profit))+dn("Tarife bug\xFCnden itibaren ge\xE7erli. Fiyat\u0131 art\u0131r\u0131rsan talep d\xFC\u015Febilir.")+yf(["\u2212%18","Baz fiyat","+%18"].map((u,f)=>Bt("pay:rate:"+f,u,a.price===f-1?"primary":"secondary")).join(""))}function f2(n,e){let t=Bn(n);if(e===1)return Fi("MAR\u0130NA  /  YAT PAZARI","Filon")+dn("Her al\u0131m kal\u0131c\u0131. Tersane y\xFCkseltmelerin t\xFCm yatlarda ge\xE7erli.")+Hr.map((i,r)=>jh("<h3>"+i.name+"</h3>"+Nt("Kapasite",i.capacity+2*(n.sea?.mods[0]||0)+" yolcu")+Nt("Ki\u015Fi ba\u015F\u0131 ek gelir",rn(i.premium))+(r===t.yacht?ax("AKT\u0130F YAT"):t.fleet[r]?Bt("pay:yacht:"+r,"Aktif yat yap"):Bt("ask:yacht:"+r,"Sat\u0131n al \xB7 "+rn(i.price),"secondary",i.price>n.cash)))).join("")+Bt("sea","Mavi Rota\u2019ya ge\xE7","primary");if(e===2||e===3){let i=e-2,r=si(n).competitors[i],a=t.partners[i]?4+t.partners[i]-n.day:0;return Fi("RAK\u0130P OTEL  /  SATI\u015E OF\u0130S\u0130",ga(e))+Nt("Bug\xFCnk\xFC rakip fiyat\u0131",rn(r))+Nt("Senin bah\xE7e odan",rn(Kt(n).rates[0]))+Nt("\u0130\u015F birli\u011Fi seviyesi",t.rep[i]+" / 10")+dn("Otel doldu\u011Funda misafirlerini d\xF6rt gece boyunca Marea\u2019ya y\xF6nlendirir. Talep art\u0131\u015F\u0131 ili\u015Fki seviyenle b\xFCy\xFCr. Bo\u015F oda yoksa sat\u0131\u015F artmaz.")+(a>0?Nt("Anla\u015Fma aktif",a+" gece kald\u0131"):t.declined[i]===n.day?dn("Bug\xFCnk\xFC teklif reddedildi. Yar\u0131n yeniden g\xF6r\xFC\u015Febilirsin."):dn("D\xFC\u015F\xFCk teklifi kabul etmezlerse \xFCcret \xF6demezsin. Ayn\u0131 g\xFCn yeniden teklif veremezsin.")+Bt("ask:partner:1","Anla\u015Fmay\u0131 imzala \xB7 28.000 \u20BA","primary",n.cash<28e3)+Bt("ask:partner:0","Pazarl\u0131k et \xB7 12.000 \u20BA","secondary",n.cash<12e3))}return e===4?Fi("BELED\u0130YE  /  "+Ma(n.day)+". TUR","Arsa ihaleleri")+dn("Her parselde \xFC\xE7 g\xFCnde bir tek kapal\u0131 teklif verebilirsin. En y\xFCksek teklifi ge\xE7ersen tapu hemen senin. E\u015Fitlikte rakip kazan\u0131r. Kaybedersen \xF6deme yapmazs\u0131n.")+Fn.map((i,r)=>jh(rx(n,4,i,r))).join(""):e>=5&&e<=7?rx(n,e,Fn[e-5],e-5):e===8?Fi("KALE MEYDANI","\xDCretici pazar\u0131")+dn("Yerel \xFCreticiden be\u015F g\xFCnl\xFCk al\u0131m yap. Marea Bodrum\u2019un misafire ba\u011Fl\u0131 hizmet giderleri %17 azal\u0131r. D\xFC\u015F\xFCk dolulukta zarar edebilirsin.")+(t.supply&&n.day-t.supply<5?Nt("Tedarik aktif",t.supply+5-n.day+" g\xFCn"):Nt("Bug\xFCn tahmini tasarruf",rn(Math.round(Kt(n).serviceCost*.17)))+Bt("ask:source:0","5 g\xFCn i\xE7in anla\u015F \xB7 18.000 \u20BA","primary",n.cash<18e3)):Fi("DE\u011E\u0130RMENLER  /  EMLAK\xC7I","Piyasadan haberler")+dn("Emlak\xE7\u0131 bu turdaki en y\xFCksek teklifleri payla\u015Ft\u0131. Belediye ekran\u0131nda da g\xF6rebilirsin.")+Fn.map((i,r)=>Nt(i.name,t.plots[r].paid?"Tapu sende":rn(Ss(n,r,Cn).top.amount))).join("")+Bt("go:4","Belediyeye git","primary")}var u2=["Otele gir","Yat pazar\u0131na gir","Sat\u0131\u015F m\xFCd\xFCr\xFCyle g\xF6r\xFC\u015F","Sat\u0131\u015F m\xFCd\xFCr\xFCyle g\xF6r\xFC\u015F","\u0130haleleri incele","Arsay\u0131 incele","Arsay\u0131 incele","Arsay\u0131 incele","\xDCreticiyle g\xF6r\xFC\u015F","Rakip tekliflerini g\xF6r"];function d2(n,e){let t=Bn(n);return Fi("BODRUM  /  "+ut(n.day),"Nereye gidelim?")+gf(e,null,!0)+yf(mn.map(([i,r,a,s,o],l)=>'<button data-road="go:'+l+'" class="roadPlace '+(e===l?"current":"")+'">'+Me(o,17)+"<span>"+i+"<em>"+(e===l?"Buradas\u0131n":r+(t.visits&1<<l?"  \u2713":""))+"</em></span></button>").join(""))+Nt("Ziyaret edilen durak",t.visits.toString(2).split("1").length-1+" / 10")+Nt("VIP transferleri",t.trips)+Nt("\u015Eehir otelleri \xB7 birikmi\u015F net",rn(t.net))+dn(t.visits===1023?"Bak\u0131r rengi otomobil a\xE7\u0131ld\u0131.":"10 dura\u011F\u0131 da g\xF6r, sonraki \u015Fehir gezinde bak\u0131r rengi otomobili a\xE7.")}function sx(n,e){let t=document.createElement("section");t.id="drive",t.innerHTML='<canvas aria-label="Bodrum sokaklar\u0131"></canvas><div id="streetHUD"></div><div id="cityPanel"></div>',document.body.appendChild(t);let i=U=>t.querySelector("#"+U),r=i("streetHUD"),a=i("cityPanel"),s=document.getElementById("app");s.inert=!0;let o=n.minute>=1170?2:n.minute>=1020?1:0,l;function c(){l?.dispose();let U=document.createElement("canvas");U.setAttribute("aria-label","Bodrum sokaklar\u0131"),t.querySelector("canvas").replaceWith(U);try{l=$0(U,n,o)}catch(K){throw E(""),K}}let u=0,f=null,h=0,p=0,x=!1,y="",m="",d="",M="",A=Xr(qi(Xs(0,1)),0),b=Zh(e.ac),v=new Map,k=new AbortController,L=(U,K,Z)=>U.addEventListener(K,Z,{signal:k.signal});function E(U=""){x||(x=!0,k.abort(),v.clear(),b(-1),l?.dispose(),t.remove(),s.inert=!1,e.leave(U))}function _(U,K=!1){if(U===u){g("park");return}mn[U]&&(f=K==="roam"?Cd(u,n.day):jp(u,U,n.day,K),h=0,m="",A=Xr(f.path,0),g("road"))}function g(U){if(v.clear(),y=U,t.dataset.screen=y,M="",y!=="road"&&b(0),r.innerHTML=y==="road"?'<div class="roadTop">'+or("pause","Pause","Duraklat")+'<div id="routeStatus"><b id="streetTarget">'+ga(f.to)+'</b><span id="guide"></span></div>'+or("cam","Camera","Kameray\u0131 de\u011Fi\u015Ftir")+"</div>"+gf(u,f)+(f.roam?'<button id="pullOver" data-road="stop"></button>':"")+'<div id="dials"><b id="kph"></b><span id="comfort"></span></div><div class="pedals"><div>'+or("left","ArrowLeft","\u0130lk kav\u015Fakta sola")+or("right","ArrowRight","\u0130lk kav\u015Fakta sa\u011Fa")+"</div><div>"+or("brake","ChevronsRight","Fren")+or("gas","FastForward","Gaz")+'</div></div><button id="cruise" data-road="cruise">H\u0131z sabit</button>':y==="park"?'<div class="roadTop">'+or("exit","X","Otele d\xF6n")+'<div class="roadCash">'+Me("Wallet",16)+rn(n.cash)+"</div>"+or("light",["Sun","Sunset","Moon"][o],"I\u015F\u0131\u011F\u0131 de\u011Fi\u015Ftir")+"</div>":"",y==="road"){a.innerHTML="",T();return}let[K,Z,se]=_a(n),oe=Bn(n).ride!==n.day,he="";if(y==="park"){let Te=Bn(n).plots[u-5],Ne=Te?.plan&&Te.open<=n.day,Ee=Ne?Un[Te.plan-1].name:Te?.plan?"\u015Eantiye":mn[u][1];he=(m?'<div class="roadNotice">'+m+"</div>":"")+Fi("BODRUM &nbsp; / &nbsp; "+Ee.toLocaleUpperCase("tr"),ga(u)),u===0?he+=(oe?dn(K+" \xB7 "+ga(Z)+" \xB7 "+rn(se)+"<br>Kav\u015Faklarda 60 km/sa alt\u0131nda kal, 7.500 \u20BA prim al.")+Bt("vip",Me("Users",17)+" VIP transferine ba\u015Fla","primary"):dn("Bug\xFCn\xFCn transferi tamam. \xDCcretsiz gezmeye devam edebilirsin."))+Bt("map",Me("Map",17)+" \u015Eehir haritas\u0131",oe?"secondary":"primary"):he+=Bt("venue",Ne?"Oteli y\xF6net":Te?.plan?"\u0130n\u015Faat\u0131 incele":u2[u],"primary")+yf(Bt("map",Me("Map",16)+" Harita")+Bt("go:0","Otele s\xFCr")),he+=Bt("roam",Me("CarFront",17)+" Serbest s\xFCr\xFC\u015F","roadPlain rideFree")}else y==="pause"?he=Fi("S\xDCR\xDC\u015E DURAKLATILDI",ga(f.to))+dn("Otomobil rotay\u0131 izler. Serbest s\xFCr\xFC\u015Fte s\u0131radaki konuma girmek i\xE7in \u201CDurakta in\u201D d\xFC\u011Fmesine dokun. Soldan bir y\xF6n se\xE7erek s\u0131radaki kav\u015Fakta farkl\u0131 bir yola sapabilirsin. D\xFCz yol varsa ayn\u0131 oka tekrar basarak d\xF6n\xFC\u015F\xFC iptal edebilirsin. Sa\u011Fdaki oklarla gaz ve freni kontrol et. H\u0131z sabitlemeyi kapat\u0131rsan gaz\u0131 bas\u0131l\u0131 tutman gerekir.")+dn("Klavye ile y\xF6n tu\u015Flar\u0131 veya WASD, kamera i\xE7in C, duraklatmak i\xE7in Esc.")+Bt("resume","Devam et","primary")+Bt("cancel","Son dura\u011Fa d\xF6n")+Bt("exit","Otelde bitir"):y==="map"?he=d2(n,u):y==="venue"?he=Nt("Grup kasas\u0131",rn(n.cash))+(m?'<div class="roadNotice">'+m+"</div>":"")+f2(n,u):y==="confirm"&&(he=d);let ve=y==="confirm"?"venue":y==="pause"?"resume":"park";a.innerHTML="<article>"+(y==="park"?"":or(ve,"X","Geri","roadBack"))+he+(y==="venue"||y==="map"?Bt("park","Araca d\xF6n","roadPlain"):"")+"</article>"}function T(){f.roam&&(i("streetTarget").textContent=ga(f.to),i("pullOver").textContent=f.park?"Durak se\xE7ildi \u2713":"Durakta in",i("pullOver").classList.toggle("pullActive",f.park));let U=Da(f),K=Math.ceil(f.path.len-f.d),Z=U?Math.ceil(U.at-f.d)+" m \xB7 "+(U.sign===0?"D\xFCz devam":U.sign<0?"Sola d\xF6n":"Sa\u011Fa d\xF6n"):K+" m \xB7 "+(f.roam&&!f.park?"Ge\xE7i\u015F":"Var\u0131\u015F");M!==Z&&(i("guide").textContent=Z,M=Z),i("kph").textContent=Math.round(f.speed*3.6)+" km/sa",i("comfort").textContent=f.vip?f.rough?"VIP \xB7 Standart":"VIP \xB7 Konforlu":K+" m",i("comfort").classList.toggle("bad",!!(f.vip&&f.rough)),i("cruise").textContent=f.cruise?"H\u0131z sabit":"Manuel gaz",i("carDot").setAttribute("transform","translate("+A.x+" "+A.z+") rotate("+A.yaw*180/Math.PI+")");let se=Tl(f);for(let[oe,he]of[["left",-1],["right",1]]){let ve=r.querySelector("[data-road="+oe+"]");ve.disabled=!se.some(Te=>Te.sign===he),ve.classList.toggle("indicate",U?.sign===he)}}function R(U){if(x)return;let[K,Z,se,oe]=U.split(":"),he=Number(se);if(K==="exit"||K==="sea")return E(K==="sea"?"marina":"");if(K==="roam")return _(u===0?1:0,"roam");if(K==="stop"&&f?.roam){f.park=!f.park;return}if(K==="vip"&&u===0&&Bn(n).ride!==n.day)return _(_a(n)[1],!0);if(K==="go")return _(Number(Z));if(K==="light"){o=(o+1)%3,c(),g("park");return}if(K==="cancel"){f=null,m="",h=0,A=Xr(qi(Xs(u,u?0:1)),0),g("park");return}if(K==="venue"&&u===0)return E();if(K==="ask"){let ve=Z==="bid"?Ss(n,+oe,Cn).bids[he]:Z==="yacht"?Hr[he].price:Z==="build"?Un[he].cost:Z==="source"?18e3:he?28e3:12e3,Te=Z==="bid"?Fn[+oe].name:Z==="build"?Un[he].name:Z==="yacht"?Hr[he].name:Z==="source"?"Yerel tedarik":ga(u);return d=Fi("ONAY  /  OYUN PARASI",Te)+Nt("\u0130\u015Flem bedeli",rn(ve))+Nt("\xD6deme sonras\u0131",rn(n.cash-ve))+dn(Z==="bid"?"Bu tur i\xE7in tek teklifin. Yaln\u0131zca kazan\u0131rsan \xF6deme al\u0131n\u0131r.":Z==="partner"?"\xD6deme yaln\u0131zca teklif kabul edilirse yap\u0131l\u0131r.":"\u0130\u015Flem hemen kaydedilir.")+Bt(U.replace("ask:","pay:"),"Onayla","primary")+Bt("venue","Vazge\xE7"),g("confirm")}if(K==="pay"){let ve=Z==="bid"&&u===4?5+Number(oe):u;return m=vp(n,ve,Z,he,Cn)||"\u0130\u015Flem yap\u0131lamad\u0131.",e.save(),e.chime(!0),["build","yacht","bid"].includes(Z)&&c(),g("venue")}if(K==="resume"&&f)return g("road");if(["map","park","venue"].includes(K))return m="",g(K);if(y==="road"){if(K==="pause")return g("pause");if(K==="cam"&&(h=(h+1)%3),K==="cruise"&&(f.cruise=!f.cruise),K==="left"||K==="right"){let ve=K==="left"?-1:1,Te=Tl(f).some(Ne=>Ne.sign===0);Jp(f,Da(f)?.sign===ve&&Te?0:ve)&&(r.querySelector(".mini").outerHTML=gf(u,f),T(),e.chime())}}}L(t,"click",U=>{U.stopPropagation();let K=U.target.closest("button[data-road]");K&&!K.disabled&&R(K.dataset.road)}),L(t,"pointerdown",U=>{let K=U.target.closest("button");!K||!["gas","brake"].includes(K.dataset.road)||(U.preventDefault(),K.setPointerCapture(U.pointerId),v.set(U.pointerId,K.dataset.road))});for(let U of["pointercancel","pointerup","lostpointercapture"])L(t,U,K=>v.delete(K.pointerId));let S={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",KeyC:"cam",Space:"cruise"};L(document,"keydown",U=>{if(U.code==="Escape"&&!U.repeat){R(y==="pause"?"resume":y==="road"?"pause":y==="park"?"exit":y==="confirm"?"venue":"park");return}if(y!=="road"||!S[U.code])return;U.preventDefault();let K=S[U.code];K==="gas"||K==="brake"?v.set(U.code,K):U.repeat||R(K)}),L(document,"keyup",U=>v.delete(U.code)),L(window,"blur",()=>{y==="road"&&g("pause")}),L(document,"visibilitychange",()=>{document.hidden&&y==="road"&&g("pause")}),c(),Rf(n,0,Cn),e.save(),e.dest?_(e.dest):g("park");let B=-1,W="";return U=>{if(x)return;if(y==="road"){let Z=[...v.values()],se=f.rough,oe=f.from;Qp(f,Z.includes("gas"),Z.includes("brake"),U),oe!==f.from&&f.roam&&(r.querySelector(".mini").outerHTML=gf(u,f)),A=Xr(f.path,f.d),A.vip=f.vip,b(f.speed),se!==f.rough&&e.chime(),f.done?(u=f.to,m=Rf(n,u,Cn,f.vip?f:null),e.save(),e.chime(!0),h=0,f=null,g("park")):T()}y!=="pause"&&(p+=U);let K=innerWidth+"x"+innerHeight;(y==="road"||p-B>.08||K!==W||B<0)&&(l.paint(p,A,h,y!=="road"&&y!=="pause",f?.to??u),B=p,W=K)}}var Rn=Math.PI,No=Rn*2;function Jh(n){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=512,t.fillStyle="#fffbf4",t.fillRect(0,0,512,512);let i=n==="wood";for(let a=0;a<12e3;a++){let s=rt(a,2);t.fillStyle="rgba(84,53,25,"+(i?.07:s<.05?.23:.095)*rt(a,6)+")",t.fillRect(rt(a,3)*512,rt(a,5)*512,i?rt(a,7)*78:1+s*5,rt(a,9)*2+.5)}if(n==="floor")for(let a=0;a<8;a++)for(let s=0;s<4;s++)t.fillStyle="rgba(131,97,73,"+rt(a,s)*.105+")",t.fillRect(s*128,a*64,128,64),t.strokeStyle="#948574aa",t.lineWidth=.9,t.strokeRect(s*128,a*64,128,64);let r=new ci(e);return r.wrapS=r.wrapT=Rr,r.anisotropy=4,r.colorSpace=Ut,r}function ya(n,e,t,i,r,a,s){let o=document.createElement("canvas");o.width=1024,o.height=220;let l=o.getContext("2d");l.font="145px Cormorant, Georgia, serif",l.fillStyle="#ffdfa1",l.textAlign="center",l.fillText(e,512,153,980);let c=new ci(o);c.colorSpace=Ut;let u=new Qe(new nn(t,i),new tn({map:c,transparent:!0,depthWrite:!1}));u.position.set(r,a,s),n.add(u)}function ox(n,e,t,i){let r=t?Math.floor(t.id/10):-1,a=t?t.id%10:-1,s=t?t.name.toLocaleUpperCase("tr"):"M A R E A",[o,l,c,u,f]=[[1464418,11300933,4074529,14731424,15721681],[7439474,9531980,3950140,14733234,16051163],[3570609,11701602,2115434,15589571,16775921],[2193026,8737597,2435114,12099200,14734015],[4292208,8935224,3749676,13218452,16116694],[6398894,12159074,4348247,15653312,16776178],[2119310,10713425,2178392,15654863,16776178],[3497545,8932913,3878948,12690823,15983821],[9653054,9324854,4599594,13078130,15652792],[10043196,8471344,3483934,15254420,16113607]][a]||[6851470,9788213,4993831,14337961,15655627],h=16775144,p=r===2?14988116:13738592,x=2700342,y=r===0?2:r===3?5+a%2:3,m=(y-3)*3.52,d=11.285+m,M=(w,N)=>{let X=e.clone();return X.repeat.set(.324,.324),X.offset.set(.004+w/3,.004+(2-N)/3),X.needsUpdate=!0,X},A=M(0,1),b=M(1,1),v=M(2,1),k=M(2,2),L=M(0,2),E=i||M(1,2),_=document.createElement("canvas");_.width=_.height=128;let g=_.getContext("2d"),T=g.createRadialGradient(64,64,0,64,64,64);T.addColorStop(0,"rgba(41,20,7,.63)"),T.addColorStop(.45,"rgba(41,20,7,.34)"),T.addColorStop(1,"rgba(41,20,7,0)"),g.fillStyle=T,g.fillRect(0,0,128,128);let R=new ci(_);function S(w,N,X,I,D=.012){q("flat","contact",16777215,w,D,N,X,I,1,-Rn/2)}let B=t?(t.id+1)*12289:0,W=()=>rt(++B,665),U=(w,N)=>w+W()*(N-w),K=Jh("floor"),Z=Jh("rock"),se=Jh("wood"),oe={contact:new tn({map:R,transparent:!0,depthWrite:!1}),stone:new Wt({map:A}),trim:new Wt({map:b}),rug:new Wt({map:L}),art:new Wt({map:E}),view1:new Tn({map:v,emissiveMap:v,emissive:16768154,emissiveIntensity:.42}),view2:new Tn({map:k,emissiveMap:k,emissive:16768154,emissiveIntensity:.35}),wall:new Wt({map:Z}),wood:new Wt({map:se}),solid:new Wt,cloth:new Wt({side:ln}),glass:new Ii({shininess:55,specular:12442859,transparent:!0,opacity:.29,depthWrite:!1}),light:new tn,pane:new Ii({specular:11126731,shininess:44,emissive:16754513,emissiveIntensity:.03}),hill:new Wt({flatShading:!0})},he={arch:new fi(1,.088,8,32,Rn),dome:new jn(.5,24,12,0,No,0,Rn/2),flat:new nn,cube:new gn,ell:new jn(.5,10,7),ball:new xo(.5,0),cyl:new Zn(.5,.5,1,12),disc:new Zn(.5,.5,1,24),pot:new Zn(.5,.36,1,12),cone:new Zn(.04,.5,1,10),taper:new Zn(.3,.5,1,10)},ve=new Map,Te=new Rt,Ne=[],Ee=0,ee=[];function q(w,N,X,I,D,z,H,$,ye,G=0,ue=0,me=0){let _e=w+":"+N+":"+Ee;ve.has(_e)||ve.set(_e,[]),Te.position.set(I,D,z),Te.rotation.set(G,ue,me),Te.scale.set(H,$,ye),Te.updateMatrix(),ve.get(_e).push([Te.matrix.clone(),X])}function Y(w,N,X,I,D,z,H,$="wall",ye=0,G=0,ue=0){q("cube",$,H,w,N,X,I,D,z,ye,G,ue)}function te(w,N,X,I,D,z,H=l,$=0,ye=0,G=0){Y(w,N,X,I,D,z,H,"wood",$,ye,G)}function ie(w,N,X,I,D,z,H="solid",$="cyl"){q($,H,z,w,N,X,I,D,I)}function ge(w,N,X,I){Ne.push([w-X/2-.21,w+X/2+.21,N-I/2-.21,N+I/2+.21])}function Fe(w,N,X,I,D=f){let z=K.clone();z.repeat.set(X/6,I/6);let H=new Qe(new nn(X,I),new Wt({map:z,color:D}));H.rotation.x=-Rn/2,H.position.set(w,0,N),H.receiveShadow=!0,n.add(H),Y(w,-1.06,N,X,2.1,I,u)}Fe(0,-4.5,68,21),Fe(0,17.75,68,3.5);for(let w of[-1,1])Fe(23.5*w,11,21,10);Y(0,-1.3,11,26,.1,10,4704975);for(let w of[-1,1])Y(0,.016,11+5.15*w,26.6,.044,.3,h),Y(13.15*w,.016,11,.3,.044,10,h);ge(0,11,26,10),Y(0,3.84,-14.2,15,7.68,.5,f),Y(0,7.66,-9.3,15.4,.4,11.4,u),te(0,7.14,-3.6,15.3,.82,.56,c),te(0,5.08,-3.72,14.4,.16,.3,c),Y(0,5.9,-3.81,14,1.6,.045,6524825,"glass");for(let w=-6;w<=6;w++)te(w,5.94,-3.74,.065,1.72,.1,c);ya(n,s,5.3,.95,0,7.14,-3.31);for(let w=0;w<42;w++)te(-7.2+w*.35,7.38,-9,.12,.23,10.35,l);for(let w of[-1,1]){for(let[N,X]of[[-11.25,7.5],[-4.35,1.5]])Y(w*7,3.63,N,.42,7.3,X,f,"stone"),ge(w*7,N,.42,X);Y(w*7,4.95,-6.3,.42,4.66,2.4,f,"stone"),te(w*7,2.59,-6.3,.54,.17,2.42,l);for(let N of[-7.46,-5.14])te(w*7,1.3,N,.52,2.6,.13,c);te(w*5.65,2.8,-4.11,2.7,.55,.23,c),ya(n,w===1?"S P A   \u2192":"\u2190   S \xDC \u0130 T",2.4,.48,w*5.65,2.8,-3.98);for(let N=0;N<8;N++)te(w*(4.44+.34*N),3.43,-3.82,.14,6.86,.64,c);ge(w*5.7,-3.82,2.8,.64),te(w*3.77,2.5,-3.73,.18,5,.18,c),ge(w*3.77,-3.73,.18,.18),Y(w*4.95,.36,-8.55,1.38,.56,3.5,14205348),Y(w*5.49,.74,-8.55,.36,.92,3.5,f),ge(w*4.95,-8.55,1.4,3.6);for(let N=0;N<3;N++)Y(w*4.98,.86,-9.58+N,.34,.59,.79,N===1?o:h,"solid",0,0,w*-.16);ie(w*3.3,.29,-8.55,1.32,.08,l,"wood","disc"),ie(w*3.3,.14,-8.55,.23,.29,c),ge(w*3.3,-8.55,1.2,1.2)}te(0,3.45,-13.8,9.8,6.8,.25,c);for(let w=-23;w<=23;w++)te(.21*w,3.48,-13.6,.06,6.8,.17,l);ya(n,s,5,1,0,3.25,-13.45),Y(0,.57,-11.6,6.6,1.14,1.15,16775389,"stone"),te(0,1.17,-11.6,6.75,.09,1.24,c),ge(0,-12.5,6.68,3);for(let w=-1;w<=1;w++)Y(w*2,1.5,-11.86,.65,.39,.075,x),Y(w*2,1.31,-11.86,.09,.25,.09,x);for(let w=0;w<18;w++){let N=U(-3.6,3.6),X=U(-10.8,-5.2),I=U(3.36,6.4);ie(N,(7.55+I)/2,X,.022,7.55-I,c),q("ell","light",16768404,N,I,X,.36,.53,.36),ie(N,I+.25,X,.12,.13,p)}function V(w,N,X){te(w,N+.28,X,2.64,.46,2.7,l),Y(w,N+.604,X,2.58,.33,2.71,h),Y(w,N+.786,X+.7,2.66,.07,.72,o,"rug");for(let I of[-1,1])q("ell","solid",16774623,w+.59*I,N+.88,X-1,1.06,.38,.74,.27),te(w+1.65*I,N+.37,X-1.04,.54,.64,.63,l),ie(w+1.65*I,N+.9,X-1.04,.07,.48,p),ie(w+1.65*I,N+1.2,X-1.04,.42,.34,16768942,"light","taper")}function ze(w,N,X=!1,I=!1){let D=N*3.52;if(Y(w,D+1.76,-13.94,5.2,3.52,.34,f),!X&&!I&&Y(w,D+1.76,-9.17,5.15,3.52,9.4,13151374),X){Y(w,1.52,-13.64,4.6,3,.16,16773086,"trim"),Y(w,2.08,-13.5,2.15,1.3,.105,c),Y(w,2.08,-13.436,2.02,1.19,.03,16774895,"art"),Y(w-2.18,1.68,-8.96,.08,1.4,2.16,c),Y(w-2.125,1.68,-8.96,.03,1.26,2,1384741,"pane"),Y(w+1.49,.19,-8.4,.51,.33,.51,p),ie(w+1.48,.67,-8.4,.18,.35,5469300);for(let z=0;z<21;z++)q("ball","solid",z%2?11674461:15882132,w+1.48+U(-.18,.18),.84+U(-.08,.17),-8.4+U(-.15,.15),.144,.17,.14);if(S(w,-11.96,4.65,4.68,.07),S(w+1.46,-8.46,1.34,1.34,.07),V(w,D,-12.05),r===0){for(let z=-2;z<=2;z++)te(w,3.24,-9.57+1.69*z,4.7,.23,.19,l);for(let z of[-1,1]){for(let H=0;H<8;H++)te(w+z*1.59,1.55+H*.15,-13.43,.66,.115,.08,o);te(w+z*1.59,2.105,-13.38,.06,1.27,.06,c)}}else if(r===1)for(let z of[-1,1]){let H=w+z*1.68;q("disc","solid",p,H,2.15,-13.42,.89,.06,.89,Rn/2),q("disc","pane",o,H,2.15,-13.38,.77,.05,.77,Rn/2);for(let $=0;$<8;$++)q("ell","light",h,H+.41*Math.cos($*Rn/4),2.15+.41*Math.sin($*Rn/4),-13.38,.04,.04,.04);te(w+z*1.97,3.18,-9.1,.12,.17,8.84,l)}else if(r===2){for(let z of[-1,1]){let H=w+z*1.36;te(H,2.78,-12.05,.083,.12,2.8,p),te(w,2.78,-12.05+z*1.34,2.79,.12,.12,p);for(let $ of[-13.38,-10.72]){ie(H,1.41,$,.078,2.82,p),q("ell","solid",p,H,2.88,$,.159,.193,.159);for(let ye=0;ye<4;ye++)q("ell","cloth",f,H+z*.05,1.63,$+.074*ye-.105,.16,2.51,.128,0,0,z*.03)}}Y(w,2.82,-12.05,2.67,.024,2.65,f,"rug")}else if(r===3)for(let z of[-1,1]){for(let H=0;H<5;H++)Y(w+z*(1.2+H*.205),1.68,-13.44,.194,3.21,.24,o,"solid");Y(w+z*1.145,1.71,-13.29,.044,3.24,.024,16765594,"light"),Y(w+z*1.945,3.29,-9.03,.041,.028,8.24,16768687,"light")}for(let z of[-1,1])q("ell","solid",f,w+.56*z,.937,-12.86,1.12,.42,.65,.28),q("ell","solid",o,w+.43*z,.915,-12.56,.75,.36,.42,.22);ge(w,-12,4,3),Y(w,D+.04,-9.2,4,.05,3,16771269,"rug"),ie(w+1.48,D+.46,-8.4,.95,.09,f,"wall","disc"),ie(w+1.48,D+.23,-8.4,.22,.43,c),ge(w+1.48,-8.4,.95,.95),Y(w-2.35,1.75,-9.3,.24,3.5,10,u),ge(w-2.35,-9.3,.24,10);for(let z=0;z<11;z++)te(w+2.36,1.75,-13.51+z*.29,.08,3.5,.11,c)}Y(w,D+3.54,-8.27,5.22,.26,12.1,f);for(let z of[-1,1]){Y(w+z*2.45,D+1.69,-3.52,.29,3.44,2.33,16248799,"stone"),te(w+z*2.23,D+1.68,-4.33,.13,3.35,.18,c),!X&&!I&&z===1&&Y(w,D+1.68,-4.41,4.6,3.26,.058,16775935,W()<.5?"view1":"view2");for(let H=0;H<(X?5:1);H++)Y(w+z*(2.12-.135*H),D+1.59,-4.24+Math.sin(H*3)*.06,.14,3.15,.23,f)}!X&&!I&&te(w,D+1.65,-4.3,.115,3.3,.19,c),te(w,D+3.17,-3.56,4.82,.23,2.75,l);for(let z=0;z<6;z++)te(w,D+3.03,-4.2+z*.38,4.66,.1,.11,c);if(N){if(Y(w,D+.61,-2.28,4.95,.94,.05,10079186,"glass"),te(w,D+1.1,-2.28,5.17,.075,.095,c),I)return;ie(w+.65,D+.49,-3.45,.86,.08,l,"wood"),ie(w+.65,D+.27,-3.45,.1,.46,x),Y(w-.67,D+.36,-3.44,.73,.55,.72,f),Y(w-.67,D+.79,-3.78,.73,.38,.13,f)}}for(let w of[-1,1]){for(let N=0;N<4;N++){let X=w*(9.65+N*5.17),I=w===1&&N<3,D=w===-1&&N===0;for(let z=0;z<y;z++)ze(X,z,D&&z===0,I&&z===0||w===-1&&N<3&&z===1);if(!D&&!I)ge(X,-8.28,5.17,12);else for(let z of[-1,1])ge(X+z*2.36,-3.52,.47,2.33);if(N!==1)for(let z=0;z<65;z++){let H=W(),$=-2.14+U(0,.32);q("ball","solid",W()<.36?4745005:W()<.5?14557546:11606870,X+1.89+U(-.92,.97)*(1-H*.7),Math.min(d-.15,7.59)-3.4*H,$,U(.17,.52),U(.27,.63),.34)}}Y(w*17.39,m+10.86,-8.3,20.9,.64,12.15,u),Y(w*17.39,m+11.22,-8.3,20.96,.13,12.24,h)}for(let w=1;w<=3;w++)Ee=w,ze(-30.3,w-1),w===1&&ge(-30.3,-8.28,5.17,12);Ee=0;function Re(){let w=(I,D)=>{for(let z of[-1,1]){te(I+z*1.68,1.6,-4.41,1.21,3.26,.2,c);for(let H=-2;H<=2;H++)te(I+z*1.68+H*.22,1.6,-4.293,.068,3.26,.08,l);ge(I+z*1.78,-4.41,1.42,.2),ie(I+z*1.25,1.73,-4.2,.104,.57,16767892,"light")}te(I,2.86,-4.38,2.26,.8,.28,c),ya(n,D,2,.5,I,2.85,-4.22)};for(let I of[12.24,17.405]){Y(I,1.74,-10.64,.22,3.48,6.26,f,"stone"),ge(I,-10.64,.22,6.26),Y(I,1.74,-4.73,.22,3.48,.9,f,"stone"),ge(I,-4.73,.22,.9),te(I,2.96,-6.35,.34,.95,2.43,c);for(let D of[-7.5,-5.17])te(I,1.4,D,.33,2.8,.12,l)}Y(22.49,1.75,-9.16,.23,3.5,9.4,u,"stone"),ge(22.49,-9.16,.23,9.4);for(let I=0;I<3;I++){let D=9.65+5.17*I;w(D,["M A S A J","S P A","S A L O N"][I]),Y(D,.025,-6.28,5.17,.046,1.81,o,"rug");for(let z of[-1,1])Y(D,.051,-6.28+z*.83,5.17,.016,.03,p);for(let z=-6;z<=6;z++)te(D+z*.388,3.34,-9.11,.08,.11,9.1,l);for(let z of[-1,1])ie(D+z*1.36,3.13,-6.23,.028,.46,p),ie(D+z*1.36,2.89,-6.23,.36,.23,16766358,"light","disc");Y(D,1.68,-13.68,5.16,3.37,.12,h,I===1?"stone":"trim"),Y(D,3.18,-13.5,5.12,.035,.1,16768940,"light")}function N(I,D,z,H){ie(I,D+H/2,z,.124,H,h),q("ell","light",16758603,I,D+H+.041,z,.032,.087,.032)}for(let I=0;I<2;I++){let D=8.37+2.48*I;ge(D,-10.32,1.22,2.65),S(D,-10.28,2.4,4.05);for(let z of[-1,1])te(D,.37,-10.32+z*.86,.77,.72,.13,l);te(D,.7,-10.32,1.18,.15,2.63,c),Y(D,.86,-10.32,1.19,.21,2.65,h),Y(D,.985,-9.68,1.21,.06,.83,o,"rug"),q("ell","solid",h,D,1.014,-11.25,.81,.27,.58);for(let z=0;z<3;z++)q("disc","solid",f,D,1.104+(z===2?.143:0),-9.83+[-.096,.096,0][z],.18,.61,.18,0,0,Rn/2)}for(let I=0;I<3;I++){te(9.69,.74+I*.6,-13.35,3.76,.073,.4,l);for(let D=0;D<10;D++){let z=8.24+D*.32,H=.15+W()*.16,$=.8+I*.6;D%4===0?N(z,$,-13.32,.16):(ie(z,$+H*.5,-13.32,.125,H,[c,o,11499580][D%3]),ie(z,$+H+.04,-13.32,.068,.078,p))}}let X=14.82;for(let I=0;I<3;I++)ie(X,.1+I*.19,-10.11,2.92-.28*I,.2,I===1?p:h,"stone","disc");ge(X,-10.11,2.64,2.64),S(X,-10.11,5.1,5.1),q("disc","solid",p,X,1.93,-13.58,2.36,.09,2.36,Rn/2),q("disc","solid",o,X,1.93,-13.514,2.26,.09,2.26,Rn/2),ya(n,"S P A",1.5,.49,X,1.93,-13.41);for(let I of[-1,1]){let D=X+I*1.78;ie(D,.26,-12.92,.47,.52,u,"stone"),ie(D,.62,-12.92,.85,.35,h,"stone","pot"),ie(D,.8,-12.92,.72,.02,5539466,"pane","disc"),ie(D,1.05,-13.4,.05,.54,p),q("cyl","solid",p,D,1.32,-13.16,.053,.54,.053,Rn/2),ge(D,-12.92,.86,.86),Y(X+I*2.21,.33,-10.11,.54,.66,4.14,f,"stone"),ge(X+I*2.21,-10.11,.54,4.14);for(let z=0;z<8;z++)N(X+I*2.21,.67,-11.85+z*.5,.09+W()*.24)}for(let I=0;I<9;I++){let D=I*No/9,z=X+Math.cos(D)*1.21,H=-10.11+Math.sin(D)*1.21,$=2.58+Math.sin(3*D)*.25;ie(z,(3.42+$)/2,H,.022,3.42-$,p),q("ell","light",16765587,z,$,H,.31,.46,.31);for(let ye of[-1,1])ie(z,$+.18*ye,H,.21,.075,p)}for(let I=0;I<6;I++){let D=.31+I*.49;if(te(19.97,D,-13.35,4.8,.057,.49,c),I<5)for(let z=0;z<35;z++){let H=17.74+z*.131,$=.25+W()*.17;if(z%11===2){N(H,D+.03,-13.28,.19);continue}te(H,D+$/2+.03,-13.31,.118,$,.27,[o,8012595,f,3163972,l][Math.floor(W()*5)]),Y(H,D+.08,-13.169,.107,.013,.01,p)}}ge(19.97,-13.35,4.8,.49);for(let I of[-1,1]){let D=19.97+I*1.936;S(D,-10.29,2.37,4.7),te(D,.24,-10.29,.95,.44,3.16,c),Y(D,.54,-10.29,.97,.24,3.17,f),Y(D+I*.44,.89,-10.29,.29,.78,3.17,o,"solid",0,0,-I*.16);for(let z=0;z<3;z++)Y(D+I*.16,.93,-11.31+z,.31,.57,.69,z%2?h:u,"rug",0,0,-I*.35);ge(D,-10.29,.98,3.16)}Y(19.98,.024,-10.21,3.8,.04,4.3,f,"rug"),ie(19.98,.31,-10.21,.28,.56,p),ie(19.98,.6,-10.21,1.22,.083,l,"wood","disc"),ge(19.98,-10.21,1.13,1.13);for(let I of[-1,1])ie(19.98+I*.47,.66,-10.16,.305,.03,h,"solid","disc"),ie(19.98+I*.47,.756,-10.16,.18,.17,h,"solid","pot"),ie(19.98+I*.47,.842,-10.16,.149,.012,c);for(let I=0;I<3;I++)N(19.83+I*.15,.643,-10.4,.12+I*.061);ie(19.98,3,-10.21,.046,1,p),ie(19.98,2.49,-10.21,1.35,.52,l,"wood","taper"),ie(19.98,2.22,-10.21,1.21,.023,16768151,"light","disc")}Re();let Le=[];function Pe(){function N(D,z,H,$){Le.push([D-H/2-.2,D+H/2+.2,z-$/2-.2,z+$/2+.2])}function X(D,z,H,$){te(D,z+1.52,H,1.98,3.04,.16,c);for(let ye of[-1,1])Y(D+.406*ye,z+1.24,H+.11,.8,2.48,.061,p,"solid"),te(D+.84*ye,z+1.26,H+.16,.064,2.57,.06,l),Y(D+.755*ye,z+1.26,H+.16,.026,2.41,.03,16768930,"light");ya(n,$,1.66,.34,D,z+2.76,H+.095),Y(D+.93,z+1.16,H+.16,.084,.27,.05,2369835,"solid"),q("ell","light",16766340,D+.93,z+1.19,H+.195,.05,.05,.03)}X(-5.84,0,-13.77,"01  \u2191  S \xDC \u0130 T"),X(-9.38,3.7,-13.55,"00  \u2193  L O B \u0130"),Y(-14.82,3.7-.015,-8.12,15.32,.03,11.65,16774879,"trim");for(let[D,z,H]of[[-22.42,-9.07,9.43],[-7.11,-9.09,9.43],[-17.41,-11.64,4.34],[-17.41,-5.52,2.31]])Y(D,3.7+1.61,z,.19,3.24,H,f,"stone"),N(D,z,.19,H);te(-17.41,3.7+2.91,-8.08,.26,.55,2.83,c);for(let D of[-9.49,-6.68])te(-17.41,3.7+1.33,D,.26,2.68,.15,l);for(let D of[-9.65,-14.82,-19.99]){for(let z of[-1,1]){let H=D+2.27*z;N(H,-3.57,.57,2.38);for(let $=0;$<6;$++)q("cyl","solid",$%2?h:f,H-z*.103*$,3.7+1.56,-4.61+.043*($%2),.136,3.13,.159);N(D+1.96*z,-4.58,.75,.22),te(D+z*1.12,3.7+1.58,-4.35,.07,3.14,.12,c),Y(D+z*1.58,3.7+1.58,-4.36,.87,3.13,.025,12969710,"glass"),N(D+z*1.62,-4.35,1.09,.08)}for(let z of[-1,1])Y(D+2*z,3.7+3.14,-9.06,.047,.038,8.35,16767127,"light");for(let z=0;z<6;z++)te(D,3.7+3.14,-13+z*.47,5.15,.143,.12,l);te(D,3.7+.03,-3.33,4.23,.055,1.83,l);for(let z=0;z<11;z++)te(D,3.7+.058,-4.1+z*.151,4.21,.022,.127,z%2?l:11303504)}te(-8.09,3.7+.78,-8.11,.95,.12,3.3,l);for(let D of[-9.44,-6.8])te(-8.09,3.7+.4,D,.94,.79,.11,c);N(-8.09,-8.11,1.01,3.3);for(let D=0;D<4;D++)Y(-8.14,3.7+.87+.066*D,-7.36,.46,.061,.62,[o,f,c,u][D],"solid",0,.12*D);ie(-8.13,3.7+1.19,-9.03,.049,.71,p),ie(-8.13,3.7+1.53,-9.03,.62,.42,16768675,"light","taper"),te(-11.24,3.7+.21,-12.54,1.45,.087,.78,l);for(let D of[-1,1]){ie(-11.24+.65*D,3.7+.94,-12.54,.051,1.44,p);for(let z of[-1,1])q("disc","solid",x,-11.24+.54*D,3.7+.113,-12.54+.24*z,.212,.094,.212,Rn/2);Y(-11.24+.292*D,3.7+.65,-12.54,.515,.78,.45,D<0?o:l,"solid"),te(-11.24+.292*D,3.7+1.11,-12.54,.22,.083,.061,c)}q("arch","solid",p,-11.24,3.7+1.66,-12.54,.65,.37,.32),N(-11.24,-12.54,1.45,.78),te(-14.85,3.7+1.54,-13.54,4.62,3.09,.13,c),Y(-14.85,3.7+1.85,-13.44,2.8,1.61,.095,16776182,"art"),Y(-14.82,3.7+.039,-10.75,4.37,.06,4.17,f,"rug"),te(-14.82,3.7+.27,-12.36,3.81,.43,1.17,l),Y(-14.82,3.7+.74,-12.86,3.91,1.06,.28,f);for(let D=-1;D<=1;D++)Y(-14.82+D*1.24,3.7+.56,-12.24,1.22,.22,1,h),q("ell","solid",D?o:u,-14.82+D*1.29,3.7+.94,-12.57,.82,.75,.3,-.28);N(-14.82,-12.36,3.89,1.29),ie(-14.82,3.7+.28,-10.37,.48,.44,c),ie(-14.82,3.7+.55,-10.37,1.59,.11,h,"stone","disc"),N(-14.82,-10.37,1.46,1.46),S(-14.82,-10.37,3.2,3.2,3.7+.073);for(let D=0;D<10;D++){let z=D*No/10,H=-14.82+.9*Math.cos(z),$=-10.37+.9*Math.sin(z);ie(H,3.7+2.9,$,.011,.65,p),q("ell","light",16764543,H,3.7+2.51,$,.186,.29,.186),q("ell","solid",D%3===1?12011293:14852409,-14.82+.19*Math.cos(z),3.7+.71,$*.22-8.09,.145,.16,.15)}for(let D of[-1,1])ie(-14.82+.49*D,3.7+.622,-10.04,.286,.03,f),ie(-14.82+.49*D,3.7+.698,-10.04,.147,.13,h,"wall","pot"),ie(-14.82+.49*D,3.7+.765,-10.04,.125,.012,c);let I=-19.99;Y(I,3.7+.048,-10.76,4.44,.068,4.69,f,"rug");for(let D=-6;D<=6;D++)Y(I+D*.326,3.7+1.21,-13.52,.315,2.39,.22,o,"solid");Y(I,3.7+2.46,-13.5,4.27,.064,.18,p),V(I,3.7,-11.96),N(I,-11.94,3.94,3.04),S(I,-11.94,4.63,4.54,3.7+.09);for(let D of[-1,1])q("ell","solid",o,I+D*.42,3.7+.96,-12.56,.74,.45,.43,.28),ie(I+D*1.59,3.7+2.78,-13.02,.02,.89,p),q("ell","light",16767396,I+D*1.59,3.7+2.23,-13.02,.33,.34,.33);ya(n,s,3.2,.58,I,3.7+1.86,-13.38);for(let D of[-9.65,-19.99]){ie(D,3.7+.5,-3.16,.68,.085,h,"stone","disc"),ie(D,3.7+.28,-3.16,.12,.48,l),N(D,-3.16,.71,.71);for(let z of[-1,1])Y(D+z*.94,3.7+.31,-3.16,.61,.49,.64,u),Y(D+z*1.21,3.7+.68,-3.16,.127,.46,.64,l),N(D+z*.94,-3.16,.66,.65)}}Pe();for(let w of[17.7,24.3,30.9])for(let N of[.7,7.2,13.7])te(w,2.2,N,.34,4.4,.34,c),ge(w,N,.34,.34),te(w,4.19,7.24,.27,.36,14.34,c);for(let w of[.54,7.2,13.86])te(24.3,4.28,w,14.4,.43,.32,l);for(let w=0;w<48;w++)te(17.25+w*.3,4.55,7.2,.19,.19,14.37,l);for(let w of[20.9,27.6])for(let N of[3.8,10.3]){S(w,N,4.84,4.84),ie(w,.8,N,2.3,.12,f,"wall","disc"),ie(w,.4,N,.36,.86,c),ge(w,N,3.6,3.6);for(let X=0;X<6;X++){let I=X*No/6,D=Math.cos(I),z=Math.sin(I);ie(w+D*.89,.869,N+z*.89,.43,.014,12027734),ie(w+D*1.44,.56,N+z*1.44,.59,.1,f,"solid","disc"),S(w+D*1.44,N+z*1.44,1.04,1.04),ie(w+D*.89,.88,N+z*.89,.35,.035,h),ie(w+D*.78,.99,N+z*.66,.095,.24,9485251,"glass"),ie(w+D*1.44,.47,N+z*1.44,.63,.14,l,"wood"),ie(w+D*1.44,.237,N+z*1.44,.24,.49,c),te(w+D*1.71,.83,N+z*1.71,.095,.69,.56,l,0,-I)}ie(w,1.04,N,.24,.39,10785391);for(let X=0;X<8;X++)q("ball","solid",12789090,w+U(-.19,.19),1.31+W()*.1,N+U(-.19,.19),.21,.21,.21);ie(w,3.85,N,.035,1.35,c),q("ell","light",16765588,w,3.08,N,.71,.89,.71)}for(let w=0;w<66;w++)te(0,-.1,19.62+w*.27,4,.19,.259,w%2?10053187:11369816);for(let w of[-1,1])for(let N=0;N<8;N++){let X=19.66+2.43*N;ie(w*1.9,-.75,X,.22,3.1,c,"wood"),ie(w*1.9,.83,X,.24,.105,16772029,"light"),N<7&&te(w*1.9,.57,X+1.21,.068,.068,2.42,p)}function Ze(w,N){S(w,N,1.66,3.28),te(w,.27,N,.91,.19,2.1,l);for(let X of[-1,1])te(w,.12,N+X*.85,.8,.26,.09,c);Y(w,.43,N+.35,.84,.14,1.41,h),Y(w,.67,N-.68,.84,.16,.85,h,"solid",.62),Y(w,.52,N+.71,.86,.06,.38,o)}function Ie(w,N){ie(w,1.31,N,.055,2.62,c),ie(w,2.57,N,3.35,.53,r<0||r===2?h:o,"cloth","cone"),ie(w,2.87,N,.09,.15,p);for(let X=0;X<10;X++){let I=No*X/10;q("cube","wood",u,w+.789*Math.sin(I),2.562,N+.789*Math.cos(I),.025,.035,1.56,Math.cos(I)*.29,I,-Math.sin(I)*.29)}}for(let w of[-11.2,-7.35,-3.5,3.5,7.35,11.2]){for(let N of[-1,1])Ze(w+.71*N,4.6);Ie(w,3.86),ge(w,4.58,2.27,2.14)}for(let w=1;w<=3;w++){Ee=w+3;let N=1+5*w;for(let X of[-1.8,1.8])for(let I of[-1.8,1.8])te(-21+X,1.49,N+I,.105,3,.105,l);Y(-21,3,N,3.8,.19,3.8,h),Y(-21,.43,N,3,.64,3,f),Y(-21,.89,N-1.2,3,.39,.59,9089707)}Ee=0;for(let w=1;w<=3;w++){Ee=6+w;for(let N of[-1,1])for(let X=0;X<5;X++){let I=N*(8.84+2.96*X);Y(I,r===-1?13.72:d+.28,-13.06+w*1.46,2.86,.14,1.4,2442843,"solid",.19);for(let D=-2;D<=2;D++)Y(I+D*.56,r===-1?13.798:d+.358,-13.06+w*1.46,.025,.015,1.39,7706794,"solid",.19)}}Ee=11;for(let w of[-1,1]){te(-9.65+w*1.74,3.28,-9.05,.45,.19,8.71,c);for(let N=0;N<6;N++)ie(-9.65+w*1.74,3.175,-12.56+N*1.34,.153,.02,16765069,"light")}Ee=12,te(-9.65,.29,-10.47,2.26,.36,.39,c),Y(-9.65,.51,-10.47,2.29,.17,.41,o,"rug"),Ee=10;for(let w of[-1,1]){let N=-9.65+w*1.69;Y(N,1.45,-13.43,.6,2.82,.08,16772556,"stone"),ie(N,2.73,-13.03,.018,1.37,p),q("ell","light",16768152,N,1.91,-13.03,.24,.32,.24)}Ee=0;let Ye=[],st=[];function yt(w,N,X,I){Ye.push(...w,...N,...X);for(let D=0;D<3;D++)st.push(I.r,I.g,I.b)}function O(w,N,X){S(w,N,3.7,3.7),ge(w,N,.72,.72),ie(w,X/2,N,.43,X,7820089,"wood","taper");for(let I=0;I<X/.19;I++)ie(w,.192*I,N,.46-I*.004,.072,I%2?7557172:9597772,"wood","pot");for(let I=0;I<19;I++){let D=I*2.4,z=Math.cos(D),H=Math.sin(D),$=U(2.2,3.5)*(1-I*.021),ye=1.5+I*.145,G=U(2.1,3.1),ue=new Oe().setHSL(.189+U(-.036,.045),.47,U(.095,.225)),me=(_e,pe=0)=>[w+$*z*_e-H*pe,X+_e*ye-_e*_e*G-Math.abs(pe)*.63,N+$*H*_e+z*pe];for(let _e=0;_e<17;_e++){let pe=_e/17,ce=me(pe),Ce=me(pe+.066);for(let Ge of[-1,1]){let lt=(.13+.33*Math.sin(pe*Rn))*Ge,Ke=me(pe+.12,lt),kt=me(pe+.158,lt*.91),hn=me(pe+.08,lt*.54);yt(ce,Ce,hn,ue),yt(ce,Ke,kt,ue),yt(kt,Ce,ce,ue)}}}for(let I=0;I<14;I++){let D=I*2.4;q("ell","solid",W()<.5?5338935:7441973,w+.38*Math.cos(D),.21,N+.38*Math.sin(D),.37,.68,.41)}}for(let[w,N,X]of[[-14.85,4.35,6.1],[14.8,4.35,5.6],[-16.2,14.64,6.9],[16.2,15.6,6.5],[-6,0,5.7],[6,0,5.5],[-26,1.8,7.1],[32.3,16.25,6.3],[-27,16.3,5.6],[31,-3,7.8]])O(w,N,X);let C=new Gt;C.setAttribute("position",new gt(Ye,3)),C.setAttribute("color",new gt(st,3)),C.computeVertexNormals();let ne=new Qe(C,new Wt({vertexColors:!0,side:ln}));ne.castShadow=!0,ne.receiveShadow=!0,n.add(ne);function fe(w,N,X){ge(w,N,X,.92),Y(w,.29,N,X,.58,.92,u);for(let I=0;I<X*9;I++){let D=w+(W()-.5)*X,z=.58+W()*.48,H=N+(W()-.5)*.62;if(q("ball","solid",W()<.6?5073203:7438905,D,z,H,.79,.78,.68),I%2)for(let $=0;$<4;$++)q("ball","solid",W()<.62?14889070:11281222,D+U(-.22,.22),z+.25+W()*.14,H+.13,.23,.2,.26)}}for(let w of[-1,1]){fe(w*18.4,-.42,10.8),fe(w*8.24,18.52,10.7),q("ell","hill",9861461,40*w,-3.13,-9,20,8.3,40);for(let N=0;N<55;N++){let X=U(35,43)*w,I=U(-30,4);q("ell","hill",W()<.5?3694389:6518582,X,U(-.7,.2),I,U(3,6),U(3,5),U(3,6))}}for(let w=0;w<85;w++){let N=U(-35,35);q("ball","hill",W()<.5?11243637:8943970,N,-1.36,U(19.3,20.38),U(.46,1.51),U(.5,2.82),U(.66,2.1))}if(r>=0)for(let w of[-1,1]){let N=w*17.39;for(let X=0;X<4;X++){let I=w*(9.65+X*5.17);if(r===0){let D=a===6||a===2?15326146:10963243;for(let z of[-1,1]){Y(I,d+.49,-5.13+z*1.59,5.34,.18,3.42,D,"wall",.31*z);for(let H=-8;H<=8;H++)Y(I+H*.31,d+.59,-5.13+z*1.59,.074,.065,3.42,12945249,"wall",.31*z);for(let H=0;H<2;H++)for(let $=0;$<8;$++)te(I+2.17*z,3.52*H+1.02+$*.21,-2.24,.54,.17,.11,o)}for(let z=0;z<2;z++){Y(I,3.52*z+2.9,-1.91,4.26,.1,1.37,f,"cloth",.33);for(let H=-4;H<=4;H++)Y(I+H*.46,3.52*z+2.97,-1.91,.16,.06,1.37,o,"cloth",.33)}}else if(r===1){for(let D=1;D<=y;D++){let z=D*3.52;q("disc","wall",f,I,z,-2.17,5.41,.31,3.48),q("disc","solid",o,I,z-.11,-2.16,5.42,.083,3.5),q("disc","glass",7451592,I,z+.63,-2.17,5.28,.98,3.45),q("disc","wood",l,I,z+1.12,-2.17,5.31,.08,3.5)}for(let D=-1;D<=1;D+=2)te(I+2.27*D,d+1.27,-3,.14,2.54,.14,l);for(let D=-5;D<=5;D++)te(I+D*.46,d+2.5,-4.32,.19,.15,4.9,l)}else if(r===2){for(let D=0;D<3;D++){let z=D*3.52;q("arch","stone",h,I,z+1.87,-2.05,2.31,1.37,3.12);for(let H of[-1,1]){let $=I+H*2.31;ie($,z+.97,-2.05,.39,1.94,h,"stone");for(let ye of[.16,1.74])ie($,z+ye,-2.05,.51,.19,p);D===0&&ge($,-2.05,.51,.51)}}(X===0||X===3)&&(ie(I,d+.64,-4.97,4.67,1.28,f,"stone","disc"),ie(I,d+1.28,-4.97,4.99,.19,p,"solid","disc"),q("dome","wall",o,I,d+1.35,-4.97,4.95,4.3,4.95),ie(I,d+3.93,-4.97,.1,1.13,p),q("ell","solid",p,I,d+4.29,-4.97,.29,.44,.29))}else{for(let D=1;D<=y;D++){let z=1.05+Math.cos(X*1.5+D*.71)*.56;Y(I,D*3.52,-2.18,5.18,.37,z*2,f),Y(I,D*3.52+.62,-2.19+z,5.17,.9,.048,5739681,"glass"),te(I,D*3.52+1.08,-2.19+z,5.17,.058,.074,c)}for(let D=-1;D<=1;D++)te(I+2.13+.175*D,d*.5,-1.18,.13,d,.46,o);ge(I+2.13,-1.18,.51,.46)}}if(r===2){Y(N,d+.21,-2.26,21.26,.42,.46,h);for(let X=0;X<28;X++)ie(w*(7.48+X*.73),d+.72,-2.26,.15,.8,h);Y(N,d+1.13,-2.26,21.26,.14,.36,p)}if(r===3&&w===1){for(let X=0;X<2;X++){let I=8.21+X*3.35;Y(0,I,-8.55,15.45,.26,10.6,h),Y(0,I+1.62,-8.96,14.6,3.07,9.26,3498345,"pane");for(let D=-10;D<=10;D++)te(D*.69,I+1.63,-4.25,.074,3.08,.22,l);Y(0,I+.58,-3.29,14.95,.99,.04,6987688,"glass")}Y(0,14.89,-8.55,15.45,.36,10.6,h)}}for(let w of[-1,1]){if(r===-1)for(let N=0;N<4;N++){let X=w*(9.65+N*5.17);if(Y(X,11.63,-13.78,5.19,.81,.25,f),Y(X,11.56,-2.39,5.19,.62,.27,f),N<3){Y(X,12.28,-10.72,5.24,2.1,5.5,16381163,"stone"),Y(X,13.44,-10.72,5.34,.24,5.71,h),Y(X,12.25,-7.933,4.71,2.05,.09,16777215,"view2");for(let I=0;I<11;I++)te(X+(I-5)*.45,13.32,-6.4,.18,.13,3.21,l)}for(let I=0;I<6;I++)q("ell","solid",5534774,X+U(-2,2),11.72,-2.6,.63,U(.28,1.06),.88)}for(let N=0;N<3;N++)fe(w*32.84,3+N*6,1.8);for(let N=0;N<86;N++){let X=w*U(33.8,36.5),I=U(-19,19);q("ell","hill",W()<.5?9139278:7956054,X,U(-1.25,-.58),I,2.45,U(1,2.98),2.32)}for(let N=0;N<5;N++){let X=w*(3.4+N*6.5);q("ell","hill",7889991,X,-3,-17,13.6,6.4,10);for(let I=0;I<12;I++)q("ell","hill",I%2?6452789:3887909,X+U(-4,4),U(-1,.19),-19.5+U(-2,2),4.3,U(2,6),3.7)}}for(let w=0;w<4;w++){let N=-10.78+w*7.11;for(let X=0;X<5;X++)Y(N,3.25+X*.89,-14.449,5.8,.55,.12,l)}S(0,-11.32,10.4,3.8);for(let w of[-1,1]){S(w*4.63,-8.65,3.4,5.6),S(w*3.3,-8.55,2.3,2.3);for(let N of[-4.83,-11.68]){if(w===-1&&N<-10)continue;let X=w*5.4;ge(X,N,.68,.68),ie(X,.49,N,.79,.98,10972225,"solid","pot");for(let I=0;I<23;I++){let D=I*2.4,z=U(.4,1);q("ell","solid",I%3?5336118:8491845,X+.33*Math.cos(D),1.37+z*.28,N+.33*Math.sin(D),.22,1.74*z,.23,Math.sin(D)*.55,0,-Math.cos(D)*.55)}S(X,N,2.46,2.46)}}for(let w of[-30.1,-25.7])for(let N of[5.34,11.87]){for(let X of[-1,1])Ze(w+X*.63,N);Ie(w,N-.74),ge(w,N,2.27,2.14)}for(let w=0;w<8;w++){let N=r===1&&w<4?[-14,-24,12,27][w]:U(-90,90),X=r===1&&w<4?U(27,41):U(58,112);q("ell","solid",h,N,-.97,X,7.4,1.29,2.6),ie(N,3,X,.094,8.7,f);let I=new Gt().setFromPoints([new j(N,.4,X),new j(N,7.41,X),new j(N+3.54,.49,X-.26)]);I.computeVertexNormals(),n.add(new Qe(I,oe.cloth))}for(let[w,N]of ve){let[X,I,D]=w.split(":"),z=new bi(he[X],oe[I],N.length);N.forEach(([H,$],ye)=>{z.setMatrixAt(ye,H),z.setColorAt(ye,new Oe($))}),z.castShadow=!["glass","hill","light","contact"].includes(I),z.receiveShadow=!["light","contact"].includes(I),z.computeBoundingSphere(),n.add(z),+D&&ee.push([z,+D])}Ne.push([-40,-1.64,19.22,40],[1.64,40,19.22,40]);let xe=Ne,le=!1,Ue=()=>le?Le:xe;return{floor(w){le=w},update(w){xe=Ne.concat([6,11,16].slice(0,w.level[2]).map(N=>[-23.15,-18.85,N-2.15,N+2.15]));for(let[N,X]of ee)N.visible=X<=3?w.level[0]>=X:X<=6?w.level[2]>=X-3:X<=9?w.level[5]>=X-6:w.level[4]>=X-9},tint(w){oe.view1.emissiveIntensity=.33+w*.74,oe.view2.emissiveIntensity=.24+w*.71},canWalk(w,N){return le&&(w<-22.12||w>-7.42||N<-13.22||N>-2.56)||Math.abs(w)>32.85||N<-13.5||N>36.85?!1:!Ue().some(([X,I,D,z])=>w>X&&w<I&&N>D&&N<z)},visible(w,N){let X=N.x-w.x,I=N.z-w.z;return!Ue().some(([D,z,H,$])=>{let ye=0,G=1;if(X){let _e=(D-w.x)/X,pe=(z-w.x)/X;if(ye=Math.max(ye,Math.min(_e,pe)),G=Math.min(G,Math.max(_e,pe)),ye>=G)return!1}else if(w.x<=D||w.x>=z)return!1;if(!I)return w.z>H&&w.z<$;let ue=(H-w.z)/I,me=($-w.z)/I;return Math.max(ye,Math.min(ue,me))<Math.min(G,Math.max(ue,me))})}}}var Qh=`
 varying vec3 wp;
 varying vec4 projected;
 uniform mat4 textureMatrix;
 void main(){
   projected=textureMatrix*vec4(position,1.);
   wp=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,lx=`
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
 }`;function cx(n,e){let t=new Qe(new jn(410,40,24),new Jt({side:on,depthWrite:!1,uniforms:{atlas:{value:e},dark:{value:0},rain:{value:0}},vertexShader:Qh,fragmentShader:`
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
 }`}));n.add(t);let i={textureMatrix:{value:new ot},tDiffuse:{value:null},time:{value:0},dark:{value:0},pond:{value:0},color:{value:null}},r=new Qe(new nn(700,700),new Jt({uniforms:i,vertexShader:Qh,fragmentShader:lx}));r.rotation.x=-Math.PI/2,r.position.y=-1.42,n.add(r);let a=new ma(new nn(26,10),{textureWidth:640,textureHeight:384,multisample:0,clipBias:.002,shader:{uniforms:i,vertexShader:Qh,fragmentShader:lx}});a.material.uniforms.pond.value=1,a.rotation.x=-Math.PI/2,a.position.set(0,-.065,11),n.add(a);let s=a.onBeforeRender,o=!0;return a.onBeforeRender=function(...l){o&&(s.apply(a,l),o=!1)},(l,c,u,f)=>{o=f||o;for(let h of[r,a])h.material.uniforms.time.value=l,h.material.uniforms.dark.value=c;t.material.uniforms.dark.value=c,t.material.uniforms.rain.value=u?1:0}}function fx(n,e){let a=new Uint8Array(22139),s=u=>({x:(u%169-84)*.4,z:(Math.floor(u/169)-36)*.4}),o=u=>(Math.round(u.z/.4)+36)*169+Math.round(u.x/.4)+84,l=(u,f)=>Math.hypot(f.x-u.x,f.z-u.z);for(let u=0;u<22139;u++){let{x:f,z:h}=s(u);a[u]=Number(n(f,h))}function c(u,f,h){let p=-1,x=f,y=o(u),m=Math.ceil(f/.4);for(let d=-m;d<=m;d++)for(let M=-m;M<=m;M++){let A=y+d*169+M;if(!a[A]||h?.[A]===-1)continue;let b=s(A),v=l(u,b);v<x&&(f>1||e(u,b))&&(x=v,p=A)}return p}return(u,f)=>{if(n(f.x,f.z)&&e(u,f))return[f];let h=c(u,.95),p=c(f,1.8);if(h<0||p<0)return[];let x=new Int32Array(22139).fill(-1),y=new Int32Array(22139);x[h]=h,y[0]=h;let m=1;for(let b=0;b<m&&x[p]===-1;b++){let v=y[b];for(let k of[v-1,v+1,v+169,v-169])x[k]!==-1||!a[k]||(x[k]=v,y[m++]=k)}if(x[p]===-1&&(p=c(f,2.6,x)),p<0)return[];let d=[s(p)];n(f.x,f.z)&&e(d[0],f)&&d.unshift(f);for(let b=p;b!==h;b=x[b])d.push(s(x[b]));let M=[],A=u;for(;d.length;){let b=d.findIndex(v=>e(A,v));if(b<0)return[];A=d[b],M.push(A),d.length=b}return M}}var an=[{x:-14.2,z:16.9,yaw:-.596,pitch:.12,title:"Havuz teras\u0131",icon:"Waves",act:"pool"},{x:1.45,z:-4.16,yaw:.205,pitch:.115,title:"Lobi",icon:"ConciergeBell",act:"lobby"},{x:12.94,z:17.69,yaw:.635,pitch:.025,title:"Havuz ba\u015F\u0131",icon:"Waves",act:"pool"},{x:18.48,z:1.67,yaw:-2.37,pitch:-.07,title:"Teras restoran",icon:"Utensils",act:"food"},{x:-10.39,z:-6.42,yaw:-.145,pitch:-.09,title:"Deniz s\xFCiti",icon:"BedDouble",act:"rates"},{x:.04,z:34.7,yaw:0,pitch:.11,title:"\u0130skele",icon:"Anchor",act:"deal"},{x:0,z:0,yaw:.48,pitch:-.42,title:"Havadan bak\u0131\u015F",icon:"Camera",act:"spots"},{x:14.82,z:-6.14,yaw:0,pitch:-.078,title:"Mermer spa",icon:"Leaf",act:"spa"},{x:19.97,z:-6.18,yaw:0,pitch:-.09,title:"Okuma salonu",icon:"BookOpen",act:"salon"},{x:9.69,z:-6.19,yaw:0,pitch:-.105,title:"Masaj odas\u0131",icon:"Heart",act:"spa"},{x:-9.49,z:-10.48,yaw:1.96,pitch:-.14,title:"Asans\xF6r hol\xFC",icon:"Layers",act:"lift",upper:!0},{x:-19.99,z:-6.56,yaw:0,pitch:-.1,title:"\u0130mza s\xFCiti",icon:"BedDouble",act:"exclusive",upper:!0},{x:-14.82,z:-3.31,yaw:-2.58,pitch:-.235,title:"Manzara balkonu",icon:"Sunset",act:"exclusive",upper:!0},{x:-13.76,z:-6.65,yaw:.25,pitch:-.07,title:"\xD6zel salon",icon:"Armchair",act:"exclusive",upper:!0},{x:-5.75,z:-11.1,yaw:0,pitch:-.07,title:"Asans\xF6r",icon:"Layers",act:"lift"}],ep=[[-1,30,"\u0130skelenin ucunda"],[.9,-9.31,"Lobideki bankonun \xF6n\xFCnde"],[23.23,6.07,"Teras restoran\u0131n ortas\u0131nda"],[-10.22,-9.16,"S\xFCitte, yata\u011F\u0131n yan\u0131nda"],[-13.95,10,"Havuzun bat\u0131s\u0131nda"],[7.55,1.96,"G\xFCne\u015F \u015Femsiyelerinin arkas\u0131nda"],[14.78,-8.15,"Spada, mermer ta\u015F\u0131n yan\u0131nda"],[19.9,-8.64,"Okuma salonunda"],[9.58,-8.42,"Masaj odas\u0131nda"]],ux=[["Kahvalt\u0131 tepsisi","Restoran","S\xFCit",18.98,2.48,-10.39,-6.42],["Kar\u015F\u0131lama \xE7i\xE7ekleri","Lobi","\u0130skele",1.45,-4.16,0,34.7],["So\u011Fuk limonata","Restoran","Havuz",18.98,2.48,12.94,17.69],["Oda kart\u0131","Lobi","S\xFCit",1.45,-4.16,-10.39,-6.42],["Piknik sepeti","Restoran","\u0130skele",18.98,2.48,0,34.7],["Unutulan g\xF6zl\xFCk","S\xFCit","Lobi",-10.39,-6.42,1.45,-4.16],["S\u0131cak havlu","Masaj odas\u0131","Spa",9.67,-7.04,14.82,-7.06],["Bitki \xE7ay\u0131","Okuma salonu","S\xFCit",19.98,-7.26,-10.39,-6.42],["Misafir kitab\u0131","Lobi","Okuma salonu",1.45,-4.16,19.98,-7.26]];function h2(n){let e=new $t,t=new Tn({color:16761152,emissive:14848537,emissiveIntensity:.64,metalness:.25,roughness:.32}),i=new Qe(new fi(.13,.034,8,24),t);e.add(i);for(let[r,a,s,o]of[[0,-.29,.06,.38],[.066,-.45,.12,.056],[.049,-.355,.09,.05]]){let l=new Qe(new gn(s,o,.061),t);l.position.set(r,a,0),e.add(l)}return e.rotation.z=-.68,n.add(e),e}function p2(n){let e=new bi(new jn(1,13,10),new Wt,640);e.frustumCulled=!1,e.instanceMatrix.setUsage(wh),n.add(e);let t=[11029556,16771792,11453361,1458516,2121074,13074258,16768690,10726080],i=new Map,r=new ot,a=new Rt,s=0;function o(l,c,u,f,h,p,x,y=0){i.has(l)||i.set(l,new Oe(l)),a.position.set(c,u,f),a.rotation.set(y,0,0),a.scale.set(h,p,x),a.updateMatrix(),e.setMatrixAt(s,a.matrix.premultiply(r)),e.setColorAt(s++,i.get(l))}return(l,c,u,f)=>{s=0;for(let h=0;h<c+(f?1:0);h++){let p=h===c,x=h===0,y=p?an[f.spot]:null,m=h%4,d=[11,26,17,15][m],M=d*2+3.2,A=(l*(.86+h%3*.093)+h*13.25)%M,b=A%(M/2),v=A<M/2?1:-1,k=v*(Math.min(d,b)-d/2),L=p?y.x-1.82*Math.sin(y.yaw):x?1.5:m===0?-.48:m===1?k:m===2?14.16:k,E=p?y.z-1.82*Math.cos(y.yaw):x?-12.48:m===0?-3.8+k:m===1?1.78:m===2?8.71+k:17.46;if(Math.hypot(L-u.position.x,E-u.position.z)<1.17)continue;let _=p?Math.atan2(u.position.x-L,u.position.z-E):x?0:(m%2===0?0:Math.PI/2)+(v===1?0:Math.PI)+Math.PI*ft((b-d)/1.6,0,1),g=b<d&&!x&&!p,T=Math.sin(l*5.3+h)*.51*(g?1:0),R=p?f.id:h,S=[15118730,11892304,15516578,9920060][R%4],B=p?[32125,16241040,11424322,16772320][f.id%4]:x?2373702:t[h%8],W=R%2?15194559:3426388;r.makeRotationY(_),r.setPosition(L,(y?.upper?3.7:0)+.012+Math.abs(T)*.044,E),o(B,0,1.112,0,.203,.309,.139),o(B,0,1.295,0,.238,.115,.118),o(B,0,.951,0,.192,.142,.136),o(4798772,0,.919,0,.195,.028,.137),o(15319944,0,.919,.136,.028,.019,.007),o(16774886,0,1.367,.057,.112,.042,.07);for(let U=0;U<4;U++)o(16113331,0,1.29-.09*U,U===0?.117:.138,.008,.008,.006);if(p){o(4536369,0,1.595,-.04,.139,.16,.132);for(let U of[-1,1])o(4536369,U*.115,1.55,-.008,.023,.111,.076),R%2===0&&o(15316064,U*.128,1.52,.033,.011,.021,.01),o(16776436,U*.044,1.59,.123,.022,.012,.01)}o(W,0,.84,0,.19,.147,.133),o(S,0,1.553,.135,.014,.025,.014);for(let U of[-1,1])o(2498851,U*.044,1.59,.13,.012,.011,.01),o(5453610,U*.047,1.619,.115,.022,.005,.007),o(S,U*.114,1.568,.002,.021,.037,.026);o(8274229,0,1.505,.124,.032,.007,.01),o(S,0,1.41,0,.073,.127,.076),o(S,0,1.569,0,.12,.167,.137),o(R%3?3680803:8607537,0,1.644,-.036,.132,.115,.131),R%2?o(3614753,0,1.56,-.112,.112,.15,.09):x||o(14859132,0,1.674,0,.214,.026,.215);for(let U of[-1,1]){let K=U*T,Z=K+(K<0?-.33:0)*(g?1:0),se=Math.sin(K)*.397,oe=.81-Math.cos(K)*.397;o(W,U*.099,(.81+oe)/2,se/2,.089,.257,.092,-K),o(S,U*.101,oe-Math.cos(Z)*.182,se+Math.sin(Z)*.182,.058,.224,.061,-Z),o(5718832,U*.101,oe-Math.cos(Z)*.362,se+Math.sin(Z)*.362+.047,.071,.055,.137,-Z*.65),o(B,U*.218,1.177,-Math.sin(K)*.126,.073,.194,.076,K),o(S,U*.223,1.31-.44*Math.cos(K),-.44*Math.sin(K),.051,.208,.056,K)}}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}function dx(n,e){let t=new Fr({canvas:n,antialias:!0,powerPreference:"high-performance"}),i=new nr,r=new Ft(66,1,.055,520);r.rotation.order="YXZ",t.shadowMap.enabled=!0,t.shadowMap.type=gc,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let a=new sa(16774631,11716315,1.82),s=new oa(16771782,2.35);s.position.set(-46,37,29),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-37,right:37,top:29,bottom:-29,near:.5,far:128}),s.shadow.mapSize.setScalar(e.quality?2048:1024),s.shadow.normalBias=.029,s.shadow.bias=-23e-5,i.fog=new ta(16772316,.0071),i.add(a,s);let o=[];for(let[H,$,ye]of[[0,3.5,-9],[23,3,6],[-9.7,2.15,-10],[-11,2.5,2],[14.82,2.89,-9.88],[9.65,2.5,-9.68],[19.98,2.32,-10.21],[-14.85,6.25,-10.36],[-19.99,6.16,-10.73]]){let G=new Mo(16757342,0,14,1.48);G.position.set(H,$,ye),i.add(G),o.push(G)}let l=!1,c=new Lr().load("assets/materials.webp",()=>{l=!0,st=!0},void 0,()=>{l=!0,st=!0});c.colorSpace=Ut,c.anisotropy=4;let u=cx(i,c),f=h2(i),h=p2(i),p=new $t,x=new tn({color:16764777}),y=new Qe(new fi(.47,.026,6,36),x);y.rotation.x=Math.PI/2;let m=new Qe(new na(.13,.34,8),x);m.rotation.x=Math.PI,m.position.y=1.16,p.add(y,m),i.add(p);let d=new Qe(new go(.205,.264,36),x);d.rotation.x=-Math.PI/2,d.visible=!1,i.add(d);let M=!1,A=0,b,v,k,L,E=[],_,g="",T,R=!1,S=!1,B=null;function W(H){if(b){let ye=new Set;b.traverse(G=>{if(G.isMesh){G.isInstancedMesh&&G.dispose(),ye.add(G.geometry),ye.add(G.material);for(let ue of["map","emissiveMap"]){let me=G.material[ue];me&&me!==c&&ye.add(me)}}}),i.remove(b);for(let G of ye)G.dispose()}b=new $t;let $;H>=0&&($=new Lr().load("assets/coast/"+H%10+".webp",()=>{st=!0}),$.colorSpace=Ut,$.repeat.set(.489,.385),$.offset.set(Math.floor(H/10)%2*.5+.0055,(H>=20?0:.5)+.0575),$.anisotropy=4),v=ox(b,c,qe[H],$),k=H,i.add(b),v.floor(M),L=null,U(),t.shadowMap.needsUpdate=!0}function U(){E=[],_=null,g="",S=!1,R=!1,B=null,d.visible=!1}function K(H){if(H===-1){let $=f.visible?f:p.visible?p:null;return $?{x:$.position.x,z:$.position.z,title:f.visible?"Alt\u0131n anahtar":ee.picked===ee.day?Ne[2]:Ne[1]}:null}return an[H]}function Z(H,$){let ye=$||K(H);if(!ye||(Ze&&w(0),!$&&!!ye.upper!==M))return;Ue(),L??(L=fx(v.canWalk,v.visible));let G=L(r.position,ye);if(!G.length){e.toast("Uygun bir zemin se\xE7.");return}if(H===-1){let me=G.at(-1),_e=G.at(-2)||r.position,pe=Math.hypot(_e.x-me.x,_e.z-me.z);pe>1.5&&Math.hypot(me.x-ye.x,me.z-ye.z)<.42&&(G[G.length-1]={x:me.x+(_e.x-me.x)*1.33/pe,z:me.z+(_e.z-me.z)*1.33/pe})}E=G,_=ye,g=ye.title||"Se\xE7ilen nokta",S=!0;let ue=G.at(-1);d.position.set(ue.x,A+.095,ue.z),d.visible=!0,Te(),st=!0}let se=new On(new j(0,1,0),0),oe=new So;function he(H){if(Ze||!T||T.id!==H.pointerId||T.diff>7)return;let $=new j;se.constant=-A,oe.setFromCamera(new je(2*H.clientX/innerWidth-1,1-2*H.clientY/innerHeight),r),oe.ray.intersectPlane(se,$)&&Math.abs($.x)<34&&$.z>=-14&&$.z<38&&Z(null,$)}function ve(H,$){let ye=r.position,G=E[0];if(!G)return;let ue=G.x-ye.x,me=G.z-ye.z,_e=Math.hypot(ue,me),pe=Math.atan2(-ue,-me),ce=Math.atan2(Math.sin(pe-Re),Math.cos(pe-Re));if(!R&&!$&&(Re+=ft(ce,-H*3.1,H*3.1),Le+=(-.075-Le)*Math.min(1,H*4)),_e>.05&&!R&&!$&&Math.abs(ce)>1.12)return;let Ce=Math.min(1,H*4.6/Math.max(_e,.001)),Ge=ye.x+ue*Ce,lt=ye.z+me*Ce;if(!v.canWalk(Ge,lt)){U();return}if(ye.x=Ge,ye.z=lt,Pe+=H*8.3,ye.y=A+1.64+($?0:Math.sin(Pe)*.013),Ce===1&&(E.shift(),!E.length)){let Ke=!R&&_.yaw!=null?_:null;ye.y=A+1.64,U(),Ke&&($?(Re=Ke.yaw,Le=Ke.pitch):B=Ke)}}function Te(){let H=document.getElementById("here");if(!H)return;let $=r.position;H.setAttribute("transform","translate("+$.x+" "+$.z+") rotate("+-Re*180/Math.PI+")"),H.style.display=Ze?"none":"",document.getElementById("trace").setAttribute("points",S?[$,...E].map(ue=>ue.x+","+ue.z).join(" "):"");let G=document.getElementById("nowWalking");if(G&&(G.hidden=!S,S)){let ue=E.reduce((_e,pe,ce)=>{let Ce=E[ce-1]||$;return _e+Math.hypot(Ce.x-pe.x,Ce.z-pe.z)},0),me=g+" \xB7 "+Math.ceil(ue)+" m";G.firstElementChild.textContent!==me&&(G.firstElementChild.textContent=me)}}let Ne,Ee=e.quality,ee,q=null,Y=1,te=!1,ie="",ge=0,Fe=[0,0],V=new Set,ze=null,Re=0,Le=0,Pe=0,Ze=!1,Ie=-1,Ye=-1,st=!0,yt=ep[0],O=new Oe(7572682),C=new Oe(16771782),ne=new Oe(16772316),fe=new Oe(1517894);function xe(){let H=innerWidth,$=innerHeight;r.aspect=H/$,r.fov=H/$<.9?77:63,r.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,Ee?1.58:1.1,Math.sqrt((Ee?235e4:108e4)/(H*$)))),t.setSize(H,$,!1),st=!0}window.addEventListener("resize",()=>{n.hidden||xe()});function le(H){Ee=H;let $=Ee?2048:1024;s.shadow.mapSize.x!==$&&(s.shadow.map?.dispose(),s.shadow.map=null,s.shadow.mapSize.setScalar($),t.shadowMap.needsUpdate=!0),xe()}function Ue(){U(),T=null,V.clear(),Fe=[0,0],ze=null}addEventListener("blur",Ue),addEventListener("keydown",H=>{n.hidden||!document.getElementById("overlay").hidden||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(H.code)&&(V.add(H.code),H.preventDefault())}),addEventListener("keyup",H=>V.delete(H.code)),n.onpointerdown=H=>{T={x:H.clientX,y:H.clientY,id:H.pointerId,diff:0},ze=[H.clientX,H.clientY,H.pointerId],n.setPointerCapture(H.pointerId)},n.onpointermove=H=>{!ze||ze[2]!==H.pointerId||(T&&(T.diff=Math.max(T.diff,Math.hypot(H.clientX-T.x,H.clientY-T.y)),T.diff>7&&S&&(R=!0)),Re-=(H.clientX-ze[0])*.005,Le=ft(Le-(H.clientY-ze[1])*.0045,Ze?-1.29:-1.27,Ze?-.12:1.3),ze=[H.clientX,H.clientY,H.pointerId],st=!0)},n.onpointerup=he,n.onlostpointercapture=()=>{T=null,ze=null};function w(H){let $=an[H]||an[0];Ue(),Ye=-1,Ze=H===6,M=!!$.upper,A=M?3.7:0,v?.floor(M),L=null,Re=$.yaw,Le=$.pitch,r.position.set($.x,A+1.64,$.z),r.rotation.set(Le,Re,0),st=!0}function N(H,$,ye=-1,G=!1){ye!==k&&W(ye),ee=H,te=$.m.rain,q=!G&&ye===-1&&!pn(ee).done?pn(ee):null,Y=1+Math.round($.occ*10),yt=ep[(ee.day-1)%ep.length],f.visible=!G&&ee.found!==ee.day,f.position.set(yt[0],1.12,yt[1]),Ne=ux[(ee.day-1)%ux.length],p.visible=!G&&!f.visible&&ee.served!==ee.day;let ue=ee.picked===ee.day?5:3;p.position.set(Ne[ue],.12,Ne[ue+1]);let me=ee.level.join("-");v.last!==me&&(U(),L=null,v.update(ee),!Ze&&!v.canWalk(r.position.x,r.position.z)&&w(0),v.last=me,t.shadowMap.needsUpdate=!0),st=!0}function X(){let{x:H,z:$}=r.position;return Ze?an[6]:M?$>-4.36?an[12]:H<-17.4?an[11]:H>-11.66&&$<-8.3?an[10]:an[13]:H<-4.18&&H>-6.85&&$<-10.24?an[14]:f.visible&&Math.hypot(H-yt[0],$-yt[1])<2.7?{act:"key",title:"Anahtar\u0131 al",icon:"KeyRound"}:p.visible&&Math.hypot(H-p.position.x,$-p.position.z)<2.16?ee.picked===ee.day?{act:"deliver",title:"Teslim et",icon:"Gift"}:{act:"pickup",title:"Teslim al",icon:"ConciergeBell"}:$<-.3&&H>7&&H<22.6?an[H<12.24?9:H<17.4?7:8]:$>19?an[5]:H>16&&$>0?an[3]:$<.8&&H<-7?an[4]:$<2.4?an[1]:an[2]}let I=(H,$)=>Number(V.has(H)||V.has($));function D(H,$,ye,G,ue){if(!ee||!l||G&&!st)return;H=Math.min(.13,H);let me=Fe[0]+I("KeyD","ArrowRight")-I("KeyA","ArrowLeft"),_e=Fe[1]+I("KeyS","ArrowDown")-I("KeyW","ArrowUp"),pe=Math.hypot(me,_e);if(!G){if(ge+=H,B)if(pe||ze)B=null;else{let Ke=Math.atan2(Math.sin(B.yaw-Re),Math.cos(B.yaw-Re)),kt=1-Math.exp(-H*7);Re+=Ke*kt,Le+=(B.pitch-Le)*kt,Math.abs(Ke)+Math.abs(B.pitch-Le)<.003&&(B=null),st=!0}if(Ze)Re+=H*(me*.68+(ue||ze?0:.027)),Le=ft(Le+H*_e*.5,-1.29,-.12),r.position.set(Math.sin(Re)*Math.cos(Le)*57,4-Math.sin(Le)*57,Math.cos(Re)*Math.cos(Le)*57+3),st=!0;else if(S&&!pe)ve(H,ue),st=!0;else if(pe){S&&U();let Ke=Math.min(H,.083)*4.42/Math.max(1,pe),kt=(Math.cos(Re)*me+Math.sin(Re)*_e)*Ke,hn=(Math.cos(Re)*_e-Math.sin(Re)*me)*Ke,ii=r.position;v.canWalk(ii.x+kt,ii.z)&&(ii.x+=kt),v.canWalk(ii.x,ii.z+hn)&&(ii.z+=hn),Pe+=H*9,r.position.y=A+1.64+(ue?0:Math.sin(Pe)*.018),st=!0}}if(!st&&$-Ie<(ue?90:Ee?28:41))return;let ce=ft((ye-1020)/198,0,1);a.intensity=1.7-ce*1.14,a.color.copy(C).lerp(O,ce),s.color.copy(C).lerp(O,ce),s.intensity=(te?1.38:2.22)*(1-ce*.81),i.fog.color.copy(ne).lerp(fe,ce),o.forEach((Ke,kt)=>Ke.intensity=(kt>=4?7.8:kt===0||kt===2?5:.15)+ce*28),r.rotation.set(Le,Re,0),m.position.y=.91+.105*Math.sin(ge*2.85);let Ce=X(),Ge=document.getElementById("guideArrow");if(Ge){let Ke=(f.visible?f:p).position,kt=Ke.x-r.position.x,hn=Ke.z-r.position.z;Ge.style.transform="rotate("+(Math.atan2(kt,-hn)+Re)+"rad)";let ii=Math.round(Math.hypot(kt,hn))+" m",Ei=document.getElementById("distance");Ei.textContent!==ii&&(Ei.textContent=ii)}ie!==Ce.title+z()&&(e.moveButton(Ce),ie=Ce.title+z()),Te(),v.tint(ce),f.rotation.y=ge*1.65,f.position.y=1.19+Math.sin(ge*2.1)*.08,h(ge,Y,r,q);let lt=Ye<0||$-Ye>(st?Ee?32:78:Ee?150:350);lt&&(Ye=$),u(ue?0:ge,ce,te,lt),t.render(i,r),st=!1,Ie=$}function z(){if(!q||Ze)return-1;let H=an[q.spot];return!!H.upper===M&&Math.hypot(r.position.x-H.x,r.position.z-H.z)<2.4?q.spot:-1}return{besideGuest:z,navigate:Z,renderPlan:Te,upstairs:()=>M,resize:xe,quality:le,spot:w,spots:an,nearest:X,update:N,frame:D,stop:Ue,joy:(H,$)=>Fe=[H,$],clue:()=>yt[2],order:()=>Ne}}var _f={franchise:"\u0130sim hakk\u0131",season:"Sezon",auction:"Grup ihalesi",diary:"Misafir defteri",league:"K\u0131y\u0131 Ligi",academy:"Marka yetenekleri",planner:"Sat\u0131\u015F takvimi",press:"K\u0131y\u0131 Postas\u0131"},vf=n=>n>0?"+"+n:String(n),pi=n=>ut(n,{day:"numeric",month:"short"}),tp=(n,e)=>"<span><small>"+n+"</small><b>"+e+"</b></span>",ms=(n,e)=>'<div class="spread"><div>'+n+"</div><div>"+e+"</div></div>";function hx(n){let{btn:e,action:t,section:i,line:r,box:a,bar:s,p:o,signed:l,positive:c,cash:u}=n,f=(L,E,_,g,T="")=>e("open:"+L,Me(E,20)+"<span><b>"+_+"</b><small>"+g+"</small></span>"+(T?"<em>"+T+"</em>":"")+Me("ChevronRight",15),"route"),h=t("open:season","Sezona d\xF6n","ArrowLeft","secondary"),p=(L,E,_)=>'<div class="ribbon">'+Me(L,21)+"<span><b>"+E+"</b><small>"+_+"</small></span></div>",x=(L,E,_,g=T=>T)=>'<div class="options">'+E.map(T=>e(L+":"+T,g(T),T===_?"on":"")).join("")+"</div>",y=0,m=30,d=0;function M(L){L==="auction"&&(y=0,m=30),L==="planner"&&(d=0)}function A(L,E){L==="net"&&(y=E),L==="deposit"&&(m=E),L==="date"&&(d=E)}function b(L){return Up(L,y,m)}function v(L,E){return Fp(L,L.day+d,E)}function k(L,E,_,g){let T=mi(E),R=pn(E),S=Wr(E,y,m),B=hd(E),W=B.findIndex(q=>q.i===4)+1,U=g===R.spot&&Lt(E)===-1,K=E.owned.filter(q=>E.portfolio?.[q]?.until),Z=cl(E),se=ut(E.day,{day:"numeric",month:"long",weekday:"long"}),oe=dr[T.league]+" Ligi",he=f("diary","BookOpen",R.title,R.name+" \xB7 "+(R.stage+1)+". g\xFCn",R.done?"Yan\u0131tland\u0131":"Yeni"),ve=f("auction","Handshake",S.title,S.agent+" \xB7 "+S.q+" oda \xD7 "+S.n+" gece",S.result?S.result.won?"Sende":"Kapand\u0131":S.days+" g\xFCn"),Te=f("academy","Gem","Marka yetenekleri","Kal\u0131c\u0131 avantajlar",T.stars+" \u2605"),Ne=f("league","Award",oe,ll[Z]+" \xB7 "+Ls(E,_)+" puan tahmini",Xn(E)===1?"Ba\u015Flad\u0131":W+". s\u0131ra"),Ee=T.history[0]&&Xn(E)===1?"Marea ligi "+T.history[0].rank+". bitirdi":_.m.fest?_.m.fest+" ba\u015Fl\u0131yor":E.notes.find(([q,Y])=>q>=E.day-1&&/satın aldı|kazandı|kiralandı|döndü/.test(Y))?.[1]||(_.occ>.9?"Bodrum\u2019da bo\u015F oda bulmak zor":_.m.rain?"Ya\u011Fmurla g\xF6zler spaya \xE7evrildi":_.m.weekend?"Hafta sonu k\u0131y\u0131ya ak\u0131n var":"Marinada sabah hareketlili\u011Fi"),ee=K.map(q=>f("lease"+q,"KeyRound",qe[q].name,"Sat\u0131n alma opsiyonu \xB7 "+pi(E.portfolio[q].until),E.portfolio[q].until-E.day+1+" g\xFCn").replace("open:lease","switch:")).join("");if(L==="season"){let q=e("open:league","<small>"+Me("Award",15)+" "+oe.toLocaleUpperCase("tr")+" &nbsp; / &nbsp; SEZON "+ol(E)+"</small><h2>"+ll[Z]+'</h2><div class="stripe">'+[0,1,2,3].map(Y=>'<i style="--v:'+ft((Xn(E)-7*Y)*100/7,0,100)+'%"></i>').join("")+'</div><div class="counters">'+tp("Sezon g\xFCn\xFC",Xn(E)+" / 28")+tp("S\u0131ralama",Xn(E)>1?W+" / 5":"\u2014")+tp("Y\u0131ld\u0131z",T.stars+" \u2605")+"</div>","coverstory week"+Z);return ms(q+i("Bug\xFCn\xFCn ajandas\u0131",pi(E.day))+(E.work?t("design:"+E.work.id,qe[E.work.id].name+" \xB7 "+(E.day>=E.work.due?"Teslim haz\u0131r":"\u015Eantiye "+pi(E.work.due)),"Construction","secondary"):"")+he+ve+f("planner","CalendarDays","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131",Object.keys(T.plan).length+" \xF6zel tarife \xB7 "+E.contracts.length+" kontrat")+f("home","LayoutGrid","Otel \xF6zeti","Marea Bodrum \xB7 "+Ct(_.occ)+" dolu"),i("K\u0131y\u0131 Postas\u0131",se)+e("open:press","<h2>"+Ee+"</h2><small>Gazeteyi oku "+Me("ArrowRight",15)+"</small>","edition")+i("Y\xF6netim kurulu")+Ne+Te+f("franchise","Globe","Yurt d\u0131\u015F\u0131na a\xE7\u0131l","\u0130sim hakk\u0131 s\xF6zle\u015Fmeleri",Object.keys(T.licenses||{}).length+" / 3")+f("chain","Building2","Yeni tesis","Kirala, sat\u0131n al veya yenile",E.owned.length+1+" otel")+ee+o("Lig, ihale ve tarifeler Bodrum\u2019a ait. \u015Eubeler ortak kasaya \xE7al\u0131\u015F\u0131r. Saat bu ekran a\xE7\u0131kken durur."))}if(L==="league"){let q=[25e4,13e4,65e3].map(Y=>de(Y*(1+T.league)));return ms(p("Award",oe+" \xB7 "+ol(E)+". sezon",Xn(E)+". g\xFCn / 28 \xB7 "+(29-Xn(E))+" kapan\u0131\u015F kald\u0131")+B.map(({name:Y,i:te,points:ie},ge)=>'<div class="race '+(te===4?"mine":"")+'">'+r(ge+1+". "+Y,ie+" puan")+s(100*ie/Math.max(1,B[0].points))+"</div>").join("")+a(r("Bug\xFCnk\xFC tahmin",Ls(E,_)+" / 100","green")+r("Doluluk",Ct(_.occ))+r("RevPAR / hedef",de(_.revpar)+" / "+de(5900*_.m.index))+r("Hizmet",_t(_.satisfaction,2)+" / 10")+t("open:planner","Tarifeni d\xFCzenle","CalendarDays","secondary")),i("Haftal\u0131k a\u011F\u0131rl\u0131klar")+o("S\u0131ras\u0131yla doluluk, oda ba\u015F\u0131na gelir ve hizmetten alabilece\u011Fin puanlar. Hizmet 6 puandan sonra, gelir ise piyasa hedefiyle orant\u0131l\u0131 puan getirir.")+ll.map((Y,te)=>r(te+1+". "+Y,dd[te].join(" \xB7 "),te===Z?"green":"")).join("")+i("K\xFCrs\xFC \xF6d\xFClleri")+q.map((Y,te)=>r(te+1+". s\u0131ra",Y+" ve "+(4-te)+" \u2605")).join("")+o("\u0130lk iki tak\u0131m y\xFCkselir, sonuncu d\xFC\u015Fer. Son iki tak\u0131m 1 y\u0131ld\u0131z al\u0131r. E\u015Fitlikte \xF6ncelik sende. Ligler s\u0131ras\u0131yla "+dr.join(", ")+".")+(T.history.length?i("\u015Eeref defteri")+T.history.map(Y=>r(Y.season+". sezon \xB7 "+dr[Y.league],Y.rank+". s\u0131ra \xB7 "+Y.points+" puan")).join(""):"")+Te+h)}if(L==="franchise"){let q=hr(E).length,Y=ul(E);return ms(p("Globe","Marea International",oe+" \xB7 "+q+" tapulu \u015Fube \xB7 "+_t(Y,2)+" ortalama puan")+o("Ba\u011F\u0131ms\u0131z i\u015Fletmelere 28 g\xFCnl\xFC\u011F\xFCne Marea ismini ver. Bu otelleri ortaklar\u0131n i\u015Fletir. Sen yaln\u0131zca kurulum bedelini \xF6der, denetimden ge\xE7ersen haftal\u0131k isim hakk\u0131n\u0131 al\u0131rs\u0131n.")+a(i("Marka denetimi")+o("Her hafta en az be\u015F kapan\u0131\u015Fta ortalama puan hedefini tuttur. Aksi halde o haftan\u0131n \xF6demesini kaybedersin ve Bodrum puan\u0131n 0,12 d\xFC\u015Fer. Kiral\u0131k oteller hesaba girmez. Lig \u015Fart\u0131 yaln\u0131zca imzada aran\u0131r.")+r("Marea Bodrum",_t(E.rating,2))+hr(E).map(te=>r(qe[te].name,_t(Qt(E,te).rating,2))).join(""))+t("open:chain","Zinciri y\xF6net","Building2","secondary"),ur.map(([te,ie,ge,Fe,V,ze,Re,Le],Pe)=>{let Ze=T.licenses?.[Pe],Ie=Ze?E.day-Ze.begin:0;return a("<small>"+te.toLocaleUpperCase("tr")+" \xB7 "+ge.toLocaleUpperCase("tr")+"</small><h2>"+ie+"</h2>"+r("Haftal\u0131k isim hakk\u0131",de(7*Le),"green")+r("Ortalama puan hedefi",_t(V),Y>=V?"green":"bad")+(Ze?r("Denetime kalan",7-Ie%7+" g\xFCn")+r("Ba\u015Far\u0131l\u0131 g\xFCn",Ze.ok+" / 5")+s(Ze.ok*20)+r("S\xF6zle\u015Fme biti\u015Fi",ut(Ze.begin+27)):r("Tapulu \u015Fube",Fe+" ve \xFCzeri",q>=Fe?"green":"bad")+r("Asgari lig",dr[ze],T.league>=ze?"green":"bad")+t("license:"+Pe,"\u0130mzala \xB7 "+de(Re),"FileSignature","primary",!pd(E,Pe)||E.cash<Re)))}).join("")+h)}if(L==="academy")return p("Gem","Kullan\u0131labilir y\u0131ld\u0131z \xB7 "+T.stars,"Lig finallerinden, grup ve misafir hedeflerinden kazan.")+'<div class="skillgrid">'+ud.map(([q,Y,te],ie)=>{let ge=T.skills[ie];return a(r(Me(te)+q,ge+" / 3")+s(ge*100/3)+o(Y)+t("learn:"+ie,ge===3?"Tamamland\u0131":"Geli\u015Ftir \xB7 "+(1+ge)+" \u2605","","primary",ge===3||T.stars<=ge))}).join("")+"</div>"+h;if(L==="diary"){let q=Is(E),Y=an[R.spot].title,te=T.guest[R.stage],ie='<div class="letter"><small>MAREA &nbsp; / &nbsp; M\u0130SAF\u0130R NOTU &nbsp; \xB7 &nbsp; '+(R.stage+1)+" / 3</small><h2>"+R.title+"</h2><p>\u201C"+R.text+"\u201D</p><b>"+R.name+"</b></div>";return ms(ie+r("Yak\u0131nl\u0131k \xB7 hedef 5",q+" / 9")+s(q*100/5)+(R.done?p("Check",R.choices[te%2][0],R.stage===2?"Sonu\xE7 gece denetiminde.":"Hik\xE2ye yar\u0131n devam edecek."):U?p("MapPin",Y+" \xB7 Y\xFCz y\xFCze","Her iki se\xE7enek de +1 ek yak\u0131nl\u0131k kazand\u0131r\u0131r."):t("visit","3B bulu\u015Fma \xB7 "+Y,"Footprints","secondary"))+(R.done?"":R.choices.map(([ge,Fe,V],ze)=>e("answer:"+ze,"<b>"+ge+"</b><span>"+l(Fe)+" &nbsp; \xB7 &nbsp; "+vf(V+(U?1:0))+" yak\u0131nl\u0131k</span>","choice",Fe<0&&E.cash+Fe<0?"disabled":"")).join("")),i("\xDC\xE7 g\xFCnl\xFCk hik\xE2ye")+o("\xDC\xE7\xFCnc\xFC gece en az 5 yak\u0131nl\u0131k kazan. Ba\u015Far\u0131 sana 42.000 \u20BA, 1 y\u0131ld\u0131z, +0,12 puan ve kal\u0131c\u0131 1 puan do\u011Frudan sat\u0131\u015F pay\u0131 getirir. Kat\u0131ld\u0131\u011F\u0131n hik\xE2yeyi yar\u0131m b\u0131rak\u0131rsan veya hedefi ka\xE7\u0131r\u0131rsan puan\u0131n 0,06 d\xFC\u015Fer.")+a(r("Ba\u015Far\u0131l\u0131 konaklama",T.loyal)+r("Do\u011Frudan sat\u0131\u015F bonusu","+"+Math.min(T.loyal,12)+" / 12 puan"))+(T.results.length?i("Hat\u0131ralar")+T.results.slice(0,8).map(ge=>r(pi(ge.day)+" \xB7 "+Ta[ge.id][1],ge.total+" / 9",ge.total>=5?"green":"bad")).join(""):"")+(g>=0?t("dismiss","Tura d\xF6n","Footprints","secondary"):h))}if(L==="auction"){let q=S.result,Y=Array.from({length:S.n},(Fe,V)=>Kt(E,S.start+V)),te={...E,contracts:[...E.contracts,{...S,left:S.n}]},ie=S.available<S.q?0:mt(Y.map((Fe,V)=>Kt(te,S.start+V).profit-Fe.profit)),ge=p("Handshake",S.title,S.agent+" \xB7 "+pi(S.start)+" \u2013 "+pi(S.start+S.n-1))+r("Oda \xD7 gece",S.q+" \xD7 "+S.n)+r("\xC7\u0131k\u0131\u015F gecesi hizmet hedefi",_t(S.minRating)+" / 10")+r("Acente g\xFCveni",S.trust+" / 10");return ms(ge+(q?a("<h2>"+(q.won?"\u0130hale senin!":Zt[q.rival]+" kazand\u0131")+"</h2>"+r("Teklifin",de(q.net))+r(Zt[q.rival],de(q.competitor))+o("Yeni ihale "+pi(E.day+S.days)+" tarihinde a\xE7\u0131l\u0131r.")+t("open:planner","Takvimde g\xF6r","CalendarDays")):a(r("Net oda fiyat\u0131",de(S.net),"green")+x("net",[-15,-10,-5,0,5,10,15],y,vf)+r("Pe\u015Fin avans",de(S.advance))+x("deposit",[0,30,60],m,Fe=>"%"+Fe)+r("Toplam garanti",de(S.amount))+r("Tahmini k\xE2r fark\u0131",S.available<S.q?"\u2014":l(ie),c(ie))+t("bid",S.available<S.q?"Kontenjan yetmiyor":"Teklif ver \xB7 "+S.days+" g\xFCn kald\u0131","FileSignature","primary",S.available<S.q)+"<small>Tek teklif hakk\u0131n var. Kazan\u0131rsan kontrat ba\u011Flay\u0131c\u0131.</small>","quest")),i("Kapal\u0131 zarf",Zt[S.rival])+o("Rakibin net fiyat\u0131 "+de(S.anchor)+" civar\u0131nda (\xB1%9). \xDCstteki y\xFCzdeler bu tutar\u0131 de\u011Fi\u015Ftirir. D\xFC\u015F\xFCk fiyat, d\xFC\u015F\xFCk avans, y\xFCksek puan ve g\xFCven avantaj sa\u011Flar. K\xE2r fark\u0131 bireysel sat\u0131\u015F kayb\u0131n\u0131 i\xE7erir.")+o("Avans her gece mahsup edilir. Son gece hizmet hedefine ula\u015F\u0131rsan 1 y\u0131ld\u0131z ve 2 g\xFCven kazan\u0131rs\u0131n. Aksi halde toplam bedelin %12\u2019si kesilir ve 2 g\xFCven kaybedersin.")+i("Acente ili\u015Fkileri",T.wins+" ihale ald\u0131n")+pr.map((Fe,V)=>r(Fe,T.trust[V]+" / 10",V===S.k?"green":"")).join("")+o("Normal kontrat\u0131 tamamlamak da 1 g\xFCven kazand\u0131r\u0131r. Her g\xFCven puan\u0131 fiyat tolerans\u0131n\u0131 %1,2 art\u0131r\u0131r.")+(T.bids.length?i("\u0130hale ge\xE7mi\u015Fi")+T.bids.slice(0,5).map(Fe=>r(pi(Fe.day)+" \xB7 "+Fe.title,Fe.won?"Marea":Zt[Fe.rival],Fe.won?"green":"")).join(""):"")+h)}if(L==="planner"){let q=E.day+d,Y=Wi(E,q),te=Kt(E,q),ie=Array.from({length:14},(Fe,V)=>{let ze=E.day+V,Re=Kt(E,ze);return e("date:"+V,"<small>"+ut(ze,{weekday:"short"})+"</small><b>"+xr(ze).getUTCDate()+"</b><span>"+Ct(Re.occ)+"</span><i>"+(Wi(E,ze)?vf(Wi(E,ze)):"")+(Re.guaranteed?" \u2022":"")+"</i>",(V===d?"picked ":"")+(Re.m.fest?"festival":""))}).join(""),ge=[-20,-10,0,10,20,30].map(Fe=>{let V={...E,season:{...T,plan:{...T.plan,[q]:Fe}}},ze=Kt(V,q);return e("schedule:"+Fe,"<b>"+(Fe?vf(Fe)+"%":"Baz")+"</b><span>"+Ct(ze.occ)+"</span><span>"+u(ze.profit-ze.branch)+"</span><b>"+Ls({...V,day:q},ze)+"</b>",Fe===Y?"picked":"")}).join("");return ms(i("Bodrum \xB7 14 gece",pi(E.day)+" \u2013 "+pi(E.day+13))+'<div class="fortnight">'+ie+"</div>"+o("Alt sat\u0131rdaki say\u0131 fiyat de\u011Fi\u015Fimi (%), nokta garantili oda, alt\u0131n tarih etkinlik demek.")+p(te.m.rain?"CloudRain":"Sun",ut(q)+" \xB7 "+te.m.temperature+"\xB0",te.m.fest||(te.m.weekend?"Hafta sonu":"Hafta i\xE7i"))+r("Dolu / garantili",te.count+" oda / "+te.guaranteed+" oda")+r("Bah\xE7e Deluxe",de(te.rates[0]))+r("Hizmet tahmini",_t(te.satisfaction,2))+E.contracts.filter(Fe=>Os(E,Fe,q)).map(Fe=>r(Fe.agent+" \xB7 "+Fe.q+" oda",Fe.minRating?"Hedef "+_t(Fe.minRating):de(Fe.net))).join(""),i("Tek gecelik tarife",pi(q))+'<div class="curve"><div><b>Fiyat</b><b>Dolu</b><b>Otel k\xE2r\u0131</b><b>Puan</b></div>'+ge+"</div>"+o("Se\xE7ti\u011Fin sat\u0131r an\u0131nda kaydolur. De\u011Fi\u015Fim o g\xFCn\xFCn \xFC\xE7 bireysel oda fiyat\u0131na uygulan\u0131r. Baz se\xE7ene\u011Fi kald\u0131r\u0131r. Tahminler mevcut ekip ve tesis ko\u015Fullar\u0131na g\xF6redir.")+t("open:rates","Baz fiyatlar","TrendingUp","secondary")+ve+h)}if(L==="press"){let q=E.history.at(-1);return'<div class="paper"><small>YALIKAVAK &nbsp; / &nbsp; SAYI '+E.day+" &nbsp; / &nbsp; "+se+"</small><h2>K\u0131y\u0131 Postas\u0131</h2><div></div><h3>"+Ee+"</h3><p>"+(q?"Marea d\xFCn\xFC "+Ct(q.occ)+" doluluk ve "+de(q.profit)+" faaliyet sonucuyla kapatt\u0131. ":"Marea, 36 odal\u0131 oteliyle kap\u0131lar\u0131n\u0131 a\xE7t\u0131. ")+(Xn(E)>1?B[0].name+" ligde "+B[0].points+" puanla lider. ":"Bug\xFCn ligde yeni sezon ba\u015Fl\u0131yor. ")+" Bah\xE7e odalar\u0131nda en d\xFC\u015F\xFCk rakip fiyat\u0131 "+de(Math.min(..._.m.competitors))+".</p></div>"+he+ve+ee+i("Son geli\u015Fmeler")+E.notes.slice(0,12).map(([Y,te])=>r(te,pi(Y))).join("")+h}}return{reset:M,render:k,select:A,submit:b,plan:v}}var Mf=n=>document.querySelector(n);function px(){let n=Mf("#scene"),e=Mf("#photo"),t=Mf("#pins"),i=e.getContext("2d"),r=document.createElement("div"),a=document.createElement("div");r.id="coast",r.append(a),n.prepend(r);let s=1,o=0,l=0,c=1,u=1,f=1,h=1,p=!0,x=0,y=-1,m=document.createElement("div");m.id="estate",m.hidden=!0,r.append(m);function d(R){y!==R&&(y=R,s=1,x=0,l=0,m.hidden=R<0,a.hidden=R>=0,r.classList.toggle("selectedHotel",R>=0),m.innerHTML=R>=0?mr(R):"",L())}let M=!1,A=new Map,b=0,v=!0,k=-1;function L(){f=innerWidth,h=innerHeight,M=f/h<1.11;let R=y>=0?4/3:M?911/1727:1672/941;r.classList.toggle("tall",M),c=Math.max(f,h*R)*s,u=c/R,(e.width!==f||e.height!==h)&&(e.width=f,e.height=h),o=Math.max(f-c,Math.min(0,(f-c)/2+x*c)),l=Math.max(h-u,Math.min(0,(h-u)/2+l)),r.style.cssText=`width:${c}px;height:${u}px;transform:translate3d(${o}px,${l}px,0)`,l-=(h-u)/2,v=!0,E()}function E(){for(let R of t.children){let S=+R.dataset.x,B=+R.dataset.y,W=o+c*S,U=(h-u)/2+l+u*B;if(M){let K=+R.dataset.i;W=o+c*[.288,.618,.767,.418][K],U=(h-u)/2+l+u*[.554,.492,.578,.624][K]}else s<1.1&&h<540&&(U=Math.max(U,h*.45));if(s===1){let K=M&&f<=710?56:f<=840?110:150;W=Math.min(Math.max(57,W),f-K),M&&h<670&&+R.dataset.i==3&&(U=Math.min(U,h-230),W=f<420?f*.37:f*.49)}R.style.left=W+"px",R.style.top=U+"px",R.style.visibility=U<110||U>h-58||W<10||W>f-10?"hidden":""}}function _(R,S=f/2,B=h/2){let W=Math.max(1,Math.min(2.8,s*R))/s;s*=W,x+=(S-f/2)*(1-W)/(c*W),l=l*W+(B-h/2)*(1-W),s===1&&(x=0,l=0),L()}function g(R){if(!p||!A.has(R.pointerId))return;let S=A.get(R.pointerId),B=R.clientX-S[0],W=R.clientY-S[1],U=[...A.entries()].find(([K])=>K!==R.pointerId)?.[1];if(U){let K=(Z,se)=>Math.hypot(Z-U[0],se-U[1]);_(K(R.clientX,R.clientY)/Math.max(1,K(...S)),R.clientX,R.clientY)}else s>1&&(x=(o-(f-c)/2+B)/c,l+=W,L());A.set(R.pointerId,[R.clientX,R.clientY]),b+=Math.abs(B)+Math.abs(W)}e.onpointerdown=R=>{e.setPointerCapture(R.pointerId),A.set(R.pointerId,[R.clientX,R.clientY]),b=0},e.onpointermove=g,e.onpointerup=e.onpointercancel=R=>A.delete(R.pointerId),e.onwheel=R=>{R.preventDefault(),_(Math.exp(-.0014*R.deltaY),R.clientX,R.clientY)},e.ondblclick=R=>_(s>1?.3:1.55,R.clientX,R.clientY);function T(R,S,B,W){if((f!==innerWidth||h!==innerHeight)&&L(),!p||!v&&R-k<(W?450:42))return;v=!1,k=R;let U=Math.max(0,Math.min(1,(S-1060)/170));if(a.style.opacity=U,y>=0&&m.style.setProperty("--twilight",U),r.style.filter=B?"saturate(.65) brightness(.8)":"",i.clearRect(0,0,f,h),W)return;let K=R*.001;if(B){i.lineWidth=1.2,i.strokeStyle="rgba(228,240,252,.38)",i.beginPath();for(let Z=0;Z<270;Z++){let se=(Z*53.67+K*122)%(f+30)-20,oe=(Z*Z*2.67+K*640)%h;i.moveTo(se,oe),i.lineTo(se+2,oe+11)}i.stroke()}else if(y<0){let Z=(h-u)/2+l;for(let se=1;se<480;se++){let oe=se*7.54321%1,he=se*se*1.312167%1,ve=Math.sin(K*(1+oe*2)+se*73.2);if(ve<.64)continue;let Te=se<135?.402+oe*.216:.26+oe*.74,Ne=M?se<135?.605+(he-.5)*.015-.065*(Te-.5):.73+he*.24:se<135?.591+(he-.5)*.045-.23*(Te-.5):.835+he*.16+(Te<.5?.29*(.5-Te):0),Ee=o+c*Te,ee=Z+u*Ne;i.fillStyle=U>.5?`rgba(255,207,123,${ve-.64})`:`rgba(255,255,239,${ve-.64})`,i.fillRect(Ee+Math.sin(K+se)*4,ee,ve*3.7,1.2)}if(U<.75)for(let se=0;se<4;se++){let oe=o+c*((.09+K*.012+se*.018)%1.35),he=Z+u*((M?.32:.12)+Math.sin(K*.32+se)*.011+se*.006),ve=c*(.0035+se*43e-5),Te=Math.sin(K*4+se)*ve*.42;i.strokeStyle=`rgba(30,48,62,${.72-U})`,i.lineWidth=1.4,i.beginPath(),i.moveTo(oe-ve,he-Te),i.quadraticCurveTo(oe-.5*ve,he-.4*ve,oe,he),i.quadraticCurveTo(oe+.5*ve,he-.4*ve,oe+ve,he-Te),i.stroke()}}}return window.addEventListener("resize",L),L(),{property:d,paint:T,position:E,scale:_,reset:()=>_(.1),setActive(R){p=R,e.hidden=r.hidden=!R,Mf("#world").hidden=R,R&&L()}}}var tt=n=>document.getElementById(n),fr=px(),Sx="marea.hotel.v1",lr,vn=-1,mx=0,lp=0,kn,ys,Oi=!1;function m2(){try{let n=localStorage.getItem(Sx);if(!n)return Pi();let e=JSON.parse(n);if(Ml(e))return e;Oi=!0}catch{Oi=!0}return Pi()}var F=m2(),ei=0,ni="",yn=null,pt=!1,it,zi=!1,In=!0,Or=matchMedia("(prefers-reduced-motion: reduce)").matches,Vo=innerWidth>800?1:0,wf=0,xx,Ot,np,bf,wx=!1;function Hn(){try{if(Oi)return;localStorage.setItem(Sx,JSON.stringify(F))}catch{Oi=!0,Vn("Bu taray\u0131c\u0131da kay\u0131t yap\u0131lamad\u0131.")}}function Vn(n){tt("toast").textContent=n,tt("toast").classList.add("up"),clearTimeout(xx),xx=setTimeout(()=>tt("toast").classList.remove("up"),3400)}function x2(){if(!In)try{if(!Ot){Ot=new AudioContext;let n=Ot.createBuffer(1,Ot.sampleRate*4,Ot.sampleRate),e=n.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=Ot.createBufferSource(),i=Ot.createBiquadFilter(),r=Ot.createOscillator(),a=Ot.createGain();np=Ot.createGain(),bf=Ot.createGain(),bf.gain.value=.14,t.loop=!0,t.buffer=n,i.type="lowpass",i.frequency.value=550,a.gain.value=230,r.frequency.value=.128,r.connect(a).connect(i.frequency),t.connect(i).connect(np).connect(Ot.destination),bf.connect(Ot.destination),r.start(),t.start()}Ot.resume(),np.gain.value=.105,qt()}catch{In=!0,Vn("Bu taray\u0131c\u0131da ses a\xE7\u0131lam\u0131yor.")}}function qt(n=!1){In||!Ot||(n?[392,493.88,587.33,783.99]:[523.25,659.26]).forEach((e,t)=>{let i=Ot.currentTime+t*.108,r=Ot.createOscillator(),a=Ot.createGain();r.type="sine",r.frequency.value=e,a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.24,i+.018),a.gain.exponentialRampToValueAtTime(1e-4,i+1.46),r.connect(a).connect(bf),r.start(i),r.stop(i+1.5)})}var ht=(n,e,t="",i="")=>`<button type="button" data-act="${n}" class="${t}" ${i}>${e}</button>`,Pn=(n,e,t,i="",r=20)=>ht(n,Me(e,r),"icon "+i,`title="${t}" aria-label="${t}"`),we=(n,e,t="",i="primary",r=!1)=>ht(n,(t?Me(t,17):"")+e,"action "+i,r?"disabled":""),g2=[["season","Award","Sezon"],["rates","TrendingUp","Fiyatlar"],["deal","Handshake","Kontrat"],["team","Users","Personel"],["invest","Building2","Yat\u0131r\u0131m"],["finance","ChartColumn","Finans"],["chain","Globe","Zincir"]],y2=[["lobby","ConciergeBell","Lobi",.337,.455],["rates","BedDouble","Odalar",.582,.354],["food","Utensils","Restoran",.826,.511],["pool","Waves","Havuz",.484,.651]],gx='<span class="dot"></span>',Ln=n=>n>=0?"green":"bad",Xt=n=>(n>0?"+":"")+de(n),Bi=n=>Math.abs(n)<1e7?de(n):_t(n/1e6,2)+" Mn \u20BA",ip=(n,e,t,i,r="")=>ht(n,`${Me(e,23)}<span><small>${t}</small><b class="${r}">${i}</b></span>`,"metric"),Tx=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":");function Wo(){return vn>=0?vn:Lt(F)}function Tf(){let n=Wo(),e=n>=0,t=Kt(F),i=e?_n(F,n):t;fr.property(n),tt("hotelHud").innerHTML=e&&!pt?cr.hud(F,n,i):"",tt("hotelHud").hidden=!e||pt;let r=!F.decision||F.seen!==F.day;wx=t.m.rain,tt("app").className=(pt?"walk ":"")+(zi?"clean ":"")+(ni?"open ":"")+(e?"branch ":"")+(vn>=0?"preview ":""),tt("head").innerHTML=pt?"":ht("portfolio",`<span class="emblem"></span><span>MAREA<small>${e?qe[n].name.toLocaleUpperCase("tr"):"BODRUM \xB7 \u015EEH\u0130R"}</small></span>${Me("ChevronDown",14)}`,"brand")+`<div class="stats glass">${ip("open:finance","Wallet",F.owned.length?"Grup kasas\u0131":"Kasa",Bi(F.cash),F.cash<0?"bad":"")}${ip(e?"open:priceDesk":"open:rates","BedDouble","Doluluk",Ct(i.occ)+"<em>"+(i.sold instanceof Array?i.count:i.sold)+"/"+i.rooms+"</em>")}${ip(e?"open:serviceDesk":"open:team","Star","Puan",_t(e?i.rating:F.rating)+"<em>/ 10</em>")}</div>
 <div class="tools">${Pn("sound",In?"VolumeX":"Volume2",In?"Sesi a\xE7":"Sesi kapat","glass sound")}${ht("open:news",Me("Bell")+(r?gx:""),"glass icon",'aria-label="Bildirimler" title="Bildirimler"')}${Pn("open:settings","Settings","Ayarlar","glass")}</div>`;let a=Ca(F);if(tt("mission").innerHTML=ht("open:tasks",`<span class="medal">${Me("Flag",19)}</span><span><small>HEDEF ${String(F.goal+1).padStart(2,"0")}</small><b>${a[0]}</b></span>${Me("ChevronRight",16)}`,"goal glass"),!pt&&!e){let s=dr[F.season?.league||0]+" Ligi",o=Xn(F);tt("mission").innerHTML+=ht("open:season",Me("Award",17)+"<span>"+s+" \xB7 "+o+'/28<i style="width:'+o/28*100+'%"></i></span>'+Me("ChevronRight",14),"seasonChip glass")}if(tt("pins").innerHTML=pt||e?"":y2.map(([s,o,l,c,u],f)=>ht("open:"+s,`${Me(o,18)}<b>${l}</b>${f===0&&!F.decision?gx:""}<i></i>`,"pin",`data-x="${c}" data-y="${u}" data-i="${f}" aria-label="${l}"`)).join(""),fr.position(),tt("camera").innerHTML=pt?"":zi?Pn("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${Pn("zoom:1","Plus","Yak\u0131nla\u015F")+Pn("zoom:0","Minus","Uzakla\u015F")}${Pn("center","Focus","Kameray\u0131 ortala")}${Pn("clean","EyeOff","Kontrolleri gizle")}</div>`,tt("clock").innerHTML=`<div class="clockcard glass">${ht("open:forecast",`<span class="weather">${Me(t.m.rain?"CloudRain":F.minute>=1140?"Moon":"Sun",22)}<span>${t.m.temperature}\xB0</span></span><span class="when"><b id="date">${ut(F.day,{day:"numeric",month:"short"})} \xB7 ${ut(F.day,{weekday:"short"})}</b><span id="hour">${Tx(F.minute)}</span></span>`,"time")}<div class="time-tools">${[0,1,3,8].map((s,o)=>ht("speed:"+s,o>1?s+"\xD7":Me(o?"Play":"Pause",15),ei===s?"selected":"",`aria-label="${["Duraklat","Oynat","3 kat h\u0131z","8 kat h\u0131z"][o]}"`)).join("")}</div></div>`,tt("end").innerHTML=pt?"":ht("city",Me("CarFront",18)+"Bodrum","tour glass cityGo")+ht("open:marina",Me("Sailboat",18)+"Mavi Rota","tour glass charter")+ht("walk",Me("Footprints",18)+"3B Gezinti","tour glass")+ht("open:close","G\xFCn\xFC bitir"+Me("ChevronsRight",21),"finish"),e&&!pt&&(tt("mission").innerHTML=ht("portfolio",Me("Building2",16)+" Otellerim "+Me("ChevronDown",14),"goal glass")),document.querySelector("nav").innerHTML=(e?hl:g2).map(([s,o,l])=>ht("open:"+s,Me(o,22)+"<span>"+l+"</span>",ni===s?"current":"")).join(""),pt&&it){tt("camera").innerHTML=zi?Pn("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${Pn("sound",In?"VolumeX":"Volume2",In?"Sesi a\xE7":"Sesi kapat")}${Pn("center","Focus","Havuz teras\u0131")}${Pn("clean","EyeOff","Kontrolleri gizle")}</div>`,it.joy(0,0);let s=e?Qt(F,n):null,o=e?{...F,level:[0,0,s.projects[1],0,s.projects[0],s.projects[2],0]}:F;it.update(o,i,n,vn>=0),M2(it.nearest())}}function v2(){return it.upstairs()?ht("open:spots",`<svg viewBox="-24 -15 18.4 14" class="tourMap" aria-hidden="true">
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
 </svg><b>${Me("Layers",13)} 1. kat</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"'):ht("open:spots",`<svg viewBox="-34 -17 68 56" class="tourMap" aria-hidden="true">
 <rect x="-32.8" y="-14" width="65.6" height="33.4" rx="2" fill="#376168"/>
 <path d="M0 19V37" stroke="#c9a982" stroke-width="3.4"/>
 <g fill="#92aa9f"><rect x="-27.5" y="-14" width="55" height="11" rx=".8"/><rect x="17" y=".8" width="14" height="13" rx="1"/></g>
 <path d="M-12 -14V-3M-7 -14V-3M7 -14V-3M12.2 -14V-3M17.4 -14V-3M22.6 -14V-3" stroke="#163b41" stroke-width=".85"/>
 <rect x="-13" y="6" width="26" height="10" rx=".9" fill="#62cadd"/>
 <path d="M-10 -6.3H20M0 -6V2H14.1V17.4H0V19.5" fill="none" stroke="#ffedcb" stroke-width=".58" opacity=".61"/>
 <polyline id="trace" stroke="#ffe1a6" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
 <g id="here"><circle r="4.1" fill="#132c36"/><path fill="#ffe2a8" d="M0 -4L3 3L0 1.65L-3 3Z"/></g>
 </svg><b>${Me("MapPin",13)} Kat plan\u0131</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"')}function _2(){let n=it.upstairs(),e=n?[10,13,11,12]:[1,4,7,9,8,3,0,2,5,14],t=Wo()===-1?"Marea Bodrum":qe[Wo()].name;return at(t)+He("Bir b\xF6l\xFCme y\xFCr\xFCyebilir veya do\u011Frudan ge\xE7ebilirsin. Serbest gezmek i\xE7in zemine dokun, bakmak i\xE7in s\xFCr\xFCkle.")+we("lift",n?"Asans\xF6r \xB7 Lobiye in":"Asans\xF6r \xB7 \u0130mza s\xFCitine \xE7\u0131k","Layers")+(!n&&vn<0&&F.served!==F.day?we("go:-1","G\xF6reve y\xFCr\xFC","Navigation","secondary"):"")+`<div class="planRows">${e.map(i=>{let r=it.spots[i];return`<div>${Me(r.icon,18)}<b>${r.title}</b>${ht("go:"+i,Me("Footprints",15)+" Y\xFCr\xFC")}${ht("spot:"+i,"Ge\xE7 "+Me("ArrowRight",14))}</div>`}).join("")}</div>`+we("spot:6","Havadan bak\u0131\u015F","Camera","secondary")+we("leave",vn>=0?"Pazara d\xF6n":"Y\xF6netime d\xF6n","ArrowLeft","secondary")}function M2(n){if(!pt)return;let[e,t,i]=it.order(),r=F.found===F.day,a=F.served===F.day,s=a?"G\xFCn\xFCn g\xF6revleri tamam":r?e+" \xB7 "+(F.picked===F.day?i:t):"Anahtar \xB7 "+it.clue(),o=Wo(),l=o>=0?qe[o].name:"Marea Bodrum",c=n===it.spots[6],u=it.upstairs();tt("tourHud").innerHTML=`<div class="tourTop">${ht("open:spots",Me("Map",19)+"<span><small>"+(vn>=0?"\xD6N \u0130ZLEME":"TES\u0130S TURU")+"</small>"+l+"</span>"+Me("ChevronDown",14),"tourTitle glass")}${ht("leave",Me("ArrowLeft",16)+(vn>=0?"Pazara d\xF6n":"Otele d\xF6n"),"tourBack glass")}</div>`+(u?ht("lift",Me("Layers",16)+" 1. kat \xB7 Lobiye in","glass",'id="walktip"'):vn>=0?"":ht("go:-1",Me(a?"Check":r?"ConciergeBell":"KeyRound",16)+s+(a?"":'<span id="guideArrow">'+Me("Navigation",15)+'</span><span id="distance"></span>'),"glass",'id="walktip"'+(a?" disabled":"")))+`<div id="stick"><span></span></div><div id="walkhelp">${c?"S\xFCr\xFCkle ve tesisi incele":"Zemine dokun ve y\xFCr\xFC  \xB7  S\xFCr\xFCkle ve etrafa bak"}</div>`+ht("halt","<span></span>"+Me("X",15),"glass",'id="nowWalking" hidden')+ht("open:diary",Me("MessageCircle",16)+pn(F).name+" ile konu\u015F","glass",'id="meet" hidden')+v2()+ht("interact","","interact glass"),Ax(n),it.renderPlan();let f=tt("stick");function h(p){let x=f.getBoundingClientRect(),y=p.clientX-x.left-x.width/2,m=p.clientY-x.top-x.height/2,d=Math.max(30,Math.hypot(y,m));f.firstElementChild.style.transform=`translate(${y/d*29}px,${m/d*29}px)`,it.joy(y/d,m/d)}f.onpointerdown=p=>{f.setPointerCapture(p.pointerId),h(p)},f.onpointermove=p=>{f.hasPointerCapture(p.pointerId)&&h(p)},f.onlostpointercapture=()=>{f.firstElementChild.style.transform="",it.joy(0,0)}}function Ax(n){let e=tt("tourHud").querySelector(".interact"),t=pn(F),i=tt("meet");i&&(i.hidden=vn>=0||Wo()!==-1||t.done||cp()!==t.spot),e&&(e.innerHTML=n.act==="lift"?Me("Layers",17)+(it.upstairs()?"Lobiye in":"S\xFCite \xE7\u0131k"):vn>=0?Me("MapPin",17)+n.title+Me("ChevronRight",15):Me(n.icon,19)+n.title+"<kbd>E</kbd>")}var at=(n,e="")=>`<div class="section"><h3>${n}</h3><span>${e}</span></div>`,He=n=>"<p>"+n+"</p>",Se=(n,e,t="")=>`<div class="line"><span>${n}</span><b class="${t}">${e}</b></div>`,ti=(n,e,t="")=>`<div><small>${n}</small><strong class="${t}">${e}</strong></div>`,vs=(...n)=>'<div class="tiles">'+n.join("")+"</div>",et=(n,e="")=>`<article class="${e}">${n}</article>`,Ai=(n,e,t)=>n===5&&Lt(F)>=0?`<div class="postcard cover">${mr(Lt(F))}<div class="cardName"><small>${t}</small><h2>${e}</h2></div></div>`:`<div class="pic pic${n}"><small>${t}</small><h2>${e}</h2></div>`,Nr=(n,e,t)=>`<div class="row"><div><b>${n}</b><p>${e}</p></div>${t}</div>`,yx=(n,e,t=!1,i=!1)=>`<div class="step">${ht(n+":-1",Me("Minus",16),"icon",'aria-label="Azalt" '+(t?"disabled":""))}<b>${e}</b>${ht(n+":1",Me("Plus",16),"icon",'aria-label="Art\u0131r" '+(i?"disabled":""))}</div>`,Ni=n=>`<div class="bar"><span style="width:${ft(n,0,100)}%"></span></div>`,rp=(n,e)=>'<div class="options">'+e.map((t,i)=>ht("set:"+n+":"+i,t,F[n]===i?"on":"")).join("")+"</div>",Oo=(n,e,t,i=!1)=>we("buy:"+n,e+" \xB7 "+de(t),"","secondary",i),b2=["lobby","deal","close","invest","rates","close","team","invest","chain","close","chain","chain","chain","chain"];function vx(){let[n,e,t,i,r]=Ca(F),a=ft(t(F),0,i);return et(`<small class="gold">${Me("Flag",15)} HEDEF ${F.goal+1}</small><h2>${n}</h2>${He(e)}${Ni(100*a/i)}${Se("\xD6d\xFCl","+"+de(r),"green")}${we("open:"+(b2[F.goal]||"close"),"Hedefe git","ArrowRight")}`,"quest")}function ap(){if(F.decision)return et(Me("Check",17)+" Bug\xFCn\xFCn karar\u0131 verildi."+He(Ea(F.day)[F.decision===1?2:6])+we("open:deal","Kontrat masas\u0131na ge\xE7","Handshake","secondary"));let n=Ea(F.day);return et(`<small class="gold">${Me(n[10],16)} G\xDCN\xDCN KARARI</small><h2>${n[0]}</h2>${He(n[1])}`+[2,6].map((e,t)=>ht("choose:"+(t+1),`<b>${n[e]} ${Me("ChevronRight",16)}</b><span>${Xt(n[e+1])} &nbsp; \xB7 &nbsp; ${n[e+2]>=0?"+":""}${_t(n[e+2],3).replace(/0$/,"")} puan${n[e+3]?" \xB7 "+(n[e+3]>0?"+":"")+n[e+3]+" moral":""}</span>`,"choice")).join(""),"quest")}function S2(n){return F.city?.plots.some(e=>e.paid)?at("Bodrum yat\u0131r\u0131mlar\u0131",de(n.district)+" / g\xFCn")+F.city.plots.map((e,t)=>{if(!e.paid)return"";let i=Fn[t].name,r=bs(F,t,n.m);return et(Se(i,e.plan?Un[e.plan-1].name:"Bo\u015F arsa")+Se("Tapu ve in\u015Faat",de(e.paid+(Un[e.plan-1]?.cost||0)))+(r.rooms?Se("Sat\u0131lan oda \xB7 "+r.sold+" / "+r.rooms,de(r.rate)+" / gece")+Se("Bug\xFCnk\xFC k\xE2r",Xt(r.profit),Ln(r.profit)):e.plan?Se("A\xE7\u0131l\u0131\u015F",ut(e.open)):"")+we("city:"+(5+t),"Tesise git","CarFront","secondary"))}).join("")+Se("Kapanan g\xFCnler \xB7 toplam faaliyet k\xE2r\u0131",Xt(F.city.net),Ln(F.city.net))+He("\u015Eehir otellerinin net sonucu g\xFCnl\xFCk k\xE2ra dahildir. Arsa ve in\u015Faat bedelleri sat\u0131n ald\u0131\u011F\u0131n g\xFCn kasadan d\xFC\u015Fer."):""}function _x(n){return et(Se("Bireysel sat\u0131\u015F",de(n.individual))+Se("Garantili oda geliri",de(n.deal))+Se("Ek hizmetler",de(n.extra))+Se("Kanal komisyonu",de(-n.fee))+Se("Oda ve servis giderleri",de(-n.serviceCost))+Se("Maa\u015Flar",de(-n.payroll))+Se("Sabit giderler",de(-n.fixed))+(n.branch?Se("Di\u011Fer oteller \xB7 net",de(n.branch)):"")+(n.district?Se("\u015Eehir otelleri \xB7 net",de(n.district)):"")+(n.installment?Se("Kredi faizi",de(-3e3)):"")+"<hr>"+Se("Faaliyet sonucu",Xt(n.profit),Ln(n.profit))+(n.offset?Se("Avans mahsubu",de(-n.offset)):"")+(n.installment?Se("Anapara \xF6demesi",de(-25e3)):"")+Se("Kapan\u0131\u015Fta kasaya yans\u0131yacak",Xt(n.flow),Ln(n.flow)))}function xs(n,e){return e?at(qe[e.id].name)+vs(ti("Doluluk",Ct(e.occ)),ti("Gecelik",de(e.rate)),ti("\u015Eube k\xE2r\u0131",Xt(e.profit),Ln(e.profit)))+et(Se("Grup k\xE2r\u0131",Xt(n.profit),Ln(n.profit))):vs(ti("Doluluk",Ct(n.occ)),ti("Ort. fiyat",de(n.adr)),ti(F.owned.length?"Grup k\xE2r\u0131":"K\xE2r",Xt(n.profit),Ln(n.profit)))}function Mx(){let n=F.history.slice(-30);if(!n.length)return He("\u0130lk kapan\u0131\u015Ftan sonra son 30 g\xFCn\xFCn k\xE2r grafi\u011Fi burada g\xF6r\xFCn\xFCr.");let e=Math.max(...n.map(t=>Math.abs(t.profit)),1);return et(`<div class="graph">${n.map(t=>`<i class="${t.profit<0?"loss":""}" title="${ut(t.day)} \xB7 ${de(t.profit)}" style="height:${Math.max(2,Math.abs(t.profit)*50/e)}%"></i>`).join("")}</div>`+Se(ut(n[0].day)+" \u2013 "+ut(n.at(-1).day),Xt(mt(n.map(t=>t.profit))))+Se("Ortalama doluluk",Ct(mt(n.map(t=>t.occ))/n.length)))}var cr=Hp({btn:ht,action:we,box:et,section:at,line:Se,tiles:vs,tile:ti,bar:Ni,p:He,positive:Ln,cash:Bi,signed:Xt}),Ho=Yp({btn:ht,action:we,section:at,line:Se,bar:Ni,box:et,p:He,signed:Xt}),Go=hx({btn:ht,action:we,section:at,line:Se,box:et,bar:Ni,p:He,signed:Xt,positive:Ln,cash:Bi}),cp=()=>pt&&it?it.besideGuest():-1;function w2(n){if(hl.slice(0,6).some(r=>r[0]===n))return cr.sitePanel(F,Lt(F),n);let e=Kt(F),t=e.m;if(Object.hasOwn(_f,n))return Go.render(n,F,e,cp());let i=r=>'<div class="buttons">'+r.join("")+"</div>";switch(n){case"marina":return nx(F,{action:we,box:et,p:He,section:at,line:Se,tiles:vs,tile:ti});case"atelier":return Ho.render(F);case"cancelWork":return He("Bu projeyi iptal edersen "+de(qr(F.work.id,F.work.grid).deposit)+" avans\u0131n tamam\u0131n\u0131 kaybedersin. Tesis pazara d\xF6ner.")+we("abandon","\u0130ptal et ve avanstan vazge\xE7","X","secondary")+we("design:"+F.work.id,"Projeye d\xF6n","ArrowLeft");case"home":return we("open:season","Sezon merkezi","Award","secondary")+Ai(4,"Marea Bodrum","YALIKAVAK  /  "+e.rooms+" ODA")+at("Bug\xFCn\xFCn tahmini",ut(F.day,{day:"numeric",month:"long",year:"numeric"}))+xs(e)+(t.fest?et(t.fest+He("B\xF6lgede talep y\xFCkseliyor. Fiyatlar\u0131 g\xF6zden ge\xE7ir.")):"")+vx()+at("Tesis durumu")+et(Se("Bak\u0131m",Ct(F.condition/100))+Ni(F.condition)+Se("Ekip morali",Ct(F.morale/100))+Ni(F.morale)+Se("Hizmet beklentisi",_t(e.satisfaction)+" / 10"))+we("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+i([we("open:forecast","7 g\xFCnl\xFCk tahmin","CalendarDays","secondary"),we("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")]);case"lobby":return we("open:diary",pn(F).name+" \xB7 "+pn(F).title,"BookOpen","secondary")+Ai(3,"Lobi","M\u0130SAF\u0130R \u0130L\u0130\u015EK\u0130LER\u0130")+ap()+at("Bug\xFCnk\xFC konaklama")+et(Se("Dolu oda",e.count+" / "+e.rooms)+Se("Garantili sat\u0131\u015F",e.guaranteed+" oda")+Se("Tahmini misafir",Math.round(e.count*1.84)+" ki\u015Fi"))+we("city","Otomobile bin \xB7 Bodrum","CarFront","secondary")+we(pt?"lift":"walk:10","Asans\xF6r \xB7 \u0130mza s\xFCiti","Layers","secondary")+we(pt?"go:1":"walk:1","Lobiyi gez","Footprints","secondary")+we("open:team","\xD6n b\xFCroyu y\xF6net","Users","secondary");case"tasks":return vx()+at("S\u0131radaki hedefler")+Aa.slice(F.goal+1,F.goal+5).map(([r,a,,,s])=>Nr(r,a,'<b class="gold">+'+de(s)+"</b>")).join("")+at("Kariyer")+Se("Tamamlanan hedefler",F.goal)+Se("K\xE2rl\u0131 g\xFCnler",F.green)+Se("\u0130mzalanan s\xF6zle\u015Fmeler",F.signed)+Se("En y\xFCksek puan",_t(F.best));case"rates":return Ai(0,"Oda fiyatlar\u0131","GEL\u0130R Y\xD6NET\u0130M\u0130")+we("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131"+(Wi(F,F.day)?" \xB7 Bug\xFCn %"+Wi(F,F.day):""),"CalendarDays")+we(pt?"go:4":"walk:4","Deniz s\xFCitini gez","Footprints","secondary")+xs(e)+at("Baz fiyatlar",e.count+" / "+e.rooms+" oda")+vd.map((r,a)=>Nr(r,e.sold[a]+(a?0:e.guaranteed)+"/"+e.inv[a]+" dolu \xB7 "+(Wi(F,F.day)?"Sat\u0131\u015F "+de(e.rates[a])+" \xB7 ":"")+"\xD6neri "+de(yr(F)[a]),yx("rate:"+a,F.rates[a].toLocaleString("tr-TR")+" \u20BA",F.rates[a]<=vr[a]*.4,F.rates[a]>=vr[a]*2.2))).join("")+et(Se("Oda ba\u015F\u0131 gelir (RevPAR)",de(e.revpar))+Se("Do\u011Frudan sat\u0131\u015F",Ct(e.direct))+Se("\xC7evrimi\xE7i acente komisyonu",de(e.fee)))+i([we("recommend","\xD6neriyi uygula","TrendingUp","secondary"),we("auto","Otomatik "+(F.auto?"a\xE7\u0131k":"kapal\u0131"),F.auto?"Check":"SlidersHorizontal",F.auto?"primary":"secondary")])+He("Fiyatlar an\u0131nda uygulan\u0131r. Otomatik y\xF6netim her sabah piyasa ve puan\u0131na g\xF6re fiyat belirler.")+at("Rakip fiyatlar\u0131","Bah\xE7e Deluxe")+Zt.map((r,a)=>Se(r,de(t.competitors[a]))).join("")+we("open:forecast","Talep takvimi","CalendarDays","secondary")+at("Pazarlama")+He("4 g\xFCnl\xFCk kampanya bireysel talebi ve komisyonsuz sat\u0131\u015F pay\u0131n\u0131 art\u0131r\u0131r.")+Oo("boost",F.boost?F.boost+" g\xFCn kald\u0131":"Kampanyaya ba\u015Fla",24e3,!!F.boost);case"deal":return we("open:marina","\u0130skele \xB7 Mavi Rota","Sailboat","secondary")+we("open:auction","Grup ihalesi \xB7 "+Wr(F).title,"Handshake")+we("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131","CalendarDays","secondary")+at("Kontrat masas\u0131",Ri(F)+" oda \xB7 14 gece ortak bo\u015Fluk")+He("Bah\xE7e Deluxe i\xE7in her gece garantili sat\u0131\u015F. \u0130mza an\u0131nda avans\u0131 al\u0131rs\u0131n. Tutar her gece e\u015Fit mahsup edilir. Kar\u015F\u0131 teklifte net fiyat %5 artar, acente masadan kalkabilir.")+(F.contracts.length?et("<b>Y\xFCr\xFCrl\xFCkteki kontratlar</b>"+F.contracts.map(r=>Se(r.agent+" \xB7 "+r.q+" oda"+(r.start>F.day?" \xB7 "+ut(r.start):""),r.left+" gece \xD7 "+de(r.net*r.q))).join("")):"")+ka(F).filter(r=>!F.closed.includes(r.i)).map(r=>et(`<small class="gold">${r.i===2?"GRUP":"ACENTE"} \xB7 ${r.q} ODA \xD7 ${r.n} GECE</small><h2>${r.agent}</h2>`+Se("Liste / EB / Komisyon",de(r.rack)+" / "+Ct(r.eb)+" / "+Ct(r.commission))+Se("Net oda"+(r.counter?" (+"+r.counter*5+"%)":""),de(r.net))+Se("Toplam garanti",de(r.amount))+Se("Pe\u015Fin avans \xB7 "+Ct(r.av),de(r.advance),"green")+i([we("counter:"+r.i,"Kar\u015F\u0131 teklif","","secondary",r.q>Ri(F,r.n)),we("sign:"+r.i,r.q>Ri(F,r.n)?"Yer yok":"\u0130mzala","FileSignature","primary",r.q>Ri(F,r.n))]))).join("")+(F.closed.length===3?He("Bug\xFCnk\xFC g\xF6r\xFC\u015Fmeler bitti. Yar\u0131n yeni teklifler gelecek."):"");case"team":return we("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+vs(ti("Personel",mt(F.staff)),ti("Moral",Ct(F.morale/100)),ti("G\xFCnl\xFCk \xFCcret",de(e.payroll)))+at("Vardiya plan\u0131","Mevcut / \u0130htiya\xE7")+xl.map((r,a)=>Nr(r,de(gl[a])+" / ki\u015Fi \xB7 "+(F.staff[a]<e.crew.need[a]?"Eksik ekip":"Yeterli"),yx("staff:"+a,F.staff[a]+" / "+e.crew.need[a],F.staff[a]===1,F.staff[a]===25))).join("")+He("\u0130\u015Fe al\u0131m ve ayr\u0131l\u0131\u015F ki\u015Fi ba\u015F\u0131 4.000 \u20BA. Eksik ekip, moral ve misafir puan\u0131n\u0131 etkiler.")+at("Hizmet standard\u0131",_t(e.satisfaction)+" / 10 beklenti")+rp("service",["Ekonomik","Klasik","\u0130mza"])+at("Ekip geli\u015Fimi","E\u011Fitim "+F.training+" / 5")+Oo("teach","E\u011Fitim ver",6e4,F.training>=5)+Oo("rest","Ekip primi ver",18e3,F.morale===100)+at("Teknik servis",Ct(F.condition/100))+Ni(F.condition)+Oo("care","Genel bak\u0131m +28",34e3,F.maintenance||F.condition===100)+at("Son yorumlar")+(F.history.slice(-4).reverse().map(r=>et(Se(ut(r.day),_t(r.rating)+" / 10")+He("\u201C"+r.review+"\u201D"))).join("")||He("Misafirler ilk gece sonunda yorum b\u0131rakacak."));case"invest":return at("Tesis geli\u015Fimi",Bi(F.cash))+He("Her geli\u015Ftirme kal\u0131c\u0131d\u0131r. Yeni oda a\xE7t\u0131\u011F\u0131nda personel ihtiyac\u0131n\u0131 kontrol et.")+gr.map(([r,a,,s,o],l)=>et(`<div class="line"><b>${Me(a,19)} ${r}</b><small>${F.level[l]} / ${o}</small></div>`+He(s)+Ni(100*F.level[l]/o)+(F.level[l]<o?Oo("build:"+l,"Geli\u015Ftir",yl(F,l)):He("Tamamland\u0131")))).join("");case"food":return Ai(1,"Teras restoran","Y\u0130YECEK & \u0130\xC7ECEK")+xs(e)+at("Men\xFC")+rp("menu",["Kahvalt\u0131","Yar\u0131m pansiyon","\u015Eef men\xFCs\xFC"])+He("Daha zengin men\xFC ek gelir ve memnuniyeti art\u0131r\u0131r. \u015Eef men\xFCs\xFC i\xE7in daha fazla servis personeli gerekir.")+et(Se("Mutfak & servis",F.staff[2]+" / "+e.crew.need[2])+Se("G\xFCnl\xFCk men\xFC geliri",de(e.count*([400,820,1420][F.menu]+320*F.level[1])))+Se("Mutfak seviyesi",F.level[1]+" / 3"))+we(pt?"go:3":"walk:3","Restoran\u0131 gez","Footprints","secondary")+we("open:invest","Mutfa\u011F\u0131 geli\u015Ftir","Utensils","secondary")+we("open:team","Vardiya plan\u0131","Users","secondary");case"pool":return Ai(2,"Sonsuzluk havuzu","SAH\u0130L KUL\xDCB\xDC")+xs(e)+at("Havuz operasyonu",t.temperature+"\xB0C")+rp("pool",["Kapal\u0131","A\xE7\u0131k"])+He("Havuzu a\xE7mak g\xFCnl\xFCk 4.300 \u20BA sabit gider ekler. Kapat\u0131rsan talep ve memnuniyet d\xFC\u015Fer. Ya\u011Fmurda cabana sat\u0131\u015Flar\u0131 azal\u0131r.")+et(Se("G\xFCnl\xFCk havuz geliri",de(F.pool?e.count*(175+(t.rain?80:420)*F.level[2]):0))+Se("Cabana seviyesi",F.level[2]+" / 3")+Se("Spa seviyesi",F.level[3]+" / 3"))+we("open:invest","Sahile yat\u0131r\u0131m yap","Waves","secondary")+i([we(pt?"go:2":"walk:2","Havuza git","Waves","secondary"),we(pt?"go:7":"walk:7","Spaya git","Footprints","secondary")]);case"finance":return vs(ti("Kasa",Bi(F.cash)),ti("Y\u0131ll\u0131k sonu\xE7",Bi(F.yearProfit),Ln(F.yearProfit)))+at(F.owned.length?"Grup tahmini":"G\xFCn sonu tahmini",ut(F.day))+_x(e)+(F.ledger.length?at("Kasaya i\u015Flenenler")+et(F.ledger.map(([r,a])=>Se(r,Xt(a),Ln(a))).join("")):"")+S2(e)+at("Faaliyet k\xE2r\u0131")+Mx()+at("\u0130\u015Fletme kredisi")+et(F.debt?Se("Kalan anapara",de(F.debt))+Se("Kalan taksit",F.term+" \xD7 "+de(Hs))+we("repay","Borcu kapat","Wallet","secondary",F.cash<F.debt):He("1.500.000 \u20BA kredi al. 60 g\xFCn boyunca g\xFCnl\xFCk 28.000 \u20BA \xF6de. Toplam faiz 180.000 \u20BA. Erken kapat\u0131rsan sadece kalan anaparay\u0131 \xF6dersin.")+we("open:loan","Krediyi incele","Landmark","secondary"))+He("G\xFCn kapan\u0131\u015F\u0131nda kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ferse kariyer sona erer.");case"loan":return et(Se("Kasaya yatacak",de(Fs))+Se("Toplam geri \xF6deme",de(Hs*60))+Se("Vade","60 g\xFCn")+we("borrow","Krediyi kullan","Landmark")+we("open:finance","Vazge\xE7","","secondary"));case"forecast":return we("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131","CalendarDays")+at(F.owned.length?"Bodrum dolulu\u011Fu ve grup k\xE2r\u0131":"7 g\xFCnl\xFCk g\xF6r\xFCn\xFCm",ut(F.day,{year:"numeric"}))+He("Mevcut fiyat, personel ve kontratlar\u0131nla tahmin. Otomatik fiyat a\xE7\u0131ksa her g\xFCn i\xE7in \xF6nerilen tarife kullan\u0131l\u0131r.")+Sd(F).map((r,a)=>et(Se(Me(r.m.rain?"CloudRain":"Sun",16)+" "+ut(F.day+a,{day:"numeric",month:"short",weekday:"short"})+" \xB7 "+r.m.temperature+"\xB0",Ct(r.occ)+" dolu")+Ni(100*r.occ)+Se(r.m.fest||(r.m.weekend?"Hafta sonu":"Faaliyet k\xE2r\u0131"),Xt(r.profit),Ln(r.profit)))).join("")+we("open:rates","Fiyatlar\u0131 ayarla","TrendingUp");case"rank":return at("Ege s\u0131ralamas\u0131","Toplam kapasite")+bl(F).map((r,a)=>et(Se(a+1+". "+r.name,r.rooms+" oda",r.name==="Marea"?"gold":"")+Ni(r.rooms/bl(F)[0].rooms*100)+He(r.count+" otel"))).join("")+we("open:chain","Yat\u0131r\u0131m pazar\u0131na d\xF6n","Globe","secondary");case"gm":return Ai(3,"Genel m\xFCd\xFCr","OPERASYON DEVR\u0130")+He("M\xFCd\xFCr se\xE7ti\u011Fin s\xFCre boyunca g\xFCnleri kapat\u0131r, misafir isteklerine yan\u0131t verir ve ihtiya\xE7 halinde bak\u0131m ve prim \xF6der. Kontrat imzalamaz, kredi kullanmaz ve kadroyu de\u011Fi\u015Ftirmez.")+we("autoGuest","Misafir hik\xE2yeleri \xB7 "+(F.season?.autoGuest?"M\xFCd\xFCr yan\u0131tlas\u0131n":"Bana b\u0131rak"),"BookOpen","secondary")+He("Devredilen g\xFCnlerde yan\u0131ts\u0131z kalan hik\xE2yeler ilerler. Nakit modunda m\xFCd\xFCr ikinci, di\u011Fer modlarda ilk se\xE7ene\u011Fi uygular. Kira s\xFCreleri i\u015Flemeye devam eder.")+at("Karar \xF6nceli\u011Fi")+'<div class="options">'+["Denge","Nakit","Memnuniyet"].map((r,a)=>ht("mode:"+a,r,lp===a?"on":"")).join("")+"</div>"+et(Se("G\xFCnl\xFCk \xFCcret",de(Vs))+Se("Oda fiyat\u0131",F.auto?"Otomatik":"Sabit")+He("Kasa 100.000 \u20BA alt\u0131na d\xFC\u015Ferse m\xFCd\xFCr yeni g\xFCn ba\u015Flatmaz. \u0130lerleme hemen kaydedilir.")+we("auto",F.auto?"Sabit fiyata ge\xE7":"Otomatik fiyat\u0131 a\xE7","TrendingUp","secondary"))+(F.day<4?He("Yetki devri 4. g\xFCnde a\xE7\u0131l\u0131r."):F.cash<1e5?He("Kasa 100.000 \u20BA alt\u0131ndayken yetki veremezsin."):He("S\xFCreyi se\xE7ti\u011Finde o g\xFCnleri hemen oynars\u0131n."))+i([7,30].map(r=>we("delegate:"+r,r+" g\xFCn ilerle","FastForward","primary",F.day<4||F.cash<1e5)));case"gmReport":return Ai(4,kn.count+" g\xFCnl\xFCk rapor","GENEL M\xDCD\xDCR")+at(ut(kn.first)+" \u2013 "+ut(kn.last))+et(Se("Faaliyet sonucu",Xt(kn.profit))+Se("M\xFCd\xFCr \xFCcreti",de(-kn.count*Vs))+Se("Bak\u0131m / Prim",kn.maintenance+" / "+kn.bonus)+Se("Net nakit hareketi",Xt(kn.net),Ln(kn.net))+Se("Kasa",Bi(F.cash))+Se("Ortalama doluluk",Ct(kn.occ))+Se("Puan",_t(kn.rating,2)+" \u2192 "+_t(F.rating,2)))+(kn.notices.length?et(at("Devir s\xFCresince")+kn.notices.map(He).join("")):"")+Mx()+we("dismiss","Otele d\xF6n","Hotel");case"chain":return cr.gallery(F,wf);case"property":return cr.sitePanel(F,Ex,n);case"news":return we("open:press","K\u0131y\u0131 Postas\u0131","NotebookText","secondary")+(F.decision?"":ap())+at("Bodrum g\xFCnl\xFC\u011F\xFC",ut(F.day))+et("<b>"+(t.fest||"K\u0131y\u0131dan haberler")+"</b>"+He((t.rain?"Ya\u011F\u0131\u015F nedeniyle a\xE7\u0131k hava talebi zay\u0131flad\u0131. ":t.weekend?"Hafta sonu talebi g\xFC\xE7lendi. ":"")+"Bah\xE7e odalar\u0131nda piyasa ortalamas\u0131 "+de(4600*t.index)+".")+we("open:deal","Bug\xFCn\xFCn kontratlar\u0131","Handshake","secondary"))+F.notes.slice(0,15).map(([r,a])=>Nr(a,ut(r),"")).join("");case"close":return Ai(5,"G\xFCn\xFC bitir",ut(F.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+xs(e,Lt(F)<0?null:_n(F,Lt(F)))+(F.decision?"":ap())+et(Se("Mevcut kasa",Bi(F.cash))+Se("Kapan\u0131\u015F hareketi",Xt(e.flow))+Se("Beklenen kasa",Bi(F.cash+e.flow),Ln(F.cash+e.flow)))+A2(e)+we("finish","G\xFCn\xFC tamamla","ChevronsRight","primary",!F.decision)+(F.decision?"":He("\xD6nce g\xFCn\xFCn karar\u0131n\u0131 ver."))+we("open:finance","Hesap d\xF6k\xFCm\xFC","Receipt","secondary");case"report":return Ai(5,yn.yearly!=null?"Y\u0131l sonu":"Gece denetimi",ut(yn.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+xs(yn.q,yn.site)+(yn.yearly!=null?et(Se("Y\u0131ll\u0131k faaliyet sonucu",Xt(yn.yearly))):"")+et(Se("G\xFCnl\xFCk nakit de\u011Fi\u015Fimi",Xt(yn.flow),Ln(yn.flow))+Se("Yeni bakiye",Bi(F.cash))+Se(F.owned.length?"Marea Bodrum puan\u0131":"Misafir puan\u0131",_t(yn.rating,2)+" / 10")+He("\u201C"+yn.review+"\u201D"))+et(Se("K\u0131y\u0131 Ligi","+"+yn.season.pts+" puan")+yn.season.news.map(He).join("")+we("open:season","Sezona bak","Award","secondary"))+yn.earned.map(r=>He(r)).join("")+we("dismiss",ut(F.day)+" \xB7 Yeni g\xFCne ba\u015Fla","Sun")+at("Kapan\u0131\u015F detaylar\u0131")+_x(yn.q)+yn.changes.map(([r,a])=>Se(r,Xt(a))).join("");case"over":return Ai(5,"Sezon kapand\u0131","NAK\u0130T SINIRI A\u015EILDI")+He("Kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ft\xFC. Yeni kariyerinde avans ve kredi se\xE7eneklerini de\u011Ferlendir.")+Se("\u0130\u015Fletilen g\xFCn",F.day-1)+Se("Kasa",de(F.cash))+we("reset","Yeni kariyer ba\u015Flat","RotateCcw");case"exclusive":{let r=Ws(F,n),a=Lt(F);return at("\u0130mza s\xFCiti",a===-1?"Marea Bodrum":qe[a].name)+et(r.done?He("Bug\xFCn\xFCn misafirini a\u011F\u0131rlad\u0131n. Yeni talepler yar\u0131n a\xE7\u0131lacak."):r.count?He("Balay\u0131 \xE7ifti deniz manzaral\u0131 s\xFCite ge\xE7mek istiyor. Oday\u0131 ek \xFCcretle verebilir veya s\xFCrpriz bir ikram yapabilirsin.")+r.choices.map(([s,o,l],c)=>we("host:exclusive:"+c,s+" \xB7 "+Xt(o),c?"Heart":"Gem",c?"secondary":"primary",o<0&&F.cash+o<0)+He("Misafir puan\u0131 +"+_t(l,3))).join(""):He("Bug\xFCn s\xFCit talebi yok."))+we("go:12","Balkona y\xFCr\xFC","Sunset","secondary")+we("lift","Lobiye in","Layers","secondary")}case"spa":case"salon":{let{count:r,choices:a,done:s}=Ws(F,n),o=Lt(F)<0?"Marea Bodrum":qe[Lt(F)].name;return at(o,"G\xFCn "+F.day)+et(s?He("Bug\xFCnk\xFC etkinli\u011Fi tamamlad\u0131n. Yar\u0131n yeni misafirler gelecek."):r<1?He("Bug\xFCn etkinlik i\xE7in yeterli talep yok."):He(n==="spa"?r+" misafir hamam i\xE7in rezervasyon istedi. \xD6zel seans a\xE7abilir veya konaklamaya dahil edebilirsin.":r+" misafir salonda vakit ge\xE7irmek istiyor. Bug\xFCnk\xFC program\u0131 sen belirle.")+a.map(([l,c,u],f)=>we("host:"+n+":"+f,l+" \xB7 "+Xt(c),f?"Heart":"Star",f?"secondary":"primary",c<0&&F.cash+c<0)+He("Misafir puan\u0131 +"+_t(u,3))).join(""))+we("dismiss","Gezintiye d\xF6n","Footprints","secondary")}case"spots":return _2();case"guide":return Ai(3,"Marea\u2019ya ho\u015F geldin","Y\xD6NET\u0130C\u0130 EL K\u0130TABI")+["Sezon men\xFCs\xFCnde haftan\u0131n lig hedefine bak. Y\xFCz y\xFCze g\xF6r\xFC\u015F\xFCp \xFC\xE7 g\xFCn i\xE7inde 5 yak\u0131nl\u0131k kazan. Her 4 g\xFCnde bir grup i\xE7in kapal\u0131 zarf teklifi verebilirsin.","14 g\xFCnl\xFCk takvimde gece se\xE7ip fiyat\u0131 ayarla. K\xE2r ve lig puan\u0131 aras\u0131ndaki fark\u0131 izle. Y\u0131ld\u0131zlar\u0131n\u0131 marka yeteneklerine yat\u0131r.","Zincir men\xFCs\xFCnde ba\u011F\u0131ms\u0131z tesisleri 28 gece kiralayabilir veya plan \xE7izerek yenileyebilirsin. \u0130ki tapulu \u015Fubeye ula\u015Ft\u0131\u011F\u0131nda isim hakk\u0131 anla\u015Fmalar\u0131n\u0131 kontrol et.","Lobide misafirin iste\u011Fine cevap ver. Sol \xFCstteki bayraktan hedefleri takip et.","Fiyatlar ekran\u0131nda rakiplerle kar\u015F\u0131la\u015Ft\u0131r. Doluluk, ciro ve personel ihtiyac\u0131n\u0131 birlikte izle.","Kontrat masas\u0131nda garantili gece sat. Acente avans\u0131 nakit sa\u011Flar, toplam gelirini ikiye katlamaz.","G\xFCn\xFC bitir ile hesab\u0131 kapat veya sol alttan zaman\u0131 ba\u015Flat. Saat 23.00\u2019te kapan\u0131\u015F a\xE7\u0131l\u0131r. Men\xFC a\xE7\u0131kken saat durur.","Yaz k\xE2r\u0131n\u0131 bak\u0131ma, e\u011Fitime ve yeni otellere yat\u0131r. K\u0131\u015F\u0131n fiyatlar\u0131 mevsime uyarla.","Zincir\u2019de tesisi se\xE7 ve sat\u0131n almadan \xF6nce 3B \xF6n izlemeyi a\xE7. Devirden sonra Otellerim\u2019den \u015Fubeler aras\u0131nda ge\xE7i\u015F yap.","3B Gezinti\u2019de zemine dokunarak, W A S D veya ekran \xE7ubu\u011Fuyla y\xFCr\xFC. Bakmak i\xE7in s\xFCr\xFCkle. Kat plan\u0131nda Y\xFCr\xFC rotay\u0131 izler, Ge\xE7 do\u011Frudan se\xE7ti\u011Fin alana g\xF6t\xFCr\xFCr.","Asans\xF6rle \xFCst kattaki \u0130mza s\xFCitine ve balkona \xE7\u0131k. Giri\u015F kat\u0131nda g\xF6rev kart\u0131na dokunarak hedefe y\xFCr\xFC. Anahtar\u0131 al, ard\u0131ndan g\xFCn\xFCn teslimat\u0131n\u0131 yap. Spa ve okuma salonunda misafirler i\xE7in etkinlik d\xFCzenleyebilirsin."].map((r,a)=>Nr(String(a+1).padStart(2,"0"),r,"")).join("")+we("open:lobby","Lobiye git","ConciergeBell");case"import":return et("<h2>Kariyere d\xF6n</h2>"+Se("Tarih",ut(ys.day,{day:"numeric",month:"long",year:"numeric"}))+Se("Kasa",de(ys.cash))+He("Devam edersen dosyadaki kariyer mevcut kayd\u0131n\u0131n yerini al\u0131r.")+we("restore","Bu kayd\u0131 y\xFCkle","Save")+we("open:settings","Vazge\xE7","","secondary"));case"settings":return at("Oyun se\xE7enekleri")+et(Nr("Deniz sesi",In?"Kapal\u0131":"A\xE7\u0131k",Pn("sound",In?"VolumeX":"Volume2","Sesi de\u011Fi\u015Ftir"))+Nr("Hareketi azalt",Or?"A\xE7\u0131k":"Kapal\u0131",Pn("reduce",Or?"Check":"Waves","Hareketi de\u011Fi\u015Ftir"))+Nr("3B grafikler",Vo?"Y\xFCksek":"Dengeli",Pn("quality","SlidersHorizontal","Kaliteyi de\u011Fi\u015Ftir")))+we("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")+at("Kariyer",F.day+". g\xFCn")+He(Oi?"Otomatik kay\u0131t kullan\u0131lam\u0131yor. Bu taray\u0131c\u0131daki site verilerini kontrol et.":"Bu cihaz\u0131n taray\u0131c\u0131s\u0131na otomatik kaydedilir. Site verilerini silersen ilerlemen kaybolur.")+we("save","\u015Eimdi kaydet","Save","secondary",Oi)+we("download","Kay\u0131t dosyas\u0131n\u0131 indir","Download","secondary")+we("loadfile","Dosyadan geri y\xFCkle","RotateCcw","secondary")+we("open:reset","Yeni kariyer","RotateCcw","secondary")+He("MAREA \xB7 SIGNATURE  1.1   /   Three.js");case"reset":return et("<h2>Yeniden ba\u015Fla</h2>"+He("Mevcut ilerlemen silinecek. 36 oda ve 1.250.000 \u20BA ile ba\u015Flars\u0131n.")+we("reset","\u0130lerlemeyi sil ve ba\u015Fla","RotateCcw")+we("open:settings","Vazge\xE7","","secondary"))}return""}var T2={marina:"Marina",..._f,atelier:"Mimarl\u0131k at\xF6lyesi",cancelWork:"Yenileme iptali",exclusive:"S\xFCit y\xF6netimi",spa:"Spa ve hamam",salon:"Okuma salonu",site:"Otel y\xF6netimi",priceDesk:"Oda fiyatlar\u0131",serviceDesk:"Hizmet standard\u0131",local:"Yerel deneyim",works:"\u015Eube yat\u0131r\u0131mlar\u0131",siteCash:"\u015Eube finans\u0131",import:"Kariyeri y\xFCkle",gm:"Genel m\xFCd\xFCr",gmReport:"Devir raporu",rank:"Zincirler",home:"Genel bak\u0131\u015F",rates:"Fiyat y\xF6netimi",lobby:"\xD6n b\xFCro",tasks:"Kariyer hedefleri",deal:"Sat\u0131\u015F & kontrat",team:"Personel",invest:"Yat\u0131r\u0131mlar",food:"Restoran",pool:"Havuz & spa",finance:"Finans",forecast:"Takvim",chain:"Otel zinciri",property:"Yeni \u015Fube",loan:"Kredi",news:"Bildirimler",close:"Grup kapan\u0131\u015F\u0131",report:"G\xFCnl\xFCk rapor",over:"Kariyer \xF6zeti",settings:"Ayarlar",reset:"Yeni kariyer",guide:"Oyun rehberi",spots:"Kat plan\u0131"},Ex=0;function At(n="",e=!1){F.over&&(n="over"),n==="chain"&&ni!=="chain"&&ni!=="property"&&ni!=="rank"&&!e&&(cr.init("reset"),wf=ni==="site"?1:0);let t=e&&tt("body")?.scrollTop||0;ni=n,n==="news"&&(F.seen=F.day),tt("overlay").hidden=!n,tt("panel").className=["close","report","reset","loan","over","property"].includes(n)?"center":"",n==="atelier"&&(tt("panel").className="desk"),Object.hasOwn(_f,n)&&(e||Go.reset(n),tt("panel").className="desk desk-"+n),n==="chain"&&(tt("panel").className="portfolio"),n&&(it?.stop(),tt("panel").innerHTML=`<div class="panelhead"><h1 id="panel-title">${T2[n]}</h1>${n==="over"?"":Pn("dismiss","X","Kapat")}</div><div id="body">${w2(n)}</div>`,tt("body").scrollTop=t),Tf()}function sp(n=0,e=-1){if(!it)try{it=dx(tt("world"),{quality:Vo,moveButton:Ax,toast:Vn})}catch(t){console.error(t),Vn("3B gezinti i\xE7in WebGL 2 destekli taray\u0131c\u0131 gerekiyor.");return}tt("welcome").hidden=!0,vn=e,pt=!0,zi=!1,fr.setActive(!1),it.resize(),it.spot(n),At()}function _s(){vn=-1,it?.stop(),zi=!1,pt=!1,fr.setActive(!0)}function zo(n,e=!1){if(n!==-1&&!F.owned.includes(n))return;_s(),F.selected=n,ei=0,fr.reset(),Hn(),At(),clearTimeout(mx);let t=tt("welcome");t.hidden=!e,e&&(t.innerHTML=cr.welcome(n,!!F.portfolio[n].until),mx=setTimeout(()=>t.hidden=!0,2450))}function Sf(){if(vn>=0){_s(),At("property");return}it&&it.stop(),pt=!1,zi=!1,fr.setActive(!0),At()}function A2(n){let e=[];F.work&&F.day>=F.work.due&&e.push(we("design:"+F.work.id,"Yenileme bitti \xB7 Teslim al","KeyRound","secondary")),pn(F).done||e.push(we("open:diary",pn(F).name+" \xB7 Misafir notu","BookOpen","secondary")),!Wr(F).result&&Wr(F).days===1&&e.push(we("open:auction","\u0130halenin son g\xFCn\xFC","Handshake","secondary"));for(let t of F.contracts)t.minRating&&t.left===1&&t.start<=F.day&&e.push(et(Se(t.agent+" \xB7 Son gece",_t(n.satisfaction,2)+" / "+_t(t.minRating),n.satisfaction>=t.minRating?"green":"bad")+He("Hedefin alt\u0131nda kal\u0131rsan "+de(Math.round(t.amount*.12))+" kesilir.")+we("open:team","Ekibi d\xFCzenle","Users","secondary")));for(let t of F.owned)F.portfolio?.[t]?.until===F.day&&e.push(et(He(qe[t].name+" bu gece sahibine d\xF6necek.")+we("convert:"+t,"Sat\u0131n al \xB7 "+de(Gi(t).buyout),"KeyRound","secondary",F.cash<Gi(t).buyout)));return e.join("")}function E2(){pt&&_s();let n=Lt(F)<0?null:_n(F,Lt(F));yn=_l(F),yn.site=n,ei=0,Hn(),qt(!0),At("report")}function gs(n){let[e,t,i]=n.split(":"),r=Number(t),a=Number(i);if(lr||F.over&&e!=="reset"||tt("liftDoors"))return;if(e==="lift"||pt&&e==="interact"&&it.nearest().act==="lift"){if(!pt||tt("liftDoors"))return;let u=!it.upstairs(),f=()=>{pt&&(it.spot(u?10:1),At(),qt())};if(Or){f();return}it.stop();let h=document.createElement("div");h.id="liftDoors",h.innerHTML="<div></div><div></div><b>"+(u?"01  /  \u0130MZA S\xDC\u0130T\u0130":"00  /  LOB\u0130")+"</b>",tt("app").append(h),setTimeout(f,360),setTimeout(()=>h.remove(),1040);return}if(vn>=0&&e==="interact"){At("spots");return}if(vn>=0&&!["leave","spot","open","clean","center","dismiss","go","halt","sound"].includes(e)||vn>=0&&e==="open"&&t!=="spots")return;let s="",o=ni,l=!0;switch(e){case"city":{ei=0,pt&&_s(),Hn(),At();try{lr=sx(F,{chime:qt,save:Hn,dest:[1,5,6,7].includes(r)?r:0,ac:In?null:Ot,leave(u){lr=null,At(u)}})}catch(u){console.error(u),At(),Vn("\u015Eehir i\xE7in WebGL 2 deste\u011Fi gerekiyor.")}return}case"launch":{let u=Ts(F,r,Kt(F));if(!u||lr)return;ei=0,pt&&_s(),Hn(),At();try{lr=ix(F,u,{chime:qt,save:Hn,reduce:Or,ac:In?null:Ot,leave(){lr=null,At("marina")}})}catch{At("marina"),Vn("Tekne turu i\xE7in WebGL 2 deste\u011Fi gerekiyor.")}return}case"refit":bp(F,r,wt)&&(s="Teknen yenilendi.",qt(!0));break;case"design":Ho.init(F,r),At("atelier");return;case"material":Ho.select(r),At("atelier",!0);return;case"plot":s=Ho.paint(F,r),s&&Vn(s),At("atelier",!0);return;case"construct":if(!Ho.submit(F))return;s="Yenileme ba\u015Flad\u0131.",l=!1;break;case"handover":if(!qp(F))return;Ra(F),qt(!0),zo(F.selected,!0);return;case"abandon":if(!Xp(F))return;o="season",l=!1;break;case"visit":{let u=pn(F);if(u.done)return;Lt(F)!==-1&&zo(-1),sp(u.spot);return}case"answer":if(!fl(F,r,cp()))return;s="Yan\u0131t kaydedildi \xB7 "+Is(F)+" yak\u0131nl\u0131k",qt();break;case"net":case"date":case"deposit":Go.select(e,r);break;case"schedule":if(!Go.plan(F,r))return;s="Gece tarifesi kaydedildi.";break;case"bid":if(!Go.submit(F))return;qt(!0),l=!1;break;case"license":if(!Op(F,r))return;s="\u0130sim hakk\u0131 anla\u015Fmas\u0131 y\xFCr\xFCrl\xFCkte.",qt(!0);break;case"learn":if(!Pp(F,r))return;s="Yetenek geli\u015Fti.",qt(!0);break;case"autoGuest":mi(F).autoGuest=!F.season.autoGuest;break;case"lease":Ip(F,r)&&(qt(!0),zo(r,!0));return;case"convert":if(!Dp(F,r))return;s="Tapuyu ald\u0131n.",qt(!0);break;case"switch":zo(r);return;case"portfolio":wf=F.owned.length?1:0,cr.init("reset"),At("chain",!0),tt("body").scrollTop=0;return;case"inspect":sp(0,r);return;case"filter":cr.init(t,a),l=!1;break;case"manage":s=bd(F,Lt(F),t,a),!s&&t==="project"&&(qt(!0),s="Yat\u0131r\u0131m tesise eklendi.");break;case"open":At(t);return;case"dismiss":At();return;case"center":pt?it.spot(0):fr.reset();return;case"clean":zi=!zi,Tf();return;case"zoom":fr.scale(r?1.25:.8);return;case"walk":sp(r||0);return;case"leave":Sf();return;case"go":ni&&At(),it.navigate(r);return;case"halt":it.stop(),it.renderPlan();return;case"host":if(!pt||it.nearest().act!==t||!Ad(F,t,a))return;qt(!0),s="Misafir talebi kar\u015F\u0131land\u0131 \xB7 "+Xt(F.ledger.at(-1)[1]),o="";break;case"spot":it.spot(r),At();return;case"interact":{let u=it.nearest();if(u.act==="key"&&F.found!==F.day)F.found=F.day,wt(F,"Kay\u0131p anahtar",15500),Gs(F,.04),s="Anahtar\u0131 teslim ettin \xB7 +15.500 \u20BA",qt(!0);else if(u.act==="pickup")F.picked=F.day,s="Teslim ald\u0131n. Oku takip ederek misafire ula\u015Ft\u0131r.",qt();else if(u.act==="deliver"&&F.served!==F.day&&F.picked===F.day)F.served=F.day,wt(F,it.order()[0],9100),Gs(F,.075),s="Sipari\u015F teslim edildi \xB7 +9.100 \u20BA",qt(!0);else{let f={rates:"priceDesk",lobby:"site",pool:"works",food:"local",deal:"siteCash"};At(Lt(F)>=0&&f[u.act]||u.act);return}break}case"speed":ei=r,Tf();return;case"finish":E2();return;case"sound":In=!In,In?Ot&&Ot.suspend():x2();break;case"quality":Vo=1-Vo,it?.quality(Vo);break;case"reduce":Or=!Or;break;case"save":Hn(),Oi||Vn("Kariyer kaydedildi.");return;case"mode":lp=r;break;case"delegate":kn=Td(F,r,lp),kn&&(pt&&_s(),ei=0,o="gmReport",l=!1,qt(!0));break;case"loadfile":tt("file").click();return;case"restore":ys&&(F=ys,ys=null,ei=0,Oi=!1,Sf(),Hn(),Vn("Kariyer y\xFCklendi."));return;case"download":{let u=URL.createObjectURL(new Blob([JSON.stringify(F)],{type:"application/json"})),f=document.createElement("a");f.href=u,f.download="marea-gun-"+F.day+".json",f.click(),setTimeout(()=>URL.revokeObjectURL(u),3e3);return}case"reset":F=Pi(),ei=0,Oi=!1,yn=null,Sf(),Hn(),Vn("Yeni kariyer ba\u015Flad\u0131.");return;case"rate":F.auto=!1,F.rates[r]=ft(F.rates[r]+a*[200,250,400][r],vr[r]*.4,vr[r]*2.2);break;case"recommend":F.rates=yr(F),s="Piyasa fiyatlar\u0131 uyguland\u0131.";break;case"auto":F.auto=!F.auto,F.auto&&(F.rates=yr(F));break;case"set":F[t]=a;break;case"staff":if(F.cash<4e3){s="Kasa yetersiz.";break}F.staff[r]+=a,wt(F,xl[r]+" \xB7 kadro de\u011Fi\u015Fimi",-4e3);break;case"choose":zs(F,r),s="Karar\u0131n uyguland\u0131.";break;case"counter":s=Md(F,r)?"Acente yeni fiyat\u0131 kabul etti. \u0130mza bekleniyor.":"Acente g\xF6r\xFC\u015Fmeyi sonland\u0131rd\u0131.";break;case"sign":_d(F,r)&&(s="\u0130mzaland\u0131 \xB7 Avans kasaya girdi.",qt(!0));break;case"buy":if(s=Bs(F,t,a),!s&&(qt(),s="\u0130\u015Flem tamamland\u0131.",t==="buy")){let u=Ra(F);u.length&&Vn(u.join(" / ")),qt(!0),zo(a,!0);return}break;case"tab":wf=r,cr.init("reset"),l=!1;break;case"property":Ex=r,o="property",l=!1;break;case"borrow":wd(F)&&(s="Kredi kasaya aktar\u0131ld\u0131."),o="finance",l=!1;break;case"repay":F.cash>=F.debt&&(wt(F,"Kredi erken kapama",-F.debt),F.term=0,F.debt=0,s="Borcun kapand\u0131.");break;default:return}let c=Ra(F);c.length&&(s="Hedef tamamland\u0131 \xB7 "+c.join(" / "),qt(!0)),s&&Vn(s),Hn(),At(o,l)}tt("file").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!!e)try{if(e.size>2e6)throw Error();let t=JSON.parse(await e.text());if(!Ml(t))throw Error();Kt(t),Ca(t),ka(t),ys=t,At("import")}catch{Vn("Ge\xE7erli bir Marea kay\u0131t dosyas\u0131 se\xE7.")}});document.addEventListener("click",n=>{let e=n.target.closest("button");e&&!e.disabled?gs(e.dataset.act):n.target===tt("overlay")&&At()});document.addEventListener("keydown",n=>{if(!(lr||n.repeat)){if(n.code==="Escape"){ni?At():zi?gs("clean"):pt&&Sf();return}if(ni){if(n.key==="Tab"){let e=[...tt("panel").querySelectorAll("button:not(:disabled)")],t=e.indexOf(document.activeElement);e.length&&(n.preventDefault(),e[t<0?0:(t+(n.shiftKey?-1:1)+e.length)%e.length].focus())}return}pt&&n.code==="KeyE"&&gs("interact"),pt&&n.code==="KeyM"&&gs("open:spots"),n.code==="Space"&&!n.target.closest("button")&&(n.preventDefault(),gs("speed:"+(ei?0:1))),n.code==="KeyH"&&gs("clean")}});document.addEventListener("visibilitychange",()=>{document.hidden?(Hn(),it?.stop(),Ot?.suspend()):In||Ot?.resume(),Af=performance.now()});window.addEventListener("pagehide",Hn);var Af=performance.now(),bx=Af,op=-1;function Cx(n){requestAnimationFrame(Cx);let e=Math.min(.25,(n-Af)/1e3);if(Af=n,!document.hidden){if(lr){lr(e);return}if(!ni&&ei&&vn<0&&!F.over){F.minute+=e*ei*4,F.minute>=1380&&(F.minute=1380,ei=0,zi=!1,Hn(),At("close"));let t=Math.floor(F.minute);op!==t&&(tt("hour").textContent=Tx(t),t>=1140&&op<1140&&Tf(),op=t),n-bx>5500&&(Hn(),bx=n)}pt?it.frame(e,n,F.minute,!!ni,Or):fr.paint(n,F.minute,wx,Or)}}At();Oi&&Vn("Yerel kayda eri\u015Filemiyor. Ayarlar\u0131 kontrol et.");window.addEventListener("load",()=>tt("load").classList.add("ready"));setTimeout(()=>tt("load").classList.add("ready"),3500);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./offline.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});requestAnimationFrame(Cx);})();
