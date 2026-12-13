(()=>{var{round:ei,floor:ya,min:kr,max:Dd}=Math,oc=[["Sadakat kul\xFCb\xFC","Her kademede komisyonsuz sat\u0131\u015F pay\u0131 4 puan artar.","Heart"],["Sat\u0131n alma","Her kademede oda ve servis gideri %4 azal\u0131r.","Receipt"],["Otel akademisi","Her kademede g\xFCnl\xFCk hizmet puan\u0131 0,12 artar.","Users"],["B\xF6lge ofisi","Her kademede \u015Fubelerin sabit gideri %5 azal\u0131r.","Building2"]],va=(n,e)=>n.season?.skills[e]||0;function Hn(n){return n.season??(n.season={origin:n.day,skills:[0,0,0,0],stars:0,league:0,history:[],points:[0,0,0,0,0],plan:{},trust:[0,0,0,0,0,0],wins:0,loyal:0,guest:[],results:[],bids:[],delivery:0})}function Fd(n,e){let t=Hn(n);return!oc[e]||t.skills[e]>=3||t.stars<1+t.skills[e]?!1:(t.stars-=1+t.skills[e]++,!0)}var hi=n=>n.day-(n.season?.origin??n.day),Rs=n=>1+ya(hi(n)/28),Sn=n=>1+hi(n)%28,Di=["Koy","Marina","Ege","Akdeniz","D\xFCnya"],Ps=["Dolu odalar","Gelir ustal\u0131\u011F\u0131","Kusursuz hizmet","B\xFCy\xFCk final"],lc=[[55,25,20],[20,60,20],[20,20,60],[33,34,33]],ks=n=>ya((Sn(n)-1)/7);function _a(n,e){let t=[e.occ,ot(e.revpar/(5900*e.m.index),0,1),ot((e.satisfaction-6)/4,0,1)];return ei(pt(t.map((i,r)=>i*lc[ks(n)][r])))}function cc(n){return(n.season?.points||[0,0,0,0,0]).map((e,t)=>({i:t,points:e,name:t===4?"Marea":Zt[t]})).sort((e,t)=>t.points-e.points||t.i-e.i)}function Bd(n,e){let t=Hn(n),i=[],r=o=>{Bt(n,o),i.push(o)};n.work?.due===n.day+1&&r(qe[n.work.id].name+" yar\u0131n teslim edilebilir.");let a=_a(n,e);t.points[4]+=a;for(let o=0;o<4;o++){let c=66+3.8*t.league+2*o+(o===ks(n)?6:0),l=Object.values(n.owners).filter(u=>u===o).length;t.points[o]+=kr(100,ei(c+kr(3,l/3)+16*(yt(n.day,o+830)-.5)))}delete t.plan[n.day];for(let o of n.contracts){if(o.left!==1||o.start>n.day)continue;let c=rr.indexOf(o.agent);if(o.start){let l=e.satisfaction>=o.minRating;t.trust[c]=ot(t.trust[c]+(l?2:-2),0,10),l?(t.delivery++,t.stars++):Tt(n,o.agent+" \xB7 kalite kesintisi",-ei(o.amount*.12)),r(o.agent+" \xB7 "+(l?"Grup s\xF6z\xFCn\xFC tuttun. +1 y\u0131ld\u0131z":"Hizmet hedefi ka\xE7t\u0131. Kesinti "+me(ei(o.amount*.12))))}else t.trust[c]=kr(10,t.trust[c]+1)}let s=$t(n);if(s.stage===2){let o=Ma(n),c=o>=5;c&&(t.stars++,t.loyal++,Tt(n,s.name+" \xB7 etkinlik primi",42e3)),t.guest.some(l=>l>=0)&&(n.rating=ot(n.rating+(c?.12:-.06),4,10),r(s.name+" \xB7 "+(c?s.end+" +42.000 \u20BA ve 1 y\u0131ld\u0131z.":"\u201CBelki bir dahaki sefere.\u201D Puan \u22120,06.")),t.results.unshift({id:s.id,day:n.day,total:o}),t.results.length=kr(16,t.results.length)),t.guest=[]}else t.guest.length<=s.stage&&t.guest.push(-1);if(Am(n,r),Sn(n)===28){let o=cc(n).findIndex(u=>u.i===4)+1,c=[25e4,13e4,65e3,0,0][o-1]*(1+t.league),l=[4,3,2,1,1][o-1];c&&Tt(n,"K\u0131y\u0131 Ligi \xF6d\xFCl\xFC",c),t.stars+=l,t.history.unshift({season:Rs(n),league:t.league,points:t.points[4],rank:o,reward:c}),t.history.length=kr(24,t.history.length),t.league=ot(t.league+(o<=2?1:o===5?-1:0),0,4),r("K\u0131y\u0131 Ligi \xB7 "+o+". s\u0131ra, "+l+" y\u0131ld\u0131z ve "+me(c)+". Yeni lig \xB7 "+Di[t.league]),t.points.fill(0)}for(let o of[...n.owned])n.portfolio[o].until===n.day&&(n.owned.splice(n.owned.indexOf(o),1),delete n.portfolio[o],n.selected===o&&(n.selected=-1),r(qe[o].name+" \xB7 kira bitti, otel sahibine d\xF6nd\xFC."));return{pts:a,news:i}}var Ui=n=>n.owned.filter(e=>!n.portfolio?.[e]?.until);function pi(n){let e=qe[n],t=ei(e.price*.075),i=ei(e.price*.005);return{entry:t,rent:i,buyout:e.price-t}}function Nd(n,e){if(n.work?.id===e||n.over||!qe[e]||n.owned.includes(e)||n.owners[e]!=null)return!1;let{entry:t}=pi(e);return n.cash<t?!1:(n.portfolio??(n.portfolio={}),n.portfolio[e]={...Gt(n,e),open:n.day,paid:t,until:n.day+27},n.owned.push(e),n.selected=e,Tt(n,qe[e].name+" \xB7 kira giri\u015Fi",-t),Bt(n,qe[e].name+" 28 gece kiraland\u0131."),!0)}function Od(n,e){if(!n.portfolio?.[e]?.until||n.over)return!1;let{buyout:t}=pi(e);return n.cash<t?!1:(Tt(n,qe[e].name+" \xB7 tapu",-t),n.portfolio[e].paid+=t,delete n.portfolio[e].until,Bt(n,qe[e].name+" art\u0131k senin."),!0)}var Ud=[["Yelken tak\u0131m\u0131",8,4,4,8.1],["Berlin k\xFClt\xFCr turu",11,5,6,8.5],["Tasar\u0131m bienali",6,3,5,9],["\u0130skandinav y\xFCr\xFCy\xFC\u015F grubu",13,6,7,8.3],["\u0130skele d\xFC\u011F\xFCn\xFC",9,3,4,9.2],["T\u0131p kongresi",12,4,6,8.7],["Gastronomi rotas\u0131",7,5,5,8.6],["K\u0131\u015F kamp\u0131",15,7,7,8]];function ir(n,e=0,t=30){let i=ya(hi(n)/4),r=n.day-hi(n)%4,a=i%6,[s,o,c,l,u]=Ud[i%Ud.length],f=r+l,d=n.season?.trust[a]||0,p=(i+2)%4,g=ei(pt(Array.from({length:c},(E,S)=>Fi(n,f+S).index))*4600/c*.86/50)*50,x=ei(g*(.91+yt(r,990)*.18)/50)*50,m=ei(g*(1+e/100)/50)*50,h=x*(1+(n.rating-8.5)*.04+.012*d-(t-30)*.0016),A=o*c*m;return{key:i,title:s,q:o,n:c,start:f,agent:rr[a],k:a,trust:d,minRating:u,anchor:g,rival:p,competitor:x,net:m,amount:A,advance:ya(m*o*t/100)*c,won:m<=h,days:4-hi(n)%4,available:gi(n,c,f),result:n.season?.bids.find(E=>E.key===i)}}function zd(n,e,t){if(n.over||![-15,-10,-5,0,5,10,15].includes(e)||![0,30,60].includes(t))return!1;let i=ir(n,e,t);if(i.result||i.available<i.q)return!1;let r=Hn(n),{key:a,net:s,competitor:o,won:c,rival:l,agent:u,n:f,q:d,amount:p,advance:g,start:x,minRating:m,title:h}=i;return r.bids.unshift({key:a,net:s,competitor:o,won:c,rival:l,title:h,day:n.day}),r.bids.length=kr(16,r.bids.length),c&&(r.wins++,n.signed++,n.contracts.push({agent:u,q:d,n:f,net:s,advance:g,amount:p,left:f,start:x,minRating:m}),g&&Tt(n,h+" \xB7 \xF6n \xF6deme",g)),Bt(n,h+" ihalesini "+(c?"Marea":Zt[l])+" kazand\u0131."),!0}function Hd(n,e,t){if(n.over||!Number.isInteger(e)||e<n.day||e>=n.day+14||![-20,-10,0,10,20,30].includes(t))return!1;let i=Hn(n);return t===0?delete i.plan[e]:i.plan[e]=t,!0}var mi=(n,e)=>n.season?.plan[e]||0,Vd=(n,e,t)=>t.map(i=>ei(i*(100+mi(n,e))/100)),Lr=[["Defne & Can","Kay\u0131p kaset","\u201CGelecek y\u0131l ayn\u0131 masada bulu\u015Fal\u0131m.\u201D",[1,"Babamla \xE7ekilmi\u015F son tatil videomuz bu kasette. D\xFC\u011F\xFCn provas\u0131nda oynatabilir miyiz?","Eski kameray\u0131 tamire yolla",-6800,2,"Foto\u011Fraflarla slayt haz\u0131rla",-900,1],[8,"Tamirci g\xF6r\xFCnt\xFCy\xFC kurtard\u0131 ama ses bozuk. Babam\u0131n sesini duymay\u0131 \xE7ok isterdim.","Foto\u011Fraflardan birinde babam ud \xE7al\u0131yor. Bir m\xFCzisyen bulabilir miyiz?","Ses st\xFCdyosunu ara",-8900,2,"Oteldeki piyanisti \xE7a\u011F\u0131r",-2100,1],[5,"\u0130skeledeki son dans\u0131 yaln\u0131z yapabilir miyiz?","\u0130skeleye iki sandalye koy",-700,2,"D\xFC\u011F\xFCn \xE7ekimini markaya sat",18500,-1]],["Cem Arda","R\xFCzg\xE2r\u0131 beklerken","\u201CEkibin gelecek kamp\u0131n\u0131 buraya ta\u015F\u0131yorum.\u201D",[5,"Yar\u0131\u015Fa \xFC\xE7 g\xFCn kald\u0131. Yedek yelken g\xFCmr\xFCkte. Bize kimin yard\u0131m edebilece\u011Fini biliyor musun?","Marinadan yelken kirala",-9600,2,"Deniz kul\xFCb\xFCne mesaj b\u0131rak",0,1],[3,"Yelken haz\u0131r. Yar\u0131n ilk \u0131\u015F\u0131kta denize \xE7\u0131kaca\u011F\u0131z, \u015Fef o saatte burada olur mu?","Kul\xFCp bir tekne bulmu\u015F ama kaptan sabah alt\u0131da kalk\u0131yor. Kahvalt\u0131 ne olacak?","Sandvi\xE7leri gece haz\u0131rla",-1800,2,"B\xFCfeyi a\xE7mak i\xE7in mesai yaz",-6200,1],[7,"D\xFCmeni tutan arkada\u015F\u0131m\u0131z\u0131n omzu yoruldu. Bug\xFCn bir saat bo\u015Flu\u011Funuz var m\u0131?","Masaj\u0131 ikram et",-2600,2,"Ekibe paket sat",8500,0]],["Selin Koral","Mavi saat","\u201CKapa\u011Fa sizin oteli koyuyoruz.\u201D",[12,"Derginin son say\u0131s\u0131na g\xFCn do\u011Fumunu \xE7ekiyorum. Balkondaki mobilyalar\u0131 kald\u0131rabilir miyiz?","Dekor ekibi \xE7a\u011F\u0131r",-4200,2,"Di\u011Fer balkonu g\xF6ster",0,1],[4,"A\xE7\u0131 g\xFCzel ama camda beyaz nevresim yans\u0131yor.","Di\u011Fer balkon yan cephede. Odan\u0131n i\xE7inden deneyebilir miyiz?","Koyu fon kur",-2400,2,"D\xFCzenleme hizmeti sat",6300,0],[2,"Son karede suyun hi\xE7 k\u0131p\u0131rdamamas\u0131 gerek. Havuzun a\xE7\u0131l\u0131\u015F\u0131n\u0131 bekleyeyim mi?","\u015Eafakta kap\u0131y\u0131 a\xE7",-1100,2,"Havuzu \xF6\u011Flene kadar kirala",19e3,1]],["Ege Aksoy","K\u0131rk y\u0131ll\u0131k tarif","\u201C\u015Eefinizle ortak bir men\xFC \xE7\u0131kar\u0131yoruz.\u201D",[3,"Anneannem bu koyda kabak \xE7i\xE7e\u011Fi toplard\u0131. O tad\u0131 ar\u0131yorum.","Sabah pazar\u0131na ara\xE7 yolla",-3100,2,"Tad\u0131m men\xFCs\xFCn\xFC \xF6ner",5400,0],[8,"Pazarc\u0131 aile tarifinin eski bir dergide oldu\u011Funu s\xF6yledi.","Men\xFCdeki dolma \xE7ok farkl\u0131. Eski bir tarif kitab\u0131 var m\u0131?","Yerel ar\u015Fivleri tara",-4300,2,"\u015Eefin defterini getir",0,1],[3,"Bunu herkes tats\u0131n istiyorum. Bu ak\u015Fam bir masa kurabilir miyiz?","Kom\u015Fular\u0131 davet et",-7600,2,"Biletli at\xF6lye a\xE7",12e3,1]],["Duru Tan","Sessiz kat","\u201CRoman\u0131n son sat\u0131r\u0131nda bu koy var.\u201D",[8,"Edit\xF6re \xFC\xE7 g\xFCn sonra teslimim var. Sadece sessiz bir masa istiyorum.","Salonda k\xF6\u015Fe ay\u0131r",-800,2,"\xD6zel ofis kirala",3800,1],[11,"Salondaki masada bitirdim. Yaz\u0131c\u0131 m\xFCrekkebi bitti.","Ofisin interneti kesildi. Metni k\xE2\u011F\u0131da basabilir miyiz?","K\u0131rtasiyeye kurye g\xF6nder",-1900,2,"Yar\u0131n sabaha s\u0131ra ver",0,0],[12,"Final konusunda karars\u0131z\u0131m. \u0130lk okurum olur musun?","Vardiya sonras\u0131 oku",-3e3,2,"Edit\xF6rle g\xF6r\xFC\u015Fme sat",9800,0]],["Nil & Ada","\u0130lk kula\xE7","\u201CYazlar\u0131 art\u0131k buraday\u0131z.\u201D",[2,"K\u0131z\u0131m suya al\u0131\u015Fmaya \xE7al\u0131\u015F\u0131yor. Kalabal\u0131kta \xE7ok \xE7ekiniyor.","Havuz a\xE7\u0131lmadan ders ayarla",-3200,2,"Grup kursu \xF6ner",2600,0],[5,"Art\u0131k denizi de g\xF6rmek istiyor. Koyda bal\u0131k var m\u0131?","Kalabal\u0131\u011F\u0131 sevmedi. \u0130skeleden denizi seyredebilir miyiz?","Cam tabanl\u0131 tekne ayarla",-8200,2,"D\xFCrb\xFCn getir",-400,1],[4,"Bug\xFCn\xFC unutmamak i\xE7in odada k\xFC\xE7\xFCk bir s\xFCrpriz haz\u0131rlayabilir miyiz?","\u0130lk kula\xE7 madalyas\u0131 yapt\u0131r",-1200,2,"Hat\u0131ra alb\xFCm\xFC sat",4100,1]],["Mert Ekin","Son vapur","\u201CTurnenin kapan\u0131\u015F konseri sizin.\u201D",[1,"\xC7ellom vapurda kalm\u0131\u015F. Yar\u0131n \xF6zel bir prova yapmam gerekiyor.","Kaptana ula\u015F",-500,2,"Kiral\u0131k enstr\xFCman \xF6ner",5100,0],[13,"Kaptan buldu. \xC7ello bu gece limana inecek.","Kiral\u0131k \xE7ello yar\u0131n gelecek, hi\xE7 zaman\u0131m kalmayacak.","\xD6zel prova salonu a\xE7",-3900,2,"Salona sabah rezervasyonu yap",0,1],[5,"Kaptana te\u015Fekk\xFCr etmek i\xE7in iskelede \xE7almak istiyorum.","K\xFC\xE7\xFCk bir dinleti kur",-5600,2,"Sponsorlu sahne teklif et",17400,0]],["Lara Deniz","Mercan defteri","\u201CK\u0131y\u0131 izleme istasyonumuz burada olacak.\u201D",[5,"Koydaki deniz \xE7ay\u0131rlar\u0131n\u0131 harital\u0131yorum. K\u0131y\u0131ya zarar vermeden nas\u0131l a\xE7\u0131l\u0131r\u0131z?","Kano ver",-700,2,"B\xFCy\xFCk tekne kirala",8700,0],[9,"K\xFCrek \xE7ekmek beni yordu. Biraz dinlenebilir miyim?","Dalgalar y\xFCz\xFCnden \xE7al\u0131\u015Famad\u0131m. Sessiz bir yer var m\u0131?","Sessiz seans ay\u0131r",-2400,2,"Bekleme salonunu g\xF6ster",0,1],[8,"Yerel \xE7ocuklara su alt\u0131 foto\u011Fraflar\u0131mla bir sunum yapmak istiyorum.","Mahalle okuluna servis g\xF6nder",-7200,2,"\xDCcretli sergi a\xE7",11400,1]]];function $t(n){let e=ya(hi(n)/3)%Lr.length,t=hi(n)%3,[i,r,a,...s]=Lr[e],o=n.season?.guest||[],[c,l,...u]=s[t];if(t===1){let f=u.shift();l=o[0]>=0&&o[0]%2===0?l:f}return{id:e,name:i,title:r,end:a,stage:t,spot:c,text:l,done:o.length>t,choices:[u.slice(0,3),u.slice(3)]}}function Ma(n){return pt((n.season?.guest||[]).map((e,t)=>e<0?0:Lr[$t(n).id][3+t].at(e%2?-1:-4)+(e>=2?1:0)))}function Ls(n,e,t=-1){let i=$t(n);if(n.over||i.done||![0,1].includes(e))return!1;let[r,a]=i.choices[e];return a<0&&n.cash+a<0?!1:(Hn(n).guest.push(e+(t===i.spot&&Pt(n)===-1?2:0)),Tt(n,i.name+" \xB7 "+r,a),Bt(n,i.title+" \xB7 "+r),!0)}function Gd(n){let e=n.season,t=(a,s,o)=>Number.isInteger(a)&&a>=s&&a<=o,i=(a,s,o)=>Array.isArray(a)&&a.length<=s&&a.every(o),r=(a,s,o,c)=>i(a,s,l=>t(l,o,c))&&a.length===s;return!n.owned.every(a=>{let s=n.portfolio?.[a];return s?.until===void 0||t(s.until,n.day,n.day+27)&&s.until===s.open+27})||!n.contracts.every(a=>a.start===void 0||t(a.start,1,n.day+7)&&t(a.amount,1,1e9)&&a.amount===a.q*a.net*a.n&&t(a.n,1,7)&&a.left===a.n-Dd(0,n.day-a.start)&&a.minRating>=8&&a.minRating<=10&&Number.isFinite(a.minRating))?!1:e===void 0?!0:e?.licenses!==void 0&&(!e.licenses||typeof e.licenses!="object"||Array.isArray(e.licenses)||!Object.entries(e.licenses).every(([a,s])=>["0","1","2"].includes(a)&&s&&t(s.begin,Dd(1,n.day-27),n.day)&&t(s.ok,0,(n.day-s.begin)%7)))?!1:!!e&&t(e.origin,1,n.day)&&r(e.skills,4,0,3)&&r(e.trust,6,0,10)&&r(e.points,5,0,2800)&&t(e.league,0,4)&&[e.stars,e.wins,e.delivery,e.loyal].every(a=>t(a,0,1e7))&&i(e.guest,3,a=>t(a,-1,3))&&[hi(n)%3,hi(n)%3+1].includes(e.guest.length)&&e.plan&&typeof e.plan=="object"&&!Array.isArray(e.plan)&&Object.entries(e.plan).every(([a,s])=>t(+a,n.day,n.day+13)&&[-20,-10,10,20,30].includes(s))&&i(e.history,24,a=>a&&t(a.league,0,4)&&t(a.rank,1,5)&&[a.season,a.points,a.reward].every(Number.isFinite))&&i(e.bids,16,a=>a&&Number.isInteger(a.key)&&t(a.rival,0,3)&&typeof a.title=="string"&&[a.net,a.competitor,a.day].every(Number.isFinite)&&typeof a.won=="boolean")&&i(e.results,16,a=>a&&t(a.id,0,Lr.length-1)&&t(a.day,1,n.day)&&t(a.total,-3,9))}var Ii=[["Sak\u0131z","Limandaki han","Klasik",2,8.5,0,32e4,26e3],["Kotor","K\xF6rfez oteli","Koleksiyon",4,8.9,1,74e4,59e3],["Taormina","Kayal\u0131k saray","\u0130mza",7,9.2,2,136e4,114e3]];function Is(n){let e=Ui(n);return(n.rating+pt(e.map(t=>Gt(n,t).rating)))/(e.length+1)}function fc(n,e){let t=Ii[e];return!!t&&Ui(n).length>=t[3]&&Is(n)>=t[4]&&(n.season?.league||0)>=t[5]}function Wd(n,e){if(n.over||!fc(n,e)||n.season?.licenses?.[e]||n.cash<Ii[e][6])return!1;let t=Hn(n);return t.licenses??(t.licenses={}),t.licenses[e]={begin:n.day,ok:0},Tt(n,Ii[e][0]+" \xB7 marka kurulumu",-Ii[e][6]),Bt(n,Ii[e][0]+" ile 28 g\xFCnl\xFCk isim hakk\u0131 s\xF6zle\u015Fmesi."),!0}function Am(n,e){let t=Hn(n);for(let i of Object.keys(t.licenses||{})){let r=Ii[i],a=t.licenses[i],s=n.day-a.begin+1;if(Is(n)>=r[4]&&a.ok++,s%7===0){let o=a.ok>=5,c=o?7*r[7]:0;o?Tt(n,r[0]+" \xB7 isim hakk\u0131",c):n.rating=ot(n.rating-.12,4,10),e(r[0]+" denetimi \xB7 "+a.ok+"/7 g\xFCn. "+(o?"\u0130sim hakk\u0131 +"+me(c):"\xD6deme yok, ana otel puan\u0131 \u22120,12.")+(s===28?" S\xF6zle\u015Fme bitti.":"")),a.ok=0,s===28&&delete t.licenses[i]}}}var ot=(n,e,t)=>Math.min(t,Math.max(e,n)),pt=n=>n.reduce((e,t)=>e+t,0),kt=Math.round,me=n=>kt(n).toLocaleString("tr-TR")+" \u20BA",At=n=>"%"+kt(n*100),_t=(n,e=1)=>n.toFixed(e).replace(".",","),ar=n=>new Date(Date.UTC(2027,5,n)),mt=(n,e={day:"numeric",month:"long"})=>ar(n).toLocaleDateString("tr-TR",{...e,timeZone:"UTC"});function yt(n,e=0){let t=Math.imul(2654435761,n+1)^Math.imul(1597334677,e+9);return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}var Xd=["Bah\xE7e Deluxe","Deniz Deluxe","Panorama S\xFCit"],lr=[4600,6800,10200],uc=["\xD6n b\xFCro","Kat hizmetleri","Mutfak & servis","Teknik servis"],dc=[1580,1360,1650,1850],sr=[["Sahil kanad\u0131","BedDouble",142e4,"Her katta 6 bah\xE7e, 3 deniz odas\u0131 ve 1 s\xFCit a\xE7ar.",3],["Ala\xE7at\u0131 mutfa\u011F\u0131","Utensils",335e3,"Konaklayan oda ba\u015F\u0131na 320 \u20BA ek sat\u0131\u015F ve daha y\xFCksek talep.",3],["Cabana kul\xFCb\xFC","Umbrella",48e4,"Havuzda \xF6zel alan a\xE7ar. G\xFCne\u015Fli g\xFCnlerde oda ba\u015F\u0131na 420 \u20BA ek sat\u0131\u015F.",3],["Ta\u015F spa","Waves",65e4,"Oda ba\u015F\u0131na 380 \u20BA ek sat\u0131\u015F, k\u0131\u015F aylar\u0131nda daha g\xFC\xE7l\xFC talep.",3],["Tasar\u0131m s\xFCitler","Gem",715e3,"T\xFCm oda s\u0131n\u0131flar\u0131n\u0131n piyasa de\u011Ferini %6 art\u0131r\u0131r.",4],["G\xFCne\u015F panelleri","Sun",49e4,"G\xFCnl\xFCk sabit giderleri %16 d\xFC\u015F\xFCr\xFCr.",3],["Do\u011Frudan sat\u0131\u015F","Globe",375e3,"Her a\u015Famada sat\u0131\u015Flar\u0131n 10 puan\u0131n\u0131 komisyonsuz kanala ta\u015F\u0131r.",4]],hc=(n,e)=>kt(sr[e][2]*1.65**n.level[e]/1e3)*1e3,pc=n=>[22+6*n.level[0],10+3*n.level[0],4+n.level[0]],Bs=n=>pt(pc(n)),rr=["Poyraz Travel","Nereid Holidays","Lale Turizm","Opal Reisen","Maris Events","Atlas Escapes"],Zt=["Luna Collection","Riva Hotels","Vento Group","Solis Resorts"],Em=["G\xF6cek","Dat\xE7a","Ala\xE7at\u0131","Ka\u015F","Fethiye","\xC7e\u015Fme","Bodrum","Marmaris","Ayval\u0131k","Antalya"],qe=Array.from({length:40},(n,e)=>{let t=Math.floor(e/10),i=18+t*42+Math.floor(yt(e,23)*20);return{id:e,rooms:i,name:Em[e%10]+" "+["Maison","Marina","Palace","Grand"][t],price:kt(i*(123e3+t*31e3+yt(e,25)*46e3)/1e4)*1e4}}),qd=[["\u0130skelede bir ak\u015Fam","Bir tekne kaptan\u0131, 24 konu\u011Funa g\xFCn bat\u0131m\u0131 sofras\u0131 ay\u0131rmak istiyor. \u015Eefin ekibi ek mesai yapacak.","\xD6zel men\xFC haz\u0131rla",18500,.06,-5,"Sadece i\xE7ecek sun",6200,.01,0,"Utensils"],["S\xFCitte klima ar\u0131zas\u0131","Balay\u0131 \xE7ifti geceyi s\u0131cakta ge\xE7irmi\u015F. \xC7\u0131k\u0131\u015F \xF6ncesi telafi bekliyorlar.","Tekne turu hediye et",-9600,.09,0,"\xD6z\xFCr notu b\u0131rak",0,-.1,0,"Wrench"],["Sezonun ilk d\xFC\u011F\xFCn\xFC","Bir \xE7ift, iskelede d\xFC\u011F\xFCn provas\u0131 talep ediyor. Sessizlik isteyen m\xFCdavimler de otelde.","\u0130skeleyi kapat",34e3,-.09,-4,"Sakin bir kokteyl d\xFCzenle",8700,.035,-2,"Heart"],["Erken var\u0131\u015F","Sabah u\xE7a\u011F\u0131yla gelen bir grup odalar\u0131n\u0131 bekliyor. Havuz hen\xFCz a\xE7\u0131lmad\u0131.","Ekibe mesai yaz",-5200,.075,3,"Normal saati beklet",0,-.07,0,"Clock"],["Usta \u015Fefin daveti","Yerel \xFCreticilerin kat\u0131laca\u011F\u0131 bir tad\u0131m gecesi i\xE7in karar vermen gerekiyor.","Teras\u0131 a\xE7",12100,.04,-5,"Ekibe izin ver",-2500,0,9,"Utensils"],["\u0130skelede bak\u0131m","Ah\u015Fap iskeledeki y\u0131pranmay\u0131 teknik ekip bildirdi.","Bug\xFCn onar",-11e3,.04,-1,"\u0130skeleyi kapat",-1200,-.09,2,"Anchor"],["Son dakika \xE7ekimi","Bir moda markas\u0131 havuz ba\u015F\u0131nda \xFC\xE7 saatlik \xE7ekim yapmak istiyor.","\xC7ekime izin ver",25500,-.08,-3,"Havuzu a\xE7\u0131k tut",0,.025,0,"Camera"],["Y\u0131ld\xF6n\xFCm\xFC s\xFCrprizi","Be\u015Finci kez gelen misafirlerimiz bu ak\u015Fam evlilik y\u0131ld\xF6n\xFCm\xFCn\xFC kutluyor.","Odalar\u0131na \xE7i\xE7ek yolla",-3300,.065,1,"Kart imzala",-250,.01,0,"Gift"],["Tedarik s\u0131k\u0131nt\u0131s\u0131","Kahvalt\u0131da kulland\u0131\u011F\u0131m\u0131z mandalina re\xE7eli t\xFCkeniyor. K\xF6y kooperatifinde stok var.","Yerel \xFCr\xFCn al",-5800,.07,3,"Men\xFCy\xFC daralt",3100,-.055,0,"Coffee"],["Servis plan\u0131","Ge\xE7 u\xE7u\u015Fu olan konuklar\u0131m\u0131z otelden ayr\u0131lmadan \xF6nce dinlenmek istiyor.","Lobide ikram yap",-2100,.045,-1,"\xDCcretli transfer sat",6700,-.02,1,"ConciergeBell"],["Marinada yar\u0131\u015F","Yelkenciler sabah 05.00\u2019te kahvalt\u0131 talep ediyor.","\xD6zel b\xFCfe a\xE7",16e3,.045,-7,"Paket haz\u0131rla",2400,.005,0,"Sailboat"],["Gece vardiyas\u0131","Gece m\xFCd\xFCr\xFC yo\u011Fun vardiya sonras\u0131 iki \xE7al\u0131\u015Fan\u0131n\u0131n dinlenmesini istiyor.","Takviye personel \xE7a\u011F\u0131r",-7400,.025,11,"Ekibi vardiyada tut",0,-.025,-5,"Users"],["Zeytin hasad\u0131","Bir \xFCretici, bah\xE7esinde misafirlerimize \xF6zel hasat gezisi teklif etti.","Tur d\xFCzenle",12400,.025,-4,"Personel gezisi yap",-4800,0,12,"Leaf"],["Misafir yorumu","\xC7ocu\u011Funun kaybolan oyunca\u011F\u0131 i\xE7in bir aile resepsiyondan yard\u0131m bekliyor.","Yeni oyuncak al",-1700,.06,1,"Arama kayd\u0131 a\xE7",0,-.01,0,"MessageCircle"],["K\u0131y\u0131 temizli\u011Fi","Yak\u0131ndaki koyun temizli\u011Fi i\xE7in g\xF6n\xFCll\xFC ekip toplan\u0131yor.","Ula\u015F\u0131m\u0131 \xFCstlen",-6500,.075,6,"Sadece su g\xF6nder",-900,.01,1,"Waves"],["Terasta konser","Akustik m\xFCzik grubu bir gecelik sahne teklif ediyor.","Biletli etkinlik yap",19800,-.055,-3,"Dinleti d\xFCzenle",-4500,.055,2,"Music"]],wa=n=>qd[n===1?0:Math.floor(yt(n,51)*qd.length)],ba=[["\u0130lk misafirler","Lobide bug\xFCn\xFCn karar\u0131n\u0131 ver.",n=>+!!n.decision,1,12e3],["Masada ilk imza","Bir acente veya grup kontrat\u0131 imzala.",n=>n.signed,1,35e3],["S\xF6z\xFCn\xFC tut","K\xE2rl\u0131 bir g\xFCn kapat.",n=>n.green,1,25e3],["\u0130z b\u0131rak","\u0130lk kal\u0131c\u0131 yat\u0131r\u0131m\u0131 tamamla.",n=>pt(n.level),1,55e3],["Dolu dolu","En az %85 dolulukla \xFC\xE7 g\xFCn kapat.",n=>n.full,3,7e4],["Ev sahibi","On g\xFCn boyunca k\xE2r et.",n=>n.green,10,12e4],["M\xFCdavimler","Bir g\xFCn\xFC 9,0 ve \xFCzeri puanla kapat.",n=>n.best*10,90,15e4],["Yeni kanat","Otelini 46 odaya \xE7\u0131kar.",Bs,46,2e5],["\u0130lk \u015Fube","\u0130kinci tesisi sat\u0131n al.",n=>Ui(n).length,1,25e4],["Ad\u0131n\u0131 duyur","Otuz g\xFCn k\xE2r et.",n=>n.green,30,38e4],["Ege zinciri","Ana otelinle birlikte 4 tesise ula\u015F.",n=>n.owned.length+1,4,5e5],["K\u0131y\u0131lar\u0131n sahibi","10 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,10,1e6],["Marea miras\u0131","20 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,20,25e5],["T\xFCm k\u0131y\u0131","K\u0131rk tesisi de portf\xF6y\xFCne kat.",n=>Ui(n).length,40,5e6]];function Ta(n){if(n.goal<ba.length)return ba[n.goal];let e=(n.goal-ba.length+1)*365;return["Bir y\u0131l daha","\u0130\u015Fletmeni "+e+" g\xFCn a\xE7\u0131k tut.",t=>t.day-1,e,1e6]}function xi(){return{v:1,day:1,minute:540,cash:125e4,rates:lr.slice(),staff:[3,5,5,2],level:sr.map(()=>0),rating:8.6,condition:94,morale:84,training:0,decision:0,boost:0,contracts:[],closed:[],talk:{},signed:0,goal:0,best:0,full:0,green:0,history:[],notes:[],owned:[],owners:{},debt:0,term:0,service:1,menu:1,pool:1,ledger:[],auto:!1,maintenance:!1,seen:0,over:!1,total:0,yearProfit:0}}function Tt(n,e,t){n.cash+=t,n.ledger.push([e,t])}function Bt(n,e){n.notes.unshift([n.day,e]),n.notes.length=Math.min(40,n.notes.length)}function Aa(n){let e=[];for(;;){let[t,,i,r,a]=Ta(n);if(i(n)+1e-8<r)break;n.goal++,Tt(n,t,a),e.push(t+" \xB7 +"+me(a)),Bt(n,e.at(-1))}return e}function Fi(n,e=n.day){let t=ar(e).getUTCMonth(),i=[5,6].includes(ar(e).getUTCDay()),r=e!==1&&yt(e,34)<[.38,.35,.24,.18,.13,.05,.01,.025,.08,.16,.29,.42][t],a=[14,15,18,22,25,29,33,34,29,24,19,15][t]+Math.floor(yt(e,98)*5)-2-(r?3:0),s=e%27>=23?"Yelken haftas\u0131":e%19===8?"Gastronomi festivali":e%39===16?"Marina konseri":"",o=[.49,.5,.58,.7,.84,1,1.13,1.16,.99,.78,.6,.56][t],c=o+(i?.105:0)+(s?.21:0)-(r?.08:0)+(e===1?0:(yt(e,13)-.5)*.13),l=.53+o*.47+(i?.09:0)+(s?.15:0)+(yt(e,16)-.5)*.06,u=Zt.map((f,d)=>kt(4600*(l+(d-1.5)*.058+(yt(e,54+d)-.5)*.085)/50)*50);return{rain:r,temperature:a,fest:s,demand:c,competitors:u,index:pt(u)/4/4600,weekend:i,season:o}}var or=(n,e=n.day)=>lr.map(t=>kt(t*Fi(n,e).index*(1+n.level[4]*.06+(n.rating-8.5)*.03)/50)*50);function Ea(n){return[0,1,2].map(e=>{let t=n.day,i=e+32,r=kt(yt(t,i)*3)+[4,6,8][e],a=[7,14,3][e],s=[.16,.2,.06][e],o=kt(4600*Fi(n).index*(1+n.level[4]*.06)*(1+.05*yt(t,i+3))/50)*50,c=[.1,.14,0][e],l=[.3,.6,.15][e],u=n.talk[e]||0,f=kt(o*(1-c)*(1-s)*(1+u*.05));return{i:e,agent:rr[(t-1+e*2)%6],q:r,n:a,rack:o,eb:c,av:l,commission:s,counter:u,net:f,amount:r*f*a,advance:Math.floor(f*r*l)*a,limit:1+Math.floor(yt(t,i+10)*3)}})}var Ns=(n,e,t)=>t>=Math.max(n.day,e.start||0)&&t<Math.max(n.day,e.start||0)+e.left;function gi(n,e=14,t=n.day){let i=0;for(let r=t;r<t+e;r++)i=Math.max(i,pt(n.contracts.filter(a=>Ns(n,a,r)).map(a=>a.q)));return pc(n)[0]-i}function Yd(n,e){let t=Ea(n)[e];return!t||gi(n,t.n)<t.q||n.closed.includes(e)?!1:(n.contracts.push({...t,left:t.n}),n.signed++,n.closed.push(e),Tt(n,t.agent+" avans\u0131",t.advance),Bt(n,t.agent+" ile "+t.q+" oda, "+t.n+" gece garantili sat\u0131\u015F."),!0)}function Kd(n,e){let t=Ea(n)[e];return!t||n.closed.includes(e)?!1:t.counter>=t.limit?(n.closed.push(e),!1):(n.talk[e]=t.counter+1,!0)}function Os(n,e){if(n.decision||![1,2].includes(e))return;let t=wa(n.day),i=e===1?2:6;n.decision=e,Tt(n,t[i],t[i+1]),n.rating=ot(n.rating+t[i+2],4,10),n.morale=ot(n.morale+t[i+3],15,100),Bt(n,t[0]+" \xB7 "+t[i])}var Us=15e5,zs=28e3,Hs=(n,e)=>kt(qe[e].price*(n.owners[e]!==void 0?1.35:1)),$d=[["Koyda g\xFCn bat\u0131m\u0131","Yelken turu","Sailboat"],["Badem bah\xE7esi","Bah\xE7ede tad\u0131m","Leaf"],["R\xFCzg\xE2r kul\xFCb\xFC","S\xF6rf dersi","Waves"],["Sualt\u0131 ke\u015Ffi","Dal\u0131\u015F turu","Anchor"],["\xD6l\xFCdeniz rotas\u0131","Lag\xFCn turu","Sun"],["Plaj kul\xFCb\xFC","Cabana servisi","PalmTree"],["Marina geceleri","Teras konseri","Music"],["\xC7am orman\u0131","Orman y\xFCr\xFCy\xFC\u015F\xFC","Leaf"],["Zeytin hasad\u0131","Zeytinya\u011F\u0131 tad\u0131m\u0131","Utensils"],["Toros rotas\u0131","Kanyon gezisi","Compass"]],Vs=["Butik otel","Yat oteli","Saray oteli","B\xFCy\xFCk resort"],mc=[["Tasar\u0131m odalar","Piyasa fiyat\u0131n\u0131 her seviyede %7 y\xFCkseltir.","Armchair"],["\xD6zel cabana","Her dolu oda i\xE7in 240 \u20BA net ek sat\u0131\u015F sa\u011Flar.","PalmTree"],["G\xFCne\u015F enerjisi","Sabit gideri her seviyede %12 d\xFC\u015F\xFCr\xFCr.","Sun"]],yi=n=>Math.floor(n/10),Pt=n=>n.owned.includes(n.selected)?n.selected:-1,Gt=(n,e)=>n.portfolio?.[e]||{rate:0,service:1,projects:[0,0,0],rating:8.2+yt(e,50)*.63,open:0,experience:!1,nights:0,earned:0,paid:0};function fn(n,e,t=n.day,i=Fi(n,t)){let r=qe[e],a=Gt(n,e),s=yi(e),o=e%10,{rooms:c}=r,{projects:l,service:u,rating:f}=a,d=i,p=d.demand+(yt(t,236+o)-.5)*.135+(o===9&&d.season<.8?.19:0),g=50*kt((4050+s*680+o*48)*d.index*(1+.07*l[0]+.028*(f-8.5))/50),x=a.rate||g,m=(p*.815+.052*(f-8.4)+.014*(n.rating-8)+.034*(u-1))*Math.exp(-1.63*(x/g-1)),h=ot(kt(c*m),0,c),A=h/c,E=h*x,S=h*(l[1]*240+[190,410,735][u]),b=kt(h*(a.experience?(d.rain?.11:.35)+yt(e,t+152)*.26:0)),P=b*(820+30*o),L=kt(c*(920+s*115)*(1-.12*l[2])*(1-.05*va(n,3)))+(a.experience?200*kt(c*.7):0),T=a.until?pi(e).rent:0,y=T+kt(E*.137)+L+h*(1240+s*145+[0,395,886][u]),_=E+S+P-y,I=ot(8.55+.56*(u-1)+l[0]*.13+l[1]*.08+(a.experience?.21:0)-Math.max(0,x/g-1)*2.3-Math.max(0,A-.93)*2.2,4,10);return{id:e,rooms:c,guide:g,rate:x,sold:h,occ:A,profit:_,roomRevenue:E,extra:S,tours:P,rent:T,costs:y,guests:b,target:I,rating:f,m:d}}function Cm(n,e,t=n.day){return pt(n.owned.map(i=>n.portfolio?.[i]?.until<t?0:fn(n,i,t,e).profit))}function gc(n,e,t){let i=Gt(n,e);return 1e3*kt(qe[e].rooms*[19,12,15][t]*(1+i.projects[t]*.7))}function Zd(n,e,t,i){if(!n.owned.includes(e)||n.over)return"\xD6nce tesisi devral.";let r=Gt(n,e);if(t==="service"&&[0,1,2].includes(i))r.service=i;else if(t==="experience")r.experience=!r.experience;else if(t==="auto")r.rate=0;else if(t==="price"&&[-1,1].includes(i))r.rate=ot(fn(n,e).rate+i*250,1500,21500);else if(t==="project"&&[0,1,2].includes(i)){if(r.projects[i]>=3)return"Bu yat\u0131r\u0131m tamamland\u0131.";let a=gc(n,e,i);if(n.cash<a)return"Ortak kasada yeterli para yok.";let s=qe[e].name+" \xB7 "+mc[i][0];Tt(n,s,-a),Bt(n,s),r.projects[i]++,r.paid+=a}else return"Ge\xE7ersiz se\xE7im.";return n.portfolio??(n.portfolio={}),n.portfolio[e]=r,""}function Rm(n,e){if(n.owned.length){n.portfolio??(n.portfolio={});for(let t of n.owned){let i=Gt(n,t),r=fn(n,t,n.day,e);i.earned+=r.profit,i.nights++,i.rating=ot(i.rating+(r.target-i.rating)*.19,4,10),n.portfolio[t]=i}}}function Pm(n){return n.selected!==void 0&&n.selected!==-1&&!n.owned.includes(n.selected)?!1:n.portfolio?Array.isArray(n.portfolio)||typeof n.portfolio!="object"?!1:Object.entries(n.portfolio).every(([e,t])=>String(+e)===e&&n.owned.includes(Number(e))&&t&&typeof t=="object"&&Number.isInteger(t.rate)&&(t.rate===0||t.rate>=1500&&t.rate<=21500)&&[0,1,2].includes(t.service)&&Array.isArray(t.projects)&&t.projects.length===3&&t.projects.every(i=>Number.isInteger(i)&&i>=0&&i<=3)&&typeof t.experience=="boolean"&&[t.rating,t.nights,t.paid,t.earned,t.open].every(Number.isFinite)&&t.rating>=4&&t.rating<=10):n.portfolio===void 0}function km(n,e){let t=[Math.ceil(e/12),Math.ceil(e/6),Math.ceil(e*(n.menu===2?.205:.166)),Math.ceil(Bs(n)/22)],i=t.map((r,a)=>ot(n.staff[a]/Math.max(1,r),0,1.12));return{need:t,coverage:i,eff:pt(i)/4}}function un(n,e=n.day){let t=Fi(n,e),i=pc(n),r=Bs(n),a=n.contracts.filter(U=>Ns(n,U,e)),s=pt(a.map(U=>U.q)),o=pt(a.map(U=>U.net*U.q)),c=pt(a.map(U=>U.advance/U.n)),l=Vd(n,e,n.auto&&e>n.day?or(n,e):n.rates),u=or(n,e),f=i.map((U,Y)=>{let $=.78*t.demand+(n.rating-8.6)*.055+(n.condition-90)*.0025+(n.service-1)*.034+Math.max(0,n.boost-(e-n.day))*.025+n.level[1]*.013+n.level[3]*(t.season<.86?.052:.009)+(n.pool?0:-.042),V=l[Y]/u[Y],se=$*Math.exp(-1.72*(V-1))*(.97+yt(e,9+Y)*.07);return ot(kt(U*se),0,U-(Y?0:s))}),d=pt(f)+s,p=d/r,g=pt(f.map((U,Y)=>U*l[Y])),x=g+o,m=ot(.32+va(n,0)*.04+Math.min(.12,(n.season?.loyal||0)*.01)+.1*n.level[6]+(n.rating-8.5)*.035+(n.boost>e-n.day?.17:0),0,.94),h=kt(g*(1-m)*.18),A=d*([400,820,1420][n.menu]+320*n.level[1]+(n.pool?(t.rain?80:420)*n.level[2]+175:0)+380*n.level[3]),E=kt((1-.04*va(n,1))*d*([590,780,1020][n.service]+[230,450,850][n.menu]+n.level[1]*125+n.level[3]*125+n.level[2]*88)),S=pt(n.staff.map((U,Y)=>U*dc[Y])),b=kt((14200+r*2480/10+(n.pool?4300:0))*(1-.16*n.level[5])),P=Cm(n,t,e),L=n.term>e-n.day?zs:0,T=x+A-h-E-S-b+P-(L?3e3:0),y=T-c-(L?25e3:0),_=km(n,d),I=d===s?1:g/Math.max(1,pt(f.map((U,Y)=>U*u[Y]))),D=ot(8.95+.12*va(n,2)+(_.eff-1)*3.8+(n.condition-90)*.022+(n.morale-80)*.018+(n.service-1)*.38+(n.menu-1)*.18+n.training*.11+n.level[4]*.035-(n.pool?0:.36)-Math.max(0,I-1.02)*2.6,4,10);return{m:t,inv:i,rooms:r,sold:f,count:d,rates:l,guaranteed:s,occ:p,deal:o,individual:g,fee:h,direct:m,extra:A,serviceCost:E,payroll:S,fixed:b,revenue:x,profit:T,branch:P,flow:y,offset:c,crew:_,satisfaction:D,installment:L,adr:kt(x/Math.max(1,d)),revpar:kt(x/r)}}function Fs(n,e,t){let i=e==="buy"?Hs(n,t):e==="build"?hc(n,t):{care:34e3,teach:6e4,boost:24e3,rest:18e3}[e];if(!i||i>n.cash)return"Bu i\u015Flem i\xE7in kasada yeterli para yok.";let r;if(e==="build"){if(n.level[t]>=sr[t][4])return"Son a\u015Famaya ula\u015Ft\u0131n.";r=sr[t][0],n.level[t]++}else if(e==="buy"){if(_c(n,t))return"Tesis yenileniyor.";if(n.owned.includes(t))return"Bu tesis zaten sana ait.";r=qe[t].name,n.owned.push(t),n.selected=t,n.portfolio??(n.portfolio={}),n.portfolio[t]={...Gt(n,t),paid:i,open:n.day},delete n.owners[t]}else if(e==="care"){if(n.condition>=100||n.maintenance)return"Bak\u0131m tamamland\u0131.";r="Genel bak\u0131m",n.condition=Math.min(100,n.condition+28),n.maintenance=!0}else if(e==="teach"){if(n.training>=5)return"T\xFCm e\u011Fitimleri tamamlad\u0131n.";r="Ekip e\u011Fitimi",n.training++,n.morale=ot(n.morale+8,15,100)}else if(e==="boost"){if(n.boost)return"Kampanya h\xE2l\xE2 aktif.";r="Dijital kampanya",n.boost=4}else if(e==="rest"){if(n.morale>=100)return"Ekip morali tam.";r="Ekip primi",n.morale=Math.min(100,n.morale+18)}else return"Ge\xE7ersiz i\u015Flem.";return Tt(n,r,-i),Bt(n,r+" \xB7 "+me(-i)),""}function Jd(n){return Array.from({length:7},(e,t)=>un(n,n.day+t))}function xc(n){if(n.over)return;n.decision||Os(n,2);let e=un(n),t=n.cash-pt(n.ledger.map(l=>l[1]));Rm(n,e.m),n.cash+=e.flow,n.total+=e.profit,n.yearProfit+=e.profit,n.debt&&(n.term--,n.debt-=25e3),n.rating=ot(n.rating+(e.satisfaction-n.rating)*.16,4,10),n.morale=ot(n.morale+ot((e.crew.eff-1)*16,-8,2)+n.training*.18-.65,15,100),n.condition=ot(n.condition-(.65+.8*e.occ)/e.crew.coverage[3],10,100);let i=Bd(n,e);n.contracts=n.contracts.filter(l=>l.start>n.day?!0:--l.left===0?(Bt(n,l.agent+" anla\u015Fmas\u0131 tamamland\u0131. "+l.q+" oda serbest."),!1):!0),e.profit>0&&n.green++,e.occ>=.85&&n.full++,n.best=Math.max(n.best,n.rating);let r=Aa(n);if(n.day%6===0){let l=qe.filter(u=>!_c(n,u.id)&&!n.owned.includes(u.id)&&n.owners[u.id]===void 0);if(l.length){let u=l[Math.floor(yt(n.day,8)*l.length)],f=Math.floor(yt(n.day,10)*Zt.length);n.owners[u.id]=f,Bt(n,Zt[f]+", "+u.name+" tesisini sat\u0131n ald\u0131.")}}let a=n.condition<67?"Konum g\xFCzel ama odan\u0131n bak\u0131ma ihtiyac\u0131 var.":e.crew.eff<.9?"Manzara harika, servisi epey bekledik.":e.satisfaction>9.15?["Kahvalt\u0131da herkes bizi ismimizle kar\u015F\u0131lad\u0131. Yine gelece\u011Fiz!","G\xFCn bat\u0131m\u0131nda iskelede olmak unutulmazd\u0131.","Ekibin ilgisine hayran kald\u0131k."][n.day%3]:e.satisfaction>8.3?"Havuz ve odam\u0131z \xE7ok g\xFCzeldi. Tekrar gelmek isteriz.":"Fiyat\u0131na g\xF6re hizmeti biraz zay\u0131f bulduk.",s={day:n.day,profit:e.profit,flow:n.cash-t,occ:e.occ,rating:n.rating,adr:e.adr,revpar:e.revpar,revenue:e.revenue+e.extra,review:a};n.history.push(s),n.history.length>365&&n.history.shift();let o;ar(n.day).getUTCMonth()===4&&ar(n.day).getUTCDate()===31&&(o=n.yearProfit,Bt(n,"Y\u0131l sonu faaliyet sonucu \xB7 "+me(o)),n.yearProfit=0);let c=n.ledger;return n.decision=0,n.maintenance=!1,n.talk={},n.closed=[],n.ledger=[],n.boost=Math.max(0,n.boost-1),n.day++,n.minute=480,n.auto&&(n.rates=or(n)),n.cash<-5e5&&(n.over=!0),{...s,q:e,earned:r,changes:c,yearly:o,season:i}}function jd(n){return n.debt||n.over?!1:(n.term=60,n.debt=Us,Tt(n,"\u0130\u015Fletme kredisi",Us),!0)}function yc(n){if(!n||typeof n!="object"||!Array.isArray(n.contracts))return!1;let e=i=>typeof i=="number"?Number.isFinite(i)&&Math.abs(i)<1e15:typeof i=="string"?i.length<400&&!/[<>]/.test(i):typeof i=="boolean"?!0:i===null||typeof i!="object"?!1:Object.keys(i).every(r=>/^[a-zA-Z0-9]+$/.test(r)&&r!=="constructor"&&e(i[r]));if(!e(n))return!1;let t=(i,r,a,s)=>Array.isArray(i)&&i.length===r&&i.every(o=>Number.isInteger(o)&&o>=a&&o<=s);return!Object.keys(xi()).every(i=>Array.isArray(xi()[i])?Array.isArray(n[i]):typeof n[i]==typeof xi()[i])||!t(n.owned,n.owned.length,0,39)||new Set(n.owned).size!==n.owned.length||n.history.length>365||!n.contracts.every(i=>i&&rr.includes(i.agent)&&t([i.q,i.n,i.left,i.net],4,1,1e8)&&t([i.advance],1,0,1e8)&&i.advance<=i.net*i.q*i.n&&i.left<=i.n&&i.advance%i.n===0)||!n.history.every(i=>i&&[i.day,i.profit,i.occ,i.rating].every(Number.isFinite)&&typeof i.review=="string")||!n.notes.every(i=>Array.isArray(i)&&Number.isInteger(i[0])&&typeof i[1]=="string")||!n.ledger.every(i=>Array.isArray(i)&&typeof i[0]=="string"&&Number.isFinite(i[1]))||!t([n.service,n.menu,n.decision],3,0,2)||![0,1].includes(n.pool)||!Number.isInteger(n.goal)||n.goal<0||n.goal>1e4||n.term*25e3!==n.debt||!n.level.every((i,r)=>i<=sr[r]?.[4])||!Object.keys(n.owners).every(i=>qe[i]&&Zt[n.owners[i]]&&!n.owned.includes(+i))?!1:Pm(n)&&n.v===1&&th(n)&&Gd(n)&&gi(n)>=0&&Number.isInteger(n.day)&&n.day>=1&&n.day<1e6&&Number.isFinite(n.cash)&&Number.isFinite(n.rating)&&Number.isFinite(n.minute)&&t(n.staff,4,1,25)&&t(n.rates,3,1e3,42e3)&&t(n.level,7,0,4)&&Array.isArray(n.history)&&Array.isArray(n.ledger)&&Array.isArray(n.notes)&&Array.isArray(n.contracts)&&Array.isArray(n.owned)&&Object.keys(xi()).every(i=>typeof n[i]==typeof xi()[i])}var Gs=6500;function Qd(n,e,t=0){if(![7,30].includes(e)||n.over||n.day<4||n.cash<1e5)return null;let i=n.cash,r=n.rating,a=[],s=n.day,o=0,c=0;for(let u=0;u<e&&!n.over&&n.cash>=1e5;u++){if(!n.decision){let f=wa(n.day),d=p=>f[p+1]+f[p+2]*[145e3,35e3,37e4][t]+f[p+3]*(n.morale<60?2200:690);Os(n,d(2)>d(6)?1:2)}n.season?.autoGuest&&!$t(n).done&&Ls(n,t===1?1:0),n.condition<73&&!n.maintenance&&!Fs(n,"care")&&o++,n.morale<54&&!Fs(n,"rest")&&c++,Tt(n,"Genel m\xFCd\xFCr \xFCcreti",-Gs),a.push(xc(n))}let l={notices:a.flatMap(u=>u.season.news),first:s,last:n.day-1,count:a.length,net:n.cash-i,rating:r,profit:pt(a.map(u=>u.profit)),occ:pt(a.map(u=>u.occ))/a.length,maintenance:o,bonus:c};return Bt(n,"Genel m\xFCd\xFCr \xB7 "+l.count+" g\xFCn, net nakit de\u011Fi\u015Fimi "+me(l.net)),l}function vc(n){let e=Zt.map((t,i)=>{let r=Object.keys(n.owners).filter(a=>n.owners[a]===i).map(Number);return{name:t,rooms:36+i*5+pt(r.map(a=>qe[a].rooms)),count:1+r.length}});return e.push({name:"Marea",rooms:Bs(n)+pt(n.owned.map(t=>qe[t].rooms)),count:n.owned.length+1}),e.sort((t,i)=>i.rooms-t.rooms)}function Ws(n,e){let t=Pt(n),i=t===-1?n:Gt(n,t);i.rating=ot(i.rating+e,4,10),t!==-1&&(n.portfolio??(n.portfolio={}),n.portfolio[t]=i)}function qs(n,e){let t=Pt(n),i=t<0?n:Gt(n,t),r=t<0?un(n):fn(n,t),a=Math.min(e==="spa"?8:12,Math.floor((t<0?r.count:r.sold)*(.24+yt(n.day,t+98)*.16)));if(e==="exclusive"){let c=t<0?r.adr:r.rate;return{count:a?1:0,choices:[["\xDCcretli y\xFCkseltme",kt(c*.68/50)*50,.016],["Balay\u0131 ikram\u0131",-920,.1]],done:i[e]===n.day}}let o=e==="spa"?[["\xD6zel hamam seans\u0131",a*950,.015],["Misafirlere ikram et",-a*180,.085]]:[["\xC7ay ve kitap saati",a*380,.03],["Yerel yazar bulu\u015Fmas\u0131",-a*145,.07]];return{count:a,choices:o,done:i[e]===n.day}}function eh(n,e,t){if(n.over||!["spa","salon","exclusive"].includes(e)||![0,1].includes(t))return!1;let{count:i,choices:r,done:a}=qs(n,e),[s,o,c]=r[t];if(!i||a||n.cash+o<0&&o<0)return!1;Ws(n,c);let l=Pt(n),u=l<0?n:n.portfolio[l];u[e]=n.day;let f=(l<0?"Marea Bodrum":qe[l].name)+" \xB7 "+s;return Tt(n,f,o),Bt(n,f+" \xB7 "+i+" ki\u015Fi"),!0}var Mc=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];var Sc=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var bc=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var wc=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Tc=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Ac=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];var Ec=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];var Cc=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];var Rc=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Pc=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];var kc=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var Xs=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var Lc=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];var Ic=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var Ys=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];var Ks=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];var Dc=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];var Uc=[["path",{d:"M20 6 9 17l-5-5"}]];var Fc=[["path",{d:"m6 9 6 6 6-6"}]];var Bc=[["path",{d:"m9 18 6-6-6-6"}]];var Nc=[["path",{d:"m18 15-6-6-6 6"}]];var Oc=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];var Ca=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var zc=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var Hc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var Vc=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var Gc=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var Wc=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var qc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var Xc=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"}],["path",{d:"M20 16a8 8 0 1 0-16 0"}],["path",{d:"M12 4v4"}],["path",{d:"M10 4h4"}]];var Yc=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1"}],["path",{d:"M17 14v7"}],["path",{d:"M7 14v7"}],["path",{d:"M17 3v3"}],["path",{d:"M7 3v3"}],["path",{d:"M10 14 2.3 6.3"}],["path",{d:"m14 6 7.7 7.7"}],["path",{d:"m8 6 8 8"}]];var Kc=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var $s=[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"}],["circle",{cx:"18",cy:"16",r:"3"}],["circle",{cx:"6",cy:"19",r:"3"}]];var $c=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var Zc=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var Jc=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var jc=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];var Zs=[["path",{d:"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{d:"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{d:"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{d:"M8 18h1"}]];var Qc=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var ef=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var tf=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var nf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];var rf=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var af=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var sf=[["circle",{cx:"6",cy:"15",r:"4"}],["circle",{cx:"18",cy:"15",r:"4"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"}]];var of=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var lf=[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 16 6 6"}],["circle",{cx:"16",cy:"9",r:"2.9"}],["circle",{cx:"6",cy:"5",r:"3"}]];var cf=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"}],["path",{d:"m21 3 1 11h-2"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"}],["path",{d:"M3 4h8"}]];var ff=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var uf=[["path",{d:"M10 22v-6.57"}],["path",{d:"M12 11h.01"}],["path",{d:"M12 7h.01"}],["path",{d:"M14 15.43V22"}],["path",{d:"M15 16a5 5 0 0 0-6 0"}],["path",{d:"M16 11h.01"}],["path",{d:"M16 7h.01"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 7h.01"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var df=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var hf=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];var pf=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Js=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var mf=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];var gf=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var xf=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var yf=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var vf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var _f=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var Mf=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];var Sf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var bf=[["path",{d:"M5 12h14"}]];var wf=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Tf=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var Af=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var js=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var Ef=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var Cf=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]];var Rf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];var Pf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Qs=[["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6"}],["path",{d:"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6"}],["path",{d:"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5"}],["circle",{cx:"16",cy:"4",r:"1",fill:"currentColor"}]];var kf=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var Lf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var If=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Df=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var Uf=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var Ff=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Bf=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];var Nf=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Of=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var zf=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];var Hf=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Vf=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];var Gf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Wf=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var qf=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var Ra=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];var Xf=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var Pa=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];var eo=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var Yf=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var to=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];var Kf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var $f=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var Zf=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var no=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Jf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var jf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var nh={Settings:Of,ChevronUp:Nc,ChevronDown:Fc,ChevronRight:Bc,ChevronsRight:Oc,Wallet:Zf,BedDouble:Ec,Star:Vf,Plus:If,Minus:bf,Expand:$c,Sun:Gf,Moon:wf,CloudRain:Vc,Volume2:Kf,VolumeX:$f,MapPin:xf,Menu:_f,Users:Yf,Globe:of,Utensils:to,Waves:no,Gift:af,Heart:ff,Sailboat:Bf,Camera:Ic,Clock:Hc,MessageCircle:Mf,Coffee:Gc,ConciergeBell:Xc,Anchor:Mc,Leaf:gf,Music:$s,Landmark:pf,SlidersHorizontal:Hf,Bell:Cc,ChartNoAxesCombined:Dc,Map:yf,HandCoins:lf,Wrench:Jf,FileSignature:Zs,TrendingUp:Xf,Building2:Xs,BriefcaseBusiness:kc,CircleHelp:Ca,ChartPie:Ks,KeyRound:hf,Footprints:tf,Hotel:uf,Pause:Pf,Play:Lf,FastForward:jc,Award:Ac,Flag:Qc,Boxes:Pc,Eye:Jc,EyeOff:Zc,Move3d:js,Fullscreen:nf,Maximize:vf,Minimize:Sf,X:jf,Check:Uc,CalendarDays:Lc,ArrowRight:wc,RotateCcw:Ff,RefreshCw:Uf,Save:Nf,TriangleAlert:Pa,ArrowUpRight:Tc,PanelTop:Rf,NotebookText:Cf,Download:Kc,Info:df,Sunset:Wf,Armchair:Sc,Compass:qc,MousePointer2:Tf,Target:qf,BookOpen:Rc,Handshake:cf,Construction:Yc,LayoutGrid:mf,ChartColumn:Ys,ShieldCheck:zf,Gem:rf,Layers:Js,Receipt:Df,Coins:Wc,ClipboardList:zc,Accessibility:Qs,Navigation:Ef,Focus:ef,ArrowLeft:bc,Glasses:sf,UserRound:eo,Mouse:Af,Plane:kf,PalmTree:Ra,Umbrella:Ra},Re=(n,e=20)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(nh[n]||nh.Info).map(([t,i])=>"<"+t+" "+Object.entries(i).filter(([r])=>r!=="key").map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")+"</svg>";var Lm=n=>"assets/coast/"+n%10+".webp";function Bi(n){let e=yi(n);return`<span class="facade"><i style="background-image:url('${Lm(n)}');background-position:${e%2?99.5:.5}% ${e>=2?99.5:.5}%"></i></span>`}var ih=["Marinadan kalkan guletlerle sakin koylara yelken a\xE7\u0131l\u0131yor.","Badem a\u011Fa\xE7lar\u0131n\u0131n alt\u0131nda yerel \xFCreticilerle tad\u0131m sofralar\u0131 kuruluyor.","R\xFCzg\xE2rl\u0131 koyda ilk kez s\xF6rf yapacak misafirlere ders veriliyor.","Dal\u0131\u015F ekibi k\xFC\xE7\xFCk gruplar\u0131 sabah teknesiyle a\xE7\u0131k denize \xE7\u0131kar\u0131yor.","Misafirler lag\xFCn\xFCn sakin sular\u0131nda rehberli bir geziye kat\u0131l\u0131yor.","Plajda \xF6zel servisli g\xF6lgelikler g\xFCnl\xFCk rezerve ediliyor.","G\xFCn bat\u0131m\u0131n\u0131n ard\u0131ndan terasta akustik konser ba\u015Fl\u0131yor.","Sabah y\xFCr\xFCy\xFC\u015F\xFC \xE7am orman\u0131ndan ge\xE7ip tenha bir koyda bitiyor.","Zeytinya\u011F\u0131 tad\u0131m\u0131nda misafirlere yerel \xFCreticiler e\u015Flik ediyor.","Rehberler g\xFCn\xFCn ilk \u0131\u015F\u0131\u011F\u0131yla kanyon rotas\u0131na \xE7\u0131k\u0131yor."],io=[["site","Hotel","Otelim"],["priceDesk","TrendingUp","Fiyatlar"],["local","Compass","Deneyim"],["serviceDesk","Users","Hizmet"],["works","Building2","Yat\u0131r\u0131m"],["siteCash","ChartColumn","Finans"],["chain","Globe","Zincir"]];function rh(n){let{btn:e,action:t,box:i,section:r,line:a,tiles:s,tile:o,bar:c,p:l,positive:u,cash:f,signed:d}=n,p=-1,g=0,x=(b,P)=>{b==="class"&&(p=P),b==="sort"&&(g=P),b==="reset"&&(p=-1)},m=b=>`<div class="buttons">${b.join("")}</div>`;function h(b,P){let L=qe[b];return`<div class="handover">${Re("KeyRound",40)}<small>${P?"28 GECE K\u0130RALANDI":"DEV\u0130R TAMAMLANDI"}</small><h2>${L.name}</h2><p>${L.rooms} oda art\u0131k senin y\xF6netiminde.</p></div>`}function A(b,P,L){let T=qe[P];return`<div class="overline">${Re("MapPin",15)} ${Vs[yi(P)].toLocaleUpperCase("tr")} &nbsp; / &nbsp; ${T.rooms} ODA</div><h2>${T.name}</h2>
   <div class="heroInfo"><span>${L.sold} oda dolu</span> <i></i> ${e("open:siteCash",d(L.profit)+" bug\xFCn "+Re("ArrowUpRight",14))}</div>
   <div class="heroActions">${e("open:site",Re("SlidersHorizontal",17)+" Oteli y\xF6net","glass")}${e("switch:-1",Re("ArrowLeft",16)+" Bodrum\u2019a d\xF6n","glass")}</div>`}function E(b,P){let L=Pt(b),T=qe.filter(U=>P===1?b.owned.includes(U.id):P===2?b.owners[U.id]!=null:!b.owned.includes(U.id)&&b.owners[U.id]==null);T=T.filter(U=>p<0||yi(U.id)===p);let y=Fi(b),_=un(b),I=T.map(U=>({...U,q:fn(b,U.id,b.day,y),cost:Hs(b,U.id)}));I.sort((U,Y)=>g===1?Y.q.profit-U.q.profit:g===2?Y.rooms-U.rooms:U.cost-Y.cost);function D(U){let Y=U.id,$=P===1,V=Y===-1;return e($?"switch:"+Y:"property:"+Y,`<div class="postcard">${V?'<span class="originalHotel"></span>':Bi(Y)}
    <small class="stamp">${Re(V?"Star":$?"KeyRound":b.owners[Y]!=null?"Award":"BedDouble",14)}${V?"Ana otel":b.work?.id===Y?"\u015Eantiyen":$?b.portfolio?.[Y]?.until?"Kiral\u0131k":"Portf\xF6y\xFCm":Zt[b.owners[Y]]||Vs[yi(Y)]}</small>
    <div class="cardName"><h2>${U.name}</h2><span>${U.rooms} oda &nbsp; \xB7 &nbsp; ${At(U.q.occ)} doluluk</span></div></div>
    <div class="cardBase"><div><small>${$?"G\xFCnl\xFCk k\xE2r":"Devir bedeli"}</small><b>${$?d(U.q.profit):me(U.cost)}</b></div>
    <span>${$?L===Y?"Aktif":"Ge\xE7":"\u0130ncele"} ${Re("ArrowRight",14)}</span></div>`,"propertyCard"+(Y===L?" active":""))}return`<div class="shelf">
    <div class="shelfTop"><div><small>MAREA &nbsp; / &nbsp; COLLECTION</small>
    <h2>K\u0131y\u0131daki oteller</h2></div>
    ${e("open:rank",Re("Award",17)+" S\u0131ralama","rankLink")}</div>
    <div class="totals">${Re("Building2",16)} ${1+b.owned.length} otel <i></i>${_.rooms+pt(b.owned.map(U=>qe[U].rooms))} oda<i></i>${Re("Wallet",15)} ${f(b.cash)}</div>
    ${b.work?t("design:"+b.work.id,"\u015Eantiye \xB7 "+qe[b.work.id].name,"Construction","secondary"):""}
    <div class="options">${["Pazar","Otellerim","Rakipler"].map((U,Y)=>e("tab:"+Y,U+" "+[40-b.owned.length-Object.keys(b.owners).length,b.owned.length+1,Object.keys(b.owners).length][Y],Y===P?"on":"")).join("")}</div>
    <div class="filterRow">${["T\xFCm\xFC","Maison","Marina","Palace","Grand"].map((U,Y)=>e("filter:class:"+(Y-1),U,Y-1===p?"on":"")).join("")}</div>
    <div class="sortRow"><small>${P===2?"Rakip devir pay\u0131 %35":P===1?"Y\xF6netmek i\xE7in bir otel se\xE7":"Sat\u0131n al veya 28 gece kirala"}</small>${e("filter:sort:"+(g+1)%3,["Fiyat \u2191","K\xE2r \u2193","Oda \u2193"][g])}</div>
    <div class="shelfCards">${P===1&&p===-1?D({id:-1,name:"Marea Bodrum",rooms:_.rooms,q:{..._,profit:_.profit-_.branch}}):""}${I.map(D).join("")}</div>
    ${!I.length&&!(P===1&&p===-1)?l("Bu se\xE7imde otel yok. Di\u011Fer gruplar\u0131 inceleyebilirsin."):""}</div>`}function S(b,P,L){let T=qe[P],y=fn(b,P),_=Gt(b,P),I=P%10,[D,U,Y]=$d[I],$=Hs(b,P),V=`<div class="postcard cover">${Bi(P)}<div class="cardName"><small>${Vs[yi(P)].toLocaleUpperCase("tr")} \xB7 ${y.rooms} ODA</small><h2>${T.name}</h2></div></div>`,se=s(o("Doluluk",At(y.occ)),o("Gecelik",me(y.rate)),o("G\xFCnl\xFCk k\xE2r",d(y.profit),u(y.profit))),Q=io.slice(1,6).map(([ne,W,q])=>e("open:"+ne,Re(W,18)+q+Re("ChevronRight",15),"siteRow")).join(""),de=r(T.name,_t(y.rating,2)+" / 10")+se,pe=t("open:site","Otel \xF6zetine d\xF6n","ArrowLeft","secondary"),{entry:Me,rent:Pe,buyout:He}=pi(P),Ze=_.until?i(a("Kiral\u0131k \xB7 "+mt(_.until)+" son gece",me(Pe)+" / g\xFCn")+l("Kira bitmeden sat\u0131n al\u0131rsan giri\u015F bedeli fiyattan d\xFC\u015Fer. Aksi halde yat\u0131r\u0131mlarla birlikte sahibine d\xF6ner.")+t("convert:"+P,"Tapuyu al \xB7 "+me(He),"KeyRound","primary",b.cash<He),"quest"):"",Fe=i(a("Oda cirosu",me(y.roomRevenue))+a("Ek hizmetler",me(y.extra))+a(U,me(y.tours))+a("Giderler",me(-y.costs+y.rent))+(y.rent?a("G\xFCnl\xFCk kira",me(-y.rent)):"")+"<hr>"+a("G\xFCnl\xFCk net",d(y.profit),u(y.profit)));if(L==="property")return b.work?.id===P?V+t("design:"+P,"Yenileme projesine d\xF6n","Construction"):V+se+(!b.work&&b.owners[P]==null?t("design:"+P,"Yenileyerek devral \xB7 Plan \xE7iz","Construction","secondary"):"")+m([t("inspect:"+P,"3B \xF6n izleme","Footprints","secondary"),t("open:chain","Pazara d\xF6n","ArrowLeft","secondary")])+i(a("Sat\u0131c\u0131",Zt[b.owners[P]]||"Ba\u011F\u0131ms\u0131z i\u015Fletme")+a("Devir bedeli",me($))+a("Kalan b\xFCt\xE7e",me(b.cash-$),u(b.cash-$))+t("buy:buy:"+P,"Sat\u0131n al ve otele ge\xE7","KeyRound","primary",$>b.cash))+(b.owners[P]==null?i(r("28 gece kirala")+a("Giri\u015F bedeli",me(Me))+a("G\xFCnl\xFCk kira",me(Pe))+a("Bug\xFCn kira sonras\u0131",d(y.profit-Pe),u(y.profit-Pe))+a("28 gece tahmini",d(pt(Array.from({length:28},(ne,W)=>fn(b,P,b.day+W).profit-Pe))-Me))+l("Tahmine giri\u015F bedeli d\xE2hil. Bu bedeli 28 gece i\xE7inde tapu fiyat\u0131ndan d\xFC\u015Febilirsin. Sat\u0131n almazsan yapt\u0131\u011F\u0131n yat\u0131r\u0131mlar otelde kal\u0131r, giri\u015F bedeli iade edilmez.")+t("lease:"+P,"Kirala \xB7 "+me(Me),"FileSignature","primary",b.cash<Me),"quest"):"")+($>b.cash?l("Bu tesisi devralmak i\xE7in "+me($-b.cash)+" daha gerekiyor."):"")+r(D)+l(ih[I])+r("Bug\xFCnk\xFC tahmin")+Fe;if(L==="site")return V+se+Ze+t("open:season","Sezon merkezi","Award","secondary")+t("walk:1","Lobiden tura ba\u015Fla","Footprints","secondary")+r("\u015Eube y\xF6netimi",_t(y.rating,2)+" / 10")+Q+t("open:chain","Otellerim","Globe","secondary")+t("switch:-1","Marea Bodrum\u2019a d\xF6n","ArrowLeft","secondary");if(L==="priceDesk")return de+i(a("Piyasa \xF6nerisi",me(y.guide))+a("Dolu oda",y.sold+" / "+y.rooms)+c(y.occ*100)+r("Gecelik fiyat")+`<div class="priceControl">${e("manage:price:-1",Re("Minus",18),"icon",'aria-label="250 lira azalt"')}<h2>${me(y.rate)}</h2>${e("manage:price:1",Re("Plus",18),"icon",'aria-label="250 lira art\u0131r"')}</div>`+l(_.rate?"Bu \u015Fubede sabit fiyat kullan\u0131l\u0131yor.":"Fiyat piyasa ve puanla birlikte g\xFCncelleniyor.")+t("manage:auto:0","Otomatik fiyat","RefreshCw","secondary",!_.rate))+r("Yedi g\xFCnl\xFCk tahmin")+Array.from({length:7},(ne,W)=>{if(_.until<b.day+W)return"";let q=fn(b,P,b.day+W);return a(mt(b.day+W)+" \xB7 "+At(q.occ),d(q.profit),u(q.profit))}).join("")+pe;if(L==="serviceDesk")return de+r("Hizmet standard\u0131")+`<div class="options">${["Ekonomik","Klasik","\u0130mza"].map((ne,W)=>e("manage:service:"+W,ne,_.service===W?"on":"")).join("")}</div>`+l("Hizmet seviyesi maliyeti, talebi ve kapan\u0131\u015Fta misafir puan\u0131n\u0131 etkiler.")+i(a("Bug\xFCnk\xFC puan",_t(y.rating,2))+a("Beklenen hizmet puan\u0131",_t(y.target,2))+c(y.target*10))+Fe+pe;if(L==="local")return V+r(D)+l(ih[I])+i(a("G\xFCnl\xFCk organizasyon",me(200*Math.round(y.rooms*.7)))+a("Kat\u0131l\u0131mc\u0131",y.guests+" ki\u015Fi")+a("Kat\u0131l\u0131mc\u0131 ba\u015F\u0131na",me(820+30*I))+a("Beklenen ciro",me(y.tours))+t("manage:experience:0",U+(_.experience?" \xB7 Kapat":" \xB7 A\xE7"),Y,_.experience?"secondary":"primary"))+se+pe;if(L==="works")return de+Ze+r("Kal\u0131c\u0131 yat\u0131r\u0131mlar",f(b.cash))+mc.map(([ne,W,q],ee)=>{let te=_.projects[ee],ge=gc(b,P,ee);return i(a(Re(q,18)+" "+ne,te+" / 3")+c(te*100/3)+l(W)+(te===3?l("Tamamland\u0131"):t("manage:project:"+ee,"Geli\u015Ftir \xB7 "+me(ge),"","secondary",ge>b.cash)))}).join("")+pe;if(L==="siteCash")return de+Fe+Ze+r("Yat\u0131r\u0131m\u0131n geri d\xF6n\xFC\u015F\xFC")+i(a("Takip edilen g\xFCn",_.nights)+a("Toplam yat\u0131r\u0131m",me(_.paid))+a("Birikmi\u015F k\xE2r",d(_.earned),u(_.earned))+(_.paid?a("Kar\u015F\u0131lanan pay",At(_.earned/_.paid))+c(100*_.earned/_.paid):l("Mali takip bu s\xFCr\xFCmde ba\u015Flad\u0131.")))+l("Net sonu\xE7 grup kasas\u0131na otomatik eklenir. Grup raporu t\xFCm tesislerin toplam\u0131n\u0131 g\xF6sterir.")+t("open:finance","Grup finans\u0131","ChartColumn","secondary")+pe}return{gallery:E,sitePanel:S,hud:A,init:x,welcome:h}}var Qf=[["Bo\u015F","Plus"],["S\xFCit","BedDouble"],["Cabana","PalmTree"],["Enerji","Sun"],["Lobi","ConciergeBell"],["Havuz","Waves"]],_c=(n,e)=>n.work?.id===e;function ah(n){let e=Array(12).fill(0);return e[n%4]=4,e[4+(n*3+1)%4]=5,e}function cr(n,e){let t=qe[n],i=[0,0,0],r=[],a=e.indexOf(4),s=e.indexOf(5),o=(d,p)=>Math.abs(d%4-p%4)+Math.abs(Math.floor(d/4)-Math.floor(p/4))===1,c=0;e.forEach((d,p)=>{if(!d||d>3)return;c++,(d===1?p>=8||o(p,a):d===2?o(p,s):p<4)&&i[d-1]<3&&(i[d-1]++,r.push(p))});let l=7+c*2+yi(n)*3,u=Math.round(t.price*.25),f=Math.round(t.price*(.64+.04*c));return{projects:i,good:r,size:c,days:l,deposit:u,total:f,balance:f-u}}function sh(n,e){return qe[n]&&Array.isArray(e)&&e.length===12&&ah(n).every((t,i)=>t?e[i]===t:[0,1,2,3].includes(e[i]))}function th(n){let e=n.work;if(e===void 0)return!0;if(!e||!Number.isInteger(e.id)||!sh(e.id,e.grid)||n.owners[e.id]!=null||n.owned.includes(e.id))return!1;let t=cr(e.id,e.grid);return t.size>=4&&t.size<=6&&Number.isInteger(e.begin)&&e.begin>=1&&e.begin<=n.day&&e.due===e.begin+t.days}function Im(n,e,t){if(n.work||n.over||n.owned.includes(e)||n.owners[e]!=null||!sh(e,t))return!1;let i=cr(e,t);return i.size<4||i.size>6||i.deposit>n.cash?!1:(n.work={id:e,grid:[...t],begin:n.day,due:n.day+i.days},Tt(n,qe[e].name+" \xB7 yenileme avans\u0131",-i.deposit),Bt(n,qe[e].name+" kapand\u0131. Yenileme "+mt(n.work.due)+" tarihinde bitecek."),!0)}function oh(n){if(!n.work||n.over||n.day<n.work.due)return!1;let{id:e,grid:t}=n.work,i=cr(e,t);return n.cash<i.balance?!1:(Tt(n,qe[e].name+" \xB7 teslim",-i.balance),n.portfolio??(n.portfolio={}),n.portfolio[e]={...Gt(n,e),projects:i.projects,open:n.day,paid:i.total,blueprint:t},n.owned.push(e),n.selected=e,Bt(n,qe[e].name+" yenilendi ve hizmete girdi."),delete n.work,!0)}function lh(n){return!n.work||n.over?!1:(Bt(n,qe[n.work.id].name+" projesinden vazge\xE7ildi. Avans iade edilmedi."),delete n.work,!0)}function ch({btn:n,action:e,section:t,line:i,bar:r,box:a,p:s,signed:o}){let c,l,u,f=(g,x)=>{c=g.work?.id??x,l=g.work?.grid??ah(c),u=1},d=(g,x)=>{if(!(g.work||l[x]>=4)){if(!l[x]&&cr(c,l).size>=6)return"En fazla 6 alan. Kald\u0131rmak i\xE7in se\xE7ili par\xE7aya tekrar dokun.";l[x]=l[x]===u?0:u}};function p(g){let x=cr(c,l),m=qe[c],h=g.work,A={...Gt(g,c),projects:x.projects},E=fn({...g,portfolio:{...g.portfolio,[c]:A}},c,Math.max(h?.due||g.day+x.days,g.day)),b='<div class="blueprint"><small>KUZEY &nbsp; / &nbsp; \xC7ATI</small><div>'+l.map((T,y)=>n("plot:"+y,Re(Qf[T][1],21)+"<span>"+(T?Qf[T][0]:String.fromCharCode(65+Math.floor(y/4))+(y%4+1))+"</span>",T>3?"fixed":x.good.includes(y)?"fits":T?"poor":"",T>3||h?"disabled":"")).join("")+"</div><small>G\xDCNEY &nbsp; / &nbsp; DEN\u0130Z</small></div>",P='<div class="options">'+Qf.slice(1,4).map(([T,y],_)=>n("material:"+(_+1),Re(y,15)+T,u===_+1?"on":"")).join("")+"</div>",L=h?a(i(h.due>g.day?"\u015Eantiye \xB7 "+(h.due-g.day)+" g\xFCn kald\u0131":"Teslim haz\u0131r",mt(h.due))+r((g.day-h.begin)*100/x.days)+s("Avans \xF6dendi. Teslim alana kadar kalan \xF6deme bekler ve tesis gelir \xFCretmez.")):"";return'<div class="spread"><div>'+t(m.name,x.size+" / 6 alan")+(h?L:P)+b+(h?"":s("Par\xE7ay\u0131 se\xE7ip plana dokun. Ayn\u0131 par\xE7ayla tekrar dokunursan kald\u0131r\u0131rs\u0131n. Ye\u015Fil alanlar a\xE7\u0131l\u0131\u015Fta yat\u0131r\u0131m seviyesi kazand\u0131r\u0131r. Turuncu alanlar yaln\u0131zca maliyet getirir."))+i("S\xFCit \xB7 deniz hatt\u0131 veya lobi yan\u0131",x.projects[0]+" / 3")+i("Cabana \xB7 havuz yan\u0131",x.projects[1]+" / 3")+i("Enerji \xB7 kuzey hatt\u0131",x.projects[2]+" / 3")+s("Kom\u015Fulukta \xE7apraz say\u0131lmaz.")+'</div><div><div class="postcard cover">'+Bi(c)+'<div class="cardName"><small>TESL\u0130M HEDEF\u0130 \xB7 '+m.rooms+" ODA</small><h2>"+m.name+"</h2></div></div>"+i("Do\u011Frudan sat\u0131n alma",me(m.price))+i("Proje maliyeti \xB7 "+x.days+" g\xFCn",me(x.total),"green")+i("\u0130lk \xF6deme",me(x.deposit))+i("Teslimde kalan",me(x.balance))+i("Ortak kasa",me(g.cash))+i("A\xE7\u0131l\u0131\u015F g\xFCn\xFC tahmini k\xE2r",o(E.profit))+(h?e("handover","Teslim al \xB7 "+me(x.balance),"KeyRound","primary",g.day<h.due||g.cash<x.balance)+e("open:season","Sezona d\xF6n","ArrowLeft","secondary")+e("open:cancelWork","Projeden vazge\xE7","X","secondary"):s("4\u20136 alan yerle\u015Ftir. Proje boyunca tesis kapal\u0131 kal\u0131r, rakipler alamaz. Tek seferde bir yenileme yapabilirsin. Vazge\xE7ersen avans yanar.")+e("construct","Ba\u015Flat \xB7 "+me(x.deposit),"Construction","primary",x.size<4||g.cash<x.deposit)+e("property:"+c,"Teklife d\xF6n","ArrowLeft","secondary"))+"</div></div>"}return{init:f,paint:d,select:g=>u=g,render:p,submit:g=>Im(g,c,l)}}var Dh=0,Du=1,Uh=2;var Uu=1,Jo=2,si=3,Ti=0,tn=1,En=2,Ci=0,mr=1,Fu=2,Bu=3,Nu=4,Fh=5,Xi=100,Bh=101,Nh=102,Oh=103,zh=104,Hh=200,Vh=201,Gh=202,Wh=203,Ao=204,Eo=205,qh=206,Xh=207,Yh=208,Kh=209,$h=210,Zh=211,Jh=212,jh=213,Qh=214,jo=0,Qo=1,el=2,gr=3,tl=4,nl=5,il=6,rl=7,ls=0,ep=1,tp=2,Ri=0,np=1,ip=2,rp=3,ap=4,sp=5,op=6,lp=7;var Ou=300,Mr=301,Sr=302,al=303,sl=304,cs=306,Kr=1e3,qi=1001,Co=1002,vn=1003,cp=1004;var fs=1005;var Yn=1006,ol=1007;var ji=1008;var $n=1009,zu=1010,Hu=1011,sa=1012,ll=1013,Qi=1014,Zn=1015,er=1016,cl=1017,fl=1018,oa=1020,Vu=35902,Gu=35899,Wu=1021,qu=1022,Bn=1023,$r=1026,la=1027,ul=1028,dl=1029,Xu=1030,hl=1031;var pl=1033,us=33776,ds=33777,hs=33778,ps=33779,ml=35840,gl=35841,xl=35842,yl=35843,vl=36196,_l=37492,Ml=37496,Sl=37808,bl=37809,wl=37810,Tl=37811,Al=37812,El=37813,Cl=37814,Rl=37815,Pl=37816,kl=37817,Ll=37818,Il=37819,Dl=37820,Ul=37821,Fl=36492,Bl=36494,Nl=36495,Ol=36283,zl=36284,Hl=36285,Vl=36286;var Oa=2300,Ro=2301,wo=2302,Tu=2400,Au=2401,Eu=2402;var fp=3200,up=3201;var ms=0,dp=1,Pi="",Wt="srgb",xr="srgb-linear",za="linear",Mt="srgb";var pr=7680;var Cu=519,hp=512,pp=513,mp=514,Yu=515,gp=516,xp=517,yp=518,vp=519,Ru=35044,Ku=35048;var $u="300 es",qn=2e3,Ha=2001;var Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,Po=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Um(n,e){return(n%e+e)%e}function tu(n,e,t){return(1-t)*n+t*e}function ka(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=a[s+0],p=a[s+1],g=a[s+2],x=a[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==p||u!==g){let m=1-o,h=c*d+l*p+u*g+f*x,A=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){let b=Math.sqrt(E),P=Math.atan2(b,h*A);m=Math.sin(m*P)/b,o=Math.sin(o*P)/b}let S=o*A;if(c=c*m+d*S,l=l*m+p*S,u=u*m+g*S,f=f*m+x*S,m===1-o){let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=a[s],d=a[s+1],p=a[s+2],g=a[s+3];return e[t]=o*g+u*f+c*p-l*d,e[t+1]=c*g+u*d+l*f-o*p,e[t+2]=l*g+u*p+o*d-c*f,e[t+3]=u*g-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),f=o(a/2),d=c(i/2),p=c(r/2),g=c(a/2);switch(s){case"XYZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"YZX":this._x=d*u*f+l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f-d*p*g;break;case"XZY":this._x=d*u*f-l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*c,this._y=r*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-r*o,this._w=s*u-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=s*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+c*l+s*f-o*u,this.y=i+c*u+o*l-a*f,this.z=r+c*f+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new K,fh=new Ei,je=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],p=i[5],g=i[8],x=r[0],m=r[3],h=r[6],A=r[1],E=r[4],S=r[7],b=r[2],P=r[5],L=r[8];return a[0]=s*x+o*A+c*b,a[3]=s*m+o*E+c*P,a[6]=s*h+o*S+c*L,a[1]=l*x+u*A+f*b,a[4]=l*m+u*E+f*P,a[7]=l*h+u*S+f*L,a[2]=d*x+p*A+g*b,a[5]=d*m+p*E+g*P,a[8]=d*h+p*S+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*s-o*l,d=o*c-u*a,p=l*a-s*c,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-u*i)*x,e[2]=(o*i-r*s)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*a-o*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(s*t-i*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(iu.makeScale(e,t)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new je;function Zu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){let n=Zr("canvas");return n.style.display="block",n}var uh={};function Jr(n){n in uh||(uh[n]=!0,console.warn(n))}function Mp(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var dh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Mt&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Mt&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?za:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:e,whitePoint:i,transfer:za,toXYZ:dh,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:dh,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var ct=Fm();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Zr("canvas")),Ir.width=e.width,Ir.height=e.height;let r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=wi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ru(r[s].image)):a.push(ru(r[s]))}else a=ru(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nm=0,au=new K,an=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,r=qi,a=Yn,s=ji,o=Bn,c=$n,l=n.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=gs(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Ou;an.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],h=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(p+1)/2,b=(h+1)/2,P=(u+d)/4,L=(f+x)/4,T=(g+m)/4;return E>S&&E>b?E<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(E),r=P/i,a=L/i):S>b?S<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),i=P/r,a=T/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=L/a,r=T/a),this.set(i,r,a,t),this}let A=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(f-x)/A,this.z=(d-u)/A,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new an(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Lo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Va=class extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Vn):Vn.fromBufferAttribute(a,s),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),ao.subVectors(this.max,La),Dr.subVectors(e.a,La),Ur.subVectors(e.b,La),Fr.subVectors(e.c,La),Ni.subVectors(Ur,Dr),Oi.subVectors(Fr,Ur),fr.subVectors(Dr,Fr);let t=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-fr.z,fr.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,fr.z,0,-fr.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-fr.y,fr.x,0];return!su(t,Dr,Ur,Fr,ao)||(t=[1,0,0,0,1,0,0,0,1],!su(t,Dr,Ur,Fr,ao))?!1:(so.crossVectors(Ni,Oi),t=[so.x,so.y,so.z],su(t,Dr,Ur,Fr,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new K,new K,new K,new K,new K,new K,new K,new K],Vn=new K,ro=new ti,Dr=new K,Ur=new K,Fr=new K,Ni=new K,Oi=new K,fr=new K,La=new K,ao=new K,so=new K,ur=new K;function su(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ur.fromArray(n,a);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),u=i.dot(ur);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Om=new ti,Ia=new K,ou=new K,Yi=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Om.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(ou)),this.expandByPoint(Ia.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_i=new K,lu=new K,oo=new K,zi=new K,cu=new K,lo=new K,fu=new K,Ga=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lu.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(lu);let a=e.distanceTo(t)*.5,s=-this.direction.dot(oo),o=zi.dot(this.direction),c=-zi.dot(oo),l=zi.lengthSq(),u=Math.abs(1-s*s),f,d,p,g;if(u>0)if(f=s*c-o,d=s*o-c,g=a*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,p=f*(f+s*d+2*o)+d*(s*f+d+2*c)+l}else d=a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-s*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(f=Math.max(0,-(s*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l);else d=s>0?-a:a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(lu).addScaledVector(oo,d),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let i=_i.dot(this.direction),r=_i.dot(_i)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,a){cu.subVectors(t,e),lo.subVectors(i,e),fu.crossVectors(cu,lo);let s=this.direction.dot(fu),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;zi.subVectors(this.origin,e);let c=o*this.direction.dot(lo.crossVectors(zi,lo));if(c<0)return null;let l=o*this.direction.dot(cu.cross(zi));if(l<0||c+l>s)return null;let u=-o*zi.dot(fu);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,r,a,s,o,c,l,u,f,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,u,f,d,p,g,x,m)}set(e,t,i,r,a,s,o,c,l,u,f,d,p,g,x,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=a,h[5]=s,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),a=1/Br.setFromMatrixColumn(e,1).length(),s=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let d=s*u,p=s*f,g=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*u,p=c*f,g=l*u,x=l*f;t[0]=d+x*o,t[4]=g*o-p,t[8]=s*l,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*u,p=c*f,g=l*u,x=l*f;t[0]=d-x*o,t[4]=-s*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*u,t[9]=x-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*u,p=s*f,g=o*u,x=o*f;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-d*f,t[8]=g*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=s*c,p=s*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=s*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Hm)}lookAt(e,t,i){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Hi.crossVectors(i,bn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Hi.crossVectors(i,bn)),Hi.normalize(),co.crossVectors(bn,Hi),r[0]=Hi.x,r[4]=co.x,r[8]=bn.x,r[1]=Hi.y,r[5]=co.y,r[9]=bn.y,r[2]=Hi.z,r[6]=co.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],h=i[14],A=i[3],E=i[7],S=i[11],b=i[15],P=r[0],L=r[4],T=r[8],y=r[12],_=r[1],I=r[5],D=r[9],U=r[13],Y=r[2],$=r[6],V=r[10],se=r[14],Q=r[3],de=r[7],pe=r[11],Me=r[15];return a[0]=s*P+o*_+c*Y+l*Q,a[4]=s*L+o*I+c*$+l*de,a[8]=s*T+o*D+c*V+l*pe,a[12]=s*y+o*U+c*se+l*Me,a[1]=u*P+f*_+d*Y+p*Q,a[5]=u*L+f*I+d*$+p*de,a[9]=u*T+f*D+d*V+p*pe,a[13]=u*y+f*U+d*se+p*Me,a[2]=g*P+x*_+m*Y+h*Q,a[6]=g*L+x*I+m*$+h*de,a[10]=g*T+x*D+m*V+h*pe,a[14]=g*y+x*U+m*se+h*Me,a[3]=A*P+E*_+S*Y+b*Q,a[7]=A*L+E*I+S*$+b*de,a[11]=A*T+E*D+S*V+b*pe,a[15]=A*y+E*U+S*se+b*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],h=e[15];return g*(+a*c*f-r*l*f-a*o*d+i*l*d+r*o*p-i*c*p)+x*(+t*c*p-t*l*d+a*s*d-r*s*p+r*l*u-a*c*u)+m*(+t*l*f-t*o*p-a*s*f+i*s*p+a*o*u-i*l*u)+h*(-r*o*u-t*c*f+t*o*d+r*s*f-i*s*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],h=e[15],A=f*m*l-x*d*l+x*c*p-o*m*p-f*c*h+o*d*h,E=g*d*l-u*m*l-g*c*p+s*m*p+u*c*h-s*d*h,S=u*x*l-g*f*l+g*o*p-s*x*p-u*o*h+s*f*h,b=g*f*c-u*x*c-g*o*d+s*x*d+u*o*m-s*f*m,P=t*A+i*E+r*S+a*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return e[0]=A*L,e[1]=(x*d*a-f*m*a-x*r*p+i*m*p+f*r*h-i*d*h)*L,e[2]=(o*m*a-x*c*a+x*r*l-i*m*l-o*r*h+i*c*h)*L,e[3]=(f*c*a-o*d*a-f*r*l+i*d*l+o*r*p-i*c*p)*L,e[4]=E*L,e[5]=(u*m*a-g*d*a+g*r*p-t*m*p-u*r*h+t*d*h)*L,e[6]=(g*c*a-s*m*a-g*r*l+t*m*l+s*r*h-t*c*h)*L,e[7]=(s*d*a-u*c*a+u*r*l-t*d*l-s*r*p+t*c*p)*L,e[8]=S*L,e[9]=(g*f*a-u*x*a-g*i*p+t*x*p+u*i*h-t*f*h)*L,e[10]=(s*x*a-g*o*a+g*i*l-t*x*l-s*i*h+t*o*h)*L,e[11]=(u*o*a-s*f*a-u*i*l+t*f*l+s*i*p-t*o*p)*L,e[12]=b*L,e[13]=(u*x*r-g*f*r+g*i*d-t*x*d-u*i*m+t*f*m)*L,e[14]=(g*o*r-s*x*r-g*i*c+t*x*c+s*i*m-t*o*m)*L,e[15]=(s*f*r-u*o*r+u*i*c-t*f*c-s*i*d+t*o*d)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*s,0,l*c-r*o,u*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,f=o+o,d=a*l,p=a*u,g=a*f,x=s*u,m=s*f,h=o*f,A=c*l,E=c*u,S=c*f,b=i.x,P=i.y,L=i.z;return r[0]=(1-(x+h))*b,r[1]=(p+S)*b,r[2]=(g-E)*b,r[3]=0,r[4]=(p-S)*P,r[5]=(1-(d+h))*P,r[6]=(m+A)*P,r[7]=0,r[8]=(g+E)*L,r[9]=(m-A)*L,r[10]=(1-(d+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Br.set(r[0],r[1],r[2]).length(),s=Br.set(r[4],r[5],r[6]).length(),o=Br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);let l=1/a,u=1/s,f=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,t.setFromRotationMatrix(Gn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=qn,c=!1){let l=this.elements,u=2*a/(t-e),f=2*a/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(c)g=a/(s-a),x=s*a/(s-a);else if(o===qn)g=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===Ha)g=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=qn,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(c)g=1/(s-a),x=s/(s-a);else if(o===qn)g=-2/(s-a),x=-(s+a)/(s-a);else if(o===Ha)g=-1/(s-a),x=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Br=new K,Gn=new ft,zm=new K(0,0,0),Hm=new K(1,1,1),Hi=new K,co=new K,bn=new K,ph=new ft,mh=new Ei,Tn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,gh=new K,Nr=new Ei,Mi=new ft,fo=new K,Da=new K,Gm=new K,Wm=new Ei,xh=new K(1,0,0),yh=new K(0,1,0),vh=new K(0,0,1),_h={type:"added"},qm={type:"removed"},Or={type:"childadded",child:null},uu={type:"childremoved",child:null},zt=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new Tn,i=new Ei,r=new K(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fo.copy(e):fo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Da,fo,this.up):Mi.lookAt(fo,Da,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(Mi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),Or.child=e,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};zt.DEFAULT_UP=new K(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new K,Si=new K,du=new K,bi=new K,zr=new K,Hr=new K,Mh=new K,hu=new K,pu=new K,mu=new K,gu=new gt,xu=new gt,yu=new gt,Wi=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Wn.subVectors(e,t),r.cross(Wn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Wn.subVectors(r,t),Si.subVectors(i,t),du.subVectors(e,t);let s=Wn.dot(Wn),o=Wn.dot(Si),c=Wn.dot(du),l=Si.dot(Si),u=Si.dot(du),f=s*l-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,p=(l*c-o*u)*d,g=(s*u-o*c)*d;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,bi.x),c.addScaledVector(s,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return gu.setScalar(0),xu.setScalar(0),yu.setScalar(0),gu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,i),yu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(gu,a.x),s.addScaledVector(xu,a.y),s.addScaledVector(yu,a.z),s}static isFrontFacing(e,t,i,r){return Wn.subVectors(i,t),Si.subVectors(e,t),Wn.cross(Si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Wn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;zr.subVectors(r,i),Hr.subVectors(a,i),hu.subVectors(e,i);let c=zr.dot(hu),l=Hr.dot(hu);if(c<=0&&l<=0)return t.copy(i);pu.subVectors(e,r);let u=zr.dot(pu),f=Hr.dot(pu);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector(zr,s);mu.subVectors(e,a);let p=zr.dot(mu),g=Hr.dot(mu);if(g>=0&&p<=g)return t.copy(a);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Hr,o);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Mh.subVectors(a,r),o=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(Mh,o);let h=1/(m+x+d);return s=x*h,o=d*h,t.copy(i).addScaledVector(zr,s).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},uo={h:0,s:0,l:0};function vu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=Um(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=vu(s,a,e+1/3),this.g=vu(s,a,e),this.b=vu(s,a,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=Sp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ct.workingToColorSpace(rn.copy(this),e),Math.round(lt(rn.r*255,0,255))*65536+Math.round(lt(rn.g*255,0,255))*256+Math.round(lt(rn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(rn.copy(this),t);let i=rn.r,r=rn.g,a=rn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let f=s-o;switch(l=u<=.5?f/(s+o):f/(2-s-o),s){case i:c=(r-a)/f+(r<a?6:0);break;case r:c=(a-i)/f+2;break;case a:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Wt){ct.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,r=rn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(uo);let i=tu(Vi.h,uo.h,t),r=tu(Vi.s,uo.s,t),a=tu(Vi.l,uo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Oe;Oe.NAMES=Sp;var Xm=0,ni=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=mr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Eo,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ao&&(i.blendSrc=this.blendSrc),this.blendDst!==Eo&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ls,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new K,ho=new Je,Ym=0,yn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ka(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ka(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ka(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ka(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ka(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array),a=gn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ru&&(e.usage=this.usage),e}};var Wa=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qa=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Km=0,Dn=new ft,_u=new zt,Vr=new K,wn=new ti,Ua=new ti,Jt=new K,sn=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zu(e)?qa:Wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(wn.min,Ua.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,Ua.max),wn.expandByPoint(Jt)):(wn.expandByPoint(Ua.min),wn.expandByPoint(Ua.max))}wn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Jt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Jt.fromBufferAttribute(o,l),c&&(Vr.fromBufferAttribute(e,l),Jt.add(Vr)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new K,c[T]=new K;let l=new K,u=new K,f=new K,d=new Je,p=new Je,g=new Je,x=new K,m=new K;function h(T,y,_){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,_),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,y),g.fromBufferAttribute(a,_),u.sub(l),f.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[T].add(x),o[y].add(x),o[_].add(x),c[T].add(m),c[y].add(m),c[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let T=0,y=A.length;T<y;++T){let _=A[T],I=_.start,D=_.count;for(let U=I,Y=I+D;U<Y;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new K,S=new K,b=new K,P=new K;function L(T){b.fromBufferAttribute(r,T),P.copy(b);let y=o[T];E.copy(y),E.sub(b.multiplyScalar(b.dot(y))).normalize(),S.crossVectors(P,y);let I=S.dot(c[T])<0?-1:1;s.setXYZW(T,E.x,E.y,E.z,I)}for(let T=0,y=A.length;T<y;++T){let _=A[T],I=_.start,D=_.count;for(let U=I,Y=I+D;U<Y;U+=3)L(e.getX(U+0)),L(e.getX(U+1)),L(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new K,a=new K,s=new K,o=new K,c=new K,l=new K,u=new K,f=new K;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let h=0;h<u;h++)d[g++]=l[p++]}return new yn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],f=a[l];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new ft,dr=new Ga,po=new Yi,bh=new K,mo=new K,go=new K,xo=new K,Mu=new K,yo=new K,wh=new K,vo=new K,vt=class extends zt{constructor(e=new sn,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){yo.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let u=o[c],f=a[c];u!==0&&(Mu.fromBufferAttribute(f,e),s?yo.addScaledVector(Mu,u):yo.addScaledVector(Mu.sub(t),u))}t.add(yo)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(a),dr.copy(e.ray).recast(e.near),!(po.containsPoint(dr.origin)===!1&&(dr.intersectSphere(po,bh)===null||dr.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(Sh.copy(a).invert(),dr.copy(e.ray).applyMatrix4(Sh),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let m=d[g],h=s[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,b=E;S<b;S+=3){let P=o.getX(S),L=o.getX(S+1),T=o.getX(S+2);r=_o(this,h,e,i,l,u,f,P,L,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let A=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);r=_o(this,s,e,i,l,u,f,A,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let m=d[g],h=s[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,b=E;S<b;S+=3){let P=S,L=S+1,T=S+2;r=_o(this,h,e,i,l,u,f,P,L,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let A=m,E=m+1,S=m+2;r=_o(this,s,e,i,l,u,f,A,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function $m(n,e,t,i,r,a,s,o){let c;if(e.side===tn?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===Ti,o),c===null)return null;vo.copy(o),vo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(vo);return l<t.near||l>t.far?null:{distance:l,point:vo.clone(),object:n}}function _o(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,mo),n.getVertexPosition(c,go),n.getVertexPosition(l,xo);let u=$m(n,e,t,i,mo,go,xo,wh);if(u){let f=new K;Wi.getBarycoord(wh,mo,go,xo,f),r&&(u.uv=Wi.getInterpolatedAttribute(r,o,c,l,f,new Je)),a&&(u.uv1=Wi.getInterpolatedAttribute(a,o,c,l,f,new Je)),s&&(u.normal=Wi.getInterpolatedAttribute(s,o,c,l,f,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new K,materialIndex:0};Wi.getNormal(mo,go,xo,d.normal),u.face=d,u.barycoord=f}return u}var ii=class n extends sn{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,a,4),g("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function g(x,m,h,A,E,S,b,P,L,T,y){let _=S/L,I=b/T,D=S/2,U=b/2,Y=P/2,$=L+1,V=T+1,se=0,Q=0,de=new K;for(let pe=0;pe<V;pe++){let Me=pe*I-U;for(let Pe=0;Pe<$;Pe++){let He=Pe*_-D;de[x]=He*A,de[m]=Me*E,de[h]=Y,l.push(de.x,de.y,de.z),de[x]=0,de[m]=0,de[h]=P>0?1:-1,u.push(de.x,de.y,de.z),f.push(Pe/L),f.push(1-pe/T),se+=1}}for(let pe=0;pe<T;pe++)for(let Me=0;Me<L;Me++){let Pe=d+Me+$*pe,He=d+Me+$*(pe+1),Ze=d+(Me+1)+$*(pe+1),Fe=d+(Me+1)+$*pe;c.push(Pe,He,Fe),c.push(He,Ze,Fe),Q+=6}o.addGroup(p,Q,y),p+=Q,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=br(n[t]);for(let r in i)e[r]=i[r]}return e}function Zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ju(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Gl={clone:br,merge:ln},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new K,Th=new Je,Ah=new Je,qt=class extends Xa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Wr=1,Do=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let a=new qt(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let s=new qt(Gr,Wr,e,t);s.layers=this.layers,this.add(s);let o=new qt(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let c=new qt(Gr,Wr,e,t);c.layers=this.layers,this.add(c);let l=new qt(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ya=class extends an{constructor(e=[],t=Mr,i,r,a,s,o,c,l,u){super(e,t,i,r,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ya(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ii(5,5,5),a=new on({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Ci});a.uniforms.tEquirect.value=t;let s=new vt(r,a),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=Yn),new Do(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Xn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),h=this._getHandJoint(l,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ka=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $a=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fo=class extends an{constructor(e=null,t=1,i=1,r,a,s,o,c,l=vn,u=vn,f,d){super(null,s,o,c,l,u,r,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends yn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new ft,Eh=new ft,Mo=[],Ch=new ti,e0=new ft,Fa=new vt,Ba=new Yi,yr=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Ch.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Ba.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),e.ray.intersectsSphere(Ba)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,qr),Eh.multiplyMatrices(i,qr),Fa.matrixWorld=Eh,Fa.raycast(e,Mo);for(let s=0,o=Mo.length;s<o;s++){let c=Mo[s];c.instanceId=a,c.object=this,t.push(c)}Mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(r*this.count),r,this.count,ul,Zn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Su=new K,t0=new K,n0=new je,xn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Su.subVectors(i,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n0.getNormalMatrix(e),r=this.coplanarPoint(Su).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new Yi,i0=new Je(.5,.5),So=new K,ta=class{constructor(e=new xn,t=new xn,i=new xn,r=new xn,a=new xn,s=new xn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],f=a[5],d=a[6],p=a[7],g=a[8],x=a[9],m=a[10],h=a[11],A=a[12],E=a[13],S=a[14],b=a[15];if(r[0].setComponents(l-s,p-u,h-g,b-A).normalize(),r[1].setComponents(l+s,p+u,h+g,b+A).normalize(),r[2].setComponents(l+o,p+f,h+x,b+E).normalize(),r[3].setComponents(l-o,p-f,h-x,b-E).normalize(),i)r[4].setComponents(c,d,m,S).normalize(),r[5].setComponents(l-c,p-d,h-m,b-S).normalize();else if(r[4].setComponents(l-c,p-d,h-m,b-S).normalize(),t===qn)r[5].setComponents(l+c,p+d,h+m,b+S).normalize();else if(t===Ha)r[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=i0.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(So.x=r.normal.x>0?e.max.x:e.min.x,So.y=r.normal.y>0?e.max.y:e.min.y,So.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vr=class extends an{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends an{constructor(e,t,i=Qi,r,a,s,o=vn,c=vn,l,u=$r,f=1){if(u!==$r&&u!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,a,s,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ja=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ri=class n extends sn{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let u=[],f=[],d=[],p=[],g=0,x=[],m=i/2,h=0;A(),s===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2));function A(){let S=new K,b=new K,P=0,L=(t-e)/i;for(let T=0;T<=a;T++){let y=[],_=T/a,I=_*(t-e)+e;for(let D=0;D<=r;D++){let U=D/r,Y=U*c+o,$=Math.sin(Y),V=Math.cos(Y);b.x=I*$,b.y=-_*i+m,b.z=I*V,f.push(b.x,b.y,b.z),S.set($,L,V).normalize(),d.push(S.x,S.y,S.z),p.push(U,1-_),y.push(g++)}x.push(y)}for(let T=0;T<r;T++)for(let y=0;y<a;y++){let _=x[y][T],I=x[y+1][T],D=x[y+1][T+1],U=x[y][T+1];(e>0||y!==0)&&(u.push(_,I,U),P+=3),(t>0||y!==a-1)&&(u.push(I,D,U),P+=3)}l.addGroup(h,P,0),h+=P}function E(S){let b=g,P=new Je,L=new K,T=0,y=S===!0?e:t,_=S===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;let I=g;for(let D=0;D<=r;D++){let Y=D/r*c+o,$=Math.cos(Y),V=Math.sin(Y);L.x=y*V,L.y=m*_,L.z=y*$,f.push(L.x,L.y,L.z),d.push(0,_,0),P.x=$*.5+.5,P.y=V*.5*_+.5,p.push(P.x,P.y),g++}for(let D=0;D<r;D++){let U=b+D,Y=I+D;S===!0?u.push(Y,Y+1,U):u.push(Y+1,Y,U),T+=3}l.addGroup(h,T,S===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class n extends ri{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bo=class n extends sn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),u(),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(a.slice(),3)),this.setAttribute("uv",new bt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let E=new K,S=new K,b=new K;for(let P=0;P<t.length;P+=3)p(t[P+0],E),p(t[P+1],S),p(t[P+2],b),c(E,S,b,A)}function c(A,E,S,b){let P=b+1,L=[];for(let T=0;T<=P;T++){L[T]=[];let y=A.clone().lerp(S,T/P),_=E.clone().lerp(S,T/P),I=P-T;for(let D=0;D<=I;D++)D===0&&T===P?L[T][D]=y:L[T][D]=y.clone().lerp(_,D/I)}for(let T=0;T<P;T++)for(let y=0;y<2*(P-T)-1;y++){let _=Math.floor(y/2);y%2===0?(d(L[T][_+1]),d(L[T+1][_]),d(L[T][_])):(d(L[T][_+1]),d(L[T+1][_+1]),d(L[T+1][_]))}}function l(A){let E=new K;for(let S=0;S<a.length;S+=3)E.x=a[S+0],E.y=a[S+1],E.z=a[S+2],E.normalize().multiplyScalar(A),a[S+0]=E.x,a[S+1]=E.y,a[S+2]=E.z}function u(){let A=new K;for(let E=0;E<a.length;E+=3){A.x=a[E+0],A.y=a[E+1],A.z=a[E+2];let S=m(A)/2/Math.PI+.5,b=h(A)/Math.PI+.5;s.push(S,1-b)}g(),f()}function f(){for(let A=0;A<s.length;A+=6){let E=s[A+0],S=s[A+2],b=s[A+4],P=Math.max(E,S,b),L=Math.min(E,S,b);P>.9&&L<.1&&(E<.2&&(s[A+0]+=1),S<.2&&(s[A+2]+=1),b<.2&&(s[A+4]+=1))}}function d(A){a.push(A.x,A.y,A.z)}function p(A,E){let S=A*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function g(){let A=new K,E=new K,S=new K,b=new K,P=new Je,L=new Je,T=new Je;for(let y=0,_=0;y<a.length;y+=9,_+=6){A.set(a[y+0],a[y+1],a[y+2]),E.set(a[y+3],a[y+4],a[y+5]),S.set(a[y+6],a[y+7],a[y+8]),P.set(s[_+0],s[_+1]),L.set(s[_+2],s[_+3]),T.set(s[_+4],s[_+5]),b.copy(A).add(E).add(S).divideScalar(3);let I=m(b);x(P,_+0,A,I),x(L,_+2,E,I),x(T,_+4,S,I)}}function x(A,E,S,b){b<0&&A.x===1&&(s[E]=A.x-1),S.x===0&&S.z===0&&(s[E]=b/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function h(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var es=class n extends Bo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Fn=class n extends sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,f=e/o,d=t/c,p=[],g=[],x=[],m=[];for(let h=0;h<u;h++){let A=h*d-s;for(let E=0;E<l;E++){let S=E*f-a;g.push(S,-A,0),x.push(0,0,1),m.push(E/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let A=0;A<o;A++){let E=A+l*h,S=A+l*(h+1),b=A+1+l*(h+1),P=A+1+l*h;p.push(E,S,P),p.push(S,b,P)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class n extends sn{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],u=[],f=e,d=(t-e)/r,p=new K,g=new Je;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let h=a+m/i*s;p.x=f*Math.cos(h),p.y=f*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let h=0;h<i;h++){let A=h+m,E=A,S=A+i+1,b=A+i+2,P=A+1;o.push(E,S,P),o.push(S,b,P)}}this.setIndex(o),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ai=class n extends sn{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,u=[],f=new K,d=new K,p=[],g=[],x=[],m=[];for(let h=0;h<=i;h++){let A=[],E=h/i,S=0;h===0&&s===0?S=.5/t:h===i&&c===Math.PI&&(S=-.5/t);for(let b=0;b<=t;b++){let P=b/t;f.x=-e*Math.cos(r+P*a)*Math.sin(s+E*o),f.y=e*Math.cos(s+E*o),f.z=e*Math.sin(r+P*a)*Math.sin(s+E*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(P+S,1-E),A.push(l++)}u.push(A)}for(let h=0;h<i;h++)for(let A=0;A<t;A++){let E=u[h][A+1],S=u[h][A],b=u[h+1][A],P=u[h+1][A+1];(h!==0||s>0)&&p.push(E,S,P),(h!==i-1||c<Math.PI)&&p.push(S,b,P)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ki=class n extends sn{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],u=new K,f=new K,d=new K;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let x=g/r*a,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,A=(r+1)*p+g;s.push(x,m,A),s.push(m,h,A)}this.setIndex(s),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $i=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var na=class extends ni{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ls,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var en=class extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ls,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},No=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function r0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _r=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zo=class extends _r{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Au:a=e,o=2*t-i;break;case Eu:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Au:s=e,c=2*i-t;break;case Eu:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,h=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let b=0;b!==o;++b)a[b]=h*s[u+b]+A*s[l+b]+E*s[c+b]+S*s[f+b];return a}},Ho=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==o;++d)a[d]=s[l+d]*f+s[c+d]*u;return a}},Vo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oa:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&r0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===wo,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*i,d=f-i,p=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let f=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ro;var Zi=class extends An{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Oa;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Go.prototype.ValueTypeName="color";var Wo=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Wo.prototype.ValueTypeName="number";var qo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ei.slerpFlat(a,0,s,l-o,s,l,c);return a}},ns=class extends An{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends An{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Oa;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Xo.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Yo=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bp=new Yo,ia=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=new WeakMap,Ko=class extends ia{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=To.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=Xr.get(s);f===void 0&&(f=[],Xr.set(s,f)),f.push({onLoad:t,onError:r})}return s}let o=Zr("img");function c(){u(),t&&t(this);let f=Xr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Xr.delete(this),a.manager.itemEnd(e)}function l(f){u(),r&&r(f),To.remove(`image:${e}`);let d=Xr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}Xr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),To.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}};var ra=class extends ia{constructor(e){super(e)}load(e,t,i,r){let a=new an,s=new Ko(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},aa=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},is=class extends aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bu=new ft,Rh=new K,Ph=new K,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rh),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var kh=new ft,Na=new K,wu=new K,Pu=class extends $o{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Na.setFromMatrixPosition(e.matrixWorld),i.position.copy(Na),wu.copy(i.position),wu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wu),i.updateMatrixWorld(),r.makeTranslation(-Na.x,-Na.y,-Na.z),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,i.coordinateSystem,i.reversedDepth)}},rs=class extends aa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},as=class extends Xa{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ku=class extends $o{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zo=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ju="\\[\\]\\.:\\/",a0=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",s0="[^"+ju.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",Qu),l0=/(WCOD+)?/.source.replace("WCOD",s0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),u0=new RegExp("^"+o0+l0+c0+f0+"$"),d0=["material","materials","bones","map"],Lu=class{constructor(e,t,i){let r=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);d0.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Lu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var Lh=new ft,os=class{constructor(e,t,i=0,r=1/0){this.ray=new Ga(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(e,t=!0,i=[]){return Iu(e,this,i,t),i.sort(Ih),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Iu(e[r],this,i,t);return i.sort(Ih),i}};function Ih(n,e){return n.distance-e.distance}function Iu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)Iu(a[s],e,t,!0)}}function ed(n,e,t,i){let r=h0(i);switch(t){case Wu:return n*e;case ul:return n*e/r.components*r.byteLength;case dl:return n*e/r.components*r.byteLength;case Xu:return n*e*2/r.components*r.byteLength;case hl:return n*e*2/r.components*r.byteLength;case qu:return n*e*3/r.components*r.byteLength;case Bn:return n*e*4/r.components*r.byteLength;case pl:return n*e*4/r.components*r.byteLength;case us:case ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hs:case ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:case yl:return Math.max(n,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(e,8)/2;case vl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Bl:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ol:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(n){switch(n){case $n:case zu:return{byteLength:1,components:1};case sa:case Hu:case er:return{byteLength:2,components:1};case cl:case fl:return{byteLength:2,components:4};case Qi:case ll:case Zn:return{byteLength:4,components:1};case Vu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function m0(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:a,update:s}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,Sx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:M0,aomap_fragment:S0,aomap_pars_fragment:b0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:E0,bsdfs:C0,iridescence_fragment:R0,bumpmap_pars_fragment:P0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:B0,color_vertex:N0,common:O0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:q0,colorspace_fragment:X0,colorspace_pars_fragment:Y0,envmap_fragment:K0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:lg,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:rg,lights_lambert_fragment:ag,lights_lambert_pars_fragment:sg,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:fg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:hg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Pg,morphtarget_pars_vertex:kg,morphtarget_vertex:Lg,normal_fragment_begin:Ig,normal_fragment_maps:Dg,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:qg,project_vertex:Xg,dithering_fragment:Yg,dithering_pars_fragment:Kg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:rx,specularmap_fragment:ax,specularmap_pars_fragment:sx,tonemapping_fragment:ox,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:fx,uv_pars_fragment:ux,uv_pars_vertex:dx,uv_vertex:hx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:yx,cube_vert:vx,cube_frag:_x,depth_vert:Mx,depth_frag:Sx,distanceRGBA_vert:bx,distanceRGBA_frag:wx,equirect_vert:Tx,equirect_frag:Ax,linedashed_vert:Ex,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Px,meshlambert_vert:kx,meshlambert_frag:Lx,meshmatcap_vert:Ix,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:Fx,meshphong_vert:Bx,meshphong_frag:Nx,meshphysical_vert:Ox,meshphysical_frag:zx,meshtoon_vert:Hx,meshtoon_frag:Vx,points_vert:Gx,points_frag:Wx,shadow_vert:qx,shadow_frag:Xx,sprite_vert:Yx,sprite_frag:Kx},Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},oi={basic:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ln([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ln([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ln([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ln([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ln([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ln([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:ln([Se.common,Se.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:ln([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Wl={r:0,b:0,g:0},wr=new Tn,$x=new ft;function Zx(n,e,t,i,r,a,s){let o=new Oe(0),c=a===!0?0:1,l,u,f=null,d=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function x(E){let S=!1,b=g(E);b===null?h(o,c):b&&b.isColor&&(h(b,1),S=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===cs)?(u===void 0&&(u=new vt(new ii(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:br(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),wr.copy(S.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(wr)),u.material.toneMapped=ct.getTransfer(b.colorSpace)!==Mt,(f!==b||d!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,d=b.version,p=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new vt(new Fn(2,2),new on({name:"BackgroundMaterial",uniforms:br(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function h(E,S){E.getRGB(Wl,Ju(n)),i.buffers.color.setClear(Wl.r,Wl.g,Wl.b,S,s)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,h(o,c)},render:x,addToRenderList:m,dispose:A}}function Jx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),a=r,s=!1;function o(_,I,D,U,Y){let $=!1,V=f(U,D,I);a!==V&&(a=V,l(a.object)),$=p(_,U,D,Y),$&&g(_,U,D,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,S(_,I,D,U),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function f(_,I,D){let U=D.wireframe===!0,Y=i[_.id];Y===void 0&&(Y={},i[_.id]=Y);let $=Y[I.id];$===void 0&&($={},Y[I.id]=$);let V=$[U];return V===void 0&&(V=d(c()),$[U]=V),V}function d(_){let I=[],D=[],U=[];for(let Y=0;Y<t;Y++)I[Y]=0,D[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function p(_,I,D,U){let Y=a.attributes,$=I.attributes,V=0,se=D.getAttributes();for(let Q in se)if(se[Q].location>=0){let pe=Y[Q],Me=$[Q];if(Me===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor)),pe===void 0||pe.attribute!==Me||Me&&pe.data!==Me.data)return!0;V++}return a.attributesNum!==V||a.index!==U}function g(_,I,D,U){let Y={},$=I.attributes,V=0,se=D.getAttributes();for(let Q in se)if(se[Q].location>=0){let pe=$[Q];pe===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));let Me={};Me.attribute=pe,pe&&pe.data&&(Me.data=pe.data),Y[Q]=Me,V++}a.attributes=Y,a.attributesNum=V,a.index=U}function x(){let _=a.newAttributes;for(let I=0,D=_.length;I<D;I++)_[I]=0}function m(_){h(_,0)}function h(_,I){let D=a.newAttributes,U=a.enabledAttributes,Y=a.attributeDivisors;D[_]=1,U[_]===0&&(n.enableVertexAttribArray(_),U[_]=1),Y[_]!==I&&(n.vertexAttribDivisor(_,I),Y[_]=I)}function A(){let _=a.newAttributes,I=a.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==_[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function E(_,I,D,U,Y,$,V){V===!0?n.vertexAttribIPointer(_,I,D,Y,$):n.vertexAttribPointer(_,I,D,U,Y,$)}function S(_,I,D,U){x();let Y=U.attributes,$=D.getAttributes(),V=I.defaultAttributeValues;for(let se in $){let Q=$[se];if(Q.location>=0){let de=Y[se];if(de===void 0&&(se==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),se==="instanceColor"&&_.instanceColor&&(de=_.instanceColor)),de!==void 0){let pe=de.normalized,Me=de.itemSize,Pe=e.get(de);if(Pe===void 0)continue;let He=Pe.buffer,Ze=Pe.type,Fe=Pe.bytesPerElement,ne=Ze===n.INT||Ze===n.UNSIGNED_INT||de.gpuType===ll;if(de.isInterleavedBufferAttribute){let W=de.data,q=W.stride,ee=de.offset;if(W.isInstancedInterleavedBuffer){for(let te=0;te<Q.locationSize;te++)h(Q.location+te,W.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let te=0;te<Q.locationSize;te++)m(Q.location+te);n.bindBuffer(n.ARRAY_BUFFER,He);for(let te=0;te<Q.locationSize;te++)E(Q.location+te,Me/Q.locationSize,Ze,pe,q*Fe,(ee+Me/Q.locationSize*te)*Fe,ne)}else{if(de.isInstancedBufferAttribute){for(let W=0;W<Q.locationSize;W++)h(Q.location+W,de.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let W=0;W<Q.locationSize;W++)m(Q.location+W);n.bindBuffer(n.ARRAY_BUFFER,He);for(let W=0;W<Q.locationSize;W++)E(Q.location+W,Me/Q.locationSize,Ze,pe,Me*Fe,Me/Q.locationSize*W*Fe,ne)}}else if(V!==void 0){let pe=V[se];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(Q.location,pe);break;case 3:n.vertexAttrib3fv(Q.location,pe);break;case 4:n.vertexAttrib4fv(Q.location,pe);break;default:n.vertexAttrib1fv(Q.location,pe)}}}}A()}function b(){T();for(let _ in i){let I=i[_];for(let D in I){let U=I[D];for(let Y in U)u(U[Y].object),delete U[Y];delete I[D]}delete i[_]}}function P(_){if(i[_.id]===void 0)return;let I=i[_.id];for(let D in I){let U=I[D];for(let Y in U)u(U[Y].object),delete U[Y];delete I[D]}delete i[_.id]}function L(_){for(let I in i){let D=i[I];if(D[_.id]===void 0)continue;let U=D[_.id];for(let Y in U)u(U[Y].object),delete U[Y];delete D[_.id]}}function T(){y(),s=!0,a!==r&&(a=r,l(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function jx(n,e,t){let i;function r(l){i=l}function a(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function s(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,i,1)}function c(l,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Qx(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(L){return!(L!==Bn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let T=L===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==$n&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Zn&&!T)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:b,maxSamples:P}}function e1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new xn,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||a&&!m)a?u(null):l();else{let A=a?0:i,E=A*4,S=h.clippingState||null;c.value=S,S=u(g,d,E,p);for(let b=0;b!==E;++b)S[b]=t[b];h.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let h=p+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,S=p;E!==x;++E,S+=4)s.copy(f[E]).applyMatrix4(A,o),s.normal.toArray(m,S),m[S+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function t1(n){let e=new WeakMap;function t(s,o){return o===al?s.mapping=Mr:o===sl&&(s.mapping=Sr),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===al||o===sl)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new Uo(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var fa=4,wp=[.125,.215,.35,.446,.526,.582],Er=20,td=new as,Tp=new Oe,nd=null,id=0,rd=0,ad=!1,Ar=(1+Math.sqrt(5))/2,ca=1/Ar,Ap=[new K(-Ar,ca,0),new K(Ar,ca,0),new K(-ca,0,Ar),new K(ca,0,Ar),new K(0,Ar,-ca),new K(0,Ar,ca),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],n1=new K,Yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=n1}=a;nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nd,id,rd),this._renderer.xr.enabled=ad,e.scissorTest=!1,ql(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:er,format:Bn,colorSpace:xr,depthBuffer:!1},r=Ep(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ep(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(a)),this._blurMaterial=r1(a,e,t)}return r}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,td)}_sceneToCubeUV(e,t,i,r,a){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Tp),f.toneMapping=Ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Kn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new vt(new ii,x),h=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,h=!0):(x.color.copy(Tp),h=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(c.up.set(0,l[E],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+u[E],a.y,a.z)):S===1?(c.up.set(0,0,l[E]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+u[E],a.z)):(c.up.set(0,l[E],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+u[E]));let b=this._cubeSize;ql(r,S*b,E>2?b:0,b,b),f.setRenderTarget(r),h&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Mr||e.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new vt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let c=this._cubeSize;ql(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,td)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ap[(r-a-1)%Ap.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new vt(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Er-1),x=a/g,m=isFinite(a)?1+Math.floor(u*x):Er;m>Er&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let h=[],A=0;for(let L=0;L<Er;++L){let T=L/x,y=Math.exp(-T*T/2);h.push(y),L===0?A+=y:L<m&&(A+=2*y)}for(let L=0;L<h.length;L++)h[L]=h[L]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;let S=this._sizeLods[r],b=3*S*(r>E-fa?r-E+fa:0),P=4*(this._cubeSize-S);ql(t,b,P,3*S,2*S),c.setRenderTarget(t),c.render(f,td)}};function i1(n){let e=[],t=[],i=[],r=n,a=n-fa+1+wp.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let c=1/o;s>n-fa?c=wp[s-n+fa-1]:s===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,m=2,h=1,A=new Float32Array(x*g*p),E=new Float32Array(m*g*p),S=new Float32Array(h*g*p);for(let P=0;P<p;P++){let L=P%3*2/3-1,T=P>2?0:-1,y=[L,T,0,L+2/3,T,0,L+2/3,T+1,0,L,T,0,L+2/3,T+1,0,L,T+1,0];A.set(y,x*g*P),E.set(d,m*g*P);let _=[P,P,P,P,P,P];S.set(_,h*g*P)}let b=new sn;b.setAttribute("position",new yn(A,x)),b.setAttribute("uv",new yn(E,m)),b.setAttribute("faceIndex",new yn(S,h)),e.push(b),r>fa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ep(n,e,t){let i=new Un(n,e,t);return i.texture.mapping=cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ql(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function r1(n,e,t){let i=new Float32Array(Er),r=new K(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:md(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cp(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:md(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Rp(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function md(){return`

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
	`}function a1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===al||c===sl,u=c===Mr||c===Sr;if(l||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yl(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Yl(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function s1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Jr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function o1(n,e,t,i){let r={},a=new WeakMap;function s(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete r[d.id];let p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let A=p.array;x=p.version;for(let E=0,S=A.length;E<S;E+=3){let b=A[E+0],P=A[E+1],L=A[E+2];d.push(b,P,P,L,L,b)}}else if(g!==void 0){let A=g.array;x=g.version;for(let E=0,S=A.length/3-1;E<S;E+=3){let b=E+0,P=E+1,L=E+2;d.push(b,P,P,L,L,b)}}else return;let m=new(Zu(d)?qa:Wa)(d,1);m.version=x;let h=a.get(f);h&&e.remove(h),a.set(f,m)}function u(f){let d=a.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function l1(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function c(d,p){n.drawElements(i,p,a,d*s),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,a,d*s,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function f(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/s,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,d,0,x,0,g);let h=0;for(let A=0;A<g;A++)h+=p[A]*x[A];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function c1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function f1(n,e,t){let i=new WeakMap,r=new gt;function a(s,o,c){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let y=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let P=new Float32Array(S*b*4*f),L=new Va(P,S,b,f);L.type=Zn,L.needsUpdate=!0;let T=E*4;for(let _=0;_<f;_++){let I=m[_],D=h[_],U=A[_],Y=S*b*4*_;for(let $=0;$<I.count;$++){let V=$*T;p===!0&&(r.fromBufferAttribute(I,$),P[Y+V+0]=r.x,P[Y+V+1]=r.y,P[Y+V+2]=r.z,P[Y+V+3]=0),g===!0&&(r.fromBufferAttribute(D,$),P[Y+V+4]=r.x,P[Y+V+5]=r.y,P[Y+V+6]=r.z,P[Y+V+7]=0),x===!0&&(r.fromBufferAttribute(U,$),P[Y+V+8]=r.x,P[Y+V+9]=r.y,P[Y+V+10]=r.z,P[Y+V+11]=U.itemSize===4?r.w:1)}}d={count:f,texture:L,size:new Je(S,b)},i.set(o,d),o.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function u1(n,e,t,i){let r=new WeakMap;function a(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function s(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:s}}var Kp=new an,Pp=new Ja(1,1),$p=new Va,Zp=new Io,Jp=new Ya,kp=[],Lp=[],Ip=new Float32Array(16),Dp=new Float32Array(9),Up=new Float32Array(4);function da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=kp[r];if(a===void 0&&(a=new Float32Array(r),kp[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $l(n,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function g1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Up.set(i),n.uniformMatrix2fv(this.addr,!1,Up),Yt(t,i)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),Yt(t,i)}}function y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Ip.set(i),n.uniformMatrix4fv(this.addr,!1,Ip),Yt(t,i)}}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function b1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function E1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Pp.compareFunction=Yu,a=Pp):a=Kp,t.setTexture2D(e||a,r)}function C1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Zp,r)}function R1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Jp,r)}function P1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$p,r)}function k1(n){switch(n){case 5126:return d1;case 35664:return h1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return v1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(n,e){n.uniform1fv(this.addr,e)}function I1(n,e){let t=da(e,this.size,2);n.uniform2fv(this.addr,t)}function D1(n,e){let t=da(e,this.size,3);n.uniform3fv(this.addr,t)}function U1(n,e){let t=da(e,this.size,4);n.uniform4fv(this.addr,t)}function F1(n,e){let t=da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B1(n,e){let t=da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function N1(n,e){let t=da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function O1(n,e){n.uniform1iv(this.addr,e)}function z1(n,e){n.uniform2iv(this.addr,e)}function H1(n,e){n.uniform3iv(this.addr,e)}function V1(n,e){n.uniform4iv(this.addr,e)}function G1(n,e){n.uniform1uiv(this.addr,e)}function W1(n,e){n.uniform2uiv(this.addr,e)}function q1(n,e){n.uniform3uiv(this.addr,e)}function X1(n,e){n.uniform4uiv(this.addr,e)}function Y1(n,e,t){let i=this.cache,r=e.length,a=$l(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Kp,a[s])}function K1(n,e,t){let i=this.cache,r=e.length,a=$l(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Zp,a[s])}function $1(n,e,t){let i=this.cache,r=e.length,a=$l(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Jp,a[s])}function Z1(n,e,t){let i=this.cache,r=e.length,a=$l(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||$p,a[s])}function J1(n){switch(n){case 5126:return L1;case 35664:return I1;case 35665:return D1;case 35666:return U1;case 35674:return F1;case 35675:return B1;case 35676:return N1;case 5124:case 35670:return O1;case 35667:case 35671:return z1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return G1;case 36294:return W1;case 36295:return q1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Z1}}var od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=k1(t.type)}},ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},sd=/(\w+)(\])?(\[|\.)?/g;function Fp(n,e){n.seq.push(e),n.map[e.id]=e}function j1(n,e,t){let i=n.name,r=i.length;for(sd.lastIndex=0;;){let a=sd.exec(i),s=sd.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){Fp(t,l===void 0?new od(o,n,e):new ld(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new cd(o),Fp(t,f)),t=f}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);j1(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Bp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q1=37297,ey=0;function ty(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var Np=new je;function ny(n){ct._getMatrix(Np,ct.workingColorSpace,n);let e=`mat3( ${Np.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case za:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Op(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+ty(n.getShaderSource(e),o)}else return a}function iy(n,e){let t=ny(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ry(n,e){let t;switch(e){case np:t="Linear";break;case ip:t="Reinhard";break;case rp:t="Cineon";break;case ap:t="ACESFilmic";break;case op:t="AgX";break;case lp:t="Neutral";break;case sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new K;function ay(){ct.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function oy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ly(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function xs(n){return n!==""}function zp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(n){return n.replace(cy,uy)}var fy=new Map;function uy(n,e){let t=et[e];if(t===void 0){let i=fy.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fd(t)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(n){return n.replace(dy,hy)}function hy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Gp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function py(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function my(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case Sr:e="ENVMAP_TYPE_CUBE";break;case cs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function xy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ls:e="ENVMAP_BLENDING_MULTIPLY";break;case ep:e="ENVMAP_BLENDING_MIX";break;case tp:e="ENVMAP_BLENDING_ADD";break}return e}function yy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vy(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=py(t),l=my(t),u=gy(t),f=xy(t),d=yy(t),p=sy(t),g=oy(a),x=r.createProgram(),m,h,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),h.length>0&&(h+=`
`)):(m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),h=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?et.tonemapping_pars_fragment:"",t.toneMapping!==Ri?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,iy("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),s=fd(s),s=zp(s,t),s=Hp(s,t),o=fd(o),o=zp(o,t),o=Hp(o,t),s=Vp(s),o=Vp(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let E=A+m+s,S=A+h+o,b=Bp(r,r.VERTEX_SHADER,E),P=Bp(r,r.FRAGMENT_SHADER,S);r.attachShader(x,b),r.attachShader(x,P),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(I){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(b)||"",Y=r.getShaderInfoLog(P)||"",$=D.trim(),V=U.trim(),se=Y.trim(),Q=!0,de=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,P);else{let pe=Op(r,b,"vertex"),Me=Op(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+pe+`
`+Me)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(V===""||se==="")&&(de=!1);de&&(I.diagnostics={runnable:Q,programLog:$,vertexShader:{log:V,prefix:m},fragmentShader:{log:se,prefix:h}})}r.deleteShader(b),r.deleteShader(P),T=new ua(r,x),y=ly(r,x)}let T;this.getUniforms=function(){return T===void 0&&L(this),T};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Q1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ey++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=P,this}var _y=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dd(e),t.set(e,i)),i}},dd=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function My(n,e,t,i,r,a,s){let o=new Qr,c=new ud,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,I,D,U){let Y=D.fog,$=U.geometry,V=y.isMeshStandardMaterial?D.environment:null,se=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),Q=se&&se.mapping===cs?se.image.height:null,de=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Me=pe!==void 0?pe.length:0,Pe=0;$.morphAttributes.position!==void 0&&(Pe=1),$.morphAttributes.normal!==void 0&&(Pe=2),$.morphAttributes.color!==void 0&&(Pe=3);let He,Ze,Fe,ne;if(de){let Ye=oi[de];He=Ye.vertexShader,Ze=Ye.fragmentShader}else He=y.vertexShader,Ze=y.fragmentShader,c.update(y),Fe=c.getVertexShaderID(y),ne=c.getFragmentShaderID(y);let W=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),ee=U.isInstancedMesh===!0,te=U.isBatchedMesh===!0,ge=!!y.map,Ue=!!y.matcap,z=!!se,Be=!!y.aoMap,Te=!!y.lightMap,Ce=!!y.bumpMap,Ee=!!y.normalMap,$e=!!y.displacementMap,ke=!!y.emissiveMap,Xe=!!y.metalnessMap,it=!!y.roughnessMap,dt=y.anisotropy>0,B=y.clearcoat>0,M=y.dispersion>0,j=y.iridescence>0,le=y.sheen>0,he=y.transmission>0,ae=dt&&!!y.anisotropyMap,Ie=B&&!!y.clearcoatMap,v=B&&!!y.clearcoatNormalMap,F=B&&!!y.clearcoatRoughnessMap,G=j&&!!y.iridescenceMap,C=j&&!!y.iridescenceThicknessMap,R=le&&!!y.sheenColorMap,N=le&&!!y.sheenRoughnessMap,O=!!y.specularMap,X=!!y.specularColorMap,xe=!!y.specularIntensityMap,H=he&&!!y.transmissionMap,ce=he&&!!y.thicknessMap,ue=!!y.gradientMap,ye=!!y.alphaMap,fe=y.alphaTest>0,oe=!!y.alphaHash,be=!!y.extensions,Ve=Ri;y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let at={shaderID:de,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:Ze,defines:y.defines,customVertexShaderID:Fe,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:te,batchingColor:te&&U._colorsTexture!==null,instancing:ee,instancingColor:ee&&U.instanceColor!==null,instancingMorph:ee&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:xr,alphaToCoverage:!!y.alphaToCoverage,map:ge,matcap:Ue,envMap:z,envMapMode:z&&se.mapping,envMapCubeUVHeight:Q,aoMap:Be,lightMap:Te,bumpMap:Ce,normalMap:Ee,displacementMap:d&&$e,emissiveMap:ke,normalMapObjectSpace:Ee&&y.normalMapType===dp,normalMapTangentSpace:Ee&&y.normalMapType===ms,metalnessMap:Xe,roughnessMap:it,anisotropy:dt,anisotropyMap:ae,clearcoat:B,clearcoatMap:Ie,clearcoatNormalMap:v,clearcoatRoughnessMap:F,dispersion:M,iridescence:j,iridescenceMap:G,iridescenceThicknessMap:C,sheen:le,sheenColorMap:R,sheenRoughnessMap:N,specularMap:O,specularColorMap:X,specularIntensityMap:xe,transmission:he,transmissionMap:H,thicknessMap:ce,gradientMap:ue,opaque:y.transparent===!1&&y.blending===mr&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:fe,alphaHash:oe,combine:y.combine,mapUv:ge&&x(y.map.channel),aoMapUv:Be&&x(y.aoMap.channel),lightMapUv:Te&&x(y.lightMap.channel),bumpMapUv:Ce&&x(y.bumpMap.channel),normalMapUv:Ee&&x(y.normalMap.channel),displacementMapUv:$e&&x(y.displacementMap.channel),emissiveMapUv:ke&&x(y.emissiveMap.channel),metalnessMapUv:Xe&&x(y.metalnessMap.channel),roughnessMapUv:it&&x(y.roughnessMap.channel),anisotropyMapUv:ae&&x(y.anisotropyMap.channel),clearcoatMapUv:Ie&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:C&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:R&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:N&&x(y.sheenRoughnessMap.channel),specularMapUv:O&&x(y.specularMap.channel),specularColorMapUv:X&&x(y.specularColorMap.channel),specularIntensityMapUv:xe&&x(y.specularIntensityMap.channel),transmissionMapUv:H&&x(y.transmissionMap.channel),thicknessMapUv:ce&&x(y.thicknessMap.channel),alphaMapUv:ye&&x(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ee||dt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&(ge||ye),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ge&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function h(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)_.push(I),_.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(A(_,y),E(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function A(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function E(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){let _=g[y.type],I;if(_){let D=oi[_];I=Gl.clone(D.uniforms)}else I=y.uniforms;return I}function b(y,_){let I;for(let D=0,U=u.length;D<U;D++){let Y=u[D];if(Y.cacheKey===_){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new vy(n,_,y,a),u.push(I)),I}function P(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function L(y){c.remove(y)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:b,releaseProgram:P,releaseShaderCache:L,programs:u,dispose:T}}function Sy(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function by(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qp(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f,d,p,g,x,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=m),e++,h}function o(f,d,p,g,x,m){let h=s(f,d,p,g,x,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(f,d,p,g,x,m){let h=s(f,d,p,g,x,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(f,d){t.length>1&&t.sort(f||by),i.length>1&&i.sort(d||Wp),r.length>1&&r.sort(d||Wp)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:c,finish:u,sort:l}}function wy(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new qp,n.set(i,[s])):r>=a.length?(s=new qp,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ty(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Oe};break;case"SpotLight":t={position:new K,direction:new K,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ey=0;function Cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ry(n){let e=new Ty,t=Ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let r=new K,a=new ft,s=new ft;function o(l){let u=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,h=0,A=0,E=0,S=0,b=0,P=0,L=0;l.sort(Cy);for(let y=0,_=l.length;y<_;y++){let I=l[y],D=I.color,U=I.intensity,Y=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*U,f+=D.g*U,d+=D.b*U;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],U);L++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let se=I.shadow,Q=t.get(I);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=I.shadow.matrix,A++}i.directional[p]=V,p++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(D).multiplyScalar(U),V.distance=Y,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[x]=V;let se=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,se.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[x]=se.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=$,S++}x++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(D).multiplyScalar(U),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let se=I.shadow,Q=t.get(I);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,Q.shadowCameraNear=se.camera.near,Q.shadowCameraFar=se.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=I.shadow.matrix,E++}i.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(U),V.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[h]=V,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==h||T.numDirectionalShadows!==A||T.numPointShadows!==E||T.numSpotShadows!==S||T.numSpotMaps!==b||T.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=h,T.numDirectionalShadows=A,T.numPointShadows=E,T.numSpotShadows=S,T.numSpotMaps=b,T.numLightProbes=L,i.version=Ey++)}function c(l,u){let f=0,d=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let h=0,A=l.length;h<A;h++){let E=l[h];if(E.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(E.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),s.identity(),a.copy(E.matrixWorld),a.premultiply(m),s.extractRotation(a),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),g++}else if(E.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Xp(n){let e=new Ry(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:s}}function Py(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Xp(n),e.set(r,[o])):a>=s.length?(o=new Xp(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Iy(n,e,t){let i=new ta,r=new Je,a=new Je,s=new gt,o=new No({depthPacking:up}),c=new Oo,l={},u=t.maxTextureSize,f={[Ti]:tn,[tn]:Ti,[En]:En},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:ky,fragmentShader:Ly}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let h=this.type;this.render=function(P,L,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=n.getRenderTarget(),_=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=h!==si&&this.type===si,Y=h===si&&this.type!==si;for(let $=0,V=P.length;$<V;$++){let se=P[$],Q=se.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let de=Q.getFrameExtents();if(r.multiply(de),a.copy(Q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/de.x),r.x=a.x*de.x,Q.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/de.y),r.y=a.y*de.y,Q.mapSize.y=a.y)),Q.map===null||U===!0||Y===!0){let Me=this.type!==si?{minFilter:vn,magFilter:vn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Un(r.x,r.y,Me),Q.map.texture.name=se.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let pe=Q.getViewportCount();for(let Me=0;Me<pe;Me++){let Pe=Q.getViewport(Me);s.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),D.viewport(s),Q.updateMatrices(se,Me),i=Q.getFrustum(),S(L,T,Q.camera,se,this.type)}Q.isPointLightShadow!==!0&&this.type===si&&A(Q,T),Q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(y,_,I)};function A(P,L){let T=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Un(r.x,r.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(L,null,T,d,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(L,null,T,p,x,null)}function E(P,L,T,y){let _=null,I=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)_=I;else if(_=T.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let D=_.uuid,U=L.uuid,Y=l[D];Y===void 0&&(Y={},l[D]=Y);let $=Y[U];$===void 0&&($=_.clone(),Y[U]=$,L.addEventListener("dispose",b)),_=$}if(_.visible=L.visible,_.wireframe=L.wireframe,y===si?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:f[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=n.properties.get(_);D.light=T}return _}function S(P,L,T,y,_){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===si)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);let U=e.update(P),Y=P.material;if(Array.isArray(Y)){let $=U.groups;for(let V=0,se=$.length;V<se;V++){let Q=$[V],de=Y[Q.materialIndex];if(de&&de.visible){let pe=E(P,de,y,_);P.onBeforeShadow(n,P,L,T,U,pe,Q),n.renderBufferDirect(T,null,U,pe,P,Q),P.onAfterShadow(n,P,L,T,U,pe,Q)}}}else if(Y.visible){let $=E(P,Y,y,_);P.onBeforeShadow(n,P,L,T,U,$,null),n.renderBufferDirect(T,null,U,$,P,null),P.onAfterShadow(n,P,L,T,U,$,null)}}let D=P.children;for(let U=0,Y=D.length;U<Y;U++)S(D[U],L,T,y,_)}function b(P){P.target.removeEventListener("dispose",b);for(let T in l){let y=l[T],_=P.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var Dy={[jo]:Qo,[el]:il,[tl]:rl,[gr]:nl,[Qo]:jo,[il]:el,[rl]:tl,[nl]:gr};function Uy(n,e){function t(){let H=!1,ce=new gt,ue=null,ye=new gt(0,0,0,0);return{setMask:function(fe){ue!==fe&&!H&&(n.colorMask(fe,fe,fe,fe),ue=fe)},setLocked:function(fe){H=fe},setClear:function(fe,oe,be,Ve,at){at===!0&&(fe*=Ve,oe*=Ve,be*=Ve),ce.set(fe,oe,be,Ve),ye.equals(ce)===!1&&(n.clearColor(fe,oe,be,Ve),ye.copy(ce))},reset:function(){H=!1,ue=null,ye.set(-1,0,0,0)}}}function i(){let H=!1,ce=!1,ue=null,ye=null,fe=null;return{setReversed:function(oe){if(ce!==oe){let be=e.get("EXT_clip_control");oe?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ce=oe;let Ve=fe;fe=null,this.setClear(Ve)}},getReversed:function(){return ce},setTest:function(oe){oe?W(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(oe){ue!==oe&&!H&&(n.depthMask(oe),ue=oe)},setFunc:function(oe){if(ce&&(oe=Dy[oe]),ye!==oe){switch(oe){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case tl:n.depthFunc(n.EQUAL);break;case nl:n.depthFunc(n.GEQUAL);break;case il:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=oe}},setLocked:function(oe){H=oe},setClear:function(oe){fe!==oe&&(ce&&(oe=1-oe),n.clearDepth(oe),fe=oe)},reset:function(){H=!1,ue=null,ye=null,fe=null,ce=!1}}}function r(){let H=!1,ce=null,ue=null,ye=null,fe=null,oe=null,be=null,Ve=null,at=null;return{setTest:function(Ye){H||(Ye?W(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!H&&(n.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,Et,Kt){(ue!==Ye||ye!==Et||fe!==Kt)&&(n.stencilFunc(Ye,Et,Kt),ue=Ye,ye=Et,fe=Kt)},setOp:function(Ye,Et,Kt){(oe!==Ye||be!==Et||Ve!==Kt)&&(n.stencilOp(Ye,Et,Kt),oe=Ye,be=Et,Ve=Kt)},setLocked:function(Ye){H=Ye},setClear:function(Ye){at!==Ye&&(n.clearStencil(Ye),at=Ye)},reset:function(){H=!1,ce=null,ue=null,ye=null,fe=null,oe=null,be=null,Ve=null,at=null}}}let a=new t,s=new i,o=new r,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,h=null,A=null,E=null,S=null,b=null,P=null,L=new Oe(0,0,0),T=0,y=!1,_=null,I=null,D=null,U=null,Y=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=se>=1):Q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=se>=2);let de=null,pe={},Me=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),He=new gt().fromArray(Me),Ze=new gt().fromArray(Pe);function Fe(H,ce,ue,ye){let fe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(H,oe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<ue;be++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ce+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return oe}let ne={};ne[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),W(n.DEPTH_TEST),s.setFunc(gr),Ce(!1),Ee(Du),W(n.CULL_FACE),Be(Ci);function W(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function q(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ee(H,ce){return f[H]!==ce?(n.bindFramebuffer(H,ce),f[H]=ce,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function te(H,ce){let ue=p,ye=!1;if(H){ue=d.get(ce),ue===void 0&&(ue=[],d.set(ce,ue));let fe=H.textures;if(ue.length!==fe.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,be=fe.length;oe<be;oe++)ue[oe]=n.COLOR_ATTACHMENT0+oe;ue.length=fe.length,ye=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ue)}function ge(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let Ue={[Xi]:n.FUNC_ADD,[Bh]:n.FUNC_SUBTRACT,[Nh]:n.FUNC_REVERSE_SUBTRACT};Ue[Oh]=n.MIN,Ue[zh]=n.MAX;let z={[Hh]:n.ZERO,[Vh]:n.ONE,[Gh]:n.SRC_COLOR,[Ao]:n.SRC_ALPHA,[$h]:n.SRC_ALPHA_SATURATE,[Yh]:n.DST_COLOR,[qh]:n.DST_ALPHA,[Wh]:n.ONE_MINUS_SRC_COLOR,[Eo]:n.ONE_MINUS_SRC_ALPHA,[Kh]:n.ONE_MINUS_DST_COLOR,[Xh]:n.ONE_MINUS_DST_ALPHA,[Zh]:n.CONSTANT_COLOR,[Jh]:n.ONE_MINUS_CONSTANT_COLOR,[jh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(H,ce,ue,ye,fe,oe,be,Ve,at,Ye){if(H===Ci){x===!0&&(q(n.BLEND),x=!1);return}if(x===!1&&(W(n.BLEND),x=!0),H!==Fh){if(H!==m||Ye!==y){if((h!==Xi||S!==Xi)&&(n.blendEquation(n.FUNC_ADD),h=Xi,S=Xi),Ye)switch(H){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFunc(n.ONE,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,E=null,b=null,P=null,L.set(0,0,0),T=0,m=H,y=Ye}return}fe=fe||ce,oe=oe||ue,be=be||ye,(ce!==h||fe!==S)&&(n.blendEquationSeparate(Ue[ce],Ue[fe]),h=ce,S=fe),(ue!==A||ye!==E||oe!==b||be!==P)&&(n.blendFuncSeparate(z[ue],z[ye],z[oe],z[be]),A=ue,E=ye,b=oe,P=be),(Ve.equals(L)===!1||at!==T)&&(n.blendColor(Ve.r,Ve.g,Ve.b,at),L.copy(Ve),T=at),m=H,y=!1}function Te(H,ce){H.side===En?q(n.CULL_FACE):W(n.CULL_FACE);let ue=H.side===tn;ce&&(ue=!ue),Ce(ue),H.blending===mr&&H.transparent===!1?Be(Ci):Be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),a.setMask(H.colorWrite);let ye=H.stencilWrite;o.setTest(ye),ye&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ke(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function Ee(H){H!==Dh?(W(n.CULL_FACE),H!==I&&(H===Du?n.cullFace(n.BACK):H===Uh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),I=H}function $e(H){H!==D&&(V&&n.lineWidth(H),D=H)}function ke(H,ce,ue){H?(W(n.POLYGON_OFFSET_FILL),(U!==ce||Y!==ue)&&(n.polygonOffset(ce,ue),U=ce,Y=ue)):q(n.POLYGON_OFFSET_FILL)}function Xe(H){H?W(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function it(H){H===void 0&&(H=n.TEXTURE0+$-1),de!==H&&(n.activeTexture(H),de=H)}function dt(H,ce,ue){ue===void 0&&(de===null?ue=n.TEXTURE0+$-1:ue=de);let ye=pe[ue];ye===void 0&&(ye={type:void 0,texture:void 0},pe[ue]=ye),(ye.type!==H||ye.texture!==ce)&&(de!==ue&&(n.activeTexture(ue),de=ue),n.bindTexture(H,ce||ne[H]),ye.type=H,ye.texture=ce)}function B(){let H=pe[de];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function v(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function F(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function C(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function R(H){He.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),He.copy(H))}function N(H){Ze.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Ze.copy(H))}function O(H,ce){let ue=l.get(ce);ue===void 0&&(ue=new WeakMap,l.set(ce,ue));let ye=ue.get(H);ye===void 0&&(ye=n.getUniformBlockIndex(ce,H.name),ue.set(H,ye))}function X(H,ce){let ye=l.get(ce).get(H);c.get(ce)!==ye&&(n.uniformBlockBinding(ce,ye,H.__bindingPointIndex),c.set(ce,ye))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,pe={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,h=null,A=null,E=null,S=null,b=null,P=null,L=new Oe(0,0,0),T=0,y=!1,_=null,I=null,D=null,U=null,Y=null,He.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:W,disable:q,bindFramebuffer:ee,drawBuffers:te,useProgram:ge,setBlending:Be,setMaterial:Te,setFlipSided:Ce,setCullFace:Ee,setLineWidth:$e,setPolygonOffset:ke,setScissorTest:Xe,activeTexture:it,bindTexture:dt,unbindTexture:B,compressedTexImage2D:M,compressedTexImage3D:j,texImage2D:G,texImage3D:C,updateUBOMapping:O,uniformBlockBinding:X,texStorage2D:v,texStorage3D:F,texSubImage2D:le,texSubImage3D:he,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ie,scissor:R,viewport:N,reset:xe}}function Fy(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,M){return p?new OffscreenCanvas(B,M):Zr("canvas")}function x(B,M,j){let le=1,he=dt(B);if((he.width>j||he.height>j)&&(le=j/Math.max(he.width,he.height)),le<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ae=Math.floor(le*he.width),Ie=Math.floor(le*he.height);f===void 0&&(f=g(ae,Ie));let v=M?g(ae,Ie):f;return v.width=ae,v.height=Ie,v.getContext("2d").drawImage(B,0,0,ae,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ae+"x"+Ie+")."),v}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),B;return B}function m(B){return B.generateMipmaps}function h(B){n.generateMipmap(B)}function A(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(B,M,j,le,he=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ae=M;if(M===n.RED&&(j===n.FLOAT&&(ae=n.R32F),j===n.HALF_FLOAT&&(ae=n.R16F),j===n.UNSIGNED_BYTE&&(ae=n.R8)),M===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ae=n.R8UI),j===n.UNSIGNED_SHORT&&(ae=n.R16UI),j===n.UNSIGNED_INT&&(ae=n.R32UI),j===n.BYTE&&(ae=n.R8I),j===n.SHORT&&(ae=n.R16I),j===n.INT&&(ae=n.R32I)),M===n.RG&&(j===n.FLOAT&&(ae=n.RG32F),j===n.HALF_FLOAT&&(ae=n.RG16F),j===n.UNSIGNED_BYTE&&(ae=n.RG8)),M===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ae=n.RG8UI),j===n.UNSIGNED_SHORT&&(ae=n.RG16UI),j===n.UNSIGNED_INT&&(ae=n.RG32UI),j===n.BYTE&&(ae=n.RG8I),j===n.SHORT&&(ae=n.RG16I),j===n.INT&&(ae=n.RG32I)),M===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),j===n.UNSIGNED_INT&&(ae=n.RGB32UI),j===n.BYTE&&(ae=n.RGB8I),j===n.SHORT&&(ae=n.RGB16I),j===n.INT&&(ae=n.RGB32I)),M===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),j===n.UNSIGNED_INT&&(ae=n.RGBA32UI),j===n.BYTE&&(ae=n.RGBA8I),j===n.SHORT&&(ae=n.RGBA16I),j===n.INT&&(ae=n.RGBA32I)),M===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),M===n.RGBA){let Ie=he?za:ct.getTransfer(le);j===n.FLOAT&&(ae=n.RGBA32F),j===n.HALF_FLOAT&&(ae=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ae=Ie===Mt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function S(B,M){let j;return B?M===null||M===Qi||M===oa?j=n.DEPTH24_STENCIL8:M===Zn?j=n.DEPTH32F_STENCIL8:M===sa&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===oa?j=n.DEPTH_COMPONENT24:M===Zn?j=n.DEPTH_COMPONENT32F:M===sa&&(j=n.DEPTH_COMPONENT16),j}function b(B,M){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==vn&&B.minFilter!==Yn?Math.log2(Math.max(M.width,M.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?M.mipmaps.length:1}function P(B){let M=B.target;M.removeEventListener("dispose",P),T(M),M.isVideoTexture&&u.delete(M)}function L(B){let M=B.target;M.removeEventListener("dispose",L),_(M)}function T(B){let M=i.get(B);if(M.__webglInit===void 0)return;let j=B.source,le=d.get(j);if(le){let he=le[M.__cacheKey];he.usedTimes--,he.usedTimes===0&&y(B),Object.keys(le).length===0&&d.delete(j)}i.remove(B)}function y(B){let M=i.get(B);n.deleteTexture(M.__webglTexture);let j=B.source,le=d.get(j);delete le[M.__cacheKey],s.memory.textures--}function _(B){let M=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let he=0;he<M.__webglFramebuffer[le].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[le][he]);else n.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)n.deleteFramebuffer(M.__webglFramebuffer[le]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=B.textures;for(let le=0,he=j.length;le<he;le++){let ae=i.get(j[le]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),s.memory.textures--),i.remove(j[le])}i.remove(B)}let I=0;function D(){I=0}function U(){let B=I;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),I+=1,B}function Y(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()}function $(B,M){let j=i.get(B);if(B.isVideoTexture&&Xe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&j.__version!==B.version){let le=B.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(j,B,M);return}}else B.isExternalTexture&&(j.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+M)}function V(B,M){let j=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){ne(j,B,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+M)}function se(B,M){let j=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){ne(j,B,M);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+M)}function Q(B,M){let j=i.get(B);if(B.version>0&&j.__version!==B.version){W(j,B,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+M)}let de={[Kr]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Co]:n.MIRRORED_REPEAT},pe={[vn]:n.NEAREST,[cp]:n.NEAREST_MIPMAP_NEAREST,[fs]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},Me={[hp]:n.NEVER,[vp]:n.ALWAYS,[pp]:n.LESS,[Yu]:n.LEQUAL,[mp]:n.EQUAL,[yp]:n.GEQUAL,[gp]:n.GREATER,[xp]:n.NOTEQUAL};function Pe(B,M){if(M.type===Zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Yn||M.magFilter===ol||M.magFilter===fs||M.magFilter===ji||M.minFilter===Yn||M.minFilter===ol||M.minFilter===fs||M.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,de[M.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,de[M.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,de[M.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,pe[M.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,pe[M.minFilter]),M.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==fs&&M.minFilter!==ji||M.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function He(B,M){let j=!1;B.__webglInit===void 0&&(B.__webglInit=!0,M.addEventListener("dispose",P));let le=M.source,he=d.get(le);he===void 0&&(he={},d.set(le,he));let ae=Y(M);if(ae!==B.__cacheKey){he[ae]===void 0&&(he[ae]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,j=!0),he[ae].usedTimes++;let Ie=he[B.__cacheKey];Ie!==void 0&&(he[B.__cacheKey].usedTimes--,Ie.usedTimes===0&&y(M)),B.__cacheKey=ae,B.__webglTexture=he[ae].texture}return j}function Ze(B,M,j){return Math.floor(Math.floor(B/j)/M)}function Fe(B,M,j,le){let ae=B.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,j,le,M.data);else{ae.sort((C,R)=>C.start-R.start);let Ie=0;for(let C=1;C<ae.length;C++){let R=ae[Ie],N=ae[C],O=R.start+R.count,X=Ze(N.start,M.width,4),xe=Ze(R.start,M.width,4);N.start<=O+1&&X===xe&&Ze(N.start+N.count-1,M.width,4)===X?R.count=Math.max(R.count,N.start+N.count-R.start):(++Ie,ae[Ie]=N)}ae.length=Ie+1;let v=n.getParameter(n.UNPACK_ROW_LENGTH),F=n.getParameter(n.UNPACK_SKIP_PIXELS),G=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let C=0,R=ae.length;C<R;C++){let N=ae[C],O=Math.floor(N.start/4),X=Math.ceil(N.count/4),xe=O%M.width,H=Math.floor(O/M.width),ce=X,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,xe,H,ce,ue,j,le,M.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,v),n.pixelStorei(n.UNPACK_SKIP_PIXELS,F),n.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function ne(B,M,j){let le=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=n.TEXTURE_3D);let he=He(B,M),ae=M.source;t.bindTexture(le,B.__webglTexture,n.TEXTURE0+j);let Ie=i.get(ae);if(ae.version!==Ie.__version||he===!0){t.activeTexture(n.TEXTURE0+j);let v=ct.getPrimaries(ct.workingColorSpace),F=M.colorSpace===Pi?null:ct.getPrimaries(M.colorSpace),G=M.colorSpace===Pi||v===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let C=x(M.image,!1,r.maxTextureSize);C=it(M,C);let R=a.convert(M.format,M.colorSpace),N=a.convert(M.type),O=E(M.internalFormat,R,N,M.colorSpace,M.isVideoTexture);Pe(le,M);let X,xe=M.mipmaps,H=M.isVideoTexture!==!0,ce=Ie.__version===void 0||he===!0,ue=ae.dataReady,ye=b(M,C);if(M.isDepthTexture)O=S(M.format===la,M.type),ce&&(H?t.texStorage2D(n.TEXTURE_2D,1,O,C.width,C.height):t.texImage2D(n.TEXTURE_2D,0,O,C.width,C.height,0,R,N,null));else if(M.isDataTexture)if(xe.length>0){H&&ce&&t.texStorage2D(n.TEXTURE_2D,ye,O,xe[0].width,xe[0].height);for(let fe=0,oe=xe.length;fe<oe;fe++)X=xe[fe],H?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,X.width,X.height,R,N,X.data):t.texImage2D(n.TEXTURE_2D,fe,O,X.width,X.height,0,R,N,X.data);M.generateMipmaps=!1}else H?(ce&&t.texStorage2D(n.TEXTURE_2D,ye,O,C.width,C.height),ue&&Fe(M,C,R,N)):t.texImage2D(n.TEXTURE_2D,0,O,C.width,C.height,0,R,N,C.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,O,xe[0].width,xe[0].height,C.depth);for(let fe=0,oe=xe.length;fe<oe;fe++)if(X=xe[fe],M.format!==Bn)if(R!==null)if(H){if(ue)if(M.layerUpdates.size>0){let be=ed(X.width,X.height,M.format,M.type);for(let Ve of M.layerUpdates){let at=X.data.subarray(Ve*be/X.data.BYTES_PER_ELEMENT,(Ve+1)*be/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ve,X.width,X.height,1,R,at)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,X.width,X.height,C.depth,R,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,O,X.width,X.height,C.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,X.width,X.height,C.depth,R,N,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,O,X.width,X.height,C.depth,0,R,N,X.data)}else{H&&ce&&t.texStorage2D(n.TEXTURE_2D,ye,O,xe[0].width,xe[0].height);for(let fe=0,oe=xe.length;fe<oe;fe++)X=xe[fe],M.format!==Bn?R!==null?H?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,X.width,X.height,R,X.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,O,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,X.width,X.height,R,N,X.data):t.texImage2D(n.TEXTURE_2D,fe,O,X.width,X.height,0,R,N,X.data)}else if(M.isDataArrayTexture)if(H){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,O,C.width,C.height,C.depth),ue)if(M.layerUpdates.size>0){let fe=ed(C.width,C.height,M.format,M.type);for(let oe of M.layerUpdates){let be=C.data.subarray(oe*fe/C.data.BYTES_PER_ELEMENT,(oe+1)*fe/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,C.width,C.height,1,R,N,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,R,N,C.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,C.width,C.height,C.depth,0,R,N,C.data);else if(M.isData3DTexture)H?(ce&&t.texStorage3D(n.TEXTURE_3D,ye,O,C.width,C.height,C.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,R,N,C.data)):t.texImage3D(n.TEXTURE_3D,0,O,C.width,C.height,C.depth,0,R,N,C.data);else if(M.isFramebufferTexture){if(ce)if(H)t.texStorage2D(n.TEXTURE_2D,ye,O,C.width,C.height);else{let fe=C.width,oe=C.height;for(let be=0;be<ye;be++)t.texImage2D(n.TEXTURE_2D,be,O,fe,oe,0,R,N,null),fe>>=1,oe>>=1}}else if(xe.length>0){if(H&&ce){let fe=dt(xe[0]);t.texStorage2D(n.TEXTURE_2D,ye,O,fe.width,fe.height)}for(let fe=0,oe=xe.length;fe<oe;fe++)X=xe[fe],H?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,R,N,X):t.texImage2D(n.TEXTURE_2D,fe,O,R,N,X);M.generateMipmaps=!1}else if(H){if(ce){let fe=dt(C);t.texStorage2D(n.TEXTURE_2D,ye,O,fe.width,fe.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,R,N,C)}else t.texImage2D(n.TEXTURE_2D,0,O,R,N,C);m(M)&&h(le),Ie.__version=ae.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function W(B,M,j){if(M.image.length!==6)return;let le=He(B,M),he=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+j);let ae=i.get(he);if(he.version!==ae.__version||le===!0){t.activeTexture(n.TEXTURE0+j);let Ie=ct.getPrimaries(ct.workingColorSpace),v=M.colorSpace===Pi?null:ct.getPrimaries(M.colorSpace),F=M.colorSpace===Pi||Ie===v?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let G=M.isCompressedTexture||M.image[0].isCompressedTexture,C=M.image[0]&&M.image[0].isDataTexture,R=[];for(let oe=0;oe<6;oe++)!G&&!C?R[oe]=x(M.image[oe],!0,r.maxCubemapSize):R[oe]=C?M.image[oe].image:M.image[oe],R[oe]=it(M,R[oe]);let N=R[0],O=a.convert(M.format,M.colorSpace),X=a.convert(M.type),xe=E(M.internalFormat,O,X,M.colorSpace),H=M.isVideoTexture!==!0,ce=ae.__version===void 0||le===!0,ue=he.dataReady,ye=b(M,N);Pe(n.TEXTURE_CUBE_MAP,M);let fe;if(G){H&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,xe,N.width,N.height);for(let oe=0;oe<6;oe++){fe=R[oe].mipmaps;for(let be=0;be<fe.length;be++){let Ve=fe[be];M.format!==Bn?O!==null?H?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Ve.width,Ve.height,O,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,xe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Ve.width,Ve.height,O,X,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,xe,Ve.width,Ve.height,0,O,X,Ve.data)}}}else{if(fe=M.mipmaps,H&&ce){fe.length>0&&ye++;let oe=dt(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,xe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(C){H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,R[oe].width,R[oe].height,O,X,R[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,R[oe].width,R[oe].height,0,O,X,R[oe].data);for(let be=0;be<fe.length;be++){let at=fe[be].image[oe].image;H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,at.width,at.height,O,X,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,xe,at.width,at.height,0,O,X,at.data)}}else{H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,O,X,R[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,O,X,R[oe]);for(let be=0;be<fe.length;be++){let Ve=fe[be];H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,O,X,Ve.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,xe,O,X,Ve.image[oe])}}}m(M)&&h(n.TEXTURE_CUBE_MAP),ae.__version=he.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function q(B,M,j,le,he,ae){let Ie=a.convert(j.format,j.colorSpace),v=a.convert(j.type),F=E(j.internalFormat,Ie,v,j.colorSpace),G=i.get(M),C=i.get(j);if(C.__renderTarget=M,!G.__hasExternalTextures){let R=Math.max(1,M.width>>ae),N=Math.max(1,M.height>>ae);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ae,F,R,N,M.depth,0,Ie,v,null):t.texImage2D(he,ae,F,R,N,0,Ie,v,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,he,C.__webglTexture,0,$e(M)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,he,C.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(B,M,j){if(n.bindRenderbuffer(n.RENDERBUFFER,B),M.depthBuffer){let le=M.depthTexture,he=le&&le.isDepthTexture?le.type:null,ae=S(M.stencilBuffer,he),Ie=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,v=$e(M);ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,v,ae,M.width,M.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,v,ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ae,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,B)}else{let le=M.textures;for(let he=0;he<le.length;he++){let ae=le[he],Ie=a.convert(ae.format,ae.colorSpace),v=a.convert(ae.type),F=E(ae.internalFormat,Ie,v,ae.colorSpace),G=$e(M);j&&ke(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,F,M.width,M.height):ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,F,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,F,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(B,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(M.depthTexture);le.__renderTarget=M,(!le.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);let he=le.__webglTexture,ae=$e(M);if(M.depthTexture.format===$r)ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(M.depthTexture.format===la)ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function ge(B){let M=i.get(B),j=B.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==B.depthTexture){let le=B.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let he=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",he)};le.addEventListener("dispose",he),M.__depthDisposeCallback=he}M.__boundDepthTexture=le}if(B.depthTexture&&!M.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let le=B.texture.mipmaps;le&&le.length>0?te(M.__webglFramebuffer[0],B):te(M.__webglFramebuffer,B)}else if(j){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=n.createRenderbuffer(),ee(M.__webglDepthbuffer[le],B,!1);else{let he=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ae)}}else{let le=B.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ee(M.__webglDepthbuffer,B,!1);else{let he=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(B,M,j){let le=i.get(B);M!==void 0&&q(le.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ge(B)}function z(B){let M=B.texture,j=i.get(B),le=i.get(M);B.addEventListener("dispose",L);let he=B.textures,ae=B.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=M.version,s.memory.textures++),ae){j.__webglFramebuffer=[];for(let v=0;v<6;v++)if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer[v]=[];for(let F=0;F<M.mipmaps.length;F++)j.__webglFramebuffer[v][F]=n.createFramebuffer()}else j.__webglFramebuffer[v]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer=[];for(let v=0;v<M.mipmaps.length;v++)j.__webglFramebuffer[v]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let v=0,F=he.length;v<F;v++){let G=i.get(he[v]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),s.memory.textures++)}if(B.samples>0&&ke(B)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let v=0;v<he.length;v++){let F=he[v];j.__webglColorRenderbuffer[v]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[v]);let G=a.convert(F.format,F.colorSpace),C=a.convert(F.type),R=E(F.internalFormat,G,C,F.colorSpace,B.isXRRenderTarget===!0),N=$e(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,N,R,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+v,n.RENDERBUFFER,j.__webglColorRenderbuffer[v])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(j.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,M);for(let v=0;v<6;v++)if(M.mipmaps&&M.mipmaps.length>0)for(let F=0;F<M.mipmaps.length;F++)q(j.__webglFramebuffer[v][F],B,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+v,F);else q(j.__webglFramebuffer[v],B,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0);m(M)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let v=0,F=he.length;v<F;v++){let G=he[v],C=i.get(G),R=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(R=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,C.__webglTexture),Pe(R,G),q(j.__webglFramebuffer,B,G,n.COLOR_ATTACHMENT0+v,R,0),m(G)&&h(R)}t.unbindTexture()}else{let v=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(v=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(v,le.__webglTexture),Pe(v,M),M.mipmaps&&M.mipmaps.length>0)for(let F=0;F<M.mipmaps.length;F++)q(j.__webglFramebuffer[F],B,M,n.COLOR_ATTACHMENT0,v,F);else q(j.__webglFramebuffer,B,M,n.COLOR_ATTACHMENT0,v,0);m(M)&&h(v),t.unbindTexture()}B.depthBuffer&&ge(B)}function Be(B){let M=B.textures;for(let j=0,le=M.length;j<le;j++){let he=M[j];if(m(he)){let ae=A(B),Ie=i.get(he).__webglTexture;t.bindTexture(ae,Ie),h(ae),t.unbindTexture()}}}let Te=[],Ce=[];function Ee(B){if(B.samples>0){if(ke(B)===!1){let M=B.textures,j=B.width,le=B.height,he=n.COLOR_BUFFER_BIT,ae=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(B),v=M.length>1;if(v)for(let G=0;G<M.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let F=B.texture.mipmaps;F&&F.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let G=0;G<M.length;G++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),v){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[G]);let C=i.get(M[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,j,le,0,0,j,le,he,n.NEAREST),c===!0&&(Te.length=0,Ce.length=0,Te.push(n.COLOR_ATTACHMENT0+G),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Te.push(ae),Ce.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),v)for(let G=0;G<M.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[G]);let C=i.get(M[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let M=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function $e(B){return Math.min(r.maxSamples,B.samples)}function ke(B){let M=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xe(B){let M=s.render.frame;u.get(B)!==M&&(u.set(B,M),B.update())}function it(B,M){let j=B.colorSpace,le=B.format,he=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||j!==xr&&j!==Pi&&(ct.getTransfer(j)===Mt?(le!==Bn||he!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),M}function dt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=se,this.setTextureCube=Q,this.rebindTextures=Ue,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ke}function By(n,e){function t(i,r=Pi){let a,s=ct.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Bn)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===la)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===Xu)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===us||i===ds||i===hs||i===ps)if(s===Mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===us)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ds)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ps)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===us)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ds)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ps)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===yl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ml)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===_l||i===Ml)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===vl||i===_l)return s===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ml)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===bl||i===wl||i===Tl||i===Al||i===El||i===Cl||i===Rl||i===Pl||i===kl||i===Ll||i===Il||i===Dl||i===Ul)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Sl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fl||i===Bl||i===Nl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Fl)return s===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ol||i===zl||i===Hl||i===Vl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ol)return a.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:Ny,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends Ai{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new hd,h={},A=t.getContextAttributes(),E=null,S=null,b=[],P=[],L=new Je,T=null,y=new qt;y.viewport=new gt;let _=new qt;_.viewport=new gt;let I=[y,_],D=new Zo,U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let W=b[ne];return W===void 0&&(W=new ea,b[ne]=W),W.getTargetRaySpace()},this.getControllerGrip=function(ne){let W=b[ne];return W===void 0&&(W=new ea,b[ne]=W),W.getGripSpace()},this.getHand=function(ne){let W=b[ne];return W===void 0&&(W=new ea,b[ne]=W),W.getHandSpace()};function $(ne){let W=P.indexOf(ne.inputSource);if(W===-1)return;let q=b[W];q!==void 0&&(q.update(ne.inputSource,ne.frame,l||s),q.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",se);for(let ne=0;ne<b.length;ne++){let W=P[ne];W!==null&&(P[ne]=null,b[ne].disconnect(W))}U=null,Y=null,m.reset();for(let ne in h)delete h[ne];e.setRenderTarget(E),p=null,d=null,f=null,r=null,S=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",V),r.addEventListener("inputsourceschange",se),A.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ee=null,te=null;A.depth&&(te=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=A.stencil?la:$r,ee=A.stencil?oa:Qi);let ge={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Un(d.textureWidth,d.textureHeight,{format:Bn,type:$n,depthTexture:new Ja(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Un(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(ne){for(let W=0;W<ne.removed.length;W++){let q=ne.removed[W],ee=P.indexOf(q);ee>=0&&(P[ee]=null,b[ee].disconnect(q))}for(let W=0;W<ne.added.length;W++){let q=ne.added[W],ee=P.indexOf(q);if(ee===-1){for(let ge=0;ge<b.length;ge++)if(ge>=P.length){P.push(q),ee=ge;break}else if(P[ge]===null){P[ge]=q,ee=ge;break}if(ee===-1)break}let te=b[ee];te&&te.connect(q)}}let Q=new K,de=new K;function pe(ne,W,q){Q.setFromMatrixPosition(W.matrixWorld),de.setFromMatrixPosition(q.matrixWorld);let ee=Q.distanceTo(de),te=W.projectionMatrix.elements,ge=q.projectionMatrix.elements,Ue=te[14]/(te[10]-1),z=te[14]/(te[10]+1),Be=(te[9]+1)/te[5],Te=(te[9]-1)/te[5],Ce=(te[8]-1)/te[0],Ee=(ge[8]+1)/ge[0],$e=Ue*Ce,ke=Ue*Ee,Xe=ee/(-Ce+Ee),it=Xe*-Ce;if(W.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(it),ne.translateZ(Xe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),te[10]===-1)ne.projectionMatrix.copy(W.projectionMatrix),ne.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let dt=Ue+Xe,B=z+Xe,M=$e-it,j=ke+(ee-it),le=Be*z/B*dt,he=Te*z/B*dt;ne.projectionMatrix.makePerspective(M,j,le,he,dt,B),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Me(ne,W){W===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(W.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let W=ne.near,q=ne.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(q=m.depthFar)),D.near=_.near=y.near=W,D.far=_.far=y.far=q,(U!==D.near||Y!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,Y=D.far),D.layers.mask=ne.layers.mask|6,y.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let ee=ne.parent,te=D.cameras;Me(D,ee);for(let ge=0;ge<te.length;ge++)Me(te[ge],ee);te.length===2?pe(D,y,_):D.projectionMatrix.copy(y.projectionMatrix),Pe(ne,D,ee)};function Pe(ne,W,q){q===null?ne.matrix.copy(W.matrixWorld):(ne.matrix.copy(q.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(W.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(W.projectionMatrix),ne.projectionMatrixInverse.copy(W.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Po*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(ne){return h[ne]};let He=null;function Ze(ne,W){if(u=W.getViewerPose(l||s),g=W,u!==null){let q=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ee=!1;q.length!==D.cameras.length&&(D.cameras.length=0,ee=!0);for(let z=0;z<q.length;z++){let Be=q[z],Te=null;if(p!==null)Te=p.getViewport(Be);else{let Ee=f.getViewSubImage(d,Be);Te=Ee.viewport,z===0&&(e.setRenderTargetTextures(S,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(S))}let Ce=I[z];Ce===void 0&&(Ce=new qt,Ce.layers.enable(z),Ce.viewport=new gt,I[z]=Ce),Ce.matrix.fromArray(Be.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Be.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Te.x,Te.y,Te.width,Te.height),z===0&&(D.matrix.copy(Ce.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ee===!0&&D.cameras.push(Ce)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let z=f.getDepthInformation(q[0]);z&&z.isValid&&z.texture&&m.init(z,r.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let z=0;z<q.length;z++){let Be=q[z].camera;if(Be){let Te=h[Be];Te||(Te=new ja,h[Be]=Te);let Ce=f.getCameraImage(Be);Te.sourceTexture=Ce}}}}for(let q=0;q<b.length;q++){let ee=P[q],te=b[q];ee!==null&&te!==void 0&&te.update(ee,W,l||s)}He&&He(ne,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}let Fe=new Yp;Fe.setAnimationLoop(Ze),this.setAnimationLoop=function(ne){He=ne},this.dispose=function(){}}},Tr=new Tn,zy=new ft;function Hy(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Ju(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,A,E,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(m,h):h.isMeshToonMaterial?(a(m,h),f(m,h)):h.isMeshPhongMaterial?(a(m,h),u(m,h)):h.isMeshStandardMaterial?(a(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(a(m,h),g(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),x(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,A,E):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===tn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===tn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let A=e.get(h),E=A.envMap,S=A.envMapRotation;E&&(m.envMap.value=E,Tr.copy(S),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(Tr)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,A,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*A,m.scale.value=E*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,A){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===tn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let A=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vy(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,E){let S=E.program;i.uniformBlockBinding(A,S)}function l(A,E){let S=r[A.id];S===void 0&&(g(A),S=u(A),r[A.id]=S,A.addEventListener("dispose",m));let b=E.program;i.updateUBOMapping(A,b);let P=e.render.frame;a[A.id]!==P&&(d(A),a[A.id]=P)}function u(A){let E=f();A.__bindingPointIndex=E;let S=n.createBuffer(),b=A.__size,P=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function f(){for(let A=0;A<o;A++)if(s.indexOf(A)===-1)return s.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let E=r[A.id],S=A.uniforms,b=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let P=0,L=S.length;P<L;P++){let T=Array.isArray(S[P])?S[P]:[S[P]];for(let y=0,_=T.length;y<_;y++){let I=T[y];if(p(I,P,y,b)===!0){let D=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],Y=0;for(let $=0;$<U.length;$++){let V=U[$],se=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,D+Y,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,Y),Y+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,E,S,b){let P=A.value,L=E+"_"+S;if(b[L]===void 0)return typeof P=="number"||typeof P=="boolean"?b[L]=P:b[L]=P.clone(),!0;{let T=b[L];if(typeof P=="number"||typeof P=="boolean"){if(T!==P)return b[L]=P,!0}else if(T.equals(P)===!1)return T.copy(P),!0}return!1}function g(A){let E=A.uniforms,S=0,b=16;for(let L=0,T=E.length;L<T;L++){let y=Array.isArray(E[L])?E[L]:[E[L]];for(let _=0,I=y.length;_<I;_++){let D=y[_],U=Array.isArray(D.value)?D.value:[D.value];for(let Y=0,$=U.length;Y<$;Y++){let V=U[Y],se=x(V),Q=S%b,de=Q%se.boundary,pe=Q+de;S+=de,pe!==0&&b-pe<se.storage&&(S+=b-pe),D.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=se.storage}}}let P=S%b;return P>0&&(S+=b-P),A.__size=S,A.__cache={},this}function x(A){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function m(A){let E=A.target;E.removeEventListener("dispose",m);let S=s.indexOf(E.__bindingPointIndex);s.splice(S,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete a[E.id]}function h(){for(let A in r)n.deleteBuffer(r[A]);s=[],r={},a={}}return{bind:c,update:l,dispose:h}}var Kl=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,A=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,b=!1;this._outputColorSpace=Wt;let P=0,L=0,T=null,y=-1,_=null,I=new gt,D=new gt,U=null,Y=new Oe(0),$=0,V=t.width,se=t.height,Q=1,de=null,pe=null,Me=new gt(0,0,V,se),Pe=new gt(0,0,V,se),He=!1,Ze=new ta,Fe=!1,ne=!1,W=new ft,q=new K,ee=new gt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ue(){return T===null?Q:1}let z=i;function Be(w,Z){return t.getContext(w,Z)}try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",fe,!1),z===null){let Z="webgl2";if(z=Be(Z,w),z===null)throw Be(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Te,Ce,Ee,$e,ke,Xe,it,dt,B,M,j,le,he,ae,Ie,v,F,G,C,R,N,O,X,xe;function H(){Te=new s1(z),Te.init(),O=new By(z,Te),Ce=new Qx(z,Te,e,O),Ee=new Uy(z,Te),Ce.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),$e=new c1(z),ke=new Sy,Xe=new Fy(z,Te,Ee,ke,Ce,O,$e),it=new t1(S),dt=new a1(S),B=new m0(z),X=new Jx(z,B),M=new o1(z,B,$e,X),j=new u1(z,M,B,$e),C=new f1(z,Ce,Xe),v=new e1(ke),le=new My(S,it,dt,Te,Ce,X,v),he=new Hy(S,ke),ae=new wy,Ie=new Py(Te),G=new Zx(S,it,dt,Ee,j,p,c),F=new Iy(S,j,Ce),xe=new Vy(z,$e,Ce,Ee),R=new jx(z,Te,$e),N=new l1(z,Te,$e),$e.programs=le.programs,S.capabilities=Ce,S.extensions=Te,S.properties=ke,S.renderLists=ae,S.shadowMap=F,S.state=Ee,S.info=$e}H();let ce=new pd(S,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(V,se,!1))},this.getSize=function(w){return w.set(V,se)},this.setSize=function(w,Z,ie=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,se=Z,t.width=Math.floor(w*Q),t.height=Math.floor(Z*Q),ie===!0&&(t.style.width=w+"px",t.style.height=Z+"px"),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(V*Q,se*Q).floor()},this.setDrawingBufferSize=function(w,Z,ie){V=w,se=Z,Q=ie,t.width=Math.floor(w*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,w,Z)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,Z,ie,re){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,Z,ie,re),Ee.viewport(I.copy(Me).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,Z,ie,re){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,Z,ie,re),Ee.scissor(D.copy(Pe).multiplyScalar(Q).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(w){Ee.setScissorTest(He=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(w=!0,Z=!0,ie=!0){let re=0;if(w){let J=!1;if(T!==null){let ve=T.texture.format;J=ve===pl||ve===hl||ve===dl}if(J){let ve=T.texture.type,Ae=ve===$n||ve===Qi||ve===sa||ve===oa||ve===cl||ve===fl,De=G.getClearColor(),Le=G.getClearAlpha(),We=De.r,Ke=De.g,Ne=De.b;Ae?(g[0]=We,g[1]=Ke,g[2]=Ne,g[3]=Le,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=We,x[1]=Ke,x[2]=Ne,x[3]=Le,z.clearBufferiv(z.COLOR,0,x))}else re|=z.COLOR_BUFFER_BIT}Z&&(re|=z.DEPTH_BUFFER_BIT),ie&&(re|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),G.dispose(),ae.dispose(),Ie.dispose(),ke.dispose(),it.dispose(),dt.dispose(),j.dispose(),X.dispose(),xe.dispose(),le.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Kt),ce.removeEventListener("sessionend",kn),Qn.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=$e.autoReset,Z=F.enabled,ie=F.autoUpdate,re=F.needsUpdate,J=F.type;H(),$e.autoReset=w,F.enabled=Z,F.autoUpdate=ie,F.needsUpdate=re,F.type=J}function fe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){let Z=w.target;Z.removeEventListener("dispose",oe),be(Z)}function be(w){Ve(w),ke.remove(w)}function Ve(w){let Z=ke.get(w).programs;Z!==void 0&&(Z.forEach(function(ie){le.releaseProgram(ie)}),w.isShaderMaterial&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,ie,re,J,ve){Z===null&&(Z=te);let Ae=J.isMesh&&J.matrixWorld.determinant()<0,De=_m(w,Z,ie,re,J);Ee.setMaterial(re,Ae);let Le=ie.index,We=1;if(re.wireframe===!0){if(Le=M.getWireframeAttribute(ie),Le===void 0)return;We=2}let Ke=ie.drawRange,Ne=ie.attributes.position,st=Ke.start*We,St=(Ke.start+Ke.count)*We;ve!==null&&(st=Math.max(st,ve.start*We),St=Math.min(St,(ve.start+ve.count)*We)),Le!==null?(st=Math.max(st,0),St=Math.min(St,Le.count)):Ne!=null&&(st=Math.max(st,0),St=Math.min(St,Ne.count));let Dt=St-st;if(Dt<0||Dt===1/0)return;X.setup(J,re,De,ie,Le);let Ct,wt=R;if(Le!==null&&(Ct=B.get(Le),wt=N,wt.setIndex(Ct)),J.isMesh)re.wireframe===!0?(Ee.setLineWidth(re.wireframeLinewidth*Ue()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if(J.isLine){let Ge=re.linewidth;Ge===void 0&&(Ge=1),Ee.setLineWidth(Ge*Ue()),J.isLineSegments?wt.setMode(z.LINES):J.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else J.isPoints?wt.setMode(z.POINTS):J.isSprite&&wt.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ge=J._multiDrawStarts,Lt=J._multiDrawCounts,ht=J._multiDrawCount,_n=Le?B.get(Le).bytesPerElement:1,Pr=ke.get(re).currentProgram.getUniforms();for(let Mn=0;Mn<ht;Mn++)Pr.setValue(z,"_gl_DrawID",Mn),wt.render(Ge[Mn]/_n,Lt[Mn])}else if(J.isInstancedMesh)wt.renderInstances(st,Dt,J.count);else if(ie.isInstancedBufferGeometry){let Ge=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Lt=Math.min(ie.instanceCount,Ge);wt.renderInstances(st,Dt,Lt)}else wt.render(st,Dt)};function at(w,Z,ie){w.transparent===!0&&w.side===En&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,Cs(w,Z,ie),w.side=Ti,w.needsUpdate=!0,Cs(w,Z,ie),w.side=En):Cs(w,Z,ie)}this.compile=function(w,Z,ie=null){ie===null&&(ie=w),h=Ie.get(ie),h.init(Z),E.push(h),ie.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),w!==ie&&w.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),h.setupLights();let re=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ve=J.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let De=ve[Ae];at(De,ie,J),re.add(De)}else at(ve,ie,J),re.add(ve)}),h=E.pop(),re},this.compileAsync=function(w,Z,ie=null){let re=this.compile(w,Z,ie);return new Promise(J=>{function ve(){if(re.forEach(function(Ae){ke.get(Ae).currentProgram.isReady()&&re.delete(Ae)}),re.size===0){J(w);return}setTimeout(ve,10)}Te.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ye=null;function Et(w){Ye&&Ye(w)}function Kt(){Qn.stop()}function kn(){Qn.start()}let Qn=new Yp;Qn.setAnimationLoop(Et),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(w){Ye=w,ce.setAnimationLoop(w),w===null?Qn.stop():Qn.start()},ce.addEventListener("sessionstart",Kt),ce.addEventListener("sessionend",kn),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Z),Z=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,Z,T),h=Ie.get(w,E.length),h.init(Z),E.push(h),W.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ze.setFromProjectionMatrix(W,qn,Z.reversedDepth),ne=this.localClippingEnabled,Fe=v.init(this.clippingPlanes,ne),m=ae.get(w,A.length),m.init(),A.push(m),ce.enabled===!0&&ce.isPresenting===!0){let ve=S.xr.getDepthSensingMesh();ve!==null&&ac(ve,Z,-1/0,S.sortObjects)}ac(w,Z,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(de,pe),ge=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ge&&G.addToRenderList(m,w),this.info.render.frame++,Fe===!0&&v.beginShadows();let ie=h.state.shadowsArray;F.render(ie,w,Z),Fe===!0&&v.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,J=m.transmissive;if(h.setupLights(),Z.isArrayCamera){let ve=Z.cameras;if(J.length>0)for(let Ae=0,De=ve.length;Ae<De;Ae++){let Le=ve[Ae];Pd(re,J,w,Le)}ge&&G.render(w);for(let Ae=0,De=ve.length;Ae<De;Ae++){let Le=ve[Ae];Rd(m,w,Le,Le.viewport)}}else J.length>0&&Pd(re,J,w,Z),ge&&G.render(w),Rd(m,w,Z);T!==null&&L===0&&(Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(S,w,Z),X.resetDefaultState(),y=-1,_=null,E.pop(),E.length>0?(h=E[E.length-1],Fe===!0&&v.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ac(w,Z,ie,re){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)ie=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ze.intersectsSprite(w)){re&&ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(W);let Ae=j.update(w),De=w.material;De.visible&&m.push(w,Ae,De,ie,ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ze.intersectsObject(w))){let Ae=j.update(w),De=w.material;if(re&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ee.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ee.copy(Ae.boundingSphere.center)),ee.applyMatrix4(w.matrixWorld).applyMatrix4(W)),Array.isArray(De)){let Le=Ae.groups;for(let We=0,Ke=Le.length;We<Ke;We++){let Ne=Le[We],st=De[Ne.materialIndex];st&&st.visible&&m.push(w,Ae,st,ie,ee.z,Ne)}}else De.visible&&m.push(w,Ae,De,ie,ee.z,null)}}let ve=w.children;for(let Ae=0,De=ve.length;Ae<De;Ae++)ac(ve[Ae],Z,ie,re)}function Rd(w,Z,ie,re){let J=w.opaque,ve=w.transmissive,Ae=w.transparent;h.setupLightsView(ie),Fe===!0&&v.setGlobalState(S.clippingPlanes,ie),re&&Ee.viewport(I.copy(re)),J.length>0&&Es(J,Z,ie),ve.length>0&&Es(ve,Z,ie),Ae.length>0&&Es(Ae,Z,ie),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Pd(w,Z,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[re.id]===void 0&&(h.state.transmissionRenderTarget[re.id]=new Un(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?er:$n,minFilter:ji,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ve=h.state.transmissionRenderTarget[re.id],Ae=re.viewport||I;ve.setSize(Ae.z*S.transmissionResolutionScale,Ae.w*S.transmissionResolutionScale);let De=S.getRenderTarget(),Le=S.getActiveCubeFace(),We=S.getActiveMipmapLevel();S.setRenderTarget(ve),S.getClearColor(Y),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),ge&&G.render(ie);let Ke=S.toneMapping;S.toneMapping=Ri;let Ne=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),h.setupLightsView(re),Fe===!0&&v.setGlobalState(S.clippingPlanes,re),Es(w,ie,re),Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve),Te.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let St=0,Dt=Z.length;St<Dt;St++){let Ct=Z[St],wt=Ct.object,Ge=Ct.geometry,Lt=Ct.material,ht=Ct.group;if(Lt.side===En&&wt.layers.test(re.layers)){let _n=Lt.side;Lt.side=tn,Lt.needsUpdate=!0,kd(wt,ie,re,Ge,Lt,ht),Lt.side=_n,Lt.needsUpdate=!0,st=!0}}st===!0&&(Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve))}S.setRenderTarget(De,Le,We),S.setClearColor(Y,$),Ne!==void 0&&(re.viewport=Ne),S.toneMapping=Ke}function Es(w,Z,ie){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,ve=w.length;J<ve;J++){let Ae=w[J],De=Ae.object,Le=Ae.geometry,We=Ae.group,Ke=Ae.material;Ke.allowOverride===!0&&re!==null&&(Ke=re),De.layers.test(ie.layers)&&kd(De,Z,ie,Le,Ke,We)}}function kd(w,Z,ie,re,J,ve){w.onBeforeRender(S,Z,ie,re,J,ve),w.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(S,Z,ie,re,w,ve),J.transparent===!0&&J.side===En&&J.forceSinglePass===!1?(J.side=tn,J.needsUpdate=!0,S.renderBufferDirect(ie,Z,re,J,w,ve),J.side=Ti,J.needsUpdate=!0,S.renderBufferDirect(ie,Z,re,J,w,ve),J.side=En):S.renderBufferDirect(ie,Z,re,J,w,ve),w.onAfterRender(S,Z,ie,re,J,ve)}function Cs(w,Z,ie){Z.isScene!==!0&&(Z=te);let re=ke.get(w),J=h.state.lights,ve=h.state.shadowsArray,Ae=J.state.version,De=le.getParameters(w,J.state,ve,Z,ie),Le=le.getProgramCacheKey(De),We=re.programs;re.environment=w.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(w.isMeshStandardMaterial?dt:it).get(w.envMap||re.environment),re.envMapRotation=re.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",oe),We=new Map,re.programs=We);let Ke=We.get(Le);if(Ke!==void 0){if(re.currentProgram===Ke&&re.lightsStateVersion===Ae)return Id(w,De),Ke}else De.uniforms=le.getUniforms(w),w.onBeforeCompile(De,S),Ke=le.acquireProgram(De,Le),We.set(Le,Ke),re.uniforms=De.uniforms;let Ne=re.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=v.uniform),Id(w,De),re.needsLights=Sm(w),re.lightsStateVersion=Ae,re.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.directionalShadowMap.value=J.state.directionalShadowMap,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotShadowMap.value=J.state.spotShadowMap,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMap.value=J.state.pointShadowMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),re.currentProgram=Ke,re.uniformsList=null,Ke}function Ld(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=ua.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function Id(w,Z){let ie=ke.get(w);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function _m(w,Z,ie,re,J){Z.isScene!==!0&&(Z=te),Xe.resetTextureUnits();let ve=Z.fog,Ae=re.isMeshStandardMaterial?Z.environment:null,De=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xr,Le=(re.isMeshStandardMaterial?dt:it).get(re.envMap||Ae),We=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ke=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ne=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,St=!!ie.morphAttributes.color,Dt=Ri;re.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Dt=S.toneMapping);let Ct=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,Ge=ke.get(re),Lt=h.state.lights;if(Fe===!0&&(ne===!0||w!==_)){let cn=w===_&&re.id===y;v.setState(re,w,cn)}let ht=!1;re.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Lt.state.version||Ge.outputColorSpace!==De||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Le||re.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==v.numPlanes||Ge.numIntersection!==v.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==Ke||Ge.morphTargets!==Ne||Ge.morphNormals!==st||Ge.morphColors!==St||Ge.toneMapping!==Dt||Ge.morphTargetsCount!==wt)&&(ht=!0):(ht=!0,Ge.__version=re.version);let _n=Ge.currentProgram;ht===!0&&(_n=Cs(re,Z,J));let Pr=!1,Mn=!1,xa=!1,It=_n.getUniforms(),Ln=Ge.uniforms;if(Ee.useProgram(_n.program)&&(Pr=!0,Mn=!0,xa=!0),re.id!==y&&(y=re.id,Mn=!0),Pr||_!==w){Ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),It.setValue(z,"projectionMatrix",w.projectionMatrix),It.setValue(z,"viewMatrix",w.matrixWorldInverse);let mn=It.map.cameraPosition;mn!==void 0&&mn.setValue(z,q.setFromMatrixPosition(w.matrixWorld)),Ce.logarithmicDepthBuffer&&It.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Mn=!0,xa=!0)}if(J.isSkinnedMesh){It.setOptional(z,J,"bindMatrix"),It.setOptional(z,J,"bindMatrixInverse");let cn=J.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),It.setValue(z,"boneTexture",cn.boneTexture,Xe))}J.isBatchedMesh&&(It.setOptional(z,J,"batchingTexture"),It.setValue(z,"batchingTexture",J._matricesTexture,Xe),It.setOptional(z,J,"batchingIdTexture"),It.setValue(z,"batchingIdTexture",J._indirectTexture,Xe),It.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&It.setValue(z,"batchingColorTexture",J._colorsTexture,Xe));let In=ie.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&C.update(J,ie,_n),(Mn||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,It.setValue(z,"receiveShadow",J.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Ln.envMap.value=Le,Ln.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Z.environment!==null&&(Ln.envMapIntensity.value=Z.environmentIntensity),Mn&&(It.setValue(z,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&Mm(Ln,xa),ve&&re.fog===!0&&he.refreshFogUniforms(Ln,ve),he.refreshMaterialUniforms(Ln,re,Q,se,h.state.transmissionRenderTarget[w.id]),ua.upload(z,Ld(Ge),Ln,Xe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(ua.upload(z,Ld(Ge),Ln,Xe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(z,"center",J.center),It.setValue(z,"modelViewMatrix",J.modelViewMatrix),It.setValue(z,"normalMatrix",J.normalMatrix),It.setValue(z,"modelMatrix",J.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let cn=re.uniformsGroups;for(let mn=0,sc=cn.length;mn<sc;mn++){let nr=cn[mn];xe.update(nr,_n),xe.bind(nr,_n)}}return _n}function Mm(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function Sm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,Z,ie){let re=ke.get(w);re.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ke.get(w.texture).__webglTexture=Z,ke.get(w.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Z){let ie=ke.get(w);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0};let bm=z.createFramebuffer();this.setRenderTarget=function(w,Z=0,ie=0){T=w,P=Z,L=ie;let re=!0,J=null,ve=!1,Ae=!1;if(w){let Le=ke.get(w);if(Le.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(z.FRAMEBUFFER,null),re=!1;else if(Le.__webglFramebuffer===void 0)Xe.setupRenderTarget(w);else if(Le.__hasExternalTextures)Xe.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ne=w.depthTexture;if(Le.__boundDepthTexture!==Ne){if(Ne!==null&&ke.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);let Ke=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[Z])?J=Ke[Z][ie]:J=Ke[Z],ve=!0):w.samples>0&&Xe.useMultisampledRTT(w)===!1?J=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[ie]:J=Ke,I.copy(w.viewport),D.copy(w.scissor),U=w.scissorTest}else I.copy(Me).multiplyScalar(Q).floor(),D.copy(Pe).multiplyScalar(Q).floor(),U=He;if(ie!==0&&(J=bm),Ee.bindFramebuffer(z.FRAMEBUFFER,J)&&re&&Ee.drawBuffers(w,J),Ee.viewport(I),Ee.scissor(D),Ee.setScissorTest(U),ve){let Le=ke.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le.__webglTexture,ie)}else if(Ae){let Le=Z;for(let We=0;We<w.textures.length;We++){let Ke=ke.get(w.textures[We]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+We,Ke.__webglTexture,ie,Le)}}else if(w!==null&&ie!==0){let Le=ke.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,ie)}y=-1},this.readRenderTargetPixels=function(w,Z,ie,re,J,ve,Ae,De=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){Ee.bindFramebuffer(z.FRAMEBUFFER,Le);try{let We=w.textures[De],Ke=We.format,Ne=We.type;if(!Ce.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-re&&ie>=0&&ie<=w.height-J&&(w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(Z,ie,re,J,O.convert(Ke),O.convert(Ne),ve))}finally{let We=T!==null?ke.get(T).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,Z,ie,re,J,ve,Ae,De=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(Z>=0&&Z<=w.width-re&&ie>=0&&ie<=w.height-J){Ee.bindFramebuffer(z.FRAMEBUFFER,Le);let We=w.textures[De],Ke=We.format,Ne=We.type;if(!Ce.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(Z,ie,re,J,O.convert(Ke),O.convert(Ne),0);let St=T!==null?ke.get(T).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,St);let Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Mp(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.deleteBuffer(st),z.deleteSync(Dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Z=null,ie=0){let re=Math.pow(2,-ie),J=Math.floor(w.image.width*re),ve=Math.floor(w.image.height*re),Ae=Z!==null?Z.x:0,De=Z!==null?Z.y:0;Xe.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,ie,0,0,Ae,De,J,ve),Ee.unbindTexture()};let wm=z.createFramebuffer(),Tm=z.createFramebuffer();this.copyTextureToTexture=function(w,Z,ie=null,re=null,J=0,ve=null){ve===null&&(J!==0?(Jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=J,J=0):ve=0);let Ae,De,Le,We,Ke,Ne,st,St,Dt,Ct=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(ie!==null)Ae=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,Le=ie.isBox3?ie.max.z-ie.min.z:1,We=ie.min.x,Ke=ie.min.y,Ne=ie.isBox3?ie.min.z:0;else{let In=Math.pow(2,-J);Ae=Math.floor(Ct.width*In),De=Math.floor(Ct.height*In),w.isDataArrayTexture?Le=Ct.depth:w.isData3DTexture?Le=Math.floor(Ct.depth*In):Le=1,We=0,Ke=0,Ne=0}re!==null?(st=re.x,St=re.y,Dt=re.z):(st=0,St=0,Dt=0);let wt=O.convert(Z.format),Ge=O.convert(Z.type),Lt;Z.isData3DTexture?(Xe.setTexture3D(Z,0),Lt=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Xe.setTexture2DArray(Z,0),Lt=z.TEXTURE_2D_ARRAY):(Xe.setTexture2D(Z,0),Lt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let ht=z.getParameter(z.UNPACK_ROW_LENGTH),_n=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Pr=z.getParameter(z.UNPACK_SKIP_PIXELS),Mn=z.getParameter(z.UNPACK_SKIP_ROWS),xa=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,We),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ne);let It=w.isDataArrayTexture||w.isData3DTexture,Ln=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isDepthTexture){let In=ke.get(w),cn=ke.get(Z),mn=ke.get(In.__renderTarget),sc=ke.get(cn.__renderTarget);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,mn.__webglFramebuffer),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let nr=0;nr<Le;nr++)It&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(w).__webglTexture,J,Ne+nr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(Z).__webglTexture,ve,Dt+nr)),z.blitFramebuffer(We,Ke,Ae,De,st,St,Ae,De,z.DEPTH_BUFFER_BIT,z.NEAREST);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||ke.has(w)){let In=ke.get(w),cn=ke.get(Z);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,wm),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tm);for(let mn=0;mn<Le;mn++)It?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,In.__webglTexture,J,Ne+mn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,In.__webglTexture,J),Ln?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,ve,Dt+mn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,ve),J!==0?z.blitFramebuffer(We,Ke,Ae,De,st,St,Ae,De,z.COLOR_BUFFER_BIT,z.NEAREST):Ln?z.copyTexSubImage3D(Lt,ve,st,St,Dt+mn,We,Ke,Ae,De):z.copyTexSubImage2D(Lt,ve,st,St,We,Ke,Ae,De);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ln?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Lt,ve,st,St,Dt,Ae,De,Le,wt,Ge,Ct.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,ve,st,St,Dt,Ae,De,Le,wt,Ct.data):z.texSubImage3D(Lt,ve,st,St,Dt,Ae,De,Le,wt,Ge,Ct):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,st,St,Ae,De,wt,Ge,Ct.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,st,St,Ct.width,Ct.height,wt,Ct.data):z.texSubImage2D(z.TEXTURE_2D,ve,st,St,Ae,De,wt,Ge,Ct);z.pixelStorei(z.UNPACK_ROW_LENGTH,ht),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_n),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pr),z.pixelStorei(z.UNPACK_SKIP_ROWS,Mn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,xa),ve===0&&Z.generateMipmaps&&z.generateMipmap(Lt),Ee.unbindTexture()},this.initRenderTarget=function(w){ke.get(w).__webglFramebuffer===void 0&&Xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xe.setTextureCube(w,0):w.isData3DTexture?Xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xe.setTexture2DArray(w,0):Xe.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){P=0,L=0,T=null,Ee.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var dn=Math.PI,ys=dn*2;function xd(n){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=512,t.fillStyle="#fffbf4",t.fillRect(0,0,512,512);let i=n==="wood";for(let a=0;a<12e3;a++){let s=yt(a,2);t.fillStyle="rgba(84,53,25,"+(i?.07:s<.05?.23:.095)*yt(a,6)+")",t.fillRect(yt(a,3)*512,yt(a,5)*512,i?yt(a,7)*78:1+s*5,yt(a,9)*2+.5)}if(n==="floor")for(let a=0;a<8;a++)for(let s=0;s<4;s++)t.fillStyle="rgba(131,97,73,"+yt(a,s)*.105+")",t.fillRect(s*128,a*64,128,64),t.strokeStyle="#948574aa",t.lineWidth=.9,t.strokeRect(s*128,a*64,128,64);let r=new vr(e);return r.wrapS=r.wrapT=Kr,r.anisotropy=4,r.colorSpace=Wt,r}function Cr(n,e,t,i,r,a,s){let o=document.createElement("canvas");o.width=1024,o.height=220;let c=o.getContext("2d");c.font="145px Cormorant, Georgia, serif",c.fillStyle="#ffdfa1",c.textAlign="center",c.fillText(e,512,153,980);let l=new vr(o);l.colorSpace=Wt;let u=new vt(new Fn(t,i),new Kn({map:l,transparent:!0,depthWrite:!1}));u.position.set(r,a,s),n.add(u)}function jp(n,e,t,i){let r=t?Math.floor(t.id/10):-1,a=t?t.id%10:-1,s=t?t.name.toLocaleUpperCase("tr"):"M A R E A",[o,c,l,u,f]=[[1464418,11300933,4074529,14731424,15721681],[7439474,9531980,3950140,14733234,16051163],[3570609,11701602,2115434,15589571,16775921],[2193026,8737597,2435114,12099200,14734015],[4292208,8935224,3749676,13218452,16116694],[6398894,12159074,4348247,15653312,16776178],[2119310,10713425,2178392,15654863,16776178],[3497545,8932913,3878948,12690823,15983821],[9653054,9324854,4599594,13078130,15652792],[10043196,8471344,3483934,15254420,16113607]][a]||[6851470,9788213,4993831,14337961,15655627],d=16775144,p=r===2?14988116:13738592,g=2700342,x=r===0?2:r===3?5+a%2:3,m=(x-3)*3.52,h=11.285+m,A=(v,F)=>{let G=e.clone();return G.repeat.set(.324,.324),G.offset.set(.004+v/3,.004+(2-F)/3),G.needsUpdate=!0,G},E=A(0,1),S=A(1,1),b=A(2,1),P=A(2,2),L=A(0,2),T=i||A(1,2),y=document.createElement("canvas");y.width=y.height=128;let _=y.getContext("2d"),I=_.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"rgba(41,20,7,.63)"),I.addColorStop(.45,"rgba(41,20,7,.34)"),I.addColorStop(1,"rgba(41,20,7,0)"),_.fillStyle=I,_.fillRect(0,0,128,128);let D=new vr(y);function U(v,F,G,C,R=.012){W("flat","contact",16777215,v,R,F,G,C,1,-dn/2)}let Y=t?(t.id+1)*12289:0,$=()=>yt(++Y,665),V=(v,F)=>v+$()*(F-v),se=xd("floor"),Q=xd("rock"),de=xd("wood"),pe={contact:new Kn({map:D,transparent:!0,depthWrite:!1}),stone:new en({map:E}),trim:new en({map:S}),rug:new en({map:L}),art:new en({map:T}),view1:new $i({map:b,emissiveMap:b,emissive:16768154,emissiveIntensity:.42}),view2:new $i({map:P,emissiveMap:P,emissive:16768154,emissiveIntensity:.35}),wall:new en({map:Q}),wood:new en({map:de}),solid:new en,cloth:new en({side:En}),glass:new na({shininess:55,specular:12442859,transparent:!0,opacity:.29,depthWrite:!1}),light:new Kn,pane:new na({specular:11126731,shininess:44,emissive:16754513,emissiveIntensity:.03}),hill:new en({flatShading:!0})},Me={arch:new Ki(1,.088,8,32,dn),dome:new ai(.5,24,12,0,ys,0,dn/2),flat:new Fn,cube:new ii,ell:new ai(.5,10,7),ball:new es(.5,0),cyl:new ri(.5,.5,1,12),disc:new ri(.5,.5,1,24),pot:new ri(.5,.36,1,12),cone:new ri(.04,.5,1,10),taper:new ri(.3,.5,1,10)},Pe=new Map,He=new zt,Ze=[],Fe=0,ne=[];function W(v,F,G,C,R,N,O,X,xe,H=0,ce=0,ue=0){let ye=v+":"+F+":"+Fe;Pe.has(ye)||Pe.set(ye,[]),He.position.set(C,R,N),He.rotation.set(H,ce,ue),He.scale.set(O,X,xe),He.updateMatrix(),Pe.get(ye).push([He.matrix.clone(),G])}function q(v,F,G,C,R,N,O,X="wall",xe=0,H=0,ce=0){W("cube",X,O,v,F,G,C,R,N,xe,H,ce)}function ee(v,F,G,C,R,N,O=c,X=0,xe=0,H=0){q(v,F,G,C,R,N,O,"wood",X,xe,H)}function te(v,F,G,C,R,N,O="solid",X="cyl"){W(X,O,N,v,F,G,C,R,C)}function ge(v,F,G,C){Ze.push([v-G/2-.21,v+G/2+.21,F-C/2-.21,F+C/2+.21])}function Ue(v,F,G,C,R=f){let N=se.clone();N.repeat.set(G/6,C/6);let O=new vt(new Fn(G,C),new en({map:N,color:R}));O.rotation.x=-dn/2,O.position.set(v,0,F),O.receiveShadow=!0,n.add(O),q(v,-1.06,F,G,2.1,C,u)}Ue(0,-4.5,68,21),Ue(0,17.75,68,3.5);for(let v of[-1,1])Ue(23.5*v,11,21,10);q(0,-1.3,11,26,.1,10,4704975);for(let v of[-1,1])q(0,.016,11+5.15*v,26.6,.044,.3,d),q(13.15*v,.016,11,.3,.044,10,d);ge(0,11,26,10),q(0,3.84,-14.2,15,7.68,.5,f),q(0,7.66,-9.3,15.4,.4,11.4,u),ee(0,7.14,-3.6,15.3,.82,.56,l),ee(0,5.08,-3.72,14.4,.16,.3,l),q(0,5.9,-3.81,14,1.6,.045,6524825,"glass");for(let v=-6;v<=6;v++)ee(v,5.94,-3.74,.065,1.72,.1,l);Cr(n,s,5.3,.95,0,7.14,-3.31);for(let v=0;v<42;v++)ee(-7.2+v*.35,7.38,-9,.12,.23,10.35,c);for(let v of[-1,1]){for(let[F,G]of[[-11.25,7.5],[-4.35,1.5]])q(v*7,3.63,F,.42,7.3,G,f,"stone"),ge(v*7,F,.42,G);q(v*7,4.95,-6.3,.42,4.66,2.4,f,"stone"),ee(v*7,2.59,-6.3,.54,.17,2.42,c);for(let F of[-7.46,-5.14])ee(v*7,1.3,F,.52,2.6,.13,l);ee(v*5.65,2.8,-4.11,2.7,.55,.23,l),Cr(n,v===1?"S P A   \u2192":"\u2190   S \xDC \u0130 T",2.4,.48,v*5.65,2.8,-3.98);for(let F=0;F<8;F++)ee(v*(4.44+.34*F),3.43,-3.82,.14,6.86,.64,l);ge(v*5.7,-3.82,2.8,.64),ee(v*3.77,2.5,-3.73,.18,5,.18,l),ge(v*3.77,-3.73,.18,.18),q(v*4.95,.36,-8.55,1.38,.56,3.5,14205348),q(v*5.49,.74,-8.55,.36,.92,3.5,f),ge(v*4.95,-8.55,1.4,3.6);for(let F=0;F<3;F++)q(v*4.98,.86,-9.58+F,.34,.59,.79,F===1?o:d,"solid",0,0,v*-.16);te(v*3.3,.29,-8.55,1.32,.08,c,"wood","disc"),te(v*3.3,.14,-8.55,.23,.29,l),ge(v*3.3,-8.55,1.2,1.2)}ee(0,3.45,-13.8,9.8,6.8,.25,l);for(let v=-23;v<=23;v++)ee(.21*v,3.48,-13.6,.06,6.8,.17,c);Cr(n,s,5,1,0,3.25,-13.45),q(0,.57,-11.6,6.6,1.14,1.15,16775389,"stone"),ee(0,1.17,-11.6,6.75,.09,1.24,l),ge(0,-12.5,6.68,3);for(let v=-1;v<=1;v++)q(v*2,1.5,-11.86,.65,.39,.075,g),q(v*2,1.31,-11.86,.09,.25,.09,g);for(let v=0;v<18;v++){let F=V(-3.6,3.6),G=V(-10.8,-5.2),C=V(3.36,6.4);te(F,(7.55+C)/2,G,.022,7.55-C,l),W("ell","light",16768404,F,C,G,.36,.53,.36),te(F,C+.25,G,.12,.13,p)}function z(v,F,G){ee(v,F+.28,G,2.64,.46,2.7,c),q(v,F+.604,G,2.58,.33,2.71,d),q(v,F+.786,G+.7,2.66,.07,.72,o,"rug");for(let C of[-1,1])W("ell","solid",16774623,v+.59*C,F+.88,G-1,1.06,.38,.74,.27),ee(v+1.65*C,F+.37,G-1.04,.54,.64,.63,c),te(v+1.65*C,F+.9,G-1.04,.07,.48,p),te(v+1.65*C,F+1.2,G-1.04,.42,.34,16768942,"light","taper")}function Be(v,F,G=!1,C=!1){let R=F*3.52;if(q(v,R+1.76,-13.94,5.2,3.52,.34,f),!G&&!C&&q(v,R+1.76,-9.17,5.15,3.52,9.4,13151374),G){q(v,1.52,-13.64,4.6,3,.16,16773086,"trim"),q(v,2.08,-13.5,2.15,1.3,.105,l),q(v,2.08,-13.436,2.02,1.19,.03,16774895,"art"),q(v-2.18,1.68,-8.96,.08,1.4,2.16,l),q(v-2.125,1.68,-8.96,.03,1.26,2,1384741,"pane"),q(v+1.49,.19,-8.4,.51,.33,.51,p),te(v+1.48,.67,-8.4,.18,.35,5469300);for(let N=0;N<21;N++)W("ball","solid",N%2?11674461:15882132,v+1.48+V(-.18,.18),.84+V(-.08,.17),-8.4+V(-.15,.15),.144,.17,.14);if(U(v,-11.96,4.65,4.68,.07),U(v+1.46,-8.46,1.34,1.34,.07),z(v,R,-12.05),r===0){for(let N=-2;N<=2;N++)ee(v,3.24,-9.57+1.69*N,4.7,.23,.19,c);for(let N of[-1,1]){for(let O=0;O<8;O++)ee(v+N*1.59,1.55+O*.15,-13.43,.66,.115,.08,o);ee(v+N*1.59,2.105,-13.38,.06,1.27,.06,l)}}else if(r===1)for(let N of[-1,1]){let O=v+N*1.68;W("disc","solid",p,O,2.15,-13.42,.89,.06,.89,dn/2),W("disc","pane",o,O,2.15,-13.38,.77,.05,.77,dn/2);for(let X=0;X<8;X++)W("ell","light",d,O+.41*Math.cos(X*dn/4),2.15+.41*Math.sin(X*dn/4),-13.38,.04,.04,.04);ee(v+N*1.97,3.18,-9.1,.12,.17,8.84,c)}else if(r===2){for(let N of[-1,1]){let O=v+N*1.36;ee(O,2.78,-12.05,.083,.12,2.8,p),ee(v,2.78,-12.05+N*1.34,2.79,.12,.12,p);for(let X of[-13.38,-10.72]){te(O,1.41,X,.078,2.82,p),W("ell","solid",p,O,2.88,X,.159,.193,.159);for(let xe=0;xe<4;xe++)W("ell","cloth",f,O+N*.05,1.63,X+.074*xe-.105,.16,2.51,.128,0,0,N*.03)}}q(v,2.82,-12.05,2.67,.024,2.65,f,"rug")}else if(r===3)for(let N of[-1,1]){for(let O=0;O<5;O++)q(v+N*(1.2+O*.205),1.68,-13.44,.194,3.21,.24,o,"solid");q(v+N*1.145,1.71,-13.29,.044,3.24,.024,16765594,"light"),q(v+N*1.945,3.29,-9.03,.041,.028,8.24,16768687,"light")}for(let N of[-1,1])W("ell","solid",f,v+.56*N,.937,-12.86,1.12,.42,.65,.28),W("ell","solid",o,v+.43*N,.915,-12.56,.75,.36,.42,.22);ge(v,-12,4,3),q(v,R+.04,-9.2,4,.05,3,16771269,"rug"),te(v+1.48,R+.46,-8.4,.95,.09,f,"wall","disc"),te(v+1.48,R+.23,-8.4,.22,.43,l),ge(v+1.48,-8.4,.95,.95),q(v-2.35,1.75,-9.3,.24,3.5,10,u),ge(v-2.35,-9.3,.24,10);for(let N=0;N<11;N++)ee(v+2.36,1.75,-13.51+N*.29,.08,3.5,.11,l)}q(v,R+3.54,-8.27,5.22,.26,12.1,f);for(let N of[-1,1]){q(v+N*2.45,R+1.69,-3.52,.29,3.44,2.33,16248799,"stone"),ee(v+N*2.23,R+1.68,-4.33,.13,3.35,.18,l),!G&&!C&&N===1&&q(v,R+1.68,-4.41,4.6,3.26,.058,16775935,$()<.5?"view1":"view2");for(let O=0;O<(G?5:1);O++)q(v+N*(2.12-.135*O),R+1.59,-4.24+Math.sin(O*3)*.06,.14,3.15,.23,f)}!G&&!C&&ee(v,R+1.65,-4.3,.115,3.3,.19,l),ee(v,R+3.17,-3.56,4.82,.23,2.75,c);for(let N=0;N<6;N++)ee(v,R+3.03,-4.2+N*.38,4.66,.1,.11,l);if(F){if(q(v,R+.61,-2.28,4.95,.94,.05,10079186,"glass"),ee(v,R+1.1,-2.28,5.17,.075,.095,l),C)return;te(v+.65,R+.49,-3.45,.86,.08,c,"wood"),te(v+.65,R+.27,-3.45,.1,.46,g),q(v-.67,R+.36,-3.44,.73,.55,.72,f),q(v-.67,R+.79,-3.78,.73,.38,.13,f)}}for(let v of[-1,1]){for(let F=0;F<4;F++){let G=v*(9.65+F*5.17),C=v===1&&F<3,R=v===-1&&F===0;for(let N=0;N<x;N++)Be(G,N,R&&N===0,C&&N===0||v===-1&&F<3&&N===1);if(!R&&!C)ge(G,-8.28,5.17,12);else for(let N of[-1,1])ge(G+N*2.36,-3.52,.47,2.33);if(F!==1)for(let N=0;N<65;N++){let O=$(),X=-2.14+V(0,.32);W("ball","solid",$()<.36?4745005:$()<.5?14557546:11606870,G+1.89+V(-.92,.97)*(1-O*.7),Math.min(h-.15,7.59)-3.4*O,X,V(.17,.52),V(.27,.63),.34)}}q(v*17.39,m+10.86,-8.3,20.9,.64,12.15,u),q(v*17.39,m+11.22,-8.3,20.96,.13,12.24,d)}for(let v=1;v<=3;v++)Fe=v,Be(-30.3,v-1),v===1&&ge(-30.3,-8.28,5.17,12);Fe=0;function Te(){let v=(C,R)=>{for(let N of[-1,1]){ee(C+N*1.68,1.6,-4.41,1.21,3.26,.2,l);for(let O=-2;O<=2;O++)ee(C+N*1.68+O*.22,1.6,-4.293,.068,3.26,.08,c);ge(C+N*1.78,-4.41,1.42,.2),te(C+N*1.25,1.73,-4.2,.104,.57,16767892,"light")}ee(C,2.86,-4.38,2.26,.8,.28,l),Cr(n,R,2,.5,C,2.85,-4.22)};for(let C of[12.24,17.405]){q(C,1.74,-10.64,.22,3.48,6.26,f,"stone"),ge(C,-10.64,.22,6.26),q(C,1.74,-4.73,.22,3.48,.9,f,"stone"),ge(C,-4.73,.22,.9),ee(C,2.96,-6.35,.34,.95,2.43,l);for(let R of[-7.5,-5.17])ee(C,1.4,R,.33,2.8,.12,c)}q(22.49,1.75,-9.16,.23,3.5,9.4,u,"stone"),ge(22.49,-9.16,.23,9.4);for(let C=0;C<3;C++){let R=9.65+5.17*C;v(R,["M A S A J","S P A","S A L O N"][C]),q(R,.025,-6.28,5.17,.046,1.81,o,"rug");for(let N of[-1,1])q(R,.051,-6.28+N*.83,5.17,.016,.03,p);for(let N=-6;N<=6;N++)ee(R+N*.388,3.34,-9.11,.08,.11,9.1,c);for(let N of[-1,1])te(R+N*1.36,3.13,-6.23,.028,.46,p),te(R+N*1.36,2.89,-6.23,.36,.23,16766358,"light","disc");q(R,1.68,-13.68,5.16,3.37,.12,d,C===1?"stone":"trim"),q(R,3.18,-13.5,5.12,.035,.1,16768940,"light")}function F(C,R,N,O){te(C,R+O/2,N,.124,O,d),W("ell","light",16758603,C,R+O+.041,N,.032,.087,.032)}for(let C=0;C<2;C++){let R=8.37+2.48*C;ge(R,-10.32,1.22,2.65),U(R,-10.28,2.4,4.05);for(let N of[-1,1])ee(R,.37,-10.32+N*.86,.77,.72,.13,c);ee(R,.7,-10.32,1.18,.15,2.63,l),q(R,.86,-10.32,1.19,.21,2.65,d),q(R,.985,-9.68,1.21,.06,.83,o,"rug"),W("ell","solid",d,R,1.014,-11.25,.81,.27,.58);for(let N=0;N<3;N++)W("disc","solid",f,R,1.104+(N===2?.143:0),-9.83+[-.096,.096,0][N],.18,.61,.18,0,0,dn/2)}for(let C=0;C<3;C++){ee(9.69,.74+C*.6,-13.35,3.76,.073,.4,c);for(let R=0;R<10;R++){let N=8.24+R*.32,O=.15+$()*.16,X=.8+C*.6;R%4===0?F(N,X,-13.32,.16):(te(N,X+O*.5,-13.32,.125,O,[l,o,11499580][R%3]),te(N,X+O+.04,-13.32,.068,.078,p))}}let G=14.82;for(let C=0;C<3;C++)te(G,.1+C*.19,-10.11,2.92-.28*C,.2,C===1?p:d,"stone","disc");ge(G,-10.11,2.64,2.64),U(G,-10.11,5.1,5.1),W("disc","solid",p,G,1.93,-13.58,2.36,.09,2.36,dn/2),W("disc","solid",o,G,1.93,-13.514,2.26,.09,2.26,dn/2),Cr(n,"S P A",1.5,.49,G,1.93,-13.41);for(let C of[-1,1]){let R=G+C*1.78;te(R,.26,-12.92,.47,.52,u,"stone"),te(R,.62,-12.92,.85,.35,d,"stone","pot"),te(R,.8,-12.92,.72,.02,5539466,"pane","disc"),te(R,1.05,-13.4,.05,.54,p),W("cyl","solid",p,R,1.32,-13.16,.053,.54,.053,dn/2),ge(R,-12.92,.86,.86),q(G+C*2.21,.33,-10.11,.54,.66,4.14,f,"stone"),ge(G+C*2.21,-10.11,.54,4.14);for(let N=0;N<8;N++)F(G+C*2.21,.67,-11.85+N*.5,.09+$()*.24)}for(let C=0;C<9;C++){let R=C*ys/9,N=G+Math.cos(R)*1.21,O=-10.11+Math.sin(R)*1.21,X=2.58+Math.sin(3*R)*.25;te(N,(3.42+X)/2,O,.022,3.42-X,p),W("ell","light",16765587,N,X,O,.31,.46,.31);for(let xe of[-1,1])te(N,X+.18*xe,O,.21,.075,p)}for(let C=0;C<6;C++){let R=.31+C*.49;if(ee(19.97,R,-13.35,4.8,.057,.49,l),C<5)for(let N=0;N<35;N++){let O=17.74+N*.131,X=.25+$()*.17;if(N%11===2){F(O,R+.03,-13.28,.19);continue}ee(O,R+X/2+.03,-13.31,.118,X,.27,[o,8012595,f,3163972,c][Math.floor($()*5)]),q(O,R+.08,-13.169,.107,.013,.01,p)}}ge(19.97,-13.35,4.8,.49);for(let C of[-1,1]){let R=19.97+C*1.936;U(R,-10.29,2.37,4.7),ee(R,.24,-10.29,.95,.44,3.16,l),q(R,.54,-10.29,.97,.24,3.17,f),q(R+C*.44,.89,-10.29,.29,.78,3.17,o,"solid",0,0,-C*.16);for(let N=0;N<3;N++)q(R+C*.16,.93,-11.31+N,.31,.57,.69,N%2?d:u,"rug",0,0,-C*.35);ge(R,-10.29,.98,3.16)}q(19.98,.024,-10.21,3.8,.04,4.3,f,"rug"),te(19.98,.31,-10.21,.28,.56,p),te(19.98,.6,-10.21,1.22,.083,c,"wood","disc"),ge(19.98,-10.21,1.13,1.13);for(let C of[-1,1])te(19.98+C*.47,.66,-10.16,.305,.03,d,"solid","disc"),te(19.98+C*.47,.756,-10.16,.18,.17,d,"solid","pot"),te(19.98+C*.47,.842,-10.16,.149,.012,l);for(let C=0;C<3;C++)F(19.83+C*.15,.643,-10.4,.12+C*.061);te(19.98,3,-10.21,.046,1,p),te(19.98,2.49,-10.21,1.35,.52,c,"wood","taper"),te(19.98,2.22,-10.21,1.21,.023,16768151,"light","disc")}Te();let Ce=[];function Ee(){function F(R,N,O,X){Ce.push([R-O/2-.2,R+O/2+.2,N-X/2-.2,N+X/2+.2])}function G(R,N,O,X){ee(R,N+1.52,O,1.98,3.04,.16,l);for(let xe of[-1,1])q(R+.406*xe,N+1.24,O+.11,.8,2.48,.061,p,"solid"),ee(R+.84*xe,N+1.26,O+.16,.064,2.57,.06,c),q(R+.755*xe,N+1.26,O+.16,.026,2.41,.03,16768930,"light");Cr(n,X,1.66,.34,R,N+2.76,O+.095),q(R+.93,N+1.16,O+.16,.084,.27,.05,2369835,"solid"),W("ell","light",16766340,R+.93,N+1.19,O+.195,.05,.05,.03)}G(-5.84,0,-13.77,"01  \u2191  S \xDC \u0130 T"),G(-9.38,3.7,-13.55,"00  \u2193  L O B \u0130"),q(-14.82,3.7-.015,-8.12,15.32,.03,11.65,16774879,"trim");for(let[R,N,O]of[[-22.42,-9.07,9.43],[-7.11,-9.09,9.43],[-17.41,-11.64,4.34],[-17.41,-5.52,2.31]])q(R,3.7+1.61,N,.19,3.24,O,f,"stone"),F(R,N,.19,O);ee(-17.41,3.7+2.91,-8.08,.26,.55,2.83,l);for(let R of[-9.49,-6.68])ee(-17.41,3.7+1.33,R,.26,2.68,.15,c);for(let R of[-9.65,-14.82,-19.99]){for(let N of[-1,1]){let O=R+2.27*N;F(O,-3.57,.57,2.38);for(let X=0;X<6;X++)W("cyl","solid",X%2?d:f,O-N*.103*X,3.7+1.56,-4.61+.043*(X%2),.136,3.13,.159);F(R+1.96*N,-4.58,.75,.22),ee(R+N*1.12,3.7+1.58,-4.35,.07,3.14,.12,l),q(R+N*1.58,3.7+1.58,-4.36,.87,3.13,.025,12969710,"glass"),F(R+N*1.62,-4.35,1.09,.08)}for(let N of[-1,1])q(R+2*N,3.7+3.14,-9.06,.047,.038,8.35,16767127,"light");for(let N=0;N<6;N++)ee(R,3.7+3.14,-13+N*.47,5.15,.143,.12,c);ee(R,3.7+.03,-3.33,4.23,.055,1.83,c);for(let N=0;N<11;N++)ee(R,3.7+.058,-4.1+N*.151,4.21,.022,.127,N%2?c:11303504)}ee(-8.09,3.7+.78,-8.11,.95,.12,3.3,c);for(let R of[-9.44,-6.8])ee(-8.09,3.7+.4,R,.94,.79,.11,l);F(-8.09,-8.11,1.01,3.3);for(let R=0;R<4;R++)q(-8.14,3.7+.87+.066*R,-7.36,.46,.061,.62,[o,f,l,u][R],"solid",0,.12*R);te(-8.13,3.7+1.19,-9.03,.049,.71,p),te(-8.13,3.7+1.53,-9.03,.62,.42,16768675,"light","taper"),ee(-11.24,3.7+.21,-12.54,1.45,.087,.78,c);for(let R of[-1,1]){te(-11.24+.65*R,3.7+.94,-12.54,.051,1.44,p);for(let N of[-1,1])W("disc","solid",g,-11.24+.54*R,3.7+.113,-12.54+.24*N,.212,.094,.212,dn/2);q(-11.24+.292*R,3.7+.65,-12.54,.515,.78,.45,R<0?o:c,"solid"),ee(-11.24+.292*R,3.7+1.11,-12.54,.22,.083,.061,l)}W("arch","solid",p,-11.24,3.7+1.66,-12.54,.65,.37,.32),F(-11.24,-12.54,1.45,.78),ee(-14.85,3.7+1.54,-13.54,4.62,3.09,.13,l),q(-14.85,3.7+1.85,-13.44,2.8,1.61,.095,16776182,"art"),q(-14.82,3.7+.039,-10.75,4.37,.06,4.17,f,"rug"),ee(-14.82,3.7+.27,-12.36,3.81,.43,1.17,c),q(-14.82,3.7+.74,-12.86,3.91,1.06,.28,f);for(let R=-1;R<=1;R++)q(-14.82+R*1.24,3.7+.56,-12.24,1.22,.22,1,d),W("ell","solid",R?o:u,-14.82+R*1.29,3.7+.94,-12.57,.82,.75,.3,-.28);F(-14.82,-12.36,3.89,1.29),te(-14.82,3.7+.28,-10.37,.48,.44,l),te(-14.82,3.7+.55,-10.37,1.59,.11,d,"stone","disc"),F(-14.82,-10.37,1.46,1.46),U(-14.82,-10.37,3.2,3.2,3.7+.073);for(let R=0;R<10;R++){let N=R*ys/10,O=-14.82+.9*Math.cos(N),X=-10.37+.9*Math.sin(N);te(O,3.7+2.9,X,.011,.65,p),W("ell","light",16764543,O,3.7+2.51,X,.186,.29,.186),W("ell","solid",R%3===1?12011293:14852409,-14.82+.19*Math.cos(N),3.7+.71,X*.22-8.09,.145,.16,.15)}for(let R of[-1,1])te(-14.82+.49*R,3.7+.622,-10.04,.286,.03,f),te(-14.82+.49*R,3.7+.698,-10.04,.147,.13,d,"wall","pot"),te(-14.82+.49*R,3.7+.765,-10.04,.125,.012,l);let C=-19.99;q(C,3.7+.048,-10.76,4.44,.068,4.69,f,"rug");for(let R=-6;R<=6;R++)q(C+R*.326,3.7+1.21,-13.52,.315,2.39,.22,o,"solid");q(C,3.7+2.46,-13.5,4.27,.064,.18,p),z(C,3.7,-11.96),F(C,-11.94,3.94,3.04),U(C,-11.94,4.63,4.54,3.7+.09);for(let R of[-1,1])W("ell","solid",o,C+R*.42,3.7+.96,-12.56,.74,.45,.43,.28),te(C+R*1.59,3.7+2.78,-13.02,.02,.89,p),W("ell","light",16767396,C+R*1.59,3.7+2.23,-13.02,.33,.34,.33);Cr(n,s,3.2,.58,C,3.7+1.86,-13.38);for(let R of[-9.65,-19.99]){te(R,3.7+.5,-3.16,.68,.085,d,"stone","disc"),te(R,3.7+.28,-3.16,.12,.48,c),F(R,-3.16,.71,.71);for(let N of[-1,1])q(R+N*.94,3.7+.31,-3.16,.61,.49,.64,u),q(R+N*1.21,3.7+.68,-3.16,.127,.46,.64,c),F(R+N*.94,-3.16,.66,.65)}}Ee();for(let v of[17.7,24.3,30.9])for(let F of[.7,7.2,13.7])ee(v,2.2,F,.34,4.4,.34,l),ge(v,F,.34,.34),ee(v,4.19,7.24,.27,.36,14.34,l);for(let v of[.54,7.2,13.86])ee(24.3,4.28,v,14.4,.43,.32,c);for(let v=0;v<48;v++)ee(17.25+v*.3,4.55,7.2,.19,.19,14.37,c);for(let v of[20.9,27.6])for(let F of[3.8,10.3]){U(v,F,4.84,4.84),te(v,.8,F,2.3,.12,f,"wall","disc"),te(v,.4,F,.36,.86,l),ge(v,F,3.6,3.6);for(let G=0;G<6;G++){let C=G*ys/6,R=Math.cos(C),N=Math.sin(C);te(v+R*.89,.869,F+N*.89,.43,.014,12027734),te(v+R*1.44,.56,F+N*1.44,.59,.1,f,"solid","disc"),U(v+R*1.44,F+N*1.44,1.04,1.04),te(v+R*.89,.88,F+N*.89,.35,.035,d),te(v+R*.78,.99,F+N*.66,.095,.24,9485251,"glass"),te(v+R*1.44,.47,F+N*1.44,.63,.14,c,"wood"),te(v+R*1.44,.237,F+N*1.44,.24,.49,l),ee(v+R*1.71,.83,F+N*1.71,.095,.69,.56,c,0,-C)}te(v,1.04,F,.24,.39,10785391);for(let G=0;G<8;G++)W("ball","solid",12789090,v+V(-.19,.19),1.31+$()*.1,F+V(-.19,.19),.21,.21,.21);te(v,3.85,F,.035,1.35,l),W("ell","light",16765588,v,3.08,F,.71,.89,.71)}for(let v=0;v<66;v++)ee(0,-.1,19.62+v*.27,4,.19,.259,v%2?10053187:11369816);for(let v of[-1,1])for(let F=0;F<8;F++){let G=19.66+2.43*F;te(v*1.9,-.75,G,.22,3.1,l,"wood"),te(v*1.9,.83,G,.24,.105,16772029,"light"),F<7&&ee(v*1.9,.57,G+1.21,.068,.068,2.42,p)}function $e(v,F){U(v,F,1.66,3.28),ee(v,.27,F,.91,.19,2.1,c);for(let G of[-1,1])ee(v,.12,F+G*.85,.8,.26,.09,l);q(v,.43,F+.35,.84,.14,1.41,d),q(v,.67,F-.68,.84,.16,.85,d,"solid",.62),q(v,.52,F+.71,.86,.06,.38,o)}function ke(v,F){te(v,1.31,F,.055,2.62,l),te(v,2.57,F,3.35,.53,r<0||r===2?d:o,"cloth","cone"),te(v,2.87,F,.09,.15,p);for(let G=0;G<10;G++){let C=ys*G/10;W("cube","wood",u,v+.789*Math.sin(C),2.562,F+.789*Math.cos(C),.025,.035,1.56,Math.cos(C)*.29,C,-Math.sin(C)*.29)}}for(let v of[-11.2,-7.35,-3.5,3.5,7.35,11.2]){for(let F of[-1,1])$e(v+.71*F,4.6);ke(v,3.86),ge(v,4.58,2.27,2.14)}for(let v=1;v<=3;v++){Fe=v+3;let F=1+5*v;for(let G of[-1.8,1.8])for(let C of[-1.8,1.8])ee(-21+G,1.49,F+C,.105,3,.105,c);q(-21,3,F,3.8,.19,3.8,d),q(-21,.43,F,3,.64,3,f),q(-21,.89,F-1.2,3,.39,.59,9089707)}Fe=0;for(let v=1;v<=3;v++){Fe=6+v;for(let F of[-1,1])for(let G=0;G<5;G++){let C=F*(8.84+2.96*G);q(C,r===-1?13.72:h+.28,-13.06+v*1.46,2.86,.14,1.4,2442843,"solid",.19);for(let R=-2;R<=2;R++)q(C+R*.56,r===-1?13.798:h+.358,-13.06+v*1.46,.025,.015,1.39,7706794,"solid",.19)}}Fe=11;for(let v of[-1,1]){ee(-9.65+v*1.74,3.28,-9.05,.45,.19,8.71,l);for(let F=0;F<6;F++)te(-9.65+v*1.74,3.175,-12.56+F*1.34,.153,.02,16765069,"light")}Fe=12,ee(-9.65,.29,-10.47,2.26,.36,.39,l),q(-9.65,.51,-10.47,2.29,.17,.41,o,"rug"),Fe=10;for(let v of[-1,1]){let F=-9.65+v*1.69;q(F,1.45,-13.43,.6,2.82,.08,16772556,"stone"),te(F,2.73,-13.03,.018,1.37,p),W("ell","light",16768152,F,1.91,-13.03,.24,.32,.24)}Fe=0;let Xe=[],it=[];function dt(v,F,G,C){Xe.push(...v,...F,...G);for(let R=0;R<3;R++)it.push(C.r,C.g,C.b)}function B(v,F,G){U(v,F,3.7,3.7),ge(v,F,.72,.72),te(v,G/2,F,.43,G,7820089,"wood","taper");for(let C=0;C<G/.19;C++)te(v,.192*C,F,.46-C*.004,.072,C%2?7557172:9597772,"wood","pot");for(let C=0;C<19;C++){let R=C*2.4,N=Math.cos(R),O=Math.sin(R),X=V(2.2,3.5)*(1-C*.021),xe=1.5+C*.145,H=V(2.1,3.1),ce=new Oe().setHSL(.189+V(-.036,.045),.47,V(.095,.225)),ue=(ye,fe=0)=>[v+X*N*ye-O*fe,G+ye*xe-ye*ye*H-Math.abs(fe)*.63,F+X*O*ye+N*fe];for(let ye=0;ye<17;ye++){let fe=ye/17,oe=ue(fe),be=ue(fe+.066);for(let Ve of[-1,1]){let at=(.13+.33*Math.sin(fe*dn))*Ve,Ye=ue(fe+.12,at),Et=ue(fe+.158,at*.91),Kt=ue(fe+.08,at*.54);dt(oe,be,Kt,ce),dt(oe,Ye,Et,ce),dt(Et,be,oe,ce)}}}for(let C=0;C<14;C++){let R=C*2.4;W("ell","solid",$()<.5?5338935:7441973,v+.38*Math.cos(R),.21,F+.38*Math.sin(R),.37,.68,.41)}}for(let[v,F,G]of[[-14.85,4.35,6.1],[14.8,4.35,5.6],[-16.2,14.64,6.9],[16.2,15.6,6.5],[-6,0,5.7],[6,0,5.5],[-26,1.8,7.1],[32.3,16.25,6.3],[-27,16.3,5.6],[31,-3,7.8]])B(v,F,G);let M=new sn;M.setAttribute("position",new bt(Xe,3)),M.setAttribute("color",new bt(it,3)),M.computeVertexNormals();let j=new vt(M,new en({vertexColors:!0,side:En}));j.castShadow=!0,j.receiveShadow=!0,n.add(j);function le(v,F,G){ge(v,F,G,.92),q(v,.29,F,G,.58,.92,u);for(let C=0;C<G*9;C++){let R=v+($()-.5)*G,N=.58+$()*.48,O=F+($()-.5)*.62;if(W("ball","solid",$()<.6?5073203:7438905,R,N,O,.79,.78,.68),C%2)for(let X=0;X<4;X++)W("ball","solid",$()<.62?14889070:11281222,R+V(-.22,.22),N+.25+$()*.14,O+.13,.23,.2,.26)}}for(let v of[-1,1]){le(v*18.4,-.42,10.8),le(v*8.24,18.52,10.7),W("ell","hill",9861461,40*v,-3.13,-9,20,8.3,40);for(let F=0;F<55;F++){let G=V(35,43)*v,C=V(-30,4);W("ell","hill",$()<.5?3694389:6518582,G,V(-.7,.2),C,V(3,6),V(3,5),V(3,6))}}for(let v=0;v<85;v++){let F=V(-35,35);W("ball","hill",$()<.5?11243637:8943970,F,-1.36,V(19.3,20.38),V(.46,1.51),V(.5,2.82),V(.66,2.1))}if(r>=0)for(let v of[-1,1]){let F=v*17.39;for(let G=0;G<4;G++){let C=v*(9.65+G*5.17);if(r===0){let R=a===6||a===2?15326146:10963243;for(let N of[-1,1]){q(C,h+.49,-5.13+N*1.59,5.34,.18,3.42,R,"wall",.31*N);for(let O=-8;O<=8;O++)q(C+O*.31,h+.59,-5.13+N*1.59,.074,.065,3.42,12945249,"wall",.31*N);for(let O=0;O<2;O++)for(let X=0;X<8;X++)ee(C+2.17*N,3.52*O+1.02+X*.21,-2.24,.54,.17,.11,o)}for(let N=0;N<2;N++){q(C,3.52*N+2.9,-1.91,4.26,.1,1.37,f,"cloth",.33);for(let O=-4;O<=4;O++)q(C+O*.46,3.52*N+2.97,-1.91,.16,.06,1.37,o,"cloth",.33)}}else if(r===1){for(let R=1;R<=x;R++){let N=R*3.52;W("disc","wall",f,C,N,-2.17,5.41,.31,3.48),W("disc","solid",o,C,N-.11,-2.16,5.42,.083,3.5),W("disc","glass",7451592,C,N+.63,-2.17,5.28,.98,3.45),W("disc","wood",c,C,N+1.12,-2.17,5.31,.08,3.5)}for(let R=-1;R<=1;R+=2)ee(C+2.27*R,h+1.27,-3,.14,2.54,.14,c);for(let R=-5;R<=5;R++)ee(C+R*.46,h+2.5,-4.32,.19,.15,4.9,c)}else if(r===2){for(let R=0;R<3;R++){let N=R*3.52;W("arch","stone",d,C,N+1.87,-2.05,2.31,1.37,3.12);for(let O of[-1,1]){let X=C+O*2.31;te(X,N+.97,-2.05,.39,1.94,d,"stone");for(let xe of[.16,1.74])te(X,N+xe,-2.05,.51,.19,p);R===0&&ge(X,-2.05,.51,.51)}}(G===0||G===3)&&(te(C,h+.64,-4.97,4.67,1.28,f,"stone","disc"),te(C,h+1.28,-4.97,4.99,.19,p,"solid","disc"),W("dome","wall",o,C,h+1.35,-4.97,4.95,4.3,4.95),te(C,h+3.93,-4.97,.1,1.13,p),W("ell","solid",p,C,h+4.29,-4.97,.29,.44,.29))}else{for(let R=1;R<=x;R++){let N=1.05+Math.cos(G*1.5+R*.71)*.56;q(C,R*3.52,-2.18,5.18,.37,N*2,f),q(C,R*3.52+.62,-2.19+N,5.17,.9,.048,5739681,"glass"),ee(C,R*3.52+1.08,-2.19+N,5.17,.058,.074,l)}for(let R=-1;R<=1;R++)ee(C+2.13+.175*R,h*.5,-1.18,.13,h,.46,o);ge(C+2.13,-1.18,.51,.46)}}if(r===2){q(F,h+.21,-2.26,21.26,.42,.46,d);for(let G=0;G<28;G++)te(v*(7.48+G*.73),h+.72,-2.26,.15,.8,d);q(F,h+1.13,-2.26,21.26,.14,.36,p)}if(r===3&&v===1){for(let G=0;G<2;G++){let C=8.21+G*3.35;q(0,C,-8.55,15.45,.26,10.6,d),q(0,C+1.62,-8.96,14.6,3.07,9.26,3498345,"pane");for(let R=-10;R<=10;R++)ee(R*.69,C+1.63,-4.25,.074,3.08,.22,c);q(0,C+.58,-3.29,14.95,.99,.04,6987688,"glass")}q(0,14.89,-8.55,15.45,.36,10.6,d)}}for(let v of[-1,1]){if(r===-1)for(let F=0;F<4;F++){let G=v*(9.65+F*5.17);if(q(G,11.63,-13.78,5.19,.81,.25,f),q(G,11.56,-2.39,5.19,.62,.27,f),F<3){q(G,12.28,-10.72,5.24,2.1,5.5,16381163,"stone"),q(G,13.44,-10.72,5.34,.24,5.71,d),q(G,12.25,-7.933,4.71,2.05,.09,16777215,"view2");for(let C=0;C<11;C++)ee(G+(C-5)*.45,13.32,-6.4,.18,.13,3.21,c)}for(let C=0;C<6;C++)W("ell","solid",5534774,G+V(-2,2),11.72,-2.6,.63,V(.28,1.06),.88)}for(let F=0;F<3;F++)le(v*32.84,3+F*6,1.8);for(let F=0;F<86;F++){let G=v*V(33.8,36.5),C=V(-19,19);W("ell","hill",$()<.5?9139278:7956054,G,V(-1.25,-.58),C,2.45,V(1,2.98),2.32)}for(let F=0;F<5;F++){let G=v*(3.4+F*6.5);W("ell","hill",7889991,G,-3,-17,13.6,6.4,10);for(let C=0;C<12;C++)W("ell","hill",C%2?6452789:3887909,G+V(-4,4),V(-1,.19),-19.5+V(-2,2),4.3,V(2,6),3.7)}}for(let v=0;v<4;v++){let F=-10.78+v*7.11;for(let G=0;G<5;G++)q(F,3.25+G*.89,-14.449,5.8,.55,.12,c)}U(0,-11.32,10.4,3.8);for(let v of[-1,1]){U(v*4.63,-8.65,3.4,5.6),U(v*3.3,-8.55,2.3,2.3);for(let F of[-4.83,-11.68]){if(v===-1&&F<-10)continue;let G=v*5.4;ge(G,F,.68,.68),te(G,.49,F,.79,.98,10972225,"solid","pot");for(let C=0;C<23;C++){let R=C*2.4,N=V(.4,1);W("ell","solid",C%3?5336118:8491845,G+.33*Math.cos(R),1.37+N*.28,F+.33*Math.sin(R),.22,1.74*N,.23,Math.sin(R)*.55,0,-Math.cos(R)*.55)}U(G,F,2.46,2.46)}}for(let v of[-30.1,-25.7])for(let F of[5.34,11.87]){for(let G of[-1,1])$e(v+G*.63,F);ke(v,F-.74),ge(v,F,2.27,2.14)}for(let v=0;v<8;v++){let F=r===1&&v<4?[-14,-24,12,27][v]:V(-90,90),G=r===1&&v<4?V(27,41):V(58,112);W("ell","solid",d,F,-.97,G,7.4,1.29,2.6),te(F,3,G,.094,8.7,f);let C=new sn().setFromPoints([new K(F,.4,G),new K(F,7.41,G),new K(F+3.54,.49,G-.26)]);C.computeVertexNormals(),n.add(new vt(C,pe.cloth))}for(let[v,F]of Pe){let[G,C,R]=v.split(":"),N=new yr(Me[G],pe[C],F.length);F.forEach(([O,X],xe)=>{N.setMatrixAt(xe,O),N.setColorAt(xe,new Oe(X))}),N.castShadow=!["glass","hill","light","contact"].includes(C),N.receiveShadow=!["light","contact"].includes(C),N.computeBoundingSphere(),n.add(N),+R&&ne.push([N,+R])}Ze.push([-40,-1.64,19.22,40],[1.64,40,19.22,40]);let he=Ze,ae=!1,Ie=()=>ae?Ce:he;return{floor(v){ae=v},update(v){he=Ze.concat([6,11,16].slice(0,v.level[2]).map(F=>[-23.15,-18.85,F-2.15,F+2.15]));for(let[F,G]of ne)F.visible=G<=3?v.level[0]>=G:G<=6?v.level[2]>=G-3:G<=9?v.level[5]>=G-6:v.level[4]>=G-9},tint(v){pe.view1.emissiveIntensity=.33+v*.74,pe.view2.emissiveIntensity=.24+v*.71},canWalk(v,F){return ae&&(v<-22.12||v>-7.42||F<-13.22||F>-2.56)||Math.abs(v)>32.85||F<-13.5||F>36.85?!1:!Ie().some(([G,C,R,N])=>v>G&&v<C&&F>R&&F<N)},visible(v,F){let G=F.x-v.x,C=F.z-v.z;return!Ie().some(([R,N,O,X])=>{let xe=0,H=1;if(G){let ye=(R-v.x)/G,fe=(N-v.x)/G;if(xe=Math.max(xe,Math.min(ye,fe)),H=Math.min(H,Math.max(ye,fe)),xe>=H)return!1}else if(v.x<=R||v.x>=N)return!1;if(!C)return v.z>O&&v.z<X;let ce=(O-v.z)/C,ue=(X-v.z)/C;return Math.max(xe,Math.min(ce,ue))<Math.min(H,Math.max(ce,ue))})}}}var vs=class n extends vt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new qt;let i=this,r=t.color!==void 0?new Oe(t.color):new Oe(8355711),a=t.textureWidth||512,s=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new xn,f=new K,d=new K,p=new K,g=new ft,x=new K(0,0,-1),m=new gt,h=new K,A=new K,E=new gt,S=new ft,b=this.camera,P=new Un(a,s,{samples:l,type:er}),L=new on({name:c.name!==void 0?c.name:"unspecified",uniforms:Gl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});L.uniforms.tDiffuse.value=P.texture,L.uniforms.color.value=r,L.uniforms.textureMatrix.value=S,this.material=L,this.onBeforeRender=function(T,y,_){if(d.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(_.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),h.subVectors(d,p),h.dot(f)>0===!0&&this.forceUpdate===!1)return;h.reflect(f).negate(),h.add(d),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),A.subVectors(d,x),A.reflect(f).negate(),A.add(d),b.position.copy(h),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(A),b.far=_.far,b.updateMatrixWorld(),b.projectionMatrix.copy(_.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(b.projectionMatrix),S.multiply(b.matrixWorldInverse),S.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=b.projectionMatrix;E.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],E.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],E.z=-1,E.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(E)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-o,D.elements[14]=m.w,i.visible=!1;let U=T.getRenderTarget(),Y=T.xr.enabled,$=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(P),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(y,b),T.xr.enabled=Y,T.shadowMap.autoUpdate=$,T.setRenderTarget(U);let V=_.viewport;V!==void 0&&T.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),i.material.dispose()}}};vs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var yd=`
 varying vec3 wp;
 varying vec4 projected;
 uniform mat4 textureMatrix;
 void main(){
   projected=textureMatrix*vec4(position,1.);
   wp=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,Qp=`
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
 }`;function em(n,e){let t=new vt(new ai(410,40,24),new on({side:tn,depthWrite:!1,uniforms:{atlas:{value:e},dark:{value:0},rain:{value:0}},vertexShader:yd,fragmentShader:`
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
 }`}));n.add(t);let i={textureMatrix:{value:new ft},tDiffuse:{value:null},time:{value:0},dark:{value:0},pond:{value:0},color:{value:null}},r=new vt(new Fn(700,700),new on({uniforms:i,vertexShader:yd,fragmentShader:Qp}));r.rotation.x=-Math.PI/2,r.position.y=-1.42,n.add(r);let a=new vs(new Fn(26,10),{textureWidth:640,textureHeight:384,multisample:0,clipBias:.002,shader:{uniforms:i,vertexShader:yd,fragmentShader:Qp}});a.material.uniforms.pond.value=1,a.rotation.x=-Math.PI/2,a.position.set(0,-.065,11),n.add(a);let s=a.onBeforeRender,o=!0;return a.onBeforeRender=function(...c){o&&(s.apply(a,c),o=!1)},(c,l,u,f)=>{o=f||o;for(let d of[r,a])d.material.uniforms.time.value=c,d.material.uniforms.dark.value=l;t.material.uniforms.dark.value=l,t.material.uniforms.rain.value=u?1:0}}function tm(n,e){let a=new Uint8Array(22139),s=u=>({x:(u%169-84)*.4,z:(Math.floor(u/169)-36)*.4}),o=u=>(Math.round(u.z/.4)+36)*169+Math.round(u.x/.4)+84,c=(u,f)=>Math.hypot(f.x-u.x,f.z-u.z);for(let u=0;u<22139;u++){let{x:f,z:d}=s(u);a[u]=Number(n(f,d))}function l(u,f,d){let p=-1,g=f,x=o(u),m=Math.ceil(f/.4);for(let h=-m;h<=m;h++)for(let A=-m;A<=m;A++){let E=x+h*169+A;if(!a[E]||d?.[E]===-1)continue;let S=s(E),b=c(u,S);b<g&&(f>1||e(u,S))&&(g=b,p=E)}return p}return(u,f)=>{if(n(f.x,f.z)&&e(u,f))return[f];let d=l(u,.95),p=l(f,1.8);if(d<0||p<0)return[];let g=new Int32Array(22139).fill(-1),x=new Int32Array(22139);g[d]=d,x[0]=d;let m=1;for(let S=0;S<m&&g[p]===-1;S++){let b=x[S];for(let P of[b-1,b+1,b+169,b-169])g[P]!==-1||!a[P]||(g[P]=b,x[m++]=P)}if(g[p]===-1&&(p=l(f,2.6,g)),p<0)return[];let h=[s(p)];n(f.x,f.z)&&e(h[0],f)&&h.unshift(f);for(let S=p;S!==d;S=g[S])h.push(s(g[S]));let A=[],E=u;for(;h.length;){let S=h.findIndex(b=>e(E,b));if(S<0)return[];E=h[S],A.push(E),h.length=S}return A}}var Ht=[{x:-14.2,z:16.9,yaw:-.596,pitch:.12,title:"Havuz teras\u0131",icon:"Waves",act:"pool"},{x:1.45,z:-4.16,yaw:.205,pitch:.115,title:"Lobi",icon:"ConciergeBell",act:"lobby"},{x:12.94,z:17.69,yaw:.635,pitch:.025,title:"Havuz ba\u015F\u0131",icon:"Waves",act:"pool"},{x:18.48,z:1.67,yaw:-2.37,pitch:-.07,title:"Teras restoran",icon:"Utensils",act:"food"},{x:-10.39,z:-6.42,yaw:-.145,pitch:-.09,title:"Deniz s\xFCiti",icon:"BedDouble",act:"rates"},{x:.04,z:34.7,yaw:0,pitch:.11,title:"\u0130skele",icon:"Anchor",act:"deal"},{x:0,z:0,yaw:.48,pitch:-.42,title:"Havadan bak\u0131\u015F",icon:"Camera",act:"spots"},{x:14.82,z:-6.14,yaw:0,pitch:-.078,title:"Mermer spa",icon:"Leaf",act:"spa"},{x:19.97,z:-6.18,yaw:0,pitch:-.09,title:"Okuma salonu",icon:"BookOpen",act:"salon"},{x:9.69,z:-6.19,yaw:0,pitch:-.105,title:"Masaj odas\u0131",icon:"Heart",act:"spa"},{x:-9.49,z:-10.48,yaw:1.96,pitch:-.14,title:"Asans\xF6r hol\xFC",icon:"Layers",act:"lift",upper:!0},{x:-19.99,z:-6.56,yaw:0,pitch:-.1,title:"\u0130mza s\xFCiti",icon:"BedDouble",act:"exclusive",upper:!0},{x:-14.82,z:-3.31,yaw:-2.58,pitch:-.235,title:"Manzara balkonu",icon:"Sunset",act:"exclusive",upper:!0},{x:-13.76,z:-6.65,yaw:.25,pitch:-.07,title:"\xD6zel salon",icon:"Armchair",act:"exclusive",upper:!0},{x:-5.75,z:-11.1,yaw:0,pitch:-.07,title:"Asans\xF6r",icon:"Layers",act:"lift"}],vd=[[-1,30,"\u0130skelenin ucunda"],[.9,-9.31,"Lobideki bankonun \xF6n\xFCnde"],[23.23,6.07,"Teras restoran\u0131n ortas\u0131nda"],[-10.22,-9.16,"S\xFCitte, yata\u011F\u0131n yan\u0131nda"],[-13.95,10,"Havuzun bat\u0131s\u0131nda"],[7.55,1.96,"G\xFCne\u015F \u015Femsiyelerinin arkas\u0131nda"],[14.78,-8.15,"Spada, mermer ta\u015F\u0131n yan\u0131nda"],[19.9,-8.64,"Okuma salonunda"],[9.58,-8.42,"Masaj odas\u0131nda"]],nm=[["Kahvalt\u0131 tepsisi","Restoran","S\xFCit",18.98,2.48,-10.39,-6.42],["Kar\u015F\u0131lama \xE7i\xE7ekleri","Lobi","\u0130skele",1.45,-4.16,0,34.7],["So\u011Fuk limonata","Restoran","Havuz",18.98,2.48,12.94,17.69],["Oda kart\u0131","Lobi","S\xFCit",1.45,-4.16,-10.39,-6.42],["Piknik sepeti","Restoran","\u0130skele",18.98,2.48,0,34.7],["Unutulan g\xF6zl\xFCk","S\xFCit","Lobi",-10.39,-6.42,1.45,-4.16],["S\u0131cak havlu","Masaj odas\u0131","Spa",9.67,-7.04,14.82,-7.06],["Bitki \xE7ay\u0131","Okuma salonu","S\xFCit",19.98,-7.26,-10.39,-6.42],["Misafir kitab\u0131","Lobi","Okuma salonu",1.45,-4.16,19.98,-7.26]];function Gy(n){let e=new Xn,t=new $i({color:16761152,emissive:14848537,emissiveIntensity:.64,metalness:.25,roughness:.32}),i=new vt(new Ki(.13,.034,8,24),t);e.add(i);for(let[r,a,s,o]of[[0,-.29,.06,.38],[.066,-.45,.12,.056],[.049,-.355,.09,.05]]){let c=new vt(new ii(s,o,.061),t);c.position.set(r,a,0),e.add(c)}return e.rotation.z=-.68,n.add(e),e}function Wy(n){let e=new yr(new ai(1,13,10),new en,640);e.frustumCulled=!1,e.instanceMatrix.setUsage(Ku),n.add(e);let t=[11029556,16771792,11453361,1458516,2121074,13074258,16768690,10726080],i=new Map,r=new ft,a=new zt,s=0;function o(c,l,u,f,d,p,g,x=0){i.has(c)||i.set(c,new Oe(c)),a.position.set(l,u,f),a.rotation.set(x,0,0),a.scale.set(d,p,g),a.updateMatrix(),e.setMatrixAt(s,a.matrix.premultiply(r)),e.setColorAt(s++,i.get(c))}return(c,l,u,f)=>{s=0;for(let d=0;d<l+(f?1:0);d++){let p=d===l,g=d===0,x=p?Ht[f.spot]:null,m=d%4,h=[11,26,17,15][m],A=h*2+3.2,E=(c*(.86+d%3*.093)+d*13.25)%A,S=E%(A/2),b=E<A/2?1:-1,P=b*(Math.min(h,S)-h/2),L=p?x.x-1.82*Math.sin(x.yaw):g?1.5:m===0?-.48:m===1?P:m===2?14.16:P,T=p?x.z-1.82*Math.cos(x.yaw):g?-12.48:m===0?-3.8+P:m===1?1.78:m===2?8.71+P:17.46;if(Math.hypot(L-u.position.x,T-u.position.z)<1.17)continue;let y=p?Math.atan2(u.position.x-L,u.position.z-T):g?0:(m%2===0?0:Math.PI/2)+(b===1?0:Math.PI)+Math.PI*ot((S-h)/1.6,0,1),_=S<h&&!g&&!p,I=Math.sin(c*5.3+d)*.51*(_?1:0),D=p?f.id:d,U=[15118730,11892304,15516578,9920060][D%4],Y=p?[32125,16241040,11424322,16772320][f.id%4]:g?2373702:t[d%8],$=D%2?15194559:3426388;r.makeRotationY(y),r.setPosition(L,(x?.upper?3.7:0)+.012+Math.abs(I)*.044,T),o(Y,0,1.112,0,.203,.309,.139),o(Y,0,1.295,0,.238,.115,.118),o(Y,0,.951,0,.192,.142,.136),o(4798772,0,.919,0,.195,.028,.137),o(15319944,0,.919,.136,.028,.019,.007),o(16774886,0,1.367,.057,.112,.042,.07);for(let V=0;V<4;V++)o(16113331,0,1.29-.09*V,V===0?.117:.138,.008,.008,.006);if(p){o(4536369,0,1.595,-.04,.139,.16,.132);for(let V of[-1,1])o(4536369,V*.115,1.55,-.008,.023,.111,.076),D%2===0&&o(15316064,V*.128,1.52,.033,.011,.021,.01),o(16776436,V*.044,1.59,.123,.022,.012,.01)}o($,0,.84,0,.19,.147,.133),o(U,0,1.553,.135,.014,.025,.014);for(let V of[-1,1])o(2498851,V*.044,1.59,.13,.012,.011,.01),o(5453610,V*.047,1.619,.115,.022,.005,.007),o(U,V*.114,1.568,.002,.021,.037,.026);o(8274229,0,1.505,.124,.032,.007,.01),o(U,0,1.41,0,.073,.127,.076),o(U,0,1.569,0,.12,.167,.137),o(D%3?3680803:8607537,0,1.644,-.036,.132,.115,.131),D%2?o(3614753,0,1.56,-.112,.112,.15,.09):g||o(14859132,0,1.674,0,.214,.026,.215);for(let V of[-1,1]){let se=V*I,Q=se+(se<0?-.33:0)*(_?1:0),de=Math.sin(se)*.397,pe=.81-Math.cos(se)*.397;o($,V*.099,(.81+pe)/2,de/2,.089,.257,.092,-se),o(U,V*.101,pe-Math.cos(Q)*.182,de+Math.sin(Q)*.182,.058,.224,.061,-Q),o(5718832,V*.101,pe-Math.cos(Q)*.362,de+Math.sin(Q)*.362+.047,.071,.055,.137,-Q*.65),o(Y,V*.218,1.177,-Math.sin(se)*.126,.073,.194,.076,se),o(U,V*.223,1.31-.44*Math.cos(se),-.44*Math.sin(se),.051,.208,.056,se)}}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}function im(n,e){let t=new Kl({canvas:n,antialias:!0,powerPreference:"high-performance"}),i=new $a,r=new qt(66,1,.055,520);r.rotation.order="YXZ",t.shadowMap.enabled=!0,t.shadowMap.type=Jo,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let a=new is(16774631,11716315,1.82),s=new ss(16771782,2.35);s.position.set(-46,37,29),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-37,right:37,top:29,bottom:-29,near:.5,far:128}),s.shadow.mapSize.setScalar(e.quality?2048:1024),s.shadow.normalBias=.029,s.shadow.bias=-23e-5,i.fog=new Ka(16772316,.0071),i.add(a,s);let o=[];for(let[O,X,xe]of[[0,3.5,-9],[23,3,6],[-9.7,2.15,-10],[-11,2.5,2],[14.82,2.89,-9.88],[9.65,2.5,-9.68],[19.98,2.32,-10.21],[-14.85,6.25,-10.36],[-19.99,6.16,-10.73]]){let H=new rs(16757342,0,14,1.48);H.position.set(O,X,xe),i.add(H),o.push(H)}let c=!1,l=new ra().load("assets/materials.webp",()=>{c=!0,it=!0},void 0,()=>{c=!0,it=!0});l.colorSpace=Wt,l.anisotropy=4;let u=em(i,l),f=Gy(i),d=Wy(i),p=new Xn,g=new Kn({color:16764777}),x=new vt(new Ki(.47,.026,6,36),g);x.rotation.x=Math.PI/2;let m=new vt(new Qa(.13,.34,8),g);m.rotation.x=Math.PI,m.position.y=1.16,p.add(x,m),i.add(p);let h=new vt(new ts(.205,.264,36),g);h.rotation.x=-Math.PI/2,h.visible=!1,i.add(h);let A=!1,E=0,S,b,P,L,T=[],y,_="",I,D=!1,U=!1,Y=null;function $(O){if(S){let xe=new Set;S.traverse(H=>{if(H.isMesh){H.isInstancedMesh&&H.dispose(),xe.add(H.geometry),xe.add(H.material);for(let ce of["map","emissiveMap"]){let ue=H.material[ce];ue&&ue!==l&&xe.add(ue)}}}),i.remove(S);for(let H of xe)H.dispose()}S=new Xn;let X;O>=0&&(X=new ra().load("assets/coast/"+O%10+".webp",()=>{it=!0}),X.colorSpace=Wt,X.repeat.set(.489,.385),X.offset.set(Math.floor(O/10)%2*.5+.0055,(O>=20?0:.5)+.0575),X.anisotropy=4),b=jp(S,l,qe[O],X),P=O,i.add(S),b.floor(A),L=null,V(),t.shadowMap.needsUpdate=!0}function V(){T=[],y=null,_="",U=!1,D=!1,Y=null,h.visible=!1}function se(O){if(O===-1){let X=f.visible?f:p.visible?p:null;return X?{x:X.position.x,z:X.position.z,title:f.visible?"Alt\u0131n anahtar":ne.picked===ne.day?Ze[2]:Ze[1]}:null}return Ht[O]}function Q(O,X){let xe=X||se(O);if(!xe||($e&&v(0),!X&&!!xe.upper!==A))return;Ie(),L??(L=tm(b.canWalk,b.visible));let H=L(r.position,xe);if(!H.length){e.toast("Uygun bir zemin se\xE7.");return}if(O===-1){let ue=H.at(-1),ye=H.at(-2)||r.position,fe=Math.hypot(ye.x-ue.x,ye.z-ue.z);fe>1.5&&Math.hypot(ue.x-xe.x,ue.z-xe.z)<.42&&(H[H.length-1]={x:ue.x+(ye.x-ue.x)*1.33/fe,z:ue.z+(ye.z-ue.z)*1.33/fe})}T=H,y=xe,_=xe.title||"Se\xE7ilen nokta",U=!0;let ce=H.at(-1);h.position.set(ce.x,E+.095,ce.z),h.visible=!0,He(),it=!0}let de=new xn(new K(0,1,0),0),pe=new os;function Me(O){if($e||!I||I.id!==O.pointerId||I.diff>7)return;let X=new K;de.constant=-E,pe.setFromCamera(new Je(2*O.clientX/innerWidth-1,1-2*O.clientY/innerHeight),r),pe.ray.intersectPlane(de,X)&&Math.abs(X.x)<34&&X.z>=-14&&X.z<38&&Q(null,X)}function Pe(O,X){let xe=r.position,H=T[0];if(!H)return;let ce=H.x-xe.x,ue=H.z-xe.z,ye=Math.hypot(ce,ue),fe=Math.atan2(-ce,-ue),oe=Math.atan2(Math.sin(fe-Te),Math.cos(fe-Te));if(!D&&!X&&(Te+=ot(oe,-O*3.1,O*3.1),Ce+=(-.075-Ce)*Math.min(1,O*4)),ye>.05&&!D&&!X&&Math.abs(oe)>1.12)return;let be=Math.min(1,O*4.6/Math.max(ye,.001)),Ve=xe.x+ce*be,at=xe.z+ue*be;if(!b.canWalk(Ve,at)){V();return}if(xe.x=Ve,xe.z=at,Ee+=O*8.3,xe.y=E+1.64+(X?0:Math.sin(Ee)*.013),be===1&&(T.shift(),!T.length)){let Ye=!D&&y.yaw!=null?y:null;xe.y=E+1.64,V(),Ye&&(X?(Te=Ye.yaw,Ce=Ye.pitch):Y=Ye)}}function He(){let O=document.getElementById("here");if(!O)return;let X=r.position;O.setAttribute("transform","translate("+X.x+" "+X.z+") rotate("+-Te*180/Math.PI+")"),O.style.display=$e?"none":"",document.getElementById("trace").setAttribute("points",U?[X,...T].map(ce=>ce.x+","+ce.z).join(" "):"");let H=document.getElementById("nowWalking");if(H&&(H.hidden=!U,U)){let ce=T.reduce((ye,fe,oe)=>{let be=T[oe-1]||X;return ye+Math.hypot(be.x-fe.x,be.z-fe.z)},0),ue=_+" \xB7 "+Math.ceil(ce)+" m";H.firstElementChild.textContent!==ue&&(H.firstElementChild.textContent=ue)}}let Ze,Fe=e.quality,ne,W=null,q=1,ee=!1,te="",ge=0,Ue=[0,0],z=new Set,Be=null,Te=0,Ce=0,Ee=0,$e=!1,ke=-1,Xe=-1,it=!0,dt=vd[0],B=new Oe(7572682),M=new Oe(16771782),j=new Oe(16772316),le=new Oe(1517894);function he(){let O=innerWidth,X=innerHeight;r.aspect=O/X,r.fov=O/X<.9?77:63,r.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,Fe?1.58:1.1,Math.sqrt((Fe?235e4:108e4)/(O*X)))),t.setSize(O,X,!1),it=!0}window.addEventListener("resize",()=>{n.hidden||he()});function ae(O){Fe=O;let X=Fe?2048:1024;s.shadow.mapSize.x!==X&&(s.shadow.map?.dispose(),s.shadow.map=null,s.shadow.mapSize.setScalar(X),t.shadowMap.needsUpdate=!0),he()}function Ie(){V(),I=null,z.clear(),Ue=[0,0],Be=null}addEventListener("blur",Ie),addEventListener("keydown",O=>{n.hidden||!document.getElementById("overlay").hidden||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(O.code)&&(z.add(O.code),O.preventDefault())}),addEventListener("keyup",O=>z.delete(O.code)),n.onpointerdown=O=>{I={x:O.clientX,y:O.clientY,id:O.pointerId,diff:0},Be=[O.clientX,O.clientY,O.pointerId],n.setPointerCapture(O.pointerId)},n.onpointermove=O=>{!Be||Be[2]!==O.pointerId||(I&&(I.diff=Math.max(I.diff,Math.hypot(O.clientX-I.x,O.clientY-I.y)),I.diff>7&&U&&(D=!0)),Te-=(O.clientX-Be[0])*.005,Ce=ot(Ce-(O.clientY-Be[1])*.0045,$e?-1.29:-1.27,$e?-.12:1.3),Be=[O.clientX,O.clientY,O.pointerId],it=!0)},n.onpointerup=Me,n.onlostpointercapture=()=>{I=null,Be=null};function v(O){let X=Ht[O]||Ht[0];Ie(),Xe=-1,$e=O===6,A=!!X.upper,E=A?3.7:0,b?.floor(A),L=null,Te=X.yaw,Ce=X.pitch,r.position.set(X.x,E+1.64,X.z),r.rotation.set(Ce,Te,0),it=!0}function F(O,X,xe=-1,H=!1){xe!==P&&$(xe),ne=O,ee=X.m.rain,W=!H&&xe===-1&&!$t(ne).done?$t(ne):null,q=1+Math.round(X.occ*10),dt=vd[(ne.day-1)%vd.length],f.visible=!H&&ne.found!==ne.day,f.position.set(dt[0],1.12,dt[1]),Ze=nm[(ne.day-1)%nm.length],p.visible=!H&&!f.visible&&ne.served!==ne.day;let ce=ne.picked===ne.day?5:3;p.position.set(Ze[ce],.12,Ze[ce+1]);let ue=ne.level.join("-");b.last!==ue&&(V(),L=null,b.update(ne),!$e&&!b.canWalk(r.position.x,r.position.z)&&v(0),b.last=ue,t.shadowMap.needsUpdate=!0),it=!0}function G(){let{x:O,z:X}=r.position;return $e?Ht[6]:A?X>-4.36?Ht[12]:O<-17.4?Ht[11]:O>-11.66&&X<-8.3?Ht[10]:Ht[13]:O<-4.18&&O>-6.85&&X<-10.24?Ht[14]:f.visible&&Math.hypot(O-dt[0],X-dt[1])<2.7?{act:"key",title:"Anahtar\u0131 al",icon:"KeyRound"}:p.visible&&Math.hypot(O-p.position.x,X-p.position.z)<2.16?ne.picked===ne.day?{act:"deliver",title:"Teslim et",icon:"Gift"}:{act:"pickup",title:"Teslim al",icon:"ConciergeBell"}:X<-.3&&O>7&&O<22.6?Ht[O<12.24?9:O<17.4?7:8]:X>19?Ht[5]:O>16&&X>0?Ht[3]:X<.8&&O<-7?Ht[4]:X<2.4?Ht[1]:Ht[2]}let C=(O,X)=>Number(z.has(O)||z.has(X));function R(O,X,xe,H,ce){if(!ne||!c||H&&!it)return;O=Math.min(.13,O);let ue=Ue[0]+C("KeyD","ArrowRight")-C("KeyA","ArrowLeft"),ye=Ue[1]+C("KeyS","ArrowDown")-C("KeyW","ArrowUp"),fe=Math.hypot(ue,ye);if(!H){if(ge+=O,Y)if(fe||Be)Y=null;else{let Ye=Math.atan2(Math.sin(Y.yaw-Te),Math.cos(Y.yaw-Te)),Et=1-Math.exp(-O*7);Te+=Ye*Et,Ce+=(Y.pitch-Ce)*Et,Math.abs(Ye)+Math.abs(Y.pitch-Ce)<.003&&(Y=null),it=!0}if($e)Te+=O*(ue*.68+(ce||Be?0:.027)),Ce=ot(Ce+O*ye*.5,-1.29,-.12),r.position.set(Math.sin(Te)*Math.cos(Ce)*57,4-Math.sin(Ce)*57,Math.cos(Te)*Math.cos(Ce)*57+3),it=!0;else if(U&&!fe)Pe(O,ce),it=!0;else if(fe){U&&V();let Ye=Math.min(O,.083)*4.42/Math.max(1,fe),Et=(Math.cos(Te)*ue+Math.sin(Te)*ye)*Ye,Kt=(Math.cos(Te)*ye-Math.sin(Te)*ue)*Ye,kn=r.position;b.canWalk(kn.x+Et,kn.z)&&(kn.x+=Et),b.canWalk(kn.x,kn.z+Kt)&&(kn.z+=Kt),Ee+=O*9,r.position.y=E+1.64+(ce?0:Math.sin(Ee)*.018),it=!0}}if(!it&&X-ke<(ce?90:Fe?28:41))return;let oe=ot((xe-1020)/198,0,1);a.intensity=1.7-oe*1.14,a.color.copy(M).lerp(B,oe),s.color.copy(M).lerp(B,oe),s.intensity=(ee?1.38:2.22)*(1-oe*.81),i.fog.color.copy(j).lerp(le,oe),o.forEach((Ye,Et)=>Ye.intensity=(Et>=4?7.8:Et===0||Et===2?5:.15)+oe*28),r.rotation.set(Ce,Te,0),m.position.y=.91+.105*Math.sin(ge*2.85);let be=G(),Ve=document.getElementById("guideArrow");if(Ve){let Ye=(f.visible?f:p).position,Et=Ye.x-r.position.x,Kt=Ye.z-r.position.z;Ve.style.transform="rotate("+(Math.atan2(Et,-Kt)+Te)+"rad)";let kn=Math.round(Math.hypot(Et,Kt))+" m",Qn=document.getElementById("distance");Qn.textContent!==kn&&(Qn.textContent=kn)}te!==be.title+N()&&(e.moveButton(be),te=be.title+N()),He(),b.tint(oe),f.rotation.y=ge*1.65,f.position.y=1.19+Math.sin(ge*2.1)*.08,d(ge,q,r,W);let at=Xe<0||X-Xe>(it?Fe?32:78:Fe?150:350);at&&(Xe=X),u(ce?0:ge,oe,ee,at),t.render(i,r),it=!1,ke=X}function N(){if(!W||$e)return-1;let O=Ht[W.spot];return!!O.upper===A&&Math.hypot(r.position.x-O.x,r.position.z-O.z)<2.4?W.spot:-1}return{besideGuest:N,navigate:Q,renderPlan:He,upstairs:()=>A,resize:he,quality:ae,spot:v,spots:Ht,nearest:G,update:F,frame:R,stop:Ie,joy:(O,X)=>Ue=[O,X],clue:()=>dt[2],order:()=>Ze}}var Jl={franchise:"\u0130sim hakk\u0131",season:"Sezon",auction:"Grup ihalesi",diary:"Misafir defteri",league:"K\u0131y\u0131 Ligi",academy:"Marka yetenekleri",planner:"Sat\u0131\u015F takvimi",press:"K\u0131y\u0131 Postas\u0131"},Zl=n=>n>0?"+"+n:String(n),Nn=n=>mt(n,{day:"numeric",month:"short"}),_d=(n,e)=>"<span><small>"+n+"</small><b>"+e+"</b></span>",ha=(n,e)=>'<div class="spread"><div>'+n+"</div><div>"+e+"</div></div>";function rm(n){let{btn:e,action:t,section:i,line:r,box:a,bar:s,p:o,signed:c,positive:l,cash:u}=n,f=(L,T,y,_,I="")=>e("open:"+L,Re(T,20)+"<span><b>"+y+"</b><small>"+_+"</small></span>"+(I?"<em>"+I+"</em>":"")+Re("ChevronRight",15),"route"),d=t("open:season","Sezona d\xF6n","ArrowLeft","secondary"),p=(L,T,y)=>'<div class="ribbon">'+Re(L,21)+"<span><b>"+T+"</b><small>"+y+"</small></span></div>",g=(L,T,y,_=I=>I)=>'<div class="options">'+T.map(I=>e(L+":"+I,_(I),I===y?"on":"")).join("")+"</div>",x=0,m=30,h=0;function A(L){L==="auction"&&(x=0,m=30),L==="planner"&&(h=0)}function E(L,T){L==="net"&&(x=T),L==="deposit"&&(m=T),L==="date"&&(h=T)}function S(L){return zd(L,x,m)}function b(L,T){return Hd(L,L.day+h,T)}function P(L,T,y,_){let I=Hn(T),D=$t(T),U=ir(T,x,m),Y=cc(T),$=Y.findIndex(W=>W.i===4)+1,V=_===D.spot&&Pt(T)===-1,se=T.owned.filter(W=>T.portfolio?.[W]?.until),Q=ks(T),de=mt(T.day,{day:"numeric",month:"long",weekday:"long"}),pe=Di[I.league]+" Ligi",Me=f("diary","BookOpen",D.title,D.name+" \xB7 "+(D.stage+1)+". g\xFCn",D.done?"Yan\u0131tland\u0131":"Yeni"),Pe=f("auction","Handshake",U.title,U.agent+" \xB7 "+U.q+" oda \xD7 "+U.n+" gece",U.result?U.result.won?"Sende":"Kapand\u0131":U.days+" g\xFCn"),He=f("academy","Gem","Marka yetenekleri","Kal\u0131c\u0131 avantajlar",I.stars+" \u2605"),Ze=f("league","Award",pe,Ps[Q]+" \xB7 "+_a(T,y)+" puan tahmini",Sn(T)===1?"Ba\u015Flad\u0131":$+". s\u0131ra"),Fe=I.history[0]&&Sn(T)===1?"Marea ligi "+I.history[0].rank+". bitirdi":y.m.fest?y.m.fest+" ba\u015Fl\u0131yor":T.notes.find(([W,q])=>W>=T.day-1&&/satın aldı|kazandı|kiralandı|döndü/.test(q))?.[1]||(y.occ>.9?"Bodrum\u2019da bo\u015F oda bulmak zor":y.m.rain?"Ya\u011Fmurla g\xF6zler spaya \xE7evrildi":y.m.weekend?"Hafta sonu k\u0131y\u0131ya ak\u0131n var":"Marinada sabah hareketlili\u011Fi"),ne=se.map(W=>f("lease"+W,"KeyRound",qe[W].name,"Sat\u0131n alma opsiyonu \xB7 "+Nn(T.portfolio[W].until),T.portfolio[W].until-T.day+1+" g\xFCn").replace("open:lease","switch:")).join("");if(L==="season"){let W=e("open:league","<small>"+Re("Award",15)+" "+pe.toLocaleUpperCase("tr")+" &nbsp; / &nbsp; SEZON "+Rs(T)+"</small><h2>"+Ps[Q]+'</h2><div class="stripe">'+[0,1,2,3].map(q=>'<i style="--v:'+ot((Sn(T)-7*q)*100/7,0,100)+'%"></i>').join("")+'</div><div class="counters">'+_d("Sezon g\xFCn\xFC",Sn(T)+" / 28")+_d("S\u0131ralama",Sn(T)>1?$+" / 5":"\u2014")+_d("Y\u0131ld\u0131z",I.stars+" \u2605")+"</div>","coverstory week"+Q);return ha(W+i("Bug\xFCn\xFCn ajandas\u0131",Nn(T.day))+(T.work?t("design:"+T.work.id,qe[T.work.id].name+" \xB7 "+(T.day>=T.work.due?"Teslim haz\u0131r":"\u015Eantiye "+Nn(T.work.due)),"Construction","secondary"):"")+Me+Pe+f("planner","CalendarDays","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131",Object.keys(I.plan).length+" \xF6zel tarife \xB7 "+T.contracts.length+" kontrat")+f("home","LayoutGrid","Otel \xF6zeti","Marea Bodrum \xB7 "+At(y.occ)+" dolu"),i("K\u0131y\u0131 Postas\u0131",de)+e("open:press","<h2>"+Fe+"</h2><small>Gazeteyi oku "+Re("ArrowRight",15)+"</small>","edition")+i("Y\xF6netim kurulu")+Ze+He+f("franchise","Globe","Yurt d\u0131\u015F\u0131na a\xE7\u0131l","\u0130sim hakk\u0131 s\xF6zle\u015Fmeleri",Object.keys(I.licenses||{}).length+" / 3")+f("chain","Building2","Yeni tesis","Kirala, sat\u0131n al veya yenile",T.owned.length+1+" otel")+ne+o("Lig, ihale ve tarifeler Bodrum\u2019a ait. \u015Eubeler ortak kasaya \xE7al\u0131\u015F\u0131r. Saat bu ekran a\xE7\u0131kken durur."))}if(L==="league"){let W=[25e4,13e4,65e3].map(q=>me(q*(1+I.league)));return ha(p("Award",pe+" \xB7 "+Rs(T)+". sezon",Sn(T)+". g\xFCn / 28 \xB7 "+(29-Sn(T))+" kapan\u0131\u015F kald\u0131")+Y.map(({name:q,i:ee,points:te},ge)=>'<div class="race '+(ee===4?"mine":"")+'">'+r(ge+1+". "+q,te+" puan")+s(100*te/Math.max(1,Y[0].points))+"</div>").join("")+a(r("Bug\xFCnk\xFC tahmin",_a(T,y)+" / 100","green")+r("Doluluk",At(y.occ))+r("RevPAR / hedef",me(y.revpar)+" / "+me(5900*y.m.index))+r("Hizmet",_t(y.satisfaction,2)+" / 10")+t("open:planner","Tarifeni d\xFCzenle","CalendarDays","secondary")),i("Haftal\u0131k a\u011F\u0131rl\u0131klar")+o("S\u0131ras\u0131yla doluluk, oda ba\u015F\u0131na gelir ve hizmetten alabilece\u011Fin puanlar. Hizmet 6 puandan sonra, gelir ise piyasa hedefiyle orant\u0131l\u0131 puan getirir.")+Ps.map((q,ee)=>r(ee+1+". "+q,lc[ee].join(" \xB7 "),ee===Q?"green":"")).join("")+i("K\xFCrs\xFC \xF6d\xFClleri")+W.map((q,ee)=>r(ee+1+". s\u0131ra",q+" ve "+(4-ee)+" \u2605")).join("")+o("\u0130lk iki tak\u0131m y\xFCkselir, sonuncu d\xFC\u015Fer. Son iki tak\u0131m 1 y\u0131ld\u0131z al\u0131r. E\u015Fitlikte \xF6ncelik sende. Ligler s\u0131ras\u0131yla "+Di.join(", ")+".")+(I.history.length?i("\u015Eeref defteri")+I.history.map(q=>r(q.season+". sezon \xB7 "+Di[q.league],q.rank+". s\u0131ra \xB7 "+q.points+" puan")).join(""):"")+He+d)}if(L==="franchise"){let W=Ui(T).length,q=Is(T);return ha(p("Globe","Marea International",pe+" \xB7 "+W+" tapulu \u015Fube \xB7 "+_t(q,2)+" ortalama puan")+o("Ba\u011F\u0131ms\u0131z i\u015Fletmelere 28 g\xFCnl\xFC\u011F\xFCne Marea ismini ver. Bu otelleri ortaklar\u0131n i\u015Fletir. Sen yaln\u0131zca kurulum bedelini \xF6der, denetimden ge\xE7ersen haftal\u0131k isim hakk\u0131n\u0131 al\u0131rs\u0131n.")+a(i("Marka denetimi")+o("Her hafta en az be\u015F kapan\u0131\u015Fta ortalama puan hedefini tuttur. Aksi halde o haftan\u0131n \xF6demesini kaybedersin ve Bodrum puan\u0131n 0,12 d\xFC\u015Fer. Kiral\u0131k oteller hesaba girmez. Lig \u015Fart\u0131 yaln\u0131zca imzada aran\u0131r.")+r("Marea Bodrum",_t(T.rating,2))+Ui(T).map(ee=>r(qe[ee].name,_t(Gt(T,ee).rating,2))).join(""))+t("open:chain","Zinciri y\xF6net","Building2","secondary"),Ii.map(([ee,te,ge,Ue,z,Be,Te,Ce],Ee)=>{let $e=I.licenses?.[Ee],ke=$e?T.day-$e.begin:0;return a("<small>"+ee.toLocaleUpperCase("tr")+" \xB7 "+ge.toLocaleUpperCase("tr")+"</small><h2>"+te+"</h2>"+r("Haftal\u0131k isim hakk\u0131",me(7*Ce),"green")+r("Ortalama puan hedefi",_t(z),q>=z?"green":"bad")+($e?r("Denetime kalan",7-ke%7+" g\xFCn")+r("Ba\u015Far\u0131l\u0131 g\xFCn",$e.ok+" / 5")+s($e.ok*20)+r("S\xF6zle\u015Fme biti\u015Fi",mt($e.begin+27)):r("Tapulu \u015Fube",Ue+" ve \xFCzeri",W>=Ue?"green":"bad")+r("Asgari lig",Di[Be],I.league>=Be?"green":"bad")+t("license:"+Ee,"\u0130mzala \xB7 "+me(Te),"FileSignature","primary",!fc(T,Ee)||T.cash<Te)))}).join("")+d)}if(L==="academy")return p("Gem","Kullan\u0131labilir y\u0131ld\u0131z \xB7 "+I.stars,"Lig finallerinden, grup ve misafir hedeflerinden kazan.")+'<div class="skillgrid">'+oc.map(([W,q,ee],te)=>{let ge=I.skills[te];return a(r(Re(ee)+W,ge+" / 3")+s(ge*100/3)+o(q)+t("learn:"+te,ge===3?"Tamamland\u0131":"Geli\u015Ftir \xB7 "+(1+ge)+" \u2605","","primary",ge===3||I.stars<=ge))}).join("")+"</div>"+d;if(L==="diary"){let W=Ma(T),q=Ht[D.spot].title,ee=I.guest[D.stage],te='<div class="letter"><small>MAREA &nbsp; / &nbsp; M\u0130SAF\u0130R NOTU &nbsp; \xB7 &nbsp; '+(D.stage+1)+" / 3</small><h2>"+D.title+"</h2><p>\u201C"+D.text+"\u201D</p><b>"+D.name+"</b></div>";return ha(te+r("Yak\u0131nl\u0131k \xB7 hedef 5",W+" / 9")+s(W*100/5)+(D.done?p("Check",D.choices[ee%2][0],D.stage===2?"Sonu\xE7 gece denetiminde.":"Hik\xE2ye yar\u0131n devam edecek."):V?p("MapPin",q+" \xB7 Y\xFCz y\xFCze","Her iki se\xE7enek de +1 ek yak\u0131nl\u0131k kazand\u0131r\u0131r."):t("visit","3B bulu\u015Fma \xB7 "+q,"Footprints","secondary"))+(D.done?"":D.choices.map(([ge,Ue,z],Be)=>e("answer:"+Be,"<b>"+ge+"</b><span>"+c(Ue)+" &nbsp; \xB7 &nbsp; "+Zl(z+(V?1:0))+" yak\u0131nl\u0131k</span>","choice",Ue<0&&T.cash+Ue<0?"disabled":"")).join("")),i("\xDC\xE7 g\xFCnl\xFCk hik\xE2ye")+o("\xDC\xE7\xFCnc\xFC gece en az 5 yak\u0131nl\u0131k kazan. Ba\u015Far\u0131 sana 42.000 \u20BA, 1 y\u0131ld\u0131z, +0,12 puan ve kal\u0131c\u0131 1 puan do\u011Frudan sat\u0131\u015F pay\u0131 getirir. Kat\u0131ld\u0131\u011F\u0131n hik\xE2yeyi yar\u0131m b\u0131rak\u0131rsan veya hedefi ka\xE7\u0131r\u0131rsan puan\u0131n 0,06 d\xFC\u015Fer.")+a(r("Ba\u015Far\u0131l\u0131 konaklama",I.loyal)+r("Do\u011Frudan sat\u0131\u015F bonusu","+"+Math.min(I.loyal,12)+" / 12 puan"))+(I.results.length?i("Hat\u0131ralar")+I.results.slice(0,8).map(ge=>r(Nn(ge.day)+" \xB7 "+Lr[ge.id][1],ge.total+" / 9",ge.total>=5?"green":"bad")).join(""):"")+(_>=0?t("dismiss","Tura d\xF6n","Footprints","secondary"):d))}if(L==="auction"){let W=U.result,q=Array.from({length:U.n},(Ue,z)=>un(T,U.start+z)),ee={...T,contracts:[...T.contracts,{...U,left:U.n}]},te=U.available<U.q?0:pt(q.map((Ue,z)=>un(ee,U.start+z).profit-Ue.profit)),ge=p("Handshake",U.title,U.agent+" \xB7 "+Nn(U.start)+" \u2013 "+Nn(U.start+U.n-1))+r("Oda \xD7 gece",U.q+" \xD7 "+U.n)+r("\xC7\u0131k\u0131\u015F gecesi hizmet hedefi",_t(U.minRating)+" / 10")+r("Acente g\xFCveni",U.trust+" / 10");return ha(ge+(W?a("<h2>"+(W.won?"\u0130hale senin!":Zt[W.rival]+" kazand\u0131")+"</h2>"+r("Teklifin",me(W.net))+r(Zt[W.rival],me(W.competitor))+o("Yeni ihale "+Nn(T.day+U.days)+" tarihinde a\xE7\u0131l\u0131r.")+t("open:planner","Takvimde g\xF6r","CalendarDays")):a(r("Net oda fiyat\u0131",me(U.net),"green")+g("net",[-15,-10,-5,0,5,10,15],x,Zl)+r("Pe\u015Fin avans",me(U.advance))+g("deposit",[0,30,60],m,Ue=>"%"+Ue)+r("Toplam garanti",me(U.amount))+r("Tahmini k\xE2r fark\u0131",U.available<U.q?"\u2014":c(te),l(te))+t("bid",U.available<U.q?"Kontenjan yetmiyor":"Teklif ver \xB7 "+U.days+" g\xFCn kald\u0131","FileSignature","primary",U.available<U.q)+"<small>Tek teklif hakk\u0131n var. Kazan\u0131rsan kontrat ba\u011Flay\u0131c\u0131.</small>","quest")),i("Kapal\u0131 zarf",Zt[U.rival])+o("Rakibin net fiyat\u0131 "+me(U.anchor)+" civar\u0131nda (\xB1%9). \xDCstteki y\xFCzdeler bu tutar\u0131 de\u011Fi\u015Ftirir. D\xFC\u015F\xFCk fiyat, d\xFC\u015F\xFCk avans, y\xFCksek puan ve g\xFCven avantaj sa\u011Flar. K\xE2r fark\u0131 bireysel sat\u0131\u015F kayb\u0131n\u0131 i\xE7erir.")+o("Avans her gece mahsup edilir. Son gece hizmet hedefine ula\u015F\u0131rsan 1 y\u0131ld\u0131z ve 2 g\xFCven kazan\u0131rs\u0131n. Aksi halde toplam bedelin %12\u2019si kesilir ve 2 g\xFCven kaybedersin.")+i("Acente ili\u015Fkileri",I.wins+" ihale ald\u0131n")+rr.map((Ue,z)=>r(Ue,I.trust[z]+" / 10",z===U.k?"green":"")).join("")+o("Normal kontrat\u0131 tamamlamak da 1 g\xFCven kazand\u0131r\u0131r. Her g\xFCven puan\u0131 fiyat tolerans\u0131n\u0131 %1,2 art\u0131r\u0131r.")+(I.bids.length?i("\u0130hale ge\xE7mi\u015Fi")+I.bids.slice(0,5).map(Ue=>r(Nn(Ue.day)+" \xB7 "+Ue.title,Ue.won?"Marea":Zt[Ue.rival],Ue.won?"green":"")).join(""):"")+d)}if(L==="planner"){let W=T.day+h,q=mi(T,W),ee=un(T,W),te=Array.from({length:14},(Ue,z)=>{let Be=T.day+z,Te=un(T,Be);return e("date:"+z,"<small>"+mt(Be,{weekday:"short"})+"</small><b>"+ar(Be).getUTCDate()+"</b><span>"+At(Te.occ)+"</span><i>"+(mi(T,Be)?Zl(mi(T,Be)):"")+(Te.guaranteed?" \u2022":"")+"</i>",(z===h?"picked ":"")+(Te.m.fest?"festival":""))}).join(""),ge=[-20,-10,0,10,20,30].map(Ue=>{let z={...T,season:{...I,plan:{...I.plan,[W]:Ue}}},Be=un(z,W);return e("schedule:"+Ue,"<b>"+(Ue?Zl(Ue)+"%":"Baz")+"</b><span>"+At(Be.occ)+"</span><span>"+u(Be.profit-Be.branch)+"</span><b>"+_a({...z,day:W},Be)+"</b>",Ue===q?"picked":"")}).join("");return ha(i("Bodrum \xB7 14 gece",Nn(T.day)+" \u2013 "+Nn(T.day+13))+'<div class="fortnight">'+te+"</div>"+o("Alt sat\u0131rdaki say\u0131 fiyat de\u011Fi\u015Fimi (%), nokta garantili oda, alt\u0131n tarih etkinlik demek.")+p(ee.m.rain?"CloudRain":"Sun",mt(W)+" \xB7 "+ee.m.temperature+"\xB0",ee.m.fest||(ee.m.weekend?"Hafta sonu":"Hafta i\xE7i"))+r("Dolu / garantili",ee.count+" oda / "+ee.guaranteed+" oda")+r("Bah\xE7e Deluxe",me(ee.rates[0]))+r("Hizmet tahmini",_t(ee.satisfaction,2))+T.contracts.filter(Ue=>Ns(T,Ue,W)).map(Ue=>r(Ue.agent+" \xB7 "+Ue.q+" oda",Ue.minRating?"Hedef "+_t(Ue.minRating):me(Ue.net))).join(""),i("Tek gecelik tarife",Nn(W))+'<div class="curve"><div><b>Fiyat</b><b>Dolu</b><b>Otel k\xE2r\u0131</b><b>Puan</b></div>'+ge+"</div>"+o("Se\xE7ti\u011Fin sat\u0131r an\u0131nda kaydolur. De\u011Fi\u015Fim o g\xFCn\xFCn \xFC\xE7 bireysel oda fiyat\u0131na uygulan\u0131r. Baz se\xE7ene\u011Fi kald\u0131r\u0131r. Tahminler mevcut ekip ve tesis ko\u015Fullar\u0131na g\xF6redir.")+t("open:rates","Baz fiyatlar","TrendingUp","secondary")+Pe+d)}if(L==="press"){let W=T.history.at(-1);return'<div class="paper"><small>YALIKAVAK &nbsp; / &nbsp; SAYI '+T.day+" &nbsp; / &nbsp; "+de+"</small><h2>K\u0131y\u0131 Postas\u0131</h2><div></div><h3>"+Fe+"</h3><p>"+(W?"Marea d\xFCn\xFC "+At(W.occ)+" doluluk ve "+me(W.profit)+" faaliyet sonucuyla kapatt\u0131. ":"Marea, 36 odal\u0131 oteliyle kap\u0131lar\u0131n\u0131 a\xE7t\u0131. ")+(Sn(T)>1?Y[0].name+" ligde "+Y[0].points+" puanla lider. ":"Bug\xFCn ligde yeni sezon ba\u015Fl\u0131yor. ")+" Bah\xE7e odalar\u0131nda en d\xFC\u015F\xFCk rakip fiyat\u0131 "+me(Math.min(...y.m.competitors))+".</p></div>"+Me+Pe+ne+i("Son geli\u015Fmeler")+T.notes.slice(0,12).map(([q,ee])=>r(ee,Nn(q))).join("")+d}}return{reset:A,render:P,select:E,submit:S,plan:b}}var jl=n=>document.querySelector(n);function am(){let n=jl("#scene"),e=jl("#photo"),t=jl("#pins"),i=e.getContext("2d"),r=document.createElement("div"),a=document.createElement("div");r.id="coast",r.append(a),n.prepend(r);let s=1,o=0,c=0,l=1,u=1,f=1,d=1,p=!0,g=0,x=-1,m=document.createElement("div");m.id="estate",m.hidden=!0,r.append(m);function h(D){x!==D&&(x=D,s=1,g=0,c=0,m.hidden=D<0,a.hidden=D>=0,r.classList.toggle("selectedHotel",D>=0),m.innerHTML=D>=0?Bi(D):"",L())}let A=!1,E=new Map,S=0,b=!0,P=-1;function L(){f=innerWidth,d=innerHeight,A=f/d<1.11;let D=x>=0?4/3:A?911/1727:1672/941;r.classList.toggle("tall",A),l=Math.max(f,d*D)*s,u=l/D,(e.width!==f||e.height!==d)&&(e.width=f,e.height=d),o=Math.max(f-l,Math.min(0,(f-l)/2+g*l)),c=Math.max(d-u,Math.min(0,(d-u)/2+c)),r.style.cssText=`width:${l}px;height:${u}px;transform:translate3d(${o}px,${c}px,0)`,c-=(d-u)/2,b=!0,T()}function T(){for(let D of t.children){let U=+D.dataset.x,Y=+D.dataset.y,$=o+l*U,V=(d-u)/2+c+u*Y;if(A){let se=+D.dataset.i;$=o+l*[.288,.618,.767,.418][se],V=(d-u)/2+c+u*[.554,.492,.578,.624][se]}else s<1.1&&d<540&&(V=Math.max(V,d*.45));if(s===1){let se=A&&f<=710?56:f<=840?110:150;$=Math.min(Math.max(57,$),f-se),A&&d<670&&+D.dataset.i==3&&(V=Math.min(V,d-230),$=f<420?f*.37:f*.49)}D.style.left=$+"px",D.style.top=V+"px",D.style.visibility=V<110||V>d-58||$<10||$>f-10?"hidden":""}}function y(D,U=f/2,Y=d/2){let $=Math.max(1,Math.min(2.8,s*D))/s;s*=$,g+=(U-f/2)*(1-$)/(l*$),c=c*$+(Y-d/2)*(1-$),s===1&&(g=0,c=0),L()}function _(D){if(!p||!E.has(D.pointerId))return;let U=E.get(D.pointerId),Y=D.clientX-U[0],$=D.clientY-U[1],V=[...E.entries()].find(([se])=>se!==D.pointerId)?.[1];if(V){let se=(Q,de)=>Math.hypot(Q-V[0],de-V[1]);y(se(D.clientX,D.clientY)/Math.max(1,se(...U)),D.clientX,D.clientY)}else s>1&&(g=(o-(f-l)/2+Y)/l,c+=$,L());E.set(D.pointerId,[D.clientX,D.clientY]),S+=Math.abs(Y)+Math.abs($)}e.onpointerdown=D=>{e.setPointerCapture(D.pointerId),E.set(D.pointerId,[D.clientX,D.clientY]),S=0},e.onpointermove=_,e.onpointerup=e.onpointercancel=D=>E.delete(D.pointerId),e.onwheel=D=>{D.preventDefault(),y(Math.exp(-.0014*D.deltaY),D.clientX,D.clientY)},e.ondblclick=D=>y(s>1?.3:1.55,D.clientX,D.clientY);function I(D,U,Y,$){if((f!==innerWidth||d!==innerHeight)&&L(),!p||!b&&D-P<($?450:42))return;b=!1,P=D;let V=Math.max(0,Math.min(1,(U-1060)/170));if(a.style.opacity=V,x>=0&&m.style.setProperty("--twilight",V),r.style.filter=Y?"saturate(.65) brightness(.8)":"",i.clearRect(0,0,f,d),$)return;let se=D*.001;if(Y){i.lineWidth=1.2,i.strokeStyle="rgba(228,240,252,.38)",i.beginPath();for(let Q=0;Q<270;Q++){let de=(Q*53.67+se*122)%(f+30)-20,pe=(Q*Q*2.67+se*640)%d;i.moveTo(de,pe),i.lineTo(de+2,pe+11)}i.stroke()}else if(x<0){let Q=(d-u)/2+c;for(let de=1;de<480;de++){let pe=de*7.54321%1,Me=de*de*1.312167%1,Pe=Math.sin(se*(1+pe*2)+de*73.2);if(Pe<.64)continue;let He=de<135?.402+pe*.216:.26+pe*.74,Ze=A?de<135?.605+(Me-.5)*.015-.065*(He-.5):.73+Me*.24:de<135?.591+(Me-.5)*.045-.23*(He-.5):.835+Me*.16+(He<.5?.29*(.5-He):0),Fe=o+l*He,ne=Q+u*Ze;i.fillStyle=V>.5?`rgba(255,207,123,${Pe-.64})`:`rgba(255,255,239,${Pe-.64})`,i.fillRect(Fe+Math.sin(se+de)*4,ne,Pe*3.7,1.2)}if(V<.75)for(let de=0;de<4;de++){let pe=o+l*((.09+se*.012+de*.018)%1.35),Me=Q+u*((A?.32:.12)+Math.sin(se*.32+de)*.011+de*.006),Pe=l*(.0035+de*43e-5),He=Math.sin(se*4+de)*Pe*.42;i.strokeStyle=`rgba(30,48,62,${.72-V})`,i.lineWidth=1.4,i.beginPath(),i.moveTo(pe-Pe,Me-He),i.quadraticCurveTo(pe-.5*Pe,Me-.4*Pe,pe,Me),i.quadraticCurveTo(pe+.5*Pe,Me-.4*Pe,pe+Pe,Me-He),i.stroke()}}}return window.addEventListener("resize",L),L(),{property:h,paint:I,position:T,scale:y,reset:()=>y(.1),setActive(D){p=D,e.hidden=r.hidden=!D,jl("#world").hidden=D,D&&L()}}}var Qe=n=>document.getElementById(n),Li=am(),pm="marea.hotel.v1",Qt=-1,sm=0,Ed=0,hn,ga,ui=!1;function qy(){try{let n=localStorage.getItem(pm);if(!n)return xi();let e=JSON.parse(n);if(yc(e))return e;ui=!0}catch{ui=!0}return xi()}var k=qy(),jn=0,Rn="",jt=null,xt=!1,tt,di=!1,Pn=!0,Rr=matchMedia("(prefers-reduced-motion: reduce)").matches,bs=innerWidth>800?1:0,tc=0,om,Ut,Md,Ql,mm=!1;function fi(){try{if(ui)return;localStorage.setItem(pm,JSON.stringify(k))}catch{ui=!0,On("Bu taray\u0131c\u0131da kay\u0131t yap\u0131lamad\u0131.")}}function On(n){Qe("toast").textContent=n,Qe("toast").classList.add("up"),clearTimeout(om),om=setTimeout(()=>Qe("toast").classList.remove("up"),3400)}function Xy(){if(!Pn)try{if(!Ut){Ut=new AudioContext;let n=Ut.createBuffer(1,Ut.sampleRate*4,Ut.sampleRate),e=n.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=Ut.createBufferSource(),i=Ut.createBiquadFilter(),r=Ut.createOscillator(),a=Ut.createGain();Md=Ut.createGain(),Ql=Ut.createGain(),Ql.gain.value=.14,t.loop=!0,t.buffer=n,i.type="lowpass",i.frequency.value=550,a.gain.value=230,r.frequency.value=.128,r.connect(a).connect(i.frequency),t.connect(i).connect(Md).connect(Ut.destination),Ql.connect(Ut.destination),r.start(),t.start()}Ut.resume(),Md.gain.value=.105,Vt()}catch{Pn=!0,On("Bu taray\u0131c\u0131da ses a\xE7\u0131lam\u0131yor.")}}function Vt(n=!1){Pn||!Ut||(n?[392,493.88,587.33,783.99]:[523.25,659.26]).forEach((e,t)=>{let i=Ut.currentTime+t*.108,r=Ut.createOscillator(),a=Ut.createGain();r.type="sine",r.frequency.value=e,a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.24,i+.018),a.gain.exponentialRampToValueAtTime(1e-4,i+1.46),r.connect(a).connect(Ql),r.start(i),r.stop(i+1.5)})}var ut=(n,e,t="",i="")=>`<button type="button" data-act="${n}" class="${t}" ${i}>${e}</button>`,pn=(n,e,t,i="",r=20)=>ut(n,Re(e,r),"icon "+i,`title="${t}" aria-label="${t}"`),we=(n,e,t="",i="primary",r=!1)=>ut(n,(t?Re(t,17):"")+e,"action "+i,r?"disabled":""),Yy=[["season","Award","Sezon"],["rates","TrendingUp","Fiyatlar"],["deal","Handshake","Kontrat"],["team","Users","Personel"],["invest","Building2","Yat\u0131r\u0131m"],["finance","ChartColumn","Finans"],["chain","Globe","Zincir"]],Ky=[["lobby","ConciergeBell","Lobi",.337,.455],["rates","BedDouble","Odalar",.582,.354],["food","Utensils","Restoran",.826,.511],["pool","Waves","Havuz",.484,.651]],lm='<span class="dot"></span>',Cn=n=>n>=0?"green":"bad",Nt=n=>(n>0?"+":"")+me(n),li=n=>Math.abs(n)<1e7?me(n):_t(n/1e6,2)+" Mn \u20BA",Sd=(n,e,t,i,r="")=>ut(n,`${Re(e,23)}<span><small>${t}</small><b class="${r}">${i}</b></span>`,"metric"),gm=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":");function Ts(){return Qt>=0?Qt:Pt(k)}function nc(){let n=Ts(),e=n>=0,t=un(k),i=e?fn(k,n):t;Li.property(n),Qe("hotelHud").innerHTML=e&&!xt?ki.hud(k,n,i):"",Qe("hotelHud").hidden=!e||xt;let r=!k.decision||k.seen!==k.day;mm=t.m.rain,Qe("app").className=(xt?"walk ":"")+(di?"clean ":"")+(Rn?"open ":"")+(e?"branch ":"")+(Qt>=0?"preview ":""),Qe("head").innerHTML=xt?"":ut("portfolio",`<span class="emblem"></span><span>MAREA<small>${e?qe[n].name.toLocaleUpperCase("tr"):"BODRUM \xB7 \u0130MZA II"}</small></span>${Re("ChevronDown",14)}`,"brand")+`<div class="stats glass">${Sd("open:finance","Wallet",k.owned.length?"Grup kasas\u0131":"Kasa",li(k.cash),k.cash<0?"bad":"")}${Sd(e?"open:priceDesk":"open:rates","BedDouble","Doluluk",At(i.occ)+"<em>"+(i.sold instanceof Array?i.count:i.sold)+"/"+i.rooms+"</em>")}${Sd(e?"open:serviceDesk":"open:team","Star","Puan",_t(e?i.rating:k.rating)+"<em>/ 10</em>")}</div>
 <div class="tools">${pn("sound",Pn?"VolumeX":"Volume2",Pn?"Sesi a\xE7":"Sesi kapat","glass sound")}${ut("open:news",Re("Bell")+(r?lm:""),"glass icon",'aria-label="Bildirimler" title="Bildirimler"')}${pn("open:settings","Settings","Ayarlar","glass")}</div>`;let a=Ta(k);if(Qe("mission").innerHTML=ut("open:tasks",`<span class="medal">${Re("Flag",19)}</span><span><small>HEDEF ${String(k.goal+1).padStart(2,"0")}</small><b>${a[0]}</b></span>${Re("ChevronRight",16)}`,"goal glass"),!xt&&!e){let s=Di[k.season?.league||0]+" Ligi",o=Sn(k);Qe("mission").innerHTML+=ut("open:season",Re("Award",17)+"<span>"+s+" \xB7 "+o+'/28<i style="width:'+o/28*100+'%"></i></span>'+Re("ChevronRight",14),"seasonChip glass")}if(Qe("pins").innerHTML=xt||e?"":Ky.map(([s,o,c,l,u],f)=>ut("open:"+s,`${Re(o,18)}<b>${c}</b>${f===0&&!k.decision?lm:""}<i></i>`,"pin",`data-x="${l}" data-y="${u}" data-i="${f}" aria-label="${c}"`)).join(""),Li.position(),Qe("camera").innerHTML=xt?"":di?pn("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${pn("zoom:1","Plus","Yak\u0131nla\u015F")+pn("zoom:0","Minus","Uzakla\u015F")}${pn("center","Focus","Kameray\u0131 ortala")}${pn("clean","EyeOff","Kontrolleri gizle")}</div>`,Qe("clock").innerHTML=`<div class="clockcard glass">${ut("open:forecast",`<span class="weather">${Re(t.m.rain?"CloudRain":k.minute>=1140?"Moon":"Sun",22)}<span>${t.m.temperature}\xB0</span></span><span class="when"><b id="date">${mt(k.day,{day:"numeric",month:"short"})} \xB7 ${mt(k.day,{weekday:"short"})}</b><span id="hour">${gm(k.minute)}</span></span>`,"time")}<div class="time-tools">${[0,1,3,8].map((s,o)=>ut("speed:"+s,o>1?s+"\xD7":Re(o?"Play":"Pause",15),jn===s?"selected":"",`aria-label="${["Duraklat","Oynat","3 kat h\u0131z","8 kat h\u0131z"][o]}"`)).join("")}</div></div>`,Qe("end").innerHTML=xt?"":ut("walk",Re("Footprints",18)+"3B Gezinti","tour glass")+ut("open:close","G\xFCn\xFC bitir"+Re("ChevronsRight",21),"finish"),e&&!xt&&(Qe("mission").innerHTML=ut("portfolio",Re("Building2",16)+" Otellerim "+Re("ChevronDown",14),"goal glass")),document.querySelector("nav").innerHTML=(e?io:Yy).map(([s,o,c])=>ut("open:"+s,Re(o,22)+"<span>"+c+"</span>",Rn===s?"current":"")).join(""),xt&&tt){Qe("camera").innerHTML=di?pn("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${pn("sound",Pn?"VolumeX":"Volume2",Pn?"Sesi a\xE7":"Sesi kapat")}${pn("center","Focus","Havuz teras\u0131")}${pn("clean","EyeOff","Kontrolleri gizle")}</div>`,tt.joy(0,0);let s=e?Gt(k,n):null,o=e?{...k,level:[0,0,s.projects[1],0,s.projects[0],s.projects[2],0]}:k;tt.update(o,i,n,Qt>=0),Jy(tt.nearest())}}function $y(){return tt.upstairs()?ut("open:spots",`<svg viewBox="-24 -15 18.4 14" class="tourMap" aria-hidden="true">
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
 </svg><b>${Re("Layers",13)} 1. kat</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"'):ut("open:spots",`<svg viewBox="-34 -17 68 56" class="tourMap" aria-hidden="true">
 <rect x="-32.8" y="-14" width="65.6" height="33.4" rx="2" fill="#376168"/>
 <path d="M0 19V37" stroke="#c9a982" stroke-width="3.4"/>
 <g fill="#92aa9f"><rect x="-27.5" y="-14" width="55" height="11" rx=".8"/><rect x="17" y=".8" width="14" height="13" rx="1"/></g>
 <path d="M-12 -14V-3M-7 -14V-3M7 -14V-3M12.2 -14V-3M17.4 -14V-3M22.6 -14V-3" stroke="#163b41" stroke-width=".85"/>
 <rect x="-13" y="6" width="26" height="10" rx=".9" fill="#62cadd"/>
 <path d="M-10 -6.3H20M0 -6V2H14.1V17.4H0V19.5" fill="none" stroke="#ffedcb" stroke-width=".58" opacity=".61"/>
 <polyline id="trace" stroke="#ffe1a6" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
 <g id="here"><circle r="4.1" fill="#132c36"/><path fill="#ffe2a8" d="M0 -4L3 3L0 1.65L-3 3Z"/></g>
 </svg><b>${Re("MapPin",13)} Kat plan\u0131</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"')}function Zy(){let n=tt.upstairs(),e=n?[10,13,11,12]:[1,4,7,9,8,3,0,2,5,14],t=Ts()===-1?"Marea Bodrum":qe[Ts()].name;return rt(t)+ze("Bir b\xF6l\xFCme y\xFCr\xFCyebilir veya do\u011Frudan ge\xE7ebilirsin. Serbest gezmek i\xE7in zemine dokun, bakmak i\xE7in s\xFCr\xFCkle.")+we("lift",n?"Asans\xF6r \xB7 Lobiye in":"Asans\xF6r \xB7 \u0130mza s\xFCitine \xE7\u0131k","Layers")+(!n&&Qt<0&&k.served!==k.day?we("go:-1","G\xF6reve y\xFCr\xFC","Navigation","secondary"):"")+`<div class="planRows">${e.map(i=>{let r=tt.spots[i];return`<div>${Re(r.icon,18)}<b>${r.title}</b>${ut("go:"+i,Re("Footprints",15)+" Y\xFCr\xFC")}${ut("spot:"+i,"Ge\xE7 "+Re("ArrowRight",14))}</div>`}).join("")}</div>`+we("spot:6","Havadan bak\u0131\u015F","Camera","secondary")+we("leave",Qt>=0?"Pazara d\xF6n":"Y\xF6netime d\xF6n","ArrowLeft","secondary")}function Jy(n){if(!xt)return;let[e,t,i]=tt.order(),r=k.found===k.day,a=k.served===k.day,s=a?"G\xFCn\xFCn g\xF6revleri tamam":r?e+" \xB7 "+(k.picked===k.day?i:t):"Anahtar \xB7 "+tt.clue(),o=Ts(),c=o>=0?qe[o].name:"Marea Bodrum",l=n===tt.spots[6],u=tt.upstairs();Qe("tourHud").innerHTML=`<div class="tourTop">${ut("open:spots",Re("Map",19)+"<span><small>"+(Qt>=0?"\xD6N \u0130ZLEME":"TES\u0130S TURU")+"</small>"+c+"</span>"+Re("ChevronDown",14),"tourTitle glass")}${ut("leave",Re("ArrowLeft",16)+(Qt>=0?"Pazara d\xF6n":"Otele d\xF6n"),"tourBack glass")}</div>`+(u?ut("lift",Re("Layers",16)+" 1. kat \xB7 Lobiye in","glass",'id="walktip"'):Qt>=0?"":ut("go:-1",Re(a?"Check":r?"ConciergeBell":"KeyRound",16)+s+(a?"":'<span id="guideArrow">'+Re("Navigation",15)+'</span><span id="distance"></span>'),"glass",'id="walktip"'+(a?" disabled":"")))+`<div id="stick"><span></span></div><div id="walkhelp">${l?"S\xFCr\xFCkle ve tesisi incele":"Zemine dokun ve y\xFCr\xFC  \xB7  S\xFCr\xFCkle ve etrafa bak"}</div>`+ut("halt","<span></span>"+Re("X",15),"glass",'id="nowWalking" hidden')+ut("open:diary",Re("MessageCircle",16)+$t(k).name+" ile konu\u015F","glass",'id="meet" hidden')+$y()+ut("interact","","interact glass"),xm(n),tt.renderPlan();let f=Qe("stick");function d(p){let g=f.getBoundingClientRect(),x=p.clientX-g.left-g.width/2,m=p.clientY-g.top-g.height/2,h=Math.max(30,Math.hypot(x,m));f.firstElementChild.style.transform=`translate(${x/h*29}px,${m/h*29}px)`,tt.joy(x/h,m/h)}f.onpointerdown=p=>{f.setPointerCapture(p.pointerId),d(p)},f.onpointermove=p=>{f.hasPointerCapture(p.pointerId)&&d(p)},f.onlostpointercapture=()=>{f.firstElementChild.style.transform="",tt.joy(0,0)}}function xm(n){let e=Qe("tourHud").querySelector(".interact"),t=$t(k),i=Qe("meet");i&&(i.hidden=Qt>=0||Ts()!==-1||t.done||Cd()!==t.spot),e&&(e.innerHTML=n.act==="lift"?Re("Layers",17)+(tt.upstairs()?"Lobiye in":"S\xFCite \xE7\u0131k"):Qt>=0?Re("MapPin",17)+n.title+Re("ChevronRight",15):Re(n.icon,19)+n.title+"<kbd>E</kbd>")}var rt=(n,e="")=>`<div class="section"><h3>${n}</h3><span>${e}</span></div>`,ze=n=>"<p>"+n+"</p>",_e=(n,e,t="")=>`<div class="line"><span>${n}</span><b class="${t}">${e}</b></div>`,zn=(n,e,t="")=>`<div><small>${n}</small><strong class="${t}">${e}</strong></div>`,As=(...n)=>'<div class="tiles">'+n.join("")+"</div>",nt=(n,e="")=>`<article class="${e}">${n}</article>`,Jn=(n,e,t)=>n===5&&Pt(k)>=0?`<div class="postcard cover">${Bi(Pt(k))}<div class="cardName"><small>${t}</small><h2>${e}</h2></div></div>`:`<div class="pic pic${n}"><small>${t}</small><h2>${e}</h2></div>`,tr=(n,e,t)=>`<div class="row"><div><b>${n}</b><p>${e}</p></div>${t}</div>`,cm=(n,e,t=!1,i=!1)=>`<div class="step">${ut(n+":-1",Re("Minus",16),"icon",'aria-label="Azalt" '+(t?"disabled":""))}<b>${e}</b>${ut(n+":1",Re("Plus",16),"icon",'aria-label="Art\u0131r" '+(i?"disabled":""))}</div>`,ci=n=>`<div class="bar"><span style="width:${ot(n,0,100)}%"></span></div>`,bd=(n,e)=>'<div class="options">'+e.map((t,i)=>ut("set:"+n+":"+i,t,k[n]===i?"on":"")).join("")+"</div>",_s=(n,e,t,i=!1)=>we("buy:"+n,e+" \xB7 "+me(t),"","secondary",i),jy=["lobby","deal","close","invest","rates","close","team","invest","chain","close","chain","chain","chain","chain"];function fm(){let[n,e,t,i,r]=Ta(k),a=ot(t(k),0,i);return nt(`<small class="gold">${Re("Flag",15)} HEDEF ${k.goal+1}</small><h2>${n}</h2>${ze(e)}${ci(100*a/i)}${_e("\xD6d\xFCl","+"+me(r),"green")}${we("open:"+(jy[k.goal]||"close"),"Hedefe git","ArrowRight")}`,"quest")}function wd(){if(k.decision)return nt(Re("Check",17)+" Bug\xFCn\xFCn karar\u0131 verildi."+ze(wa(k.day)[k.decision===1?2:6])+we("open:deal","Kontrat masas\u0131na ge\xE7","Handshake","secondary"));let n=wa(k.day);return nt(`<small class="gold">${Re(n[10],16)} G\xDCN\xDCN KARARI</small><h2>${n[0]}</h2>${ze(n[1])}`+[2,6].map((e,t)=>ut("choose:"+(t+1),`<b>${n[e]} ${Re("ChevronRight",16)}</b><span>${Nt(n[e+1])} &nbsp; \xB7 &nbsp; ${n[e+2]>=0?"+":""}${_t(n[e+2],3).replace(/0$/,"")} puan${n[e+3]?" \xB7 "+(n[e+3]>0?"+":"")+n[e+3]+" moral":""}</span>`,"choice")).join(""),"quest")}function um(n){return nt(_e("Bireysel sat\u0131\u015F",me(n.individual))+_e("Garantili oda geliri",me(n.deal))+_e("Ek hizmetler",me(n.extra))+_e("Kanal komisyonu",me(-n.fee))+_e("Oda ve servis giderleri",me(-n.serviceCost))+_e("Maa\u015Flar",me(-n.payroll))+_e("Sabit giderler",me(-n.fixed))+(n.branch?_e("Di\u011Fer oteller \xB7 net",me(n.branch)):"")+(n.installment?_e("Kredi faizi",me(-3e3)):"")+"<hr>"+_e("Faaliyet sonucu",Nt(n.profit),Cn(n.profit))+(n.offset?_e("Avans mahsubu",me(-n.offset)):"")+(n.installment?_e("Anapara \xF6demesi",me(-25e3)):"")+_e("Kapan\u0131\u015Fta kasaya yans\u0131yacak",Nt(n.flow),Cn(n.flow)))}function pa(n,e){return e?rt(qe[e.id].name)+As(zn("Doluluk",At(e.occ)),zn("Gecelik",me(e.rate)),zn("\u015Eube k\xE2r\u0131",Nt(e.profit),Cn(e.profit)))+nt(_e("Grup k\xE2r\u0131",Nt(n.profit),Cn(n.profit))):As(zn("Doluluk",At(n.occ)),zn("Ort. fiyat",me(n.adr)),zn(k.owned.length?"Grup k\xE2r\u0131":"K\xE2r",Nt(n.profit),Cn(n.profit)))}function dm(){let n=k.history.slice(-30);if(!n.length)return ze("\u0130lk kapan\u0131\u015Ftan sonra son 30 g\xFCn\xFCn k\xE2r grafi\u011Fi burada g\xF6r\xFCn\xFCr.");let e=Math.max(...n.map(t=>Math.abs(t.profit)),1);return nt(`<div class="graph">${n.map(t=>`<i class="${t.profit<0?"loss":""}" title="${mt(t.day)} \xB7 ${me(t.profit)}" style="height:${Math.max(2,Math.abs(t.profit)*50/e)}%"></i>`).join("")}</div>`+_e(mt(n[0].day)+" \u2013 "+mt(n.at(-1).day),Nt(pt(n.map(t=>t.profit))))+_e("Ortalama doluluk",At(pt(n.map(t=>t.occ))/n.length)))}var ki=rh({btn:ut,action:we,box:nt,section:rt,line:_e,tiles:As,tile:zn,bar:ci,p:ze,positive:Cn,cash:li,signed:Nt}),Ss=ch({btn:ut,action:we,section:rt,line:_e,bar:ci,box:nt,p:ze,signed:Nt}),ws=rm({btn:ut,action:we,section:rt,line:_e,box:nt,bar:ci,p:ze,signed:Nt,positive:Cn,cash:li}),Cd=()=>xt&&tt?tt.besideGuest():-1;function Qy(n){if(io.slice(0,6).some(r=>r[0]===n))return ki.sitePanel(k,Pt(k),n);let e=un(k),t=e.m;if(Object.hasOwn(Jl,n))return ws.render(n,k,e,Cd());let i=r=>'<div class="buttons">'+r.join("")+"</div>";switch(n){case"atelier":return Ss.render(k);case"cancelWork":return ze("Bu projeyi iptal edersen "+me(cr(k.work.id,k.work.grid).deposit)+" avans\u0131n tamam\u0131n\u0131 kaybedersin. Tesis pazara d\xF6ner.")+we("abandon","\u0130ptal et ve avanstan vazge\xE7","X","secondary")+we("design:"+k.work.id,"Projeye d\xF6n","ArrowLeft");case"home":return we("open:season","Sezon merkezi","Award","secondary")+Jn(4,"Marea Bodrum","YALIKAVAK  /  "+e.rooms+" ODA")+rt("Bug\xFCn\xFCn tahmini",mt(k.day,{day:"numeric",month:"long",year:"numeric"}))+pa(e)+(t.fest?nt(t.fest+ze("B\xF6lgede talep y\xFCkseliyor. Fiyatlar\u0131 g\xF6zden ge\xE7ir.")):"")+fm()+rt("Tesis durumu")+nt(_e("Bak\u0131m",At(k.condition/100))+ci(k.condition)+_e("Ekip morali",At(k.morale/100))+ci(k.morale)+_e("Hizmet beklentisi",_t(e.satisfaction)+" / 10"))+we("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+i([we("open:forecast","7 g\xFCnl\xFCk tahmin","CalendarDays","secondary"),we("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")]);case"lobby":return we("open:diary",$t(k).name+" \xB7 "+$t(k).title,"BookOpen","secondary")+Jn(3,"Lobi","M\u0130SAF\u0130R \u0130L\u0130\u015EK\u0130LER\u0130")+wd()+rt("Bug\xFCnk\xFC konaklama")+nt(_e("Dolu oda",e.count+" / "+e.rooms)+_e("Garantili sat\u0131\u015F",e.guaranteed+" oda")+_e("Tahmini misafir",Math.round(e.count*1.84)+" ki\u015Fi"))+we(xt?"lift":"walk:10","Asans\xF6r \xB7 \u0130mza s\xFCiti","Layers","secondary")+we(xt?"go:1":"walk:1","Lobiyi gez","Footprints","secondary")+we("open:team","\xD6n b\xFCroyu y\xF6net","Users","secondary");case"tasks":return fm()+rt("S\u0131radaki hedefler")+ba.slice(k.goal+1,k.goal+5).map(([r,a,,,s])=>tr(r,a,'<b class="gold">+'+me(s)+"</b>")).join("")+rt("Kariyer")+_e("Tamamlanan hedefler",k.goal)+_e("K\xE2rl\u0131 g\xFCnler",k.green)+_e("\u0130mzalanan s\xF6zle\u015Fmeler",k.signed)+_e("En y\xFCksek puan",_t(k.best));case"rates":return Jn(0,"Oda fiyatlar\u0131","GEL\u0130R Y\xD6NET\u0130M\u0130")+we("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131"+(mi(k,k.day)?" \xB7 Bug\xFCn %"+mi(k,k.day):""),"CalendarDays")+we(xt?"go:4":"walk:4","Deniz s\xFCitini gez","Footprints","secondary")+pa(e)+rt("Baz fiyatlar",e.count+" / "+e.rooms+" oda")+Xd.map((r,a)=>tr(r,e.sold[a]+(a?0:e.guaranteed)+"/"+e.inv[a]+" dolu \xB7 "+(mi(k,k.day)?"Sat\u0131\u015F "+me(e.rates[a])+" \xB7 ":"")+"\xD6neri "+me(or(k)[a]),cm("rate:"+a,k.rates[a].toLocaleString("tr-TR")+" \u20BA",k.rates[a]<=lr[a]*.4,k.rates[a]>=lr[a]*2.2))).join("")+nt(_e("Oda ba\u015F\u0131 gelir (RevPAR)",me(e.revpar))+_e("Do\u011Frudan sat\u0131\u015F",At(e.direct))+_e("\xC7evrimi\xE7i acente komisyonu",me(e.fee)))+i([we("recommend","\xD6neriyi uygula","TrendingUp","secondary"),we("auto","Otomatik "+(k.auto?"a\xE7\u0131k":"kapal\u0131"),k.auto?"Check":"SlidersHorizontal",k.auto?"primary":"secondary")])+ze("Fiyatlar an\u0131nda uygulan\u0131r. Otomatik y\xF6netim her sabah piyasa ve puan\u0131na g\xF6re fiyat belirler.")+rt("Rakip fiyatlar\u0131","Bah\xE7e Deluxe")+Zt.map((r,a)=>_e(r,me(t.competitors[a]))).join("")+we("open:forecast","Talep takvimi","CalendarDays","secondary")+rt("Pazarlama")+ze("4 g\xFCnl\xFCk kampanya bireysel talebi ve komisyonsuz sat\u0131\u015F pay\u0131n\u0131 art\u0131r\u0131r.")+_s("boost",k.boost?k.boost+" g\xFCn kald\u0131":"Kampanyaya ba\u015Fla",24e3,!!k.boost);case"deal":return we("open:auction","Grup ihalesi \xB7 "+ir(k).title,"Handshake")+we("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131","CalendarDays","secondary")+rt("Kontrat masas\u0131",gi(k)+" oda \xB7 14 gece ortak bo\u015Fluk")+ze("Bah\xE7e Deluxe i\xE7in her gece garantili sat\u0131\u015F. \u0130mza an\u0131nda avans\u0131 al\u0131rs\u0131n. Tutar her gece e\u015Fit mahsup edilir. Kar\u015F\u0131 teklifte net fiyat %5 artar, acente masadan kalkabilir.")+(k.contracts.length?nt("<b>Y\xFCr\xFCrl\xFCkteki kontratlar</b>"+k.contracts.map(r=>_e(r.agent+" \xB7 "+r.q+" oda"+(r.start>k.day?" \xB7 "+mt(r.start):""),r.left+" gece \xD7 "+me(r.net*r.q))).join("")):"")+Ea(k).filter(r=>!k.closed.includes(r.i)).map(r=>nt(`<small class="gold">${r.i===2?"GRUP":"ACENTE"} \xB7 ${r.q} ODA \xD7 ${r.n} GECE</small><h2>${r.agent}</h2>`+_e("Liste / EB / Komisyon",me(r.rack)+" / "+At(r.eb)+" / "+At(r.commission))+_e("Net oda"+(r.counter?" (+"+r.counter*5+"%)":""),me(r.net))+_e("Toplam garanti",me(r.amount))+_e("Pe\u015Fin avans \xB7 "+At(r.av),me(r.advance),"green")+i([we("counter:"+r.i,"Kar\u015F\u0131 teklif","","secondary",r.q>gi(k,r.n)),we("sign:"+r.i,r.q>gi(k,r.n)?"Yer yok":"\u0130mzala","FileSignature","primary",r.q>gi(k,r.n))]))).join("")+(k.closed.length===3?ze("Bug\xFCnk\xFC g\xF6r\xFC\u015Fmeler bitti. Yar\u0131n yeni teklifler gelecek."):"");case"team":return we("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+As(zn("Personel",pt(k.staff)),zn("Moral",At(k.morale/100)),zn("G\xFCnl\xFCk \xFCcret",me(e.payroll)))+rt("Vardiya plan\u0131","Mevcut / \u0130htiya\xE7")+uc.map((r,a)=>tr(r,me(dc[a])+" / ki\u015Fi \xB7 "+(k.staff[a]<e.crew.need[a]?"Eksik ekip":"Yeterli"),cm("staff:"+a,k.staff[a]+" / "+e.crew.need[a],k.staff[a]===1,k.staff[a]===25))).join("")+ze("\u0130\u015Fe al\u0131m ve ayr\u0131l\u0131\u015F ki\u015Fi ba\u015F\u0131 4.000 \u20BA. Eksik ekip, moral ve misafir puan\u0131n\u0131 etkiler.")+rt("Hizmet standard\u0131",_t(e.satisfaction)+" / 10 beklenti")+bd("service",["Ekonomik","Klasik","\u0130mza"])+rt("Ekip geli\u015Fimi","E\u011Fitim "+k.training+" / 5")+_s("teach","E\u011Fitim ver",6e4,k.training>=5)+_s("rest","Ekip primi ver",18e3,k.morale===100)+rt("Teknik servis",At(k.condition/100))+ci(k.condition)+_s("care","Genel bak\u0131m +28",34e3,k.maintenance||k.condition===100)+rt("Son yorumlar")+(k.history.slice(-4).reverse().map(r=>nt(_e(mt(r.day),_t(r.rating)+" / 10")+ze("\u201C"+r.review+"\u201D"))).join("")||ze("Misafirler ilk gece sonunda yorum b\u0131rakacak."));case"invest":return rt("Tesis geli\u015Fimi",li(k.cash))+ze("Her geli\u015Ftirme kal\u0131c\u0131d\u0131r. Yeni oda a\xE7t\u0131\u011F\u0131nda personel ihtiyac\u0131n\u0131 kontrol et.")+sr.map(([r,a,,s,o],c)=>nt(`<div class="line"><b>${Re(a,19)} ${r}</b><small>${k.level[c]} / ${o}</small></div>`+ze(s)+ci(100*k.level[c]/o)+(k.level[c]<o?_s("build:"+c,"Geli\u015Ftir",hc(k,c)):ze("Tamamland\u0131")))).join("");case"food":return Jn(1,"Teras restoran","Y\u0130YECEK & \u0130\xC7ECEK")+pa(e)+rt("Men\xFC")+bd("menu",["Kahvalt\u0131","Yar\u0131m pansiyon","\u015Eef men\xFCs\xFC"])+ze("Daha zengin men\xFC ek gelir ve memnuniyeti art\u0131r\u0131r. \u015Eef men\xFCs\xFC i\xE7in daha fazla servis personeli gerekir.")+nt(_e("Mutfak & servis",k.staff[2]+" / "+e.crew.need[2])+_e("G\xFCnl\xFCk men\xFC geliri",me(e.count*([400,820,1420][k.menu]+320*k.level[1])))+_e("Mutfak seviyesi",k.level[1]+" / 3"))+we(xt?"go:3":"walk:3","Restoran\u0131 gez","Footprints","secondary")+we("open:invest","Mutfa\u011F\u0131 geli\u015Ftir","Utensils","secondary")+we("open:team","Vardiya plan\u0131","Users","secondary");case"pool":return Jn(2,"Sonsuzluk havuzu","SAH\u0130L KUL\xDCB\xDC")+pa(e)+rt("Havuz operasyonu",t.temperature+"\xB0C")+bd("pool",["Kapal\u0131","A\xE7\u0131k"])+ze("Havuzu a\xE7mak g\xFCnl\xFCk 4.300 \u20BA sabit gider ekler. Kapat\u0131rsan talep ve memnuniyet d\xFC\u015Fer. Ya\u011Fmurda cabana sat\u0131\u015Flar\u0131 azal\u0131r.")+nt(_e("G\xFCnl\xFCk havuz geliri",me(k.pool?e.count*(175+(t.rain?80:420)*k.level[2]):0))+_e("Cabana seviyesi",k.level[2]+" / 3")+_e("Spa seviyesi",k.level[3]+" / 3"))+we("open:invest","Sahile yat\u0131r\u0131m yap","Waves","secondary")+i([we(xt?"go:2":"walk:2","Havuza git","Waves","secondary"),we(xt?"go:7":"walk:7","Spaya git","Footprints","secondary")]);case"finance":return As(zn("Kasa",li(k.cash)),zn("Y\u0131ll\u0131k sonu\xE7",li(k.yearProfit),Cn(k.yearProfit)))+rt(k.owned.length?"Grup tahmini":"G\xFCn sonu tahmini",mt(k.day))+um(e)+(k.ledger.length?rt("Kasaya i\u015Flenenler")+nt(k.ledger.map(([r,a])=>_e(r,Nt(a),Cn(a))).join("")):"")+rt("Faaliyet k\xE2r\u0131")+dm()+rt("\u0130\u015Fletme kredisi")+nt(k.debt?_e("Kalan anapara",me(k.debt))+_e("Kalan taksit",k.term+" \xD7 "+me(zs))+we("repay","Borcu kapat","Wallet","secondary",k.cash<k.debt):ze("1.500.000 \u20BA kredi al. 60 g\xFCn boyunca g\xFCnl\xFCk 28.000 \u20BA \xF6de. Toplam faiz 180.000 \u20BA. Erken kapat\u0131rsan sadece kalan anaparay\u0131 \xF6dersin.")+we("open:loan","Krediyi incele","Landmark","secondary"))+ze("G\xFCn kapan\u0131\u015F\u0131nda kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ferse kariyer sona erer.");case"loan":return nt(_e("Kasaya yatacak",me(Us))+_e("Toplam geri \xF6deme",me(zs*60))+_e("Vade","60 g\xFCn")+we("borrow","Krediyi kullan","Landmark")+we("open:finance","Vazge\xE7","","secondary"));case"forecast":return we("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131","CalendarDays")+rt(k.owned.length?"Bodrum dolulu\u011Fu ve grup k\xE2r\u0131":"7 g\xFCnl\xFCk g\xF6r\xFCn\xFCm",mt(k.day,{year:"numeric"}))+ze("Mevcut fiyat, personel ve kontratlar\u0131nla tahmin. Otomatik fiyat a\xE7\u0131ksa her g\xFCn i\xE7in \xF6nerilen tarife kullan\u0131l\u0131r.")+Jd(k).map((r,a)=>nt(_e(Re(r.m.rain?"CloudRain":"Sun",16)+" "+mt(k.day+a,{day:"numeric",month:"short",weekday:"short"})+" \xB7 "+r.m.temperature+"\xB0",At(r.occ)+" dolu")+ci(100*r.occ)+_e(r.m.fest||(r.m.weekend?"Hafta sonu":"Faaliyet k\xE2r\u0131"),Nt(r.profit),Cn(r.profit)))).join("")+we("open:rates","Fiyatlar\u0131 ayarla","TrendingUp");case"rank":return rt("Ege s\u0131ralamas\u0131","Toplam kapasite")+vc(k).map((r,a)=>nt(_e(a+1+". "+r.name,r.rooms+" oda",r.name==="Marea"?"gold":"")+ci(r.rooms/vc(k)[0].rooms*100)+ze(r.count+" otel"))).join("")+we("open:chain","Yat\u0131r\u0131m pazar\u0131na d\xF6n","Globe","secondary");case"gm":return Jn(3,"Genel m\xFCd\xFCr","OPERASYON DEVR\u0130")+ze("M\xFCd\xFCr se\xE7ti\u011Fin s\xFCre boyunca g\xFCnleri kapat\u0131r, misafir isteklerine yan\u0131t verir ve ihtiya\xE7 halinde bak\u0131m ve prim \xF6der. Kontrat imzalamaz, kredi kullanmaz ve kadroyu de\u011Fi\u015Ftirmez.")+we("autoGuest","Misafir hik\xE2yeleri \xB7 "+(k.season?.autoGuest?"M\xFCd\xFCr yan\u0131tlas\u0131n":"Bana b\u0131rak"),"BookOpen","secondary")+ze("Devredilen g\xFCnlerde yan\u0131ts\u0131z kalan hik\xE2yeler ilerler. Nakit modunda m\xFCd\xFCr ikinci, di\u011Fer modlarda ilk se\xE7ene\u011Fi uygular. Kira s\xFCreleri i\u015Flemeye devam eder.")+rt("Karar \xF6nceli\u011Fi")+'<div class="options">'+["Denge","Nakit","Memnuniyet"].map((r,a)=>ut("mode:"+a,r,Ed===a?"on":"")).join("")+"</div>"+nt(_e("G\xFCnl\xFCk \xFCcret",me(Gs))+_e("Oda fiyat\u0131",k.auto?"Otomatik":"Sabit")+ze("Kasa 100.000 \u20BA alt\u0131na d\xFC\u015Ferse m\xFCd\xFCr yeni g\xFCn ba\u015Flatmaz. \u0130lerleme hemen kaydedilir.")+we("auto",k.auto?"Sabit fiyata ge\xE7":"Otomatik fiyat\u0131 a\xE7","TrendingUp","secondary"))+(k.day<4?ze("Yetki devri 4. g\xFCnde a\xE7\u0131l\u0131r."):k.cash<1e5?ze("Kasa 100.000 \u20BA alt\u0131ndayken yetki veremezsin."):ze("S\xFCreyi se\xE7ti\u011Finde o g\xFCnleri hemen oynars\u0131n."))+i([7,30].map(r=>we("delegate:"+r,r+" g\xFCn ilerle","FastForward","primary",k.day<4||k.cash<1e5)));case"gmReport":return Jn(4,hn.count+" g\xFCnl\xFCk rapor","GENEL M\xDCD\xDCR")+rt(mt(hn.first)+" \u2013 "+mt(hn.last))+nt(_e("Faaliyet sonucu",Nt(hn.profit))+_e("M\xFCd\xFCr \xFCcreti",me(-hn.count*Gs))+_e("Bak\u0131m / Prim",hn.maintenance+" / "+hn.bonus)+_e("Net nakit hareketi",Nt(hn.net),Cn(hn.net))+_e("Kasa",li(k.cash))+_e("Ortalama doluluk",At(hn.occ))+_e("Puan",_t(hn.rating,2)+" \u2192 "+_t(k.rating,2)))+(hn.notices.length?nt(rt("Devir s\xFCresince")+hn.notices.map(ze).join("")):"")+dm()+we("dismiss","Otele d\xF6n","Hotel");case"chain":return ki.gallery(k,tc);case"property":return ki.sitePanel(k,ym,n);case"news":return we("open:press","K\u0131y\u0131 Postas\u0131","NotebookText","secondary")+(k.decision?"":wd())+rt("Bodrum g\xFCnl\xFC\u011F\xFC",mt(k.day))+nt("<b>"+(t.fest||"K\u0131y\u0131dan haberler")+"</b>"+ze((t.rain?"Ya\u011F\u0131\u015F nedeniyle a\xE7\u0131k hava talebi zay\u0131flad\u0131. ":t.weekend?"Hafta sonu talebi g\xFC\xE7lendi. ":"")+"Bah\xE7e odalar\u0131nda piyasa ortalamas\u0131 "+me(4600*t.index)+".")+we("open:deal","Bug\xFCn\xFCn kontratlar\u0131","Handshake","secondary"))+k.notes.slice(0,15).map(([r,a])=>tr(a,mt(r),"")).join("");case"close":return Jn(5,"G\xFCn\xFC bitir",mt(k.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+pa(e,Pt(k)<0?null:fn(k,Pt(k)))+(k.decision?"":wd())+nt(_e("Mevcut kasa",li(k.cash))+_e("Kapan\u0131\u015F hareketi",Nt(e.flow))+_e("Beklenen kasa",li(k.cash+e.flow),Cn(k.cash+e.flow)))+tv(e)+we("finish","G\xFCn\xFC tamamla","ChevronsRight","primary",!k.decision)+(k.decision?"":ze("\xD6nce g\xFCn\xFCn karar\u0131n\u0131 ver."))+we("open:finance","Hesap d\xF6k\xFCm\xFC","Receipt","secondary");case"report":return Jn(5,jt.yearly!=null?"Y\u0131l sonu":"Gece denetimi",mt(jt.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+pa(jt.q,jt.site)+(jt.yearly!=null?nt(_e("Y\u0131ll\u0131k faaliyet sonucu",Nt(jt.yearly))):"")+nt(_e("G\xFCnl\xFCk nakit de\u011Fi\u015Fimi",Nt(jt.flow),Cn(jt.flow))+_e("Yeni bakiye",li(k.cash))+_e(k.owned.length?"Marea Bodrum puan\u0131":"Misafir puan\u0131",_t(jt.rating,2)+" / 10")+ze("\u201C"+jt.review+"\u201D"))+nt(_e("K\u0131y\u0131 Ligi","+"+jt.season.pts+" puan")+jt.season.news.map(ze).join("")+we("open:season","Sezona bak","Award","secondary"))+jt.earned.map(r=>ze(r)).join("")+we("dismiss",mt(k.day)+" \xB7 Yeni g\xFCne ba\u015Fla","Sun")+rt("Kapan\u0131\u015F detaylar\u0131")+um(jt.q)+jt.changes.map(([r,a])=>_e(r,Nt(a))).join("");case"over":return Jn(5,"Sezon kapand\u0131","NAK\u0130T SINIRI A\u015EILDI")+ze("Kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ft\xFC. Yeni kariyerinde avans ve kredi se\xE7eneklerini de\u011Ferlendir.")+_e("\u0130\u015Fletilen g\xFCn",k.day-1)+_e("Kasa",me(k.cash))+we("reset","Yeni kariyer ba\u015Flat","RotateCcw");case"exclusive":{let r=qs(k,n),a=Pt(k);return rt("\u0130mza s\xFCiti",a===-1?"Marea Bodrum":qe[a].name)+nt(r.done?ze("Bug\xFCn\xFCn misafirini a\u011F\u0131rlad\u0131n. Yeni talepler yar\u0131n a\xE7\u0131lacak."):r.count?ze("Balay\u0131 \xE7ifti deniz manzaral\u0131 s\xFCite ge\xE7mek istiyor. Oday\u0131 ek \xFCcretle verebilir veya s\xFCrpriz bir ikram yapabilirsin.")+r.choices.map(([s,o,c],l)=>we("host:exclusive:"+l,s+" \xB7 "+Nt(o),l?"Heart":"Gem",l?"secondary":"primary",o<0&&k.cash+o<0)+ze("Misafir puan\u0131 +"+_t(c,3))).join(""):ze("Bug\xFCn s\xFCit talebi yok."))+we("go:12","Balkona y\xFCr\xFC","Sunset","secondary")+we("lift","Lobiye in","Layers","secondary")}case"spa":case"salon":{let{count:r,choices:a,done:s}=qs(k,n),o=Pt(k)<0?"Marea Bodrum":qe[Pt(k)].name;return rt(o,"G\xFCn "+k.day)+nt(s?ze("Bug\xFCnk\xFC etkinli\u011Fi tamamlad\u0131n. Yar\u0131n yeni misafirler gelecek."):r<1?ze("Bug\xFCn etkinlik i\xE7in yeterli talep yok."):ze(n==="spa"?r+" misafir hamam i\xE7in rezervasyon istedi. \xD6zel seans a\xE7abilir veya konaklamaya dahil edebilirsin.":r+" misafir salonda vakit ge\xE7irmek istiyor. Bug\xFCnk\xFC program\u0131 sen belirle.")+a.map(([c,l,u],f)=>we("host:"+n+":"+f,c+" \xB7 "+Nt(l),f?"Heart":"Star",f?"secondary":"primary",l<0&&k.cash+l<0)+ze("Misafir puan\u0131 +"+_t(u,3))).join(""))+we("dismiss","Gezintiye d\xF6n","Footprints","secondary")}case"spots":return Zy();case"guide":return Jn(3,"Marea\u2019ya ho\u015F geldin","Y\xD6NET\u0130C\u0130 EL K\u0130TABI")+["Sezon men\xFCs\xFCnde haftan\u0131n lig hedefine bak. Y\xFCz y\xFCze g\xF6r\xFC\u015F\xFCp \xFC\xE7 g\xFCn i\xE7inde 5 yak\u0131nl\u0131k kazan. Her 4 g\xFCnde bir grup i\xE7in kapal\u0131 zarf teklifi verebilirsin.","14 g\xFCnl\xFCk takvimde gece se\xE7ip fiyat\u0131 ayarla. K\xE2r ve lig puan\u0131 aras\u0131ndaki fark\u0131 izle. Y\u0131ld\u0131zlar\u0131n\u0131 marka yeteneklerine yat\u0131r.","Zincir men\xFCs\xFCnde ba\u011F\u0131ms\u0131z tesisleri 28 gece kiralayabilir veya plan \xE7izerek yenileyebilirsin. \u0130ki tapulu \u015Fubeye ula\u015Ft\u0131\u011F\u0131nda isim hakk\u0131 anla\u015Fmalar\u0131n\u0131 kontrol et.","Lobide misafirin iste\u011Fine cevap ver. Sol \xFCstteki bayraktan hedefleri takip et.","Fiyatlar ekran\u0131nda rakiplerle kar\u015F\u0131la\u015Ft\u0131r. Doluluk, ciro ve personel ihtiyac\u0131n\u0131 birlikte izle.","Kontrat masas\u0131nda garantili gece sat. Acente avans\u0131 nakit sa\u011Flar, toplam gelirini ikiye katlamaz.","G\xFCn\xFC bitir ile hesab\u0131 kapat veya sol alttan zaman\u0131 ba\u015Flat. Saat 23.00\u2019te kapan\u0131\u015F a\xE7\u0131l\u0131r. Men\xFC a\xE7\u0131kken saat durur.","Yaz k\xE2r\u0131n\u0131 bak\u0131ma, e\u011Fitime ve yeni otellere yat\u0131r. K\u0131\u015F\u0131n fiyatlar\u0131 mevsime uyarla.","Zincir\u2019de tesisi se\xE7 ve sat\u0131n almadan \xF6nce 3B \xF6n izlemeyi a\xE7. Devirden sonra Otellerim\u2019den \u015Fubeler aras\u0131nda ge\xE7i\u015F yap.","3B Gezinti\u2019de zemine dokunarak, W A S D veya ekran \xE7ubu\u011Fuyla y\xFCr\xFC. Bakmak i\xE7in s\xFCr\xFCkle. Kat plan\u0131nda Y\xFCr\xFC rotay\u0131 izler, Ge\xE7 do\u011Frudan se\xE7ti\u011Fin alana g\xF6t\xFCr\xFCr.","Asans\xF6rle \xFCst kattaki \u0130mza s\xFCitine ve balkona \xE7\u0131k. Giri\u015F kat\u0131nda g\xF6rev kart\u0131na dokunarak hedefe y\xFCr\xFC. Anahtar\u0131 al, ard\u0131ndan g\xFCn\xFCn teslimat\u0131n\u0131 yap. Spa ve okuma salonunda misafirler i\xE7in etkinlik d\xFCzenleyebilirsin."].map((r,a)=>tr(String(a+1).padStart(2,"0"),r,"")).join("")+we("open:lobby","Lobiye git","ConciergeBell");case"import":return nt("<h2>Kariyere d\xF6n</h2>"+_e("Tarih",mt(ga.day,{day:"numeric",month:"long",year:"numeric"}))+_e("Kasa",me(ga.cash))+ze("Devam edersen dosyadaki kariyer mevcut kayd\u0131n\u0131n yerini al\u0131r.")+we("restore","Bu kayd\u0131 y\xFCkle","Save")+we("open:settings","Vazge\xE7","","secondary"));case"settings":return rt("Oyun se\xE7enekleri")+nt(tr("Deniz sesi",Pn?"Kapal\u0131":"A\xE7\u0131k",pn("sound",Pn?"VolumeX":"Volume2","Sesi de\u011Fi\u015Ftir"))+tr("Hareketi azalt",Rr?"A\xE7\u0131k":"Kapal\u0131",pn("reduce",Rr?"Check":"Waves","Hareketi de\u011Fi\u015Ftir"))+tr("3B grafikler",bs?"Y\xFCksek":"Dengeli",pn("quality","SlidersHorizontal","Kaliteyi de\u011Fi\u015Ftir")))+we("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")+rt("Kariyer",k.day+". g\xFCn")+ze(ui?"Otomatik kay\u0131t kullan\u0131lam\u0131yor. Bu taray\u0131c\u0131daki site verilerini kontrol et.":"Bu cihaz\u0131n taray\u0131c\u0131s\u0131na otomatik kaydedilir. Site verilerini silersen ilerlemen kaybolur.")+we("save","\u015Eimdi kaydet","Save","secondary",ui)+we("download","Kay\u0131t dosyas\u0131n\u0131 indir","Download","secondary")+we("loadfile","Dosyadan geri y\xFCkle","RotateCcw","secondary")+we("open:reset","Yeni kariyer","RotateCcw","secondary")+ze("MAREA \xB7 SIGNATURE  1.1   /   Three.js");case"reset":return nt("<h2>Yeniden ba\u015Fla</h2>"+ze("Mevcut ilerlemen silinecek. 36 oda ve 1.250.000 \u20BA ile ba\u015Flars\u0131n.")+we("reset","\u0130lerlemeyi sil ve ba\u015Fla","RotateCcw")+we("open:settings","Vazge\xE7","","secondary"))}return""}var ev={...Jl,atelier:"Mimarl\u0131k at\xF6lyesi",cancelWork:"Yenileme iptali",exclusive:"S\xFCit y\xF6netimi",spa:"Spa ve hamam",salon:"Okuma salonu",site:"Otel y\xF6netimi",priceDesk:"Oda fiyatlar\u0131",serviceDesk:"Hizmet standard\u0131",local:"Yerel deneyim",works:"\u015Eube yat\u0131r\u0131mlar\u0131",siteCash:"\u015Eube finans\u0131",import:"Kariyeri y\xFCkle",gm:"Genel m\xFCd\xFCr",gmReport:"Devir raporu",rank:"Zincirler",home:"Genel bak\u0131\u015F",rates:"Fiyat y\xF6netimi",lobby:"\xD6n b\xFCro",tasks:"Kariyer hedefleri",deal:"Sat\u0131\u015F & kontrat",team:"Personel",invest:"Yat\u0131r\u0131mlar",food:"Restoran",pool:"Havuz & spa",finance:"Finans",forecast:"Takvim",chain:"Otel zinciri",property:"Yeni \u015Fube",loan:"Kredi",news:"Bildirimler",close:"Grup kapan\u0131\u015F\u0131",report:"G\xFCnl\xFCk rapor",over:"Kariyer \xF6zeti",settings:"Ayarlar",reset:"Yeni kariyer",guide:"Oyun rehberi",spots:"Kat plan\u0131"},ym=0;function Ft(n="",e=!1){k.over&&(n="over"),n==="chain"&&Rn!=="chain"&&Rn!=="property"&&Rn!=="rank"&&!e&&(ki.init("reset"),tc=Rn==="site"?1:0);let t=e&&Qe("body")?.scrollTop||0;Rn=n,n==="news"&&(k.seen=k.day),Qe("overlay").hidden=!n,Qe("panel").className=["close","report","reset","loan","over","property"].includes(n)?"center":"",n==="atelier"&&(Qe("panel").className="desk"),Object.hasOwn(Jl,n)&&(e||ws.reset(n),Qe("panel").className="desk desk-"+n),n==="chain"&&(Qe("panel").className="portfolio"),n&&(tt?.stop(),Qe("panel").innerHTML=`<div class="panelhead"><h1 id="panel-title">${ev[n]}</h1>${n==="over"?"":pn("dismiss","X","Kapat")}</div><div id="body">${Qy(n)}</div>`,Qe("body").scrollTop=t),nc()}function Td(n=0,e=-1){if(!tt)try{tt=im(Qe("world"),{quality:bs,moveButton:xm,toast:On})}catch(t){console.error(t),On("3B gezinti i\xE7in WebGL 2 destekli taray\u0131c\u0131 gerekiyor.");return}Qe("welcome").hidden=!0,Qt=e,xt=!0,di=!1,Li.setActive(!1),tt.resize(),tt.spot(n),Ft()}function rc(){Qt=-1,tt?.stop(),di=!1,xt=!1,Li.setActive(!0)}function Ms(n,e=!1){if(n!==-1&&!k.owned.includes(n))return;rc(),k.selected=n,jn=0,Li.reset(),fi(),Ft(),clearTimeout(sm);let t=Qe("welcome");t.hidden=!e,e&&(t.innerHTML=ki.welcome(n,!!k.portfolio[n].until),sm=setTimeout(()=>t.hidden=!0,2450))}function ec(){if(Qt>=0){rc(),Ft("property");return}tt&&tt.stop(),xt=!1,di=!1,Li.setActive(!0),Ft()}function tv(n){let e=[];k.work&&k.day>=k.work.due&&e.push(we("design:"+k.work.id,"Yenileme bitti \xB7 Teslim al","KeyRound","secondary")),$t(k).done||e.push(we("open:diary",$t(k).name+" \xB7 Misafir notu","BookOpen","secondary")),!ir(k).result&&ir(k).days===1&&e.push(we("open:auction","\u0130halenin son g\xFCn\xFC","Handshake","secondary"));for(let t of k.contracts)t.minRating&&t.left===1&&t.start<=k.day&&e.push(nt(_e(t.agent+" \xB7 Son gece",_t(n.satisfaction,2)+" / "+_t(t.minRating),n.satisfaction>=t.minRating?"green":"bad")+ze("Hedefin alt\u0131nda kal\u0131rsan "+me(Math.round(t.amount*.12))+" kesilir.")+we("open:team","Ekibi d\xFCzenle","Users","secondary")));for(let t of k.owned)k.portfolio?.[t]?.until===k.day&&e.push(nt(ze(qe[t].name+" bu gece sahibine d\xF6necek.")+we("convert:"+t,"Sat\u0131n al \xB7 "+me(pi(t).buyout),"KeyRound","secondary",k.cash<pi(t).buyout)));return e.join("")}function nv(){xt&&rc();let n=Pt(k)<0?null:fn(k,Pt(k));jt=xc(k),jt.site=n,jn=0,fi(),Vt(!0),Ft("report")}function ma(n){let[e,t,i]=n.split(":"),r=Number(t),a=Number(i);if(k.over&&e!=="reset"||Qe("liftDoors"))return;if(e==="lift"||xt&&e==="interact"&&tt.nearest().act==="lift"){if(!xt||Qe("liftDoors"))return;let u=!tt.upstairs(),f=()=>{xt&&(tt.spot(u?10:1),Ft(),Vt())};if(Rr){f();return}tt.stop();let d=document.createElement("div");d.id="liftDoors",d.innerHTML="<div></div><div></div><b>"+(u?"01  /  \u0130MZA S\xDC\u0130T\u0130":"00  /  LOB\u0130")+"</b>",Qe("app").append(d),setTimeout(f,360),setTimeout(()=>d.remove(),1040);return}if(Qt>=0&&e==="interact"){Ft("spots");return}if(Qt>=0&&!["leave","spot","open","clean","center","dismiss","go","halt","sound"].includes(e)||Qt>=0&&e==="open"&&t!=="spots")return;let s="",o=Rn,c=!0;switch(e){case"design":Ss.init(k,r),Ft("atelier");return;case"material":Ss.select(r),Ft("atelier",!0);return;case"plot":s=Ss.paint(k,r),s&&On(s),Ft("atelier",!0);return;case"construct":if(!Ss.submit(k))return;s="Yenileme ba\u015Flad\u0131.",c=!1;break;case"handover":if(!oh(k))return;Aa(k),Vt(!0),Ms(k.selected,!0);return;case"abandon":if(!lh(k))return;o="season",c=!1;break;case"visit":{let u=$t(k);if(u.done)return;Pt(k)!==-1&&Ms(-1),Td(u.spot);return}case"answer":if(!Ls(k,r,Cd()))return;s="Yan\u0131t kaydedildi \xB7 "+Ma(k)+" yak\u0131nl\u0131k",Vt();break;case"net":case"date":case"deposit":ws.select(e,r);break;case"schedule":if(!ws.plan(k,r))return;s="Gece tarifesi kaydedildi.";break;case"bid":if(!ws.submit(k))return;Vt(!0),c=!1;break;case"license":if(!Wd(k,r))return;s="\u0130sim hakk\u0131 anla\u015Fmas\u0131 y\xFCr\xFCrl\xFCkte.",Vt(!0);break;case"learn":if(!Fd(k,r))return;s="Yetenek geli\u015Fti.",Vt(!0);break;case"autoGuest":Hn(k).autoGuest=!k.season.autoGuest;break;case"lease":Nd(k,r)&&(Vt(!0),Ms(r,!0));return;case"convert":if(!Od(k,r))return;s="Tapuyu ald\u0131n.",Vt(!0);break;case"switch":Ms(r);return;case"portfolio":tc=k.owned.length?1:0,ki.init("reset"),Ft("chain",!0),Qe("body").scrollTop=0;return;case"inspect":Td(0,r);return;case"filter":ki.init(t,a),c=!1;break;case"manage":s=Zd(k,Pt(k),t,a),!s&&t==="project"&&(Vt(!0),s="Yat\u0131r\u0131m tesise eklendi.");break;case"open":Ft(t);return;case"dismiss":Ft();return;case"center":xt?tt.spot(0):Li.reset();return;case"clean":di=!di,nc();return;case"zoom":Li.scale(r?1.25:.8);return;case"walk":Td(r||0);return;case"leave":ec();return;case"go":Rn&&Ft(),tt.navigate(r);return;case"halt":tt.stop(),tt.renderPlan();return;case"host":if(!xt||tt.nearest().act!==t||!eh(k,t,a))return;Vt(!0),s="Misafir talebi kar\u015F\u0131land\u0131 \xB7 "+Nt(k.ledger.at(-1)[1]),o="";break;case"spot":tt.spot(r),Ft();return;case"interact":{let u=tt.nearest();if(u.act==="key"&&k.found!==k.day)k.found=k.day,Tt(k,"Kay\u0131p anahtar",15500),Ws(k,.04),s="Anahtar\u0131 teslim ettin \xB7 +15.500 \u20BA",Vt(!0);else if(u.act==="pickup")k.picked=k.day,s="Teslim ald\u0131n. Oku takip ederek misafire ula\u015Ft\u0131r.",Vt();else if(u.act==="deliver"&&k.served!==k.day&&k.picked===k.day)k.served=k.day,Tt(k,tt.order()[0],9100),Ws(k,.075),s="Sipari\u015F teslim edildi \xB7 +9.100 \u20BA",Vt(!0);else{let f={rates:"priceDesk",lobby:"site",pool:"works",food:"local",deal:"siteCash"};Ft(Pt(k)>=0&&f[u.act]||u.act);return}break}case"speed":jn=r,nc();return;case"finish":nv();return;case"sound":Pn=!Pn,Pn?Ut&&Ut.suspend():Xy();break;case"quality":bs=1-bs,tt?.quality(bs);break;case"reduce":Rr=!Rr;break;case"save":fi(),ui||On("Kariyer kaydedildi.");return;case"mode":Ed=r;break;case"delegate":hn=Qd(k,r,Ed),hn&&(xt&&rc(),jn=0,o="gmReport",c=!1,Vt(!0));break;case"loadfile":Qe("file").click();return;case"restore":ga&&(k=ga,ga=null,jn=0,ui=!1,ec(),fi(),On("Kariyer y\xFCklendi."));return;case"download":{let u=URL.createObjectURL(new Blob([JSON.stringify(k)],{type:"application/json"})),f=document.createElement("a");f.href=u,f.download="marea-gun-"+k.day+".json",f.click(),setTimeout(()=>URL.revokeObjectURL(u),3e3);return}case"reset":k=xi(),jn=0,ui=!1,jt=null,ec(),fi(),On("Yeni kariyer ba\u015Flad\u0131.");return;case"rate":k.auto=!1,k.rates[r]=ot(k.rates[r]+a*[200,250,400][r],lr[r]*.4,lr[r]*2.2);break;case"recommend":k.rates=or(k),s="Piyasa fiyatlar\u0131 uyguland\u0131.";break;case"auto":k.auto=!k.auto,k.auto&&(k.rates=or(k));break;case"set":k[t]=a;break;case"staff":if(k.cash<4e3){s="Kasa yetersiz.";break}k.staff[r]+=a,Tt(k,uc[r]+" \xB7 kadro de\u011Fi\u015Fimi",-4e3);break;case"choose":Os(k,r),s="Karar\u0131n uyguland\u0131.";break;case"counter":s=Kd(k,r)?"Acente yeni fiyat\u0131 kabul etti. \u0130mza bekleniyor.":"Acente g\xF6r\xFC\u015Fmeyi sonland\u0131rd\u0131.";break;case"sign":Yd(k,r)&&(s="\u0130mzaland\u0131 \xB7 Avans kasaya girdi.",Vt(!0));break;case"buy":if(s=Fs(k,t,a),!s&&(Vt(),s="\u0130\u015Flem tamamland\u0131.",t==="buy")){let u=Aa(k);u.length&&On(u.join(" / ")),Vt(!0),Ms(a,!0);return}break;case"tab":tc=r,ki.init("reset"),c=!1;break;case"property":ym=r,o="property",c=!1;break;case"borrow":jd(k)&&(s="Kredi kasaya aktar\u0131ld\u0131."),o="finance",c=!1;break;case"repay":k.cash>=k.debt&&(Tt(k,"Kredi erken kapama",-k.debt),k.term=0,k.debt=0,s="Borcun kapand\u0131.");break;default:return}let l=Aa(k);l.length&&(s="Hedef tamamland\u0131 \xB7 "+l.join(" / "),Vt(!0)),s&&On(s),fi(),Ft(o,c)}Qe("file").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!!e)try{if(e.size>2e6)throw Error();let t=JSON.parse(await e.text());if(!yc(t))throw Error();un(t),Ta(t),Ea(t),ga=t,Ft("import")}catch{On("Ge\xE7erli bir Marea kay\u0131t dosyas\u0131 se\xE7.")}});document.addEventListener("click",n=>{let e=n.target.closest("button");e&&!e.disabled?ma(e.dataset.act):n.target===Qe("overlay")&&Ft()});document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){Rn?Ft():di?ma("clean"):xt&&ec();return}if(Rn){if(n.key==="Tab"){let e=[...Qe("panel").querySelectorAll("button:not(:disabled)")],t=e.indexOf(document.activeElement);e.length&&(n.preventDefault(),e[t<0?0:(t+(n.shiftKey?-1:1)+e.length)%e.length].focus())}return}xt&&n.code==="KeyE"&&ma("interact"),xt&&n.code==="KeyM"&&ma("open:spots"),n.code==="Space"&&!n.target.closest("button")&&(n.preventDefault(),ma("speed:"+(jn?0:1))),n.code==="KeyH"&&ma("clean")}});document.addEventListener("visibilitychange",()=>{document.hidden?(fi(),tt?.stop(),Ut?.suspend()):Pn||Ut?.resume(),ic=performance.now()});window.addEventListener("pagehide",fi);var ic=performance.now(),hm=ic,Ad=-1;function vm(n){requestAnimationFrame(vm);let e=Math.min(.25,(n-ic)/1e3);if(ic=n,!document.hidden){if(!Rn&&jn&&Qt<0&&!k.over){k.minute+=e*jn*4,k.minute>=1380&&(k.minute=1380,jn=0,di=!1,fi(),Ft("close"));let t=Math.floor(k.minute);Ad!==t&&(Qe("hour").textContent=gm(t),t>=1140&&Ad<1140&&nc(),Ad=t),n-hm>5500&&(fi(),hm=n)}xt?tt.frame(e,n,k.minute,!!Rn,Rr):Li.paint(n,k.minute,mm,Rr)}}Ft();ui&&On("Yerel kayda eri\u015Filemiyor. Ayarlar\u0131 kontrol et.");window.addEventListener("load",()=>Qe("load").classList.add("ready"));setTimeout(()=>Qe("load").classList.add("ready"),3500);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./offline.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});requestAnimationFrame(vm);})();
