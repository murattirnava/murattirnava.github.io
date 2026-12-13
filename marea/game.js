(()=>{var T0=Object.defineProperty;var A0=(n,e)=>{for(var t in e)T0(n,t,{get:e[t],enumerable:!0})};var vr=[[59,46,27,15],[-69,8,36,22],[4,-97,32,13],[-125,134,39,17],[139,-99,36,34],[202,77,33,26],[-205,-55,39,28],[42,202,57,32],[-35,141,16,6],[-85,-155,23,18]],Xa=[0,96,"Marea iskelesi"],vh=[[0,30,"Kristal ge\xE7it"],[44,-16,"Mercan s\u0131\u011Fl\u0131\u011F\u0131"],[108,5,"\xC7am burnu"],[118,68,"\u0130ncir koyu"],[67,105,"Yelkenli a\xE7\u0131klar\u0131"]],_h=[[-19,40,"Ak\u0131nt\u0131 burnu"],[-12,-30,"Kaptan bo\u011Faz\u0131"],[-69,-65,"G\xFCn bat\u0131m\u0131"],[-137,-28,"Fener adas\u0131"],[-137,47,"Yel de\u011Firmeni"],[-73,91,"Sakl\u0131 plaj"]],Cn=[{name:"Turkuaz koy",hour:"11.00",desc:"Sakin deniz \xB7 \u0130lk d\xFCmen dersi",path:[...vh,Xa],extra:[72,-61,"Yunus resifi"],pay:2100},{name:"Fener rotas\u0131",hour:"18.45",desc:"G\xFCn bat\u0131m\u0131 \xB7 Yandan ak\u0131nt\u0131",path:[..._h,Xa],extra:[-19,-68,"Yunus resifi"],pay:2850},{name:"Yakamoz",hour:"22.00",desc:"Gece seyri \xB7 \u0130ki adan\u0131n \xE7evresi",path:[...vh.slice(0,2),[1,-47,"Ay \u0131\u015F\u0131\u011F\u0131"],..._h.slice(2),Xa],extra:[88,-55,"Yunus resifi"],pay:3900}],Kr=(n,e,t)=>Math.max(e,Math.min(t,n)),so=n=>Math.atan2(Math.sin(n),Math.cos(n)),_i=n=>n.path[n.next],zc=n=>so(Math.atan2(_i(n)[0]-n.x,n.z-_i(n)[1])-n.yaw),Hc=n=>Math.hypot(_i(n)[0]-n.x,_i(n)[1]-n.z);function yr(n){return n.sea||{day:0,trips:0,net:0,stamps:[0,0,0],best:[0,0,0],mods:[0,0,0],photos:0}}var oo=[["Tik g\xFCverte","Armchair",72e3,"\u0130ki yeni koltuk. Tur kapasitesi 10 yolcuya \xE7\u0131kar."],["\xC7ift motor","FastForward",94e3,"S\xFCrat modunda 18 yerine 23 m/sn."],["Panoramik kamera","Camera",68e3,"Ba\u015Far\u0131l\u0131 yunus foto\u011Fraf\u0131 ba\u015F\u0131na 8.000 \u20BA ek gelir."]];function Mh(n,e,t){let i=yr(n),r=oo[e]?.[2];return!r||n.over||n.cash<r||i.mods[e]?!1:(i.mods[e]=1,n.sea=i,t(n,"Yat \xB7 "+oo[e][0],-r),!0)}function Sh(n){let e=n.sea;if(e===void 0)return!0;let t=r=>Number.isSafeInteger(r)&&r>=0,i=r=>Array.isArray(r)&&r.length===3&&r.every(t);return!!e&&t(e.day)&&e.day<=n.day&&t(e.net)&&t(e.trips)&&e.trips<=e.day&&t(e.photos)&&e.photos<=e.trips&&i(e.stamps)&&e.stamps.reduce((r,a)=>r+a,0)===e.trips&&i(e.best)&&i(e.mods)&&e.mods.every(r=>r<=1)}function E0(n,e){let t=yr(n);return[0,1].includes(e)||e===2&&t.stamps[0]>0&&t.stamps[1]>0}function lo(n,e,t){if(!E0(n,e)||n.over)return;let i=yr(n),r=8+2*i.mods[0],a=Math.min(r,Math.ceil(t.count*(t.m.rain?.15:.28)));return{index:e,day:n.day,path:Cn[e].path.slice(),next:0,x:Xa[0],z:Xa[1],yaw:0,turn:0,speed:0,t:0,hits:0,cool:0,choice:"",photo:!1,phase:"ready",guests:a,practice:i.day===n.day||!a,mods:i.mods.slice(),assist:!0,manual:0,boost:8,trip:0}}function bh(n,e){n.phase!=="choice"||!["swim","photo"].includes(e)||(n.choice=e,e==="photo"&&n.path.splice(n.next,0,Cn[n.index].extra),n.phase="sail")}function wh(n,e,t){if(n.phase!=="sail")return;let i=Kr(t,0,.25);for(;i>0&&n.phase==="sail";){let r=Math.min(.016666666666666666,i);i-=r,n.t+=r,n.cool=Math.max(0,n.cool-r);let a=Kr(e.steer||0,-1,1),s=zc(n),o=n.assist&&!a,l=o?Kr(s*1.7,-1,1):a,c=e.fast&&n.boost>0;n.boost=Kr(n.boost+r*(c?-1:.18),0,8);let u=(e.brake?2.5:c?n.mods[1]?23:18:10)*(o?Kr(1.3-Math.abs(s)*.67,.17,1):1);n.speed+=(u-n.speed)*(1-Math.exp(-r*2.4)),n.turn+=(l-n.turn)*(1-Math.exp(-r*6)),n.yaw=so(n.yaw+n.turn*r*(1.66-.03*n.speed));let f=n.index===1?1.1*Math.sin(n.t*.27+.9):0;n.x+=r*(Math.sin(n.yaw)*n.speed+f),n.z-=r*Math.cos(n.yaw)*n.speed,n.trip+=n.speed*r,o||(n.manual+=n.speed*r);for(let[h,p,x]of vr){let g=n.x-h,m=n.z-p;if(Math.hypot(g,m)<x+3.2){let b=Math.atan2(g,-m);n.x=h+(x+3.4)*Math.sin(b),n.z=p-(x+3.4)*Math.cos(b),n.cool||(n.hits++,n.cool=2.4),n.speed=1.2;let A=so(n.yaw-b);n.yaw=so(b+Kr(A,-1.37,1.37))}}if(Math.hypot(n.x,n.z)>216&&(n.x*=.981,n.z*=.981,n.yaw=Math.atan2(-n.x,n.z),n.speed=3),Hc(n)<11){let h=_i(n);n.next++,n.boost=Math.min(8,n.boost+1),n.next===n.path.length?n.phase="done":n.next===2?n.phase="choice":h===Cn[n.index].extra&&(n.phase="photo",n.focus=0)}}}var $r=n=>Math.sin(n.focus*2.75-1.45);function Th(n){n.phase==="photo"&&(n.photo=Math.abs($r(n))<.36,n.phase="sail")}var Ya=n=>[30,37,43][n.index]+(n.choice==="photo"?[5,2,9][n.index]:0);function Vc(n){let e=n.guests*Cn[n.index].pay,t=n.photo?14500+8e3*n.mods[2]:0,i=n.hits===0?4500:0,r=Math.min(e+i+t,n.hits*3500),a=n.trip>0&&n.manual>=n.trip*.75&&!n.hits?9e3:0,s=n.t<=Ya(n)&&!n.hits?5500:0,o=e+i+t+a+s-r,l=Math.max(-.07,.04+(n.choice==="swim"?.1:n.photo?.04:0)-n.hits*.035);return{base:e,souvenir:t,tip:i,damage:r,paid:o,rating:l,skipper:a,sprint:s}}function Ah(n,e,t){if(e.phase!=="done"||e.practice||n.over||n.day!==e.day||yr(n).day===n.day)return!1;let i=yr(n),r=e.index,a=Vc(e),s=Math.round(e.t*1e3);return i.day=n.day,i.trips++,i.stamps[r]++,i.net+=a.paid,e.photo&&i.photos++,i.best[r]=i.best[r]?Math.min(i.best[r],s):s,n.sea=i,t.book(n,"Mavi Rota \xB7 "+Cn[r].name,a.paid),n.rating=t.clamp(n.rating+a.rating,4,10),t.note(n,e.guests+" misafirle "+Cn[r].name+" turu \xB7 "+t.money(a.paid)),!0}var Eh=n=>"marea.album."+n;function Ch(n,e,t){let i=document.createElement("canvas"),r=Math.min(n.width,n.height,960);i.width=i.height=r;let a=i.getContext("2d"),s=Math.min(n.width,n.height),o=Math.max(0,(n.width-s)/2-t*n.width);a.drawImage(n,o,(n.height-s)/2,s,s,0,0,r,r),a.scale(r/720,r/720);let l=a.createLinearGradient(0,490,0,720);return l.addColorStop(0,"#031e3400"),l.addColorStop(1,"#031e34ee"),a.fillStyle=l,a.fillRect(0,490,720,230),a.strokeStyle="#fff4d3ac",a.lineWidth=2,a.strokeRect(16,16,688,688),a.fillStyle="#ffda93",a.font="bold 16px system-ui",a.fillText("M A R E A    /    B O D R U M",44,598),a.fillStyle="#fff9ea",a.font="italic 46px Georgia,serif",a.fillText(Cn[e.index].name,42,658),a.textAlign="right",a.font="bold 17px system-ui",a.fillText("G\xDCN  "+e.day,676,656),i.toDataURL("image/jpeg",.89)}function Rh(n,e){try{localStorage.setItem(Eh(n.index),e)}catch{}}function Gc(n,e){return!e||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(e)?"":'<a class="seaCard" download="Marea-'+(n+1)+'.jpg" href="'+e+'"><img alt="'+Cn[n].name+' kartpostal\u0131" src="'+e+'"><span>Kartpostal\u0131 indir</span></a>'}function kh(){try{return Cn.map((n,e)=>Gc(e,localStorage.getItem(Eh(e)))).join("")}catch{return""}}var ip=0,Af=1,rp=2;var Ef=1,il=2,fi=3,Ei=0,Kt=1,un=2,Ii=0,Tr=1,Cf=2,Rf=3,kf=4,ap=5,Ji=100,sp=101,op=102,lp=103,cp=104,fp=200,up=201,dp=202,hp=203,Io=204,Do=205,pp=206,mp=207,xp=208,gp=209,yp=210,vp=211,_p=212,Mp=213,Sp=214,rl=0,al=1,sl=2,Ar=3,ol=4,ll=5,cl=6,fl=7,Ss=0,bp=1,wp=2,Di=0,Tp=1,Ap=2,Ep=3,Cp=4,Rp=5,kp=6,Pp=7;var Pf=300,Dr=301,Ur=302,ul=303,dl=304,bs=306,ua=1e3,Zi=1001,Uo=1002,bn=1003,Lp=1004;var ws=1005;var ei=1006,hl=1007;var nr=1008;var ii=1009,Lf=1010,If=1011,wa=1012,pl=1013,ir=1014,ri=1015,rr=1016,ml=1017,xl=1018,Ta=1020,Df=35902,Uf=35899,Ff=1021,Bf=1022,Xn=1023,da=1026,Aa=1027,gl=1028,yl=1029,Nf=1030,vl=1031;var _l=1033,Ts=33776,As=33777,Es=33778,Cs=33779,Ml=35840,Sl=35841,bl=35842,wl=35843,Tl=36196,Al=37492,El=37496,Cl=37808,Rl=37809,kl=37810,Pl=37811,Ll=37812,Il=37813,Dl=37814,Ul=37815,Fl=37816,Bl=37817,Nl=37818,Ol=37819,zl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,ql=36283,Xl=36284,Yl=36285,Kl=36286;var ns=2300,Fo=2301,Po=2302,xf=2400,gf=2401,yf=2402;var Ip=3200,Dp=3201;var Rs=0,Up=1,Ui="",zt="srgb",Er="srgb-linear",is="linear",St="srgb";var wr=7680;var vf=519,Fp=512,Bp=513,Np=514,Of=515,Op=516,zp=517,Hp=518,Vp=519,_f=35044,zf=35048;var Hf="300 es",Qn=2e3,rs=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,Bo=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function R0(n,e){return(n%e+e)%e}function qc(n,e,t){return(1-t)*n+t*e}function Ka(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=a[s+0],p=a[s+1],x=a[s+2],g=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(f!==g||l!==h||c!==p||u!==x){let m=1-o,d=l*h+c*p+u*x+f*g,b=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let M=Math.sqrt(A),C=Math.atan2(M,d*b);m=Math.sin(m*C)/M,o=Math.sin(o*C)/M}let _=o*b;if(l=l*m+h*_,c=c*m+p*_,u=u*m+x*_,f=f*m+g*_,m===1-o){let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=a[s],h=a[s+1],p=a[s+2],x=a[s+3];return e[t]=o*x+u*f+l*p-c*h,e[t+1]=l*x+u*h+c*f-o*p,e[t+2]=c*x+u*p+o*h-l*f,e[t+3]=u*x-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(a/2),h=l(i/2),p=l(r/2),x=l(a/2);switch(s){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=s*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=a*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+l*c+s*f-o*u,this.y=i+l*u+o*c-a*f,this.z=r+l*f+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new $,Ph=new Ri,je=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],x=i[8],g=r[0],m=r[3],d=r[6],b=r[1],A=r[4],_=r[7],M=r[2],C=r[5],L=r[8];return a[0]=s*g+o*b+l*M,a[3]=s*m+o*A+l*C,a[6]=s*d+o*_+l*L,a[1]=c*g+u*b+f*M,a[4]=c*m+u*A+f*C,a[7]=c*d+u*_+f*L,a[2]=h*g+p*b+x*M,a[5]=h*m+p*A+x*C,a[8]=h*d+p*_+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*s-o*c,h=o*l-u*a,p=c*a-s*l,x=t*f+i*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(o*i-r*s)*g,e[3]=h*g,e[4]=(u*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new je;function Vf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=ha("canvas");return n.style.display="block",n}var Lh={};function pa(n){n in Lh||(Lh[n]=!0,console.warn(n))}function Wp(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var Ih=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===St&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===St&&(r.r=fa(r.r),r.g=fa(r.g),r.b=fa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return pa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return pa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:e,whitePoint:i,transfer:is,toXYZ:Ih,fromXYZ:Dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Ih,fromXYZ:Dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var ht=k0();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=ha("canvas")),Zr.width=e.width,Zr.height=e.height;let r=Zr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ai(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Kc(r[s].image)):a.push(Kc(r[s]))}else a=Kc(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var L0=0,$c=new $,cn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zi,r=Zi,a=ei,s=nr,o=Xn,l=ii,c=n.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ks(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Pf;cn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(p+1)/2,M=(d+1)/2,C=(u+h)/4,L=(f+g)/4,E=(x+m)/4;return A>_&&A>M?A<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(A),r=C/i,a=L/i):_>M?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=C/r,a=E/r):M<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),i=L/a,r=E/a),this.set(i,r,a,t),this}let b=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(f-g)/b,this.z=(h-u)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new cn(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Oo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},as=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Zn):Zn.fromBufferAttribute(a,s),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),fo.subVectors(this.max,$a),Jr.subVectors(e.a,$a),jr.subVectors(e.b,$a),Qr.subVectors(e.c,$a),Gi.subVectors(jr,Jr),Wi.subVectors(Qr,jr),_r.subVectors(Jr,Qr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-_r.z,_r.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,_r.z,0,-_r.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-_r.y,_r.x,0];return!Zc(t,Jr,jr,Qr,fo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Jr,jr,Qr,fo))?!1:(uo.crossVectors(Gi,Wi),t=[uo.x,uo.y,uo.z],Zc(t,Jr,jr,Qr,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new $,new $,new $,new $,new $,new $,new $,new $],Zn=new $,co=new li,Jr=new $,jr=new $,Qr=new $,Gi=new $,Wi=new $,_r=new $,$a=new $,fo=new $,uo=new $,Mr=new $;function Zc(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Mr.fromArray(n,a);let o=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),l=e.dot(Mr),c=t.dot(Mr),u=i.dot(Mr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var I0=new li,Za=new $,Jc=new $,ki=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):I0.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Jc)),this.expandByPoint(Za.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new $,jc=new $,ho=new $,qi=new $,Qc=new $,po=new $,ef=new $,xa=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(jc);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ho),o=qi.dot(this.direction),l=-qi.dot(ho),c=qi.lengthSq(),u=Math.abs(1-s*s),f,h,p,x;if(u>0)if(f=s*l-o,h=s*o-l,x=a*u,f>=0)if(h>=-x)if(h<=x){let g=1/u;f*=g,h*=g,p=f*(f+s*h+2*o)+h*(s*f+h+2*l)+c}else h=a,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-s*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(f=Math.max(0,-(s*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c);else h=s>0?-a:a,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(jc).addScaledVector(ho,h),p}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),r=Si.dot(Si)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,r,a){Qc.subVectors(t,e),po.subVectors(i,e),ef.crossVectors(Qc,po);let s=this.direction.dot(ef),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;qi.subVectors(this.origin,e);let l=o*this.direction.dot(po.crossVectors(qi,po));if(l<0)return null;let c=o*this.direction.dot(Qc.cross(qi));if(c<0||l+c>s)return null;let u=-o*qi.dot(ef);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,r,a,s,o,l,c,u,f,h,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,f,h,p,x,g,m)}set(e,t,i,r,a,s,o,l,c,u,f,h,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),a=1/ea.setFromMatrixColumn(e,1).length(),s=1/ea.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let h=s*u,p=s*f,x=o*u,g=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=x+p*c,t[10]=s*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,x=c*u,g=c*f;t[0]=h+g*o,t[4]=x*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-x,t[6]=g+h*o,t[10]=s*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,x=c*u,g=c*f;t[0]=h-g*o,t[4]=-s*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=s*u,t[9]=g-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let h=s*u,p=s*f,x=o*u,g=o*f;t[0]=l*u,t[4]=x*c-p,t[8]=h*c+g,t[1]=l*f,t[5]=g*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let h=s*l,p=s*c,x=o*l,g=o*c;t[0]=l*u,t[4]=g-h*f,t[8]=x*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+x,t[10]=h-g*f}else if(e.order==="XZY"){let h=s*l,p=s*c,x=o*l,g=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+g,t[5]=s*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*u,t[10]=g*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D0,e,U0)}lookAt(e,t,i){let r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Xi.crossVectors(i,Rn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Xi.crossVectors(i,Rn)),Xi.normalize(),mo.crossVectors(Rn,Xi),r[0]=Xi.x,r[4]=mo.x,r[8]=Rn.x,r[1]=Xi.y,r[5]=mo.y,r[9]=Rn.y,r[2]=Xi.z,r[6]=mo.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],x=i[2],g=i[6],m=i[10],d=i[14],b=i[3],A=i[7],_=i[11],M=i[15],C=r[0],L=r[4],E=r[8],y=r[12],v=r[1],D=r[5],U=r[9],T=r[13],V=r[2],K=r[6],G=r[10],ie=r[14],j=r[3],de=r[7],me=r[11],Se=r[15];return a[0]=s*C+o*v+l*V+c*j,a[4]=s*L+o*D+l*K+c*de,a[8]=s*E+o*U+l*G+c*me,a[12]=s*y+o*T+l*ie+c*Se,a[1]=u*C+f*v+h*V+p*j,a[5]=u*L+f*D+h*K+p*de,a[9]=u*E+f*U+h*G+p*me,a[13]=u*y+f*T+h*ie+p*Se,a[2]=x*C+g*v+m*V+d*j,a[6]=x*L+g*D+m*K+d*de,a[10]=x*E+g*U+m*G+d*me,a[14]=x*y+g*T+m*ie+d*Se,a[3]=b*C+A*v+_*V+M*j,a[7]=b*L+A*D+_*K+M*de,a[11]=b*E+A*U+_*G+M*me,a[15]=b*y+A*T+_*ie+M*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+a*l*f-r*c*f-a*o*h+i*c*h+r*o*p-i*l*p)+g*(+t*l*p-t*c*h+a*s*h-r*s*p+r*c*u-a*l*u)+m*(+t*c*f-t*o*p-a*s*f+i*s*p+a*o*u-i*c*u)+d*(-r*o*u-t*l*f+t*o*h+r*s*f-i*s*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],b=f*m*c-g*h*c+g*l*p-o*m*p-f*l*d+o*h*d,A=x*h*c-u*m*c-x*l*p+s*m*p+u*l*d-s*h*d,_=u*g*c-x*f*c+x*o*p-s*g*p-u*o*d+s*f*d,M=x*f*l-u*g*l-x*o*h+s*g*h+u*o*m-s*f*m,C=t*b+i*A+r*_+a*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=b*L,e[1]=(g*h*a-f*m*a-g*r*p+i*m*p+f*r*d-i*h*d)*L,e[2]=(o*m*a-g*l*a+g*r*c-i*m*c-o*r*d+i*l*d)*L,e[3]=(f*l*a-o*h*a-f*r*c+i*h*c+o*r*p-i*l*p)*L,e[4]=A*L,e[5]=(u*m*a-x*h*a+x*r*p-t*m*p-u*r*d+t*h*d)*L,e[6]=(x*l*a-s*m*a-x*r*c+t*m*c+s*r*d-t*l*d)*L,e[7]=(s*h*a-u*l*a+u*r*c-t*h*c-s*r*p+t*l*p)*L,e[8]=_*L,e[9]=(x*f*a-u*g*a-x*i*p+t*g*p+u*i*d-t*f*d)*L,e[10]=(s*g*a-x*o*a+x*i*c-t*g*c-s*i*d+t*o*d)*L,e[11]=(u*o*a-s*f*a-u*i*c+t*f*c+s*i*p-t*o*p)*L,e[12]=M*L,e[13]=(u*g*r-x*f*r+x*i*h-t*g*h-u*i*m+t*f*m)*L,e[14]=(x*o*r-s*g*r-x*i*l+t*g*l+s*i*m-t*o*m)*L,e[15]=(s*f*r-u*o*r+u*i*l-t*f*l-s*i*h+t*o*h)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,f=o+o,h=a*c,p=a*u,x=a*f,g=s*u,m=s*f,d=o*f,b=l*c,A=l*u,_=l*f,M=i.x,C=i.y,L=i.z;return r[0]=(1-(g+d))*M,r[1]=(p+_)*M,r[2]=(x-A)*M,r[3]=0,r[4]=(p-_)*C,r[5]=(1-(h+d))*C,r[6]=(m+b)*C,r[7]=0,r[8]=(x+A)*L,r[9]=(m-b)*L,r[10]=(1-(h+g))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=ea.set(r[0],r[1],r[2]).length(),s=ea.set(r[4],r[5],r[6]).length(),o=ea.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let c=1/a,u=1/s,f=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=Qn,l=!1){let c=this.elements,u=2*a/(t-e),f=2*a/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),x,g;if(l)x=a/(s-a),g=s*a/(s-a);else if(o===Qn)x=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===rs)x=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Qn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r),x,g;if(l)x=1/(s-a),g=s/(s-a);else if(o===Qn)x=-2/(s-a),g=-(s+a)/(s-a);else if(o===rs)x=-1/(s-a),g=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ea=new $,Jn=new st,D0=new $(0,0,0),U0=new $(1,1,1),Xi=new $,mo=new $,Rn=new $,Uh=new st,Fh=new Ri,Pn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,Bh=new $,ta=new Ri,bi=new st,xo=new $,Ja=new $,B0=new $,N0=new Ri,Nh=new $(1,0,0),Oh=new $(0,1,0),zh=new $(0,0,1),Hh={type:"added"},O0={type:"removed"},na={type:"childadded",child:null},tf={type:"childremoved",child:null},Ut=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new Pn,i=new Ri,r=new $(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new je}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xo.copy(e):xo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ja,xo,this.up):bi.lookAt(xo,Ja,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(bi),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),na.child=e,this.dispatchEvent(na),na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),tf.child=e,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),f=s(e.shapes),h=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new $(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new $,wi=new $,nf=new $,Ti=new $,ia=new $,ra=new $,Vh=new $,rf=new $,af=new $,sf=new $,of=new vt,lf=new vt,cf=new vt,$i=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),jn.subVectors(e,t),r.cross(jn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){jn.subVectors(r,t),wi.subVectors(i,t),nf.subVectors(e,t);let s=jn.dot(jn),o=jn.dot(wi),l=jn.dot(nf),c=wi.dot(wi),u=wi.dot(nf),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,x=(s*u-o*l)*h;return a.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ti.x),l.addScaledVector(s,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return of.setScalar(0),lf.setScalar(0),cf.setScalar(0),of.fromBufferAttribute(e,t),lf.fromBufferAttribute(e,i),cf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(of,a.x),s.addScaledVector(lf,a.y),s.addScaledVector(cf,a.z),s}static isFrontFacing(e,t,i,r){return jn.subVectors(i,t),wi.subVectors(e,t),jn.cross(wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;ia.subVectors(r,i),ra.subVectors(a,i),rf.subVectors(e,i);let l=ia.dot(rf),c=ra.dot(rf);if(l<=0&&c<=0)return t.copy(i);af.subVectors(e,r);let u=ia.dot(af),f=ra.dot(af);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(ia,s);sf.subVectors(e,a);let p=ia.dot(sf),x=ra.dot(sf);if(x>=0&&p<=x)return t.copy(a);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ra,o);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Vh.subVectors(a,r),o=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(Vh,o);let d=1/(m+g+h);return s=g*d,o=h*d,t.copy(i).addScaledVector(ia,s).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},go={h:0,s:0,l:0};function ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=R0(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=ff(s,a,e+1/3),this.g=ff(s,a,e),this.b=ff(s,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ht.workingToColorSpace(on.copy(this),e),Math.round(ut(on.r*255,0,255))*65536+Math.round(ut(on.g*255,0,255))*256+Math.round(ut(on.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(on.copy(this),t);let i=on.r,r=on.g,a=on.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let f=s-o;switch(c=u<=.5?f/(s+o):f/(2-s-o),s){case i:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-i)/f+2;break;case a:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=zt){ht.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,r=on.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(go);let i=qc(Yi.h,go.h,t),r=qc(Yi.s,go.s,t),a=qc(Yi.l,go.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Be;Be.NAMES=qp;var z0=0,ti=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Tr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Do,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Io&&(i.blendSrc=this.blendSrc),this.blendDst!==Do&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ss,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new $,yo=new Je,H0=0,ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ka(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ka(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ka(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ka(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ka(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),i=Mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),i=Mn(i,this.array),r=Mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),i=Mn(i,this.array),r=Mn(r,this.array),a=Mn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_f&&(e.usage=this.usage),e}};var ss=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var os=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},V0=0,Wn=new st,uf=new Ut,aa=new $,kn=new li,ja=new li,en=new $,Vt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?os:ss)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(kn.min,ja.min),kn.expandByPoint(en),en.addVectors(kn.max,ja.max),kn.expandByPoint(en)):(kn.expandByPoint(ja.min),kn.expandByPoint(ja.max))}kn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)en.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(en));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(e,c),en.add(aa)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new $,l[E]=new $;let c=new $,u=new $,f=new $,h=new Je,p=new Je,x=new Je,g=new $,m=new $;function d(E,y,v){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,v),h.fromBufferAttribute(a,E),p.fromBufferAttribute(a,y),x.fromBufferAttribute(a,v),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[E].add(g),o[y].add(g),o[v].add(g),l[E].add(m),l[y].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,y=b.length;E<y;++E){let v=b[E],D=v.start,U=v.count;for(let T=D,V=D+U;T<V;T+=3)d(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let A=new $,_=new $,M=new $,C=new $;function L(E){M.fromBufferAttribute(r,E),C.copy(M);let y=o[E];A.copy(y),A.sub(M.multiplyScalar(M.dot(y))).normalize(),_.crossVectors(C,y);let D=_.dot(l[E])<0?-1:1;s.setXYZW(E,A.x,A.y,A.z,D)}for(let E=0,y=b.length;E<y;++E){let v=b[E],D=v.start,U=v.count;for(let T=D,V=D+U;T<V;T+=3)L(e.getX(T+0)),L(e.getX(T+1)),L(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new $,a=new $,s=new $,o=new $,l=new $,c=new $,u=new $,f=new $;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new ln(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],f=a[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=new st,Sr=new xa,vo=new ki,Wh=new $,_o=new $,Mo=new $,So=new $,df=new $,bo=new $,qh=new $,wo=new $,it=class extends Ut{constructor(e=new Vt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){bo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],f=a[l];u!==0&&(df.fromBufferAttribute(f,e),s?bo.addScaledVector(df,u):bo.addScaledVector(df.sub(t),u))}t.add(bo)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(a),Sr.copy(e.ray).recast(e.near),!(vo.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(vo,Wh)===null||Sr.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Gh.copy(a).invert(),Sr.copy(e.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,g=h.length;x<g;x++){let m=h[x],d=s[m.materialIndex],b=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,M=A;_<M;_+=3){let C=o.getX(_),L=o.getX(_+1),E=o.getX(_+2);r=To(this,d,e,i,c,u,f,C,L,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let b=o.getX(m),A=o.getX(m+1),_=o.getX(m+2);r=To(this,s,e,i,c,u,f,b,A,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,g=h.length;x<g;x++){let m=h[x],d=s[m.materialIndex],b=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,M=A;_<M;_+=3){let C=_,L=_+1,E=_+2;r=To(this,d,e,i,c,u,f,C,L,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let b=m,A=m+1,_=m+2;r=To(this,s,e,i,c,u,f,b,A,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function G0(n,e,t,i,r,a,s,o){let l;if(e.side===Kt?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===Ei,o),l===null)return null;wo.copy(o),wo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:n}}function To(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,_o),n.getVertexPosition(l,Mo),n.getVertexPosition(c,So);let u=G0(n,e,t,i,_o,Mo,So,qh);if(u){let f=new $;$i.getBarycoord(qh,_o,Mo,So,f),r&&(u.uv=$i.getInterpolatedAttribute(r,o,l,c,f,new Je)),a&&(u.uv1=$i.getInterpolatedAttribute(a,o,l,c,f,new Je)),s&&(u.normal=$i.getInterpolatedAttribute(s,o,l,c,f,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new $,materialIndex:0};$i.getNormal(_o,Mo,So,h.normal),u.face=h,u.barycoord=f}return u}var wn=class n extends Vt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,i,t,e,s,a,0),x("z","y","x",1,-1,i,t,-e,s,a,1),x("x","z","y",1,1,e,i,t,r,s,2),x("x","z","y",1,-1,e,i,-t,r,s,3),x("x","y","z",1,-1,e,t,i,r,a,4),x("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function x(g,m,d,b,A,_,M,C,L,E,y){let v=_/L,D=M/E,U=_/2,T=M/2,V=C/2,K=L+1,G=E+1,ie=0,j=0,de=new $;for(let me=0;me<G;me++){let Se=me*D-T;for(let ke=0;ke<K;ke++){let He=ke*v-U;de[g]=He*b,de[m]=Se*A,de[d]=V,c.push(de.x,de.y,de.z),de[g]=0,de[m]=0,de[d]=C>0?1:-1,u.push(de.x,de.y,de.z),f.push(ke/L),f.push(1-me/E),ie+=1}}for(let me=0;me<E;me++)for(let Se=0;Se<L;Se++){let ke=h+Se+K*me,He=h+Se+K*(me+1),Ze=h+(Se+1)+K*(me+1),Fe=h+(Se+1)+K*me;l.push(ke,He,Fe),l.push(He,Ze,Fe),j+=6}o.addGroup(p,j,y),p+=j,h+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let r in i)e[r]=i[r]}return e}function W0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var $l={clone:Fr,merge:dn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ls=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new $,Xh=new Je,Yh=new Je,Ht=class extends ls{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,Yh),t.subVectors(Yh,Xh)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sa=-90,oa=1,Ho=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(sa,oa,e,t);r.layers=this.layers,this.add(r);let a=new Ht(sa,oa,e,t);a.layers=this.layers,this.add(a);let s=new Ht(sa,oa,e,t);s.layers=this.layers,this.add(s);let o=new Ht(sa,oa,e,t);o.layers=this.layers,this.add(o);let l=new Ht(sa,oa,e,t);l.layers=this.layers,this.add(l);let c=new Ht(sa,oa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},cs=class extends cn{constructor(e=[],t=Dr,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wn(5,5,5),a=new tn({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Ii});a.uniforms.tEquirect.value=t;let s=new it(r,a),o=t.minFilter;return t.minFilter===nr&&(t.minFilter=ei),new Ho(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},mn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Go=class extends cn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=bn,u=bn,f,h){super(null,s,o,l,c,u,r,a,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=class extends ln{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new st,Kh=new st,Ao=[],$h=new li,K0=new st,Qa=new it,es=new ki,Pi=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,K0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),$h.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),es.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(i),e.ray.intersectsSphere(es)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,la),Kh.multiplyMatrices(i,la),Qa.matrixWorld=Kh,Qa.raycast(e,Ao);for(let s=0,o=Ao.length;s<o;s++){let l=Ao[s];l.instanceId=a,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Go(new Float32Array(r*this.count),r,this.count,gl,ri));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hf=new $,$0=new $,Z0=new je,Sn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=hf.subVectors(i,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Z0.getNormalMatrix(e),r=this.coplanarPoint(hf).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new ki,J0=new Je(.5,.5),Eo=new $,va=class{constructor(e=new Sn,t=new Sn,i=new Sn,r=new Sn,a=new Sn,s=new Sn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],h=a[6],p=a[7],x=a[8],g=a[9],m=a[10],d=a[11],b=a[12],A=a[13],_=a[14],M=a[15];if(r[0].setComponents(c-s,p-u,d-x,M-b).normalize(),r[1].setComponents(c+s,p+u,d+x,M+b).normalize(),r[2].setComponents(c+o,p+f,d+g,M+A).normalize(),r[3].setComponents(c-o,p-f,d-g,M-A).normalize(),i)r[4].setComponents(l,h,m,_).normalize(),r[5].setComponents(c-l,p-h,d-m,M-_).normalize();else if(r[4].setComponents(c-l,p-h,d-m,M-_).normalize(),t===Qn)r[5].setComponents(c+l,p+h,d+m,M+_).normalize();else if(t===rs)r[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=J0.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Eo.x=r.normal.x>0?e.max.x:e.min.x,Eo.y=r.normal.y>0?e.max.y:e.min.y,Eo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _a=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zh=new st,Mf=new xa,Co=new ki,Ro=new $,us=class extends Ut{constructor(e=new Vt,t=new _a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),Co.radius+=a,e.ray.intersectsSphere(Co)===!1)return;Zh.copy(r).invert(),Mf.copy(e.ray).applyMatrix4(Zh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let x=h,g=p;x<g;x++){let m=c.getX(x);Ro.fromBufferAttribute(f,m),Jh(Ro,m,l,r,e,t,this)}}else{let h=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let x=h,g=p;x<g;x++)Ro.fromBufferAttribute(f,x),Jh(Ro,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Jh(n,e,t,i,r,a,s){let o=Mf.distanceSqToPoint(n);if(o<t){let l=new $;Mf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Li=class extends cn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends cn{constructor(e,t,i=ir,r,a,s,o=bn,l=bn,c,u=da,f=1){if(u!==da&&u!==Aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hs=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ln=class n extends Vt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],f=[],h=[],p=[],x=0,g=[],m=i/2,d=0;b(),s===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function b(){let _=new $,M=new $,C=0,L=(t-e)/i;for(let E=0;E<=a;E++){let y=[],v=E/a,D=v*(t-e)+e;for(let U=0;U<=r;U++){let T=U/r,V=T*l+o,K=Math.sin(V),G=Math.cos(V);M.x=D*K,M.y=-v*i+m,M.z=D*G,f.push(M.x,M.y,M.z),_.set(K,L,G).normalize(),h.push(_.x,_.y,_.z),p.push(T,1-v),y.push(x++)}g.push(y)}for(let E=0;E<r;E++)for(let y=0;y<a;y++){let v=g[y][E],D=g[y+1][E],U=g[y+1][E+1],T=g[y][E+1];(e>0||y!==0)&&(u.push(v,D,T),C+=3),(t>0||y!==a-1)&&(u.push(D,U,T),C+=3)}c.addGroup(d,C,0),d+=C}function A(_){let M=x,C=new Je,L=new $,E=0,y=_===!0?e:t,v=_===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,m*v,0),h.push(0,v,0),p.push(.5,.5),x++;let D=x;for(let U=0;U<=r;U++){let V=U/r*l+o,K=Math.cos(V),G=Math.sin(V);L.x=y*G,L.y=m*v,L.z=y*K,f.push(L.x,L.y,L.z),h.push(0,v,0),C.x=K*.5+.5,C.y=G*.5*v+.5,p.push(C.x,C.y),x++}for(let U=0;U<r;U++){let T=M+U,V=D+U;_===!0?u.push(V,V+1,T):u.push(V+1,V,T),E+=3}c.addGroup(d,E,_===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class n extends Ln{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class n extends Vt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(a.slice(),3)),this.setAttribute("uv",new Mt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let A=new $,_=new $,M=new $;for(let C=0;C<t.length;C+=3)p(t[C+0],A),p(t[C+1],_),p(t[C+2],M),l(A,_,M,b)}function l(b,A,_,M){let C=M+1,L=[];for(let E=0;E<=C;E++){L[E]=[];let y=b.clone().lerp(_,E/C),v=A.clone().lerp(_,E/C),D=C-E;for(let U=0;U<=D;U++)U===0&&E===C?L[E][U]=y:L[E][U]=y.clone().lerp(v,U/D)}for(let E=0;E<C;E++)for(let y=0;y<2*(C-E)-1;y++){let v=Math.floor(y/2);y%2===0?(h(L[E][v+1]),h(L[E+1][v]),h(L[E][v])):(h(L[E][v+1]),h(L[E+1][v+1]),h(L[E+1][v]))}}function c(b){let A=new $;for(let _=0;_<a.length;_+=3)A.x=a[_+0],A.y=a[_+1],A.z=a[_+2],A.normalize().multiplyScalar(b),a[_+0]=A.x,a[_+1]=A.y,a[_+2]=A.z}function u(){let b=new $;for(let A=0;A<a.length;A+=3){b.x=a[A+0],b.y=a[A+1],b.z=a[A+2];let _=m(b)/2/Math.PI+.5,M=d(b)/Math.PI+.5;s.push(_,1-M)}x(),f()}function f(){for(let b=0;b<s.length;b+=6){let A=s[b+0],_=s[b+2],M=s[b+4],C=Math.max(A,_,M),L=Math.min(A,_,M);C>.9&&L<.1&&(A<.2&&(s[b+0]+=1),_<.2&&(s[b+2]+=1),M<.2&&(s[b+4]+=1))}}function h(b){a.push(b.x,b.y,b.z)}function p(b,A){let _=b*3;A.x=e[_+0],A.y=e[_+1],A.z=e[_+2]}function x(){let b=new $,A=new $,_=new $,M=new $,C=new Je,L=new Je,E=new Je;for(let y=0,v=0;y<a.length;y+=9,v+=6){b.set(a[y+0],a[y+1],a[y+2]),A.set(a[y+3],a[y+4],a[y+5]),_.set(a[y+6],a[y+7],a[y+8]),C.set(s[v+0],s[v+1]),L.set(s[v+2],s[v+3]),E.set(s[v+4],s[v+5]),M.copy(b).add(A).add(_).divideScalar(3);let D=m(M);g(C,v+0,b,D),g(L,v+2,A,D),g(E,v+4,_,D)}}function g(b,A,_,M){M<0&&b.x===1&&(s[A]=b.x-1),_.x===0&&_.z===0&&(s[A]=M/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ps=class n extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ms=class n extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var xs=class n extends Ma{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xn=class n extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,p=[],x=[],g=[],m=[];for(let d=0;d<u;d++){let b=d*h-s;for(let A=0;A<c;A++){let _=A*f-a;x.push(_,-b,0),g.push(0,0,1),m.push(A/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let A=b+c*d,_=b+c*(d+1),M=b+1+c*(d+1),C=b+1+c*d;p.push(A,_,C),p.push(_,M,C)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},gs=class n extends Vt{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],u=[],f=e,h=(t-e)/r,p=new $,x=new Je;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){let d=a+m/i*s;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let g=0;g<r;g++){let m=g*(i+1);for(let d=0;d<i;d++){let b=d+m,A=b,_=b+i+1,M=b+i+2,C=b+1;o.push(A,_,C),o.push(_,M,C)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var In=class n extends Vt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],f=new $,h=new $,p=[],x=[],g=[],m=[];for(let d=0;d<=i;d++){let b=[],A=d/i,_=0;d===0&&s===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let C=M/t;f.x=-e*Math.cos(r+C*a)*Math.sin(s+A*o),f.y=e*Math.cos(s+A*o),f.z=e*Math.sin(r+C*a)*Math.sin(s+A*o),x.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),m.push(C+_,1-A),b.push(c++)}u.push(b)}for(let d=0;d<i;d++)for(let b=0;b<t;b++){let A=u[d][b+1],_=u[d][b],M=u[d+1][b],C=u[d+1][b+1];(d!==0||s>0)&&p.push(A,_,C),(d!==i-1||l<Math.PI)&&p.push(_,M,C)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class n extends Vt{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],u=new $,f=new $,h=new $;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let g=x/r*a,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,b=(r+1)*p+x;s.push(g,m,b),s.push(m,d,b)}this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ni=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ji=class extends ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ss,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yt=class extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ss,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ko(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function j0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Pr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends Pr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xf,endingEnd:xf}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case gf:a=e,o=2*t-i;break;case yf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:s=e,l=2*i-t;break;case yf:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),g=x*x,m=g*x,d=-h*m+2*h*g-h*x,b=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*x+1,A=(-1-p)*m+(1.5+p)*g+.5*x,_=p*m-p*g;for(let M=0;M!==o;++M)a[M]=d*s[u+M]+b*s[c+M]+A*s[l+M]+_*s[f+M];return a}},Yo=class extends Pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)a[h]=s[c+h]*f+s[l+h]*u;return a}},Ko=class extends Pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&j0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Po,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,p=f+i;for(let x=0;x!==i;++x){let g=t[f+x];if(g!==t[h+x]||g!==t[p+x]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,h=s*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Fo;var Qi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ns;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}};$o.prototype.ValueTypeName="color";var Zo=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ri.slerpFlat(a,0,s,c-o,s,c,l);return a}},ys=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Dn{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ns;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}};jo.prototype.ValueTypeName="vector";var Lo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Qo=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xp=new Qo,Sa=class{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new WeakMap,el=class extends Sa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Lo.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=ca.get(s);f===void 0&&(f=[],ca.set(s,f)),f.push({onLoad:t,onError:r})}return s}let o=ha("img");function l(){u(),t&&t(this);let f=ca.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}ca.delete(this),a.manager.itemEnd(e)}function c(f){u(),r&&r(f),Lo.remove(`image:${e}`);let h=ca.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}ca.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Lo.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}};var tr=class extends Sa{constructor(e){super(e)}load(e,t,i,r){let a=new cn,s=new el(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},ba=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lr=class extends ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pf=new st,jh=new $,Qh=new $,tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ep=new st,ts=new $,mf=new $,Sf=class extends tl{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ts.setFromMatrixPosition(e.matrixWorld),i.position.copy(ts),mf.copy(i.position),mf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(mf),i.updateMatrixWorld(),r.makeTranslation(-ts.x,-ts.y,-ts.z),ep.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ep,i.coordinateSystem,i.reversedDepth)}},vs=class extends ba{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_s=class extends ls{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bf=class extends tl{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new bf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wf="\\[\\]\\.:\\/",Q0=new RegExp("["+Wf+"]","g"),qf="[^"+Wf+"]",ex="[^"+Wf.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",qf),nx=/(WCOD+)?/.source.replace("WCOD",ex),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qf),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qf),ax=new RegExp("^"+tx+nx+ix+rx+"$"),sx=["material","materials","bones","map"],wf=class{constructor(e,t,i){let r=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);sx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=wf;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);var tp=new st,Ms=class{constructor(e,t,i=0,r=1/0){this.ray=new xa(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(e,t=!0,i=[]){return Tf(e,this,i,t),i.sort(np),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Tf(e[r],this,i,t);return i.sort(np),i}};function np(n,e){return n.distance-e.distance}function Tf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)Tf(a[s],e,t,!0)}}function Xf(n,e,t,i){let r=ox(i);switch(t){case Ff:return n*e;case gl:return n*e/r.components*r.byteLength;case yl:return n*e/r.components*r.byteLength;case Nf:return n*e*2/r.components*r.byteLength;case vl:return n*e*2/r.components*r.byteLength;case Bf:return n*e*3/r.components*r.byteLength;case Xn:return n*e*4/r.components*r.byteLength;case _l:return n*e*4/r.components*r.byteLength;case Ts:case As:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Es:case Cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:case wl:return Math.max(n,16)*Math.max(e,8)/4;case Ml:case bl:return Math.max(n,8)*Math.max(e,8)/2;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yl:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ox(n){switch(n){case ii:case Lf:return{byteLength:1,components:1};case wa:case If:case rr:return{byteLength:2,components:1};case ml:case xl:return{byteLength:2,components:4};case ir:case pl:case ri:return{byteLength:4,components:1};case Df:case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function xm(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function cx(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,f[h]=g)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Dx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,lg=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,x1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#define LAMBERT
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
}`,A1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,F1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,z1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:fx,alphahash_pars_fragment:ux,alphamap_fragment:dx,alphamap_pars_fragment:hx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:xx,aomap_pars_fragment:gx,batching_pars_vertex:yx,batching_vertex:vx,begin_vertex:_x,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:bx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Cx,color_fragment:Rx,color_pars_fragment:kx,color_pars_vertex:Px,color_vertex:Lx,common:Ix,cube_uv_reflection_fragment:Dx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:Fx,displacementmap_vertex:Bx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Ox,colorspace_fragment:zx,colorspace_pars_fragment:Hx,envmap_fragment:Vx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Wx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:ng,envmap_vertex:Xx,fog_vertex:Yx,fog_pars_vertex:Kx,fog_fragment:$x,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:sg,lights_physical_fragment:og,lights_physical_pars_fragment:lg,lights_fragment_begin:cg,lights_fragment_maps:fg,lights_fragment_end:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:xg,map_pars_fragment:gg,map_particle_fragment:yg,map_particle_pars_fragment:vg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:Eg,normal_fragment_maps:Cg,normal_pars_fragment:Rg,normal_pars_vertex:kg,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Bg,packing:Ng,premultiplied_alpha_fragment:Og,project_vertex:zg,dithering_fragment:Hg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Xg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Kg,skinbase_vertex:$g,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:e1,tonemapping_fragment:t1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:r1,uv_pars_fragment:a1,uv_pars_vertex:s1,uv_vertex:o1,worldpos_vertex:l1,background_vert:c1,background_frag:f1,backgroundCube_vert:u1,backgroundCube_frag:d1,cube_vert:h1,cube_frag:p1,depth_vert:m1,depth_frag:x1,distanceRGBA_vert:g1,distanceRGBA_frag:y1,equirect_vert:v1,equirect_frag:_1,linedashed_vert:M1,linedashed_frag:S1,meshbasic_vert:b1,meshbasic_frag:w1,meshlambert_vert:T1,meshlambert_frag:A1,meshmatcap_vert:E1,meshmatcap_frag:C1,meshnormal_vert:R1,meshnormal_frag:k1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:I1,meshphysical_frag:D1,meshtoon_vert:U1,meshtoon_frag:F1,points_vert:B1,points_frag:N1,shadow_vert:O1,shadow_frag:z1,sprite_vert:H1,sprite_frag:V1},we={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ui={basic:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:dn([we.points,we.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:dn([we.common,we.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:dn([we.sprite,we.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:dn([we.common,we.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:dn([we.lights,we.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ui.physical={uniforms:dn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Zl={r:0,b:0,g:0},Br=new Pn,G1=new st;function W1(n,e,t,i,r,a,s){let o=new Be(0),l=a===!0?0:1,c,u,f=null,h=0,p=null;function x(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?t:e).get(_)),_}function g(A){let _=!1,M=x(A);M===null?d(o,l):M&&M.isColor&&(d(M,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,_){let M=x(_);M&&(M.isCubeTexture||M.mapping===bs)?(u===void 0&&(u=new it(new wn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Fr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Br.copy(_.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Br)),u.material.toneMapped=ht.getTransfer(M.colorSpace)!==St,(f!==M||h!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,p=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new it(new xn(2,2),new tn({name:"BackgroundMaterial",uniforms:Fr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ht.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function d(A,_){A.getRGB(Zl,Gf(n)),i.buffers.color.setClear(Zl.r,Zl.g,Zl.b,_,s)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,_=1){o.set(A),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,d(o,l)},render:g,addToRenderList:m,dispose:b}}function q1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),a=r,s=!1;function o(v,D,U,T,V){let K=!1,G=f(T,U,D);a!==G&&(a=G,c(a.object)),K=p(v,T,U,V),K&&x(v,T,U,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,_(v,D,U,T),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,D,U){let T=U.wireframe===!0,V=i[v.id];V===void 0&&(V={},i[v.id]=V);let K=V[D.id];K===void 0&&(K={},V[D.id]=K);let G=K[T];return G===void 0&&(G=h(l()),K[T]=G),G}function h(v){let D=[],U=[],T=[];for(let V=0;V<t;V++)D[V]=0,U[V]=0,T[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:T,object:v,attributes:{},index:null}}function p(v,D,U,T){let V=a.attributes,K=D.attributes,G=0,ie=U.getAttributes();for(let j in ie)if(ie[j].location>=0){let me=V[j],Se=K[j];if(Se===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;G++}return a.attributesNum!==G||a.index!==T}function x(v,D,U,T){let V={},K=D.attributes,G=0,ie=U.getAttributes();for(let j in ie)if(ie[j].location>=0){let me=K[j];me===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),V[j]=Se,G++}a.attributes=V,a.attributesNum=G,a.index=T}function g(){let v=a.newAttributes;for(let D=0,U=v.length;D<U;D++)v[D]=0}function m(v){d(v,0)}function d(v,D){let U=a.newAttributes,T=a.enabledAttributes,V=a.attributeDivisors;U[v]=1,T[v]===0&&(n.enableVertexAttribArray(v),T[v]=1),V[v]!==D&&(n.vertexAttribDivisor(v,D),V[v]=D)}function b(){let v=a.newAttributes,D=a.enabledAttributes;for(let U=0,T=D.length;U<T;U++)D[U]!==v[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function A(v,D,U,T,V,K,G){G===!0?n.vertexAttribIPointer(v,D,U,V,K):n.vertexAttribPointer(v,D,U,T,V,K)}function _(v,D,U,T){g();let V=T.attributes,K=U.getAttributes(),G=D.defaultAttributeValues;for(let ie in K){let j=K[ie];if(j.location>=0){let de=V[ie];if(de===void 0&&(ie==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),ie==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),de!==void 0){let me=de.normalized,Se=de.itemSize,ke=e.get(de);if(ke===void 0)continue;let He=ke.buffer,Ze=ke.type,Fe=ke.bytesPerElement,ne=Ze===n.INT||Ze===n.UNSIGNED_INT||de.gpuType===pl;if(de.isInterleavedBufferAttribute){let q=de.data,X=q.stride,ee=de.offset;if(q.isInstancedInterleavedBuffer){for(let te=0;te<j.locationSize;te++)d(j.location+te,q.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let te=0;te<j.locationSize;te++)m(j.location+te);n.bindBuffer(n.ARRAY_BUFFER,He);for(let te=0;te<j.locationSize;te++)A(j.location+te,Se/j.locationSize,Ze,me,X*Fe,(ee+Se/j.locationSize*te)*Fe,ne)}else{if(de.isInstancedBufferAttribute){for(let q=0;q<j.locationSize;q++)d(j.location+q,de.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let q=0;q<j.locationSize;q++)m(j.location+q);n.bindBuffer(n.ARRAY_BUFFER,He);for(let q=0;q<j.locationSize;q++)A(j.location+q,Se/j.locationSize,Ze,me,Se*Fe,Se/j.locationSize*q*Fe,ne)}}else if(G!==void 0){let me=G[ie];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(j.location,me);break;case 3:n.vertexAttrib3fv(j.location,me);break;case 4:n.vertexAttrib4fv(j.location,me);break;default:n.vertexAttrib1fv(j.location,me)}}}}b()}function M(){E();for(let v in i){let D=i[v];for(let U in D){let T=D[U];for(let V in T)u(T[V].object),delete T[V];delete D[U]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;let D=i[v.id];for(let U in D){let T=D[U];for(let V in T)u(T[V].object),delete T[V];delete D[U]}delete i[v.id]}function L(v){for(let D in i){let U=i[D];if(U[v.id]===void 0)continue;let T=U[v.id];for(let V in T)u(T[V].object),delete T[V];delete U[v.id]}}function E(){y(),s=!0,a!==r&&(a=r,c(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function X1(n,e,t){let i;function r(c){i=c}function a(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)s(c[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g]*h[g];t.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Y1(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(L){return!(L!==Xn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let E=L===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ii&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ri&&!E)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:_,vertexTextures:M,maxSamples:C}}function K1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Sn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||x===null||x.length===0||a&&!m)a?u(null):c();else{let b=a?0:i,A=b*4,_=d.clippingState||null;l.value=_,_=u(x,h,A,p);for(let M=0;M!==A;++M)_[M]=t[M];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=p+g*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,_=p;A!==g;++A,_+=4)s.copy(f[A]).applyMatrix4(b,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function $1(n){let e=new WeakMap;function t(s,o){return o===ul?s.mapping=Dr:o===dl&&(s.mapping=Ur),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===ul||o===dl)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Vo(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var Ca=4,Yp=[.125,.215,.35,.446,.526,.582],zr=20,Yf=new _s,Kp=new Be,Kf=null,$f=0,Zf=0,Jf=!1,Or=(1+Math.sqrt(5))/2,Ea=1/Or,$p=[new $(-Or,Ea,0),new $(Or,Ea,0),new $(-Ea,0,Or),new $(Ea,0,Or),new $(0,Or,-Ea),new $(0,Or,Ea),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Z1=new $,Ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=Z1}=a;Kf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kf,$f,Zf),this._renderer.xr.enabled=Jf,e.scissorTest=!1,Jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:rr,format:Xn,colorSpace:Er,depthBuffer:!1},r=Zp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(a)),this._blurMaterial=j1(a,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Yf)}_sceneToCubeUV(e,t,i,r,a){let l=new Ht(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Kp),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let g=new fn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new it(new wn,g),d=!1,b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,d=!0):(g.color.copy(Kp),d=!0);for(let A=0;A<6;A++){let _=A%3;_===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[A],a.y,a.z)):_===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[A]));let M=this._cubeSize;Jl(r,_*M,A>2?M:0,M,M),f.setRenderTarget(r),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Dr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new it(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;Jl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Yf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=$p[(r-a-1)%$p.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new it(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*zr-1),g=a/x,m=isFinite(a)?1+Math.floor(u*g):zr;m>zr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zr}`);let d=[],b=0;for(let L=0;L<zr;++L){let E=L/g,y=Math.exp(-E*E/2);d.push(y),L===0?b+=y:L<m&&(b+=2*y)}for(let L=0;L<d.length;L++)d[L]=d[L]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=x,h.mipInt.value=A-i;let _=this._sizeLods[r],M=3*_*(r>A-Ca?r-A+Ca:0),C=4*(this._cubeSize-_);Jl(t,M,C,3*_,2*_),l.setRenderTarget(t),l.render(f,Yf)}};function J1(n){let e=[],t=[],i=[],r=n,a=n-Ca+1+Yp.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let l=1/o;s>n-Ca?l=Yp[s-n+Ca-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,g=3,m=2,d=1,b=new Float32Array(g*x*p),A=new Float32Array(m*x*p),_=new Float32Array(d*x*p);for(let C=0;C<p;C++){let L=C%3*2/3-1,E=C>2?0:-1,y=[L,E,0,L+2/3,E,0,L+2/3,E+1,0,L,E,0,L+2/3,E+1,0,L,E+1,0];b.set(y,g*x*C),A.set(h,m*x*C);let v=[C,C,C,C,C,C];_.set(v,d*x*C)}let M=new Vt;M.setAttribute("position",new ln(b,g)),M.setAttribute("uv",new ln(A,m)),M.setAttribute("faceIndex",new ln(_,d)),e.push(M),r>Ca&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zp(n,e,t){let i=new qn(n,e,t);return i.texture.mapping=bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function j1(n,e,t){let i=new Float32Array(zr),r=new $(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Jp(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function jp(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function Q1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ul||l===dl,u=l===Dr||l===Ur;if(c||u){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ql(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Ql(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function ey(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&pa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ty(n,e,t,i){let r={},a=new WeakMap;function s(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",s),delete r[h.id];let p=a.get(h);p&&(e.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,x=f.attributes.position,g=0;if(p!==null){let b=p.array;g=p.version;for(let A=0,_=b.length;A<_;A+=3){let M=b[A+0],C=b[A+1],L=b[A+2];h.push(M,C,C,L,L,M)}}else if(x!==void 0){let b=x.array;g=x.version;for(let A=0,_=b.length/3-1;A<_;A+=3){let M=A+0,C=A+1,L=A+2;h.push(M,C,C,L,L,M)}}else return;let m=new(Vf(h)?os:ss)(h,1);m.version=g;let d=a.get(f);d&&e.remove(d),a.set(f,m)}function u(f){let h=a.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ny(n,e,t){let i;function r(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function l(h,p){n.drawElements(i,p,a,h*s),t.update(p,i,1)}function c(h,p,x){x!==0&&(n.drawElementsInstanced(i,p,a,h*s,x),t.update(p,i,x))}function u(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,i,1)}function f(h,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/s,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,g,0,x);let d=0;for(let b=0;b<x;b++)d+=p[b]*g[b];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function iy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ry(n,e,t){let i=new WeakMap,r=new vt;function a(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let y=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),g===!0&&(A=3);let _=o.attributes.position.count*A,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*M*4*f),L=new as(C,_,M,f);L.type=ri,L.needsUpdate=!0;let E=A*4;for(let v=0;v<f;v++){let D=m[v],U=d[v],T=b[v],V=_*M*4*v;for(let K=0;K<D.count;K++){let G=K*E;p===!0&&(r.fromBufferAttribute(D,K),C[V+G+0]=r.x,C[V+G+1]=r.y,C[V+G+2]=r.z,C[V+G+3]=0),x===!0&&(r.fromBufferAttribute(U,K),C[V+G+4]=r.x,C[V+G+5]=r.y,C[V+G+6]=r.z,C[V+G+7]=0),g===!0&&(r.fromBufferAttribute(T,K),C[V+G+8]=r.x,C[V+G+9]=r.y,C[V+G+10]=r.z,C[V+G+11]=T.itemSize===4?r.w:1)}}h={count:f,texture:L,size:new Je(_,M)},i.set(o,h),o.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function ay(n,e,t,i){let r=new WeakMap;function a(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function s(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}var gm=new cn,Qp=new ds(1,1),ym=new as,vm=new zo,_m=new cs,em=[],tm=[],nm=new Float32Array(16),im=new Float32Array(9),rm=new Float32Array(4);function Pa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=em[r];if(a===void 0&&(a=new Float32Array(r),em[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=tm[e];t===void 0&&(t=new Int32Array(e),tm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;rm.set(i),n.uniformMatrix2fv(this.addr,!1,rm),Zt(t,i)}}function uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),Zt(t,i)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),Zt(t,i)}}function hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function My(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Of,a=Qp):a=gm,t.setTexture2D(e||a,r)}function Sy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vm,r)}function by(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_m,r)}function wy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ym,r)}function Ty(n){switch(n){case 5126:return sy;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return fy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return hy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return xy;case 5125:return gy;case 36294:return yy;case 36295:return vy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return wy}}function Ay(n,e){n.uniform1fv(this.addr,e)}function Ey(n,e){let t=Pa(e,this.size,2);n.uniform2fv(this.addr,t)}function Cy(n,e){let t=Pa(e,this.size,3);n.uniform3fv(this.addr,t)}function Ry(n,e){let t=Pa(e,this.size,4);n.uniform4fv(this.addr,t)}function ky(n,e){let t=Pa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Py(n,e){let t=Pa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ly(n,e){let t=Pa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Iy(n,e){n.uniform1iv(this.addr,e)}function Dy(n,e){n.uniform2iv(this.addr,e)}function Uy(n,e){n.uniform3iv(this.addr,e)}function Fy(n,e){n.uniform4iv(this.addr,e)}function By(n,e){n.uniform1uiv(this.addr,e)}function Ny(n,e){n.uniform2uiv(this.addr,e)}function Oy(n,e){n.uniform3uiv(this.addr,e)}function zy(n,e){n.uniform4uiv(this.addr,e)}function Hy(n,e,t){let i=this.cache,r=e.length,a=ec(t,r);$t(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||gm,a[s])}function Vy(n,e,t){let i=this.cache,r=e.length,a=ec(t,r);$t(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||vm,a[s])}function Gy(n,e,t){let i=this.cache,r=e.length,a=ec(t,r);$t(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||_m,a[s])}function Wy(n,e,t){let i=this.cache,r=e.length,a=ec(t,r);$t(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||ym,a[s])}function qy(n){switch(n){case 5126:return Ay;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return ky;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Iy;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return Ny;case 36295:return Oy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}var Qf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ty(t.type)}},eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qy(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},jf=/(\w+)(\])?(\[|\.)?/g;function am(n,e){n.seq.push(e),n.map[e.id]=e}function Xy(n,e,t){let i=n.name,r=i.length;for(jf.lastIndex=0;;){let a=jf.exec(i),s=jf.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){am(t,c===void 0?new Qf(o,n,e):new eu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new tu(o),am(t,f)),t=f}}}var Ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);Xy(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function sm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yy=37297,Ky=0;function $y(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var om=new je;function Zy(n){ht._getMatrix(om,ht.workingColorSpace,n);let e=`mat3( ${om.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case is:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+$y(n.getShaderSource(e),o)}else return a}function Jy(n,e){let t=Zy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jy(n,e){let t;switch(e){case Tp:t="Linear";break;case Ap:t="Reinhard";break;case Ep:t="Cineon";break;case Cp:t="ACESFilmic";break;case kp:t="AgX";break;case Pp:t="Neutral";break;case Rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new $;function Qy(){ht.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function tv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Ps(n){return n!==""}function cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(iv,av)}var rv=new Map;function av(n,e){let t=et[e];if(t===void 0){let i=rv.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nu(t)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(n){return n.replace(sv,ov)}function ov(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function dm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function lv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===il?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function cv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Dr:case Ur:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ur&&(e="ENVMAP_MODE_REFRACTION"),e}function uv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ss:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case wp:e="ENVMAP_BLENDING_ADD";break}return e}function dv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function hv(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=lv(t),c=cv(t),u=fv(t),f=uv(t),h=dv(t),p=ev(t),x=tv(a),g=r.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),d.length>0&&(d+=`
`)):(m=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),d=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?et.tonemapping_pars_fragment:"",t.toneMapping!==Di?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),s=nu(s),s=cm(s,t),s=fm(s,t),o=nu(o),o=cm(o,t),o=fm(o,t),s=um(s),o=um(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=b+m+s,_=b+d+o,M=sm(r,r.VERTEX_SHADER,A),C=sm(r,r.FRAGMENT_SHADER,_);r.attachShader(g,M),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function L(D){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(g)||"",T=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(C)||"",K=U.trim(),G=T.trim(),ie=V.trim(),j=!0,de=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,C);else{let me=lm(r,M,"vertex"),Se=lm(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+me+`
`+Se)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(G===""||ie==="")&&(de=!1);de&&(D.diagnostics={runnable:j,programLog:K,vertexShader:{log:G,prefix:m},fragmentShader:{log:ie,prefix:d}})}r.deleteShader(M),r.deleteShader(C),E=new Ra(r,g),y=nv(r,g)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,Yy)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ky++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}var pv=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ru(e),t.set(e,i)),i}},ru=class{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}};function mv(n,e,t,i,r,a,s){let o=new ga,l=new iu,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,D,U,T){let V=U.fog,K=T.geometry,G=y.isMeshStandardMaterial?U.environment:null,ie=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),j=ie&&ie.mapping===bs?ie.image.height:null,de=x[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=me!==void 0?me.length:0,ke=0;K.morphAttributes.position!==void 0&&(ke=1),K.morphAttributes.normal!==void 0&&(ke=2),K.morphAttributes.color!==void 0&&(ke=3);let He,Ze,Fe,ne;if(de){let Ye=ui[de];He=Ye.vertexShader,Ze=Ye.fragmentShader}else He=y.vertexShader,Ze=y.fragmentShader,l.update(y),Fe=l.getVertexShaderID(y),ne=l.getFragmentShaderID(y);let q=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),ee=T.isInstancedMesh===!0,te=T.isBatchedMesh===!0,xe=!!y.map,Ue=!!y.matcap,z=!!ie,Ne=!!y.aoMap,Ae=!!y.lightMap,Re=!!y.bumpMap,Ce=!!y.normalMap,$e=!!y.displacementMap,Pe=!!y.emissiveMap,Xe=!!y.metalnessMap,rt=!!y.roughnessMap,gt=y.anisotropy>0,B=y.clearcoat>0,w=y.dispersion>0,Q=y.iridescence>0,le=y.sheen>0,pe=y.transmission>0,se=gt&&!!y.anisotropyMap,Ie=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,F=B&&!!y.clearcoatRoughnessMap,W=Q&&!!y.iridescenceMap,k=Q&&!!y.iridescenceThicknessMap,P=le&&!!y.sheenColorMap,N=le&&!!y.sheenRoughnessMap,O=!!y.specularMap,Y=!!y.specularColorMap,ge=!!y.specularIntensityMap,H=pe&&!!y.transmissionMap,ce=pe&&!!y.thicknessMap,ue=!!y.gradientMap,ye=!!y.alphaMap,fe=y.alphaTest>0,oe=!!y.alphaHash,Te=!!y.extensions,Ve=Di;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let ot={shaderID:de,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:Ze,defines:y.defines,customVertexShaderID:Fe,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:te,batchingColor:te&&T._colorsTexture!==null,instancing:ee,instancingColor:ee&&T.instanceColor!==null,instancingMorph:ee&&T.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Er,alphaToCoverage:!!y.alphaToCoverage,map:xe,matcap:Ue,envMap:z,envMapMode:z&&ie.mapping,envMapCubeUVHeight:j,aoMap:Ne,lightMap:Ae,bumpMap:Re,normalMap:Ce,displacementMap:h&&$e,emissiveMap:Pe,normalMapObjectSpace:Ce&&y.normalMapType===Up,normalMapTangentSpace:Ce&&y.normalMapType===Rs,metalnessMap:Xe,roughnessMap:rt,anisotropy:gt,anisotropyMap:se,clearcoat:B,clearcoatMap:Ie,clearcoatNormalMap:S,clearcoatRoughnessMap:F,dispersion:w,iridescence:Q,iridescenceMap:W,iridescenceThicknessMap:k,sheen:le,sheenColorMap:P,sheenRoughnessMap:N,specularMap:O,specularColorMap:Y,specularIntensityMap:ge,transmission:pe,transmissionMap:H,thicknessMap:ce,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Tr&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:fe,alphaHash:oe,combine:y.combine,mapUv:xe&&g(y.map.channel),aoMapUv:Ne&&g(y.aoMap.channel),lightMapUv:Ae&&g(y.lightMap.channel),bumpMapUv:Re&&g(y.bumpMap.channel),normalMapUv:Ce&&g(y.normalMap.channel),displacementMapUv:$e&&g(y.displacementMap.channel),emissiveMapUv:Pe&&g(y.emissiveMap.channel),metalnessMapUv:Xe&&g(y.metalnessMap.channel),roughnessMapUv:rt&&g(y.roughnessMap.channel),anisotropyMapUv:se&&g(y.anisotropyMap.channel),clearcoatMapUv:Ie&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:k&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:P&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:N&&g(y.sheenRoughnessMap.channel),specularMapUv:O&&g(y.specularMap.channel),specularColorMapUv:Y&&g(y.specularColorMap.channel),specularIntensityMapUv:ge&&g(y.specularIntensityMap.channel),transmissionMapUv:H&&g(y.transmissionMap.channel),thicknessMapUv:ce&&g(y.thicknessMap.channel),alphaMapUv:ye&&g(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ce||gt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!K.attributes.uv&&(xe||ye),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:X,skinning:T.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ke,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:xe&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:Pe&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function d(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)v.push(D),v.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(b(v,y),A(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function b(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function A(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let v=x[y.type],D;if(v){let U=ui[v];D=$l.clone(U.uniforms)}else D=y.uniforms;return D}function M(y,v){let D;for(let U=0,T=u.length;U<T;U++){let V=u[U];if(V.cacheKey===v){D=V,++D.usedTimes;break}}return D===void 0&&(D=new hv(n,v,y,a),u.push(D)),D}function C(y){if(--y.usedTimes===0){let v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),y.destroy()}}function L(y){l.remove(y)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:M,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:E}}function xv(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function gv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pm(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f,h,p,x,g,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=g,d.group=m),e++,d}function o(f,h,p,x,g,m){let d=s(f,h,p,x,g,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(f,h,p,x,g,m){let d=s(f,h,p,x,g,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||gv),i.length>1&&i.sort(h||hm),r.length>1&&r.sort(h||hm)}function u(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:c}}function yv(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new pm,n.set(i,[s])):r>=a.length?(s=new pm,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function vv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Be};break;case"SpotLight":t={position:new $,direction:new $,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function _v(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mv=0;function Sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bv(n){let e=new vv,t=_v(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,a=new st,s=new st;function o(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,b=0,A=0,_=0,M=0,C=0,L=0;c.sort(Sv);for(let y=0,v=c.length;y<v;y++){let D=c[y],U=D.color,T=D.intensity,V=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*T,f+=U.g*T,h+=U.b*T;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],T);L++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,j=t.get(D);j.shadowIntensity=ie.intensity,j.shadowBias=ie.bias,j.shadowNormalBias=ie.normalBias,j.shadowRadius=ie.radius,j.shadowMapSize=ie.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=D.shadow.matrix,b++}i.directional[p]=G,p++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(U).multiplyScalar(T),G.distance=V,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[g]=G;let ie=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,ie.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[g]=ie.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=ie.intensity,j.shadowBias=ie.bias,j.shadowNormalBias=ie.normalBias,j.shadowRadius=ie.radius,j.shadowMapSize=ie.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=K,_++}g++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(U).multiplyScalar(T),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=G,m++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let ie=D.shadow,j=t.get(D);j.shadowIntensity=ie.intensity,j.shadowBias=ie.bias,j.shadowNormalBias=ie.normalBias,j.shadowRadius=ie.radius,j.shadowMapSize=ie.mapSize,j.shadowCameraNear=ie.camera.near,j.shadowCameraFar=ie.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=K,i.pointShadowMatrix[x]=D.shadow.matrix,A++}i.point[x]=G,x++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(T),G.groundColor.copy(D.groundColor).multiplyScalar(T),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let E=i.hash;(E.directionalLength!==p||E.pointLength!==x||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==b||E.numPointShadows!==A||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=_+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,E.directionalLength=p,E.pointLength=x,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=b,E.numPointShadows=A,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=L,i.version=Mv++)}function l(c,u){let f=0,h=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let A=c[d];if(A.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(A.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),s.identity(),a.copy(A.matrixWorld),a.premultiply(m),s.extractRotation(a),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),x++}else if(A.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),h++}else if(A.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function mm(n){let e=new bv(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function wv(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new mm(n),e.set(r,[o])):a>=s.length?(o=new mm(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Ev(n,e,t){let i=new va,r=new Je,a=new Je,s=new vt,o=new Wo({depthPacking:Dp}),l=new qo,c={},u=t.maxTextureSize,f={[Ei]:Kt,[Kt]:Ei,[un]:un},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new it(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let d=this.type;this.render=function(C,L,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=n.getRenderTarget(),v=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let T=d!==fi&&this.type===fi,V=d===fi&&this.type!==fi;for(let K=0,G=C.length;K<G;K++){let ie=C[K],j=ie.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let de=j.getFrameExtents();if(r.multiply(de),a.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/de.x),r.x=a.x*de.x,j.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/de.y),r.y=a.y*de.y,j.mapSize.y=a.y)),j.map===null||T===!0||V===!0){let Se=this.type!==fi?{minFilter:bn,magFilter:bn}:{};j.map!==null&&j.map.dispose(),j.map=new qn(r.x,r.y,Se),j.map.texture.name=ie.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let me=j.getViewportCount();for(let Se=0;Se<me;Se++){let ke=j.getViewport(Se);s.set(a.x*ke.x,a.y*ke.y,a.x*ke.z,a.y*ke.w),U.viewport(s),j.updateMatrices(ie,Se),i=j.getFrustum(),_(L,E,j.camera,ie,this.type)}j.isPointLightShadow!==!0&&this.type===fi&&b(j,E),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,v,D)};function b(C,L){let E=e.update(g);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qn(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(L,null,E,h,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(L,null,E,p,g,null)}function A(C,L,E,y){let v=null,D=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)v=D;else if(v=E.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let U=v.uuid,T=L.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let K=V[T];K===void 0&&(K=v.clone(),V[T]=K,L.addEventListener("dispose",M)),v=K}if(v.visible=L.visible,v.wireframe=L.wireframe,y===fi?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:f[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=n.properties.get(v);U.light=E}return v}function _(C,L,E,y,v){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===fi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let T=e.update(C),V=C.material;if(Array.isArray(V)){let K=T.groups;for(let G=0,ie=K.length;G<ie;G++){let j=K[G],de=V[j.materialIndex];if(de&&de.visible){let me=A(C,de,y,v);C.onBeforeShadow(n,C,L,E,T,me,j),n.renderBufferDirect(E,null,T,me,C,j),C.onAfterShadow(n,C,L,E,T,me,j)}}}else if(V.visible){let K=A(C,V,y,v);C.onBeforeShadow(n,C,L,E,T,K,null),n.renderBufferDirect(E,null,T,K,C,null),C.onAfterShadow(n,C,L,E,T,K,null)}}let U=C.children;for(let T=0,V=U.length;T<V;T++)_(U[T],L,E,y,v)}function M(C){C.target.removeEventListener("dispose",M);for(let E in c){let y=c[E],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var Cv={[rl]:al,[sl]:cl,[ol]:fl,[Ar]:ll,[al]:rl,[cl]:sl,[fl]:ol,[ll]:Ar};function Rv(n,e){function t(){let H=!1,ce=new vt,ue=null,ye=new vt(0,0,0,0);return{setMask:function(fe){ue!==fe&&!H&&(n.colorMask(fe,fe,fe,fe),ue=fe)},setLocked:function(fe){H=fe},setClear:function(fe,oe,Te,Ve,ot){ot===!0&&(fe*=Ve,oe*=Ve,Te*=Ve),ce.set(fe,oe,Te,Ve),ye.equals(ce)===!1&&(n.clearColor(fe,oe,Te,Ve),ye.copy(ce))},reset:function(){H=!1,ue=null,ye.set(-1,0,0,0)}}}function i(){let H=!1,ce=!1,ue=null,ye=null,fe=null;return{setReversed:function(oe){if(ce!==oe){let Te=e.get("EXT_clip_control");oe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ce=oe;let Ve=fe;fe=null,this.setClear(Ve)}},getReversed:function(){return ce},setTest:function(oe){oe?q(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(oe){ue!==oe&&!H&&(n.depthMask(oe),ue=oe)},setFunc:function(oe){if(ce&&(oe=Cv[oe]),ye!==oe){switch(oe){case rl:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case ol:n.depthFunc(n.EQUAL);break;case ll:n.depthFunc(n.GEQUAL);break;case cl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=oe}},setLocked:function(oe){H=oe},setClear:function(oe){fe!==oe&&(ce&&(oe=1-oe),n.clearDepth(oe),fe=oe)},reset:function(){H=!1,ue=null,ye=null,fe=null,ce=!1}}}function r(){let H=!1,ce=null,ue=null,ye=null,fe=null,oe=null,Te=null,Ve=null,ot=null;return{setTest:function(Ye){H||(Ye?q(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!H&&(n.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,Et,Qt){(ue!==Ye||ye!==Et||fe!==Qt)&&(n.stencilFunc(Ye,Et,Qt),ue=Ye,ye=Et,fe=Qt)},setOp:function(Ye,Et,Qt){(oe!==Ye||Te!==Et||Ve!==Qt)&&(n.stencilOp(Ye,Et,Qt),oe=Ye,Te=Et,Ve=Qt)},setLocked:function(Ye){H=Ye},setClear:function(Ye){ot!==Ye&&(n.clearStencil(Ye),ot=Ye)},reset:function(){H=!1,ce=null,ue=null,ye=null,fe=null,oe=null,Te=null,Ve=null,ot=null}}}let a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,b=null,A=null,_=null,M=null,C=null,L=new Be(0,0,0),E=0,y=!1,v=null,D=null,U=null,T=null,V=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=ie>=1):j.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=ie>=2);let de=null,me={},Se=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),He=new vt().fromArray(Se),Ze=new vt().fromArray(ke);function Fe(H,ce,ue,ye){let fe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(H,oe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<ue;Te++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ce+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return oe}let ne={};ne[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),q(n.DEPTH_TEST),s.setFunc(Ar),Re(!1),Ce(Af),q(n.CULL_FACE),Ne(Ii);function q(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function X(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ee(H,ce){return f[H]!==ce?(n.bindFramebuffer(H,ce),f[H]=ce,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function te(H,ce){let ue=p,ye=!1;if(H){ue=h.get(ce),ue===void 0&&(ue=[],h.set(ce,ue));let fe=H.textures;if(ue.length!==fe.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Te=fe.length;oe<Te;oe++)ue[oe]=n.COLOR_ATTACHMENT0+oe;ue.length=fe.length,ye=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ue)}function xe(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let Ue={[Ji]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[op]:n.FUNC_REVERSE_SUBTRACT};Ue[lp]=n.MIN,Ue[cp]=n.MAX;let z={[fp]:n.ZERO,[up]:n.ONE,[dp]:n.SRC_COLOR,[Io]:n.SRC_ALPHA,[yp]:n.SRC_ALPHA_SATURATE,[xp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[Do]:n.ONE_MINUS_SRC_ALPHA,[gp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[_p]:n.ONE_MINUS_CONSTANT_COLOR,[Mp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(H,ce,ue,ye,fe,oe,Te,Ve,ot,Ye){if(H===Ii){g===!0&&(X(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),H!==ap){if(H!==m||Ye!==y){if((d!==Ji||_!==Ji)&&(n.blendEquation(n.FUNC_ADD),d=Ji,_=Ji),Ye)switch(H){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cf:n.blendFunc(n.ONE,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,A=null,M=null,C=null,L.set(0,0,0),E=0,m=H,y=Ye}return}fe=fe||ce,oe=oe||ue,Te=Te||ye,(ce!==d||fe!==_)&&(n.blendEquationSeparate(Ue[ce],Ue[fe]),d=ce,_=fe),(ue!==b||ye!==A||oe!==M||Te!==C)&&(n.blendFuncSeparate(z[ue],z[ye],z[oe],z[Te]),b=ue,A=ye,M=oe,C=Te),(Ve.equals(L)===!1||ot!==E)&&(n.blendColor(Ve.r,Ve.g,Ve.b,ot),L.copy(Ve),E=ot),m=H,y=!1}function Ae(H,ce){H.side===un?X(n.CULL_FACE):q(n.CULL_FACE);let ue=H.side===Kt;ce&&(ue=!ue),Re(ue),H.blending===Tr&&H.transparent===!1?Ne(Ii):Ne(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),a.setMask(H.colorWrite);let ye=H.stencilWrite;o.setTest(ye),ye&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Pe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(H){v!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),v=H)}function Ce(H){H!==ip?(q(n.CULL_FACE),H!==D&&(H===Af?n.cullFace(n.BACK):H===rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),D=H}function $e(H){H!==U&&(G&&n.lineWidth(H),U=H)}function Pe(H,ce,ue){H?(q(n.POLYGON_OFFSET_FILL),(T!==ce||V!==ue)&&(n.polygonOffset(ce,ue),T=ce,V=ue)):X(n.POLYGON_OFFSET_FILL)}function Xe(H){H?q(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function rt(H){H===void 0&&(H=n.TEXTURE0+K-1),de!==H&&(n.activeTexture(H),de=H)}function gt(H,ce,ue){ue===void 0&&(de===null?ue=n.TEXTURE0+K-1:ue=de);let ye=me[ue];ye===void 0&&(ye={type:void 0,texture:void 0},me[ue]=ye),(ye.type!==H||ye.texture!==ce)&&(de!==ue&&(n.activeTexture(ue),de=ue),n.bindTexture(H,ce||ne[H]),ye.type=H,ye.texture=ce)}function B(){let H=me[de];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function S(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function F(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function P(H){He.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),He.copy(H))}function N(H){Ze.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Ze.copy(H))}function O(H,ce){let ue=c.get(ce);ue===void 0&&(ue=new WeakMap,c.set(ce,ue));let ye=ue.get(H);ye===void 0&&(ye=n.getUniformBlockIndex(ce,H.name),ue.set(H,ye))}function Y(H,ce){let ye=c.get(ce).get(H);l.get(ce)!==ye&&(n.uniformBlockBinding(ce,ye,H.__bindingPointIndex),l.set(ce,ye))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,me={},f={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,b=null,A=null,_=null,M=null,C=null,L=new Be(0,0,0),E=0,y=!1,v=null,D=null,U=null,T=null,V=null,He.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:q,disable:X,bindFramebuffer:ee,drawBuffers:te,useProgram:xe,setBlending:Ne,setMaterial:Ae,setFlipSided:Re,setCullFace:Ce,setLineWidth:$e,setPolygonOffset:Pe,setScissorTest:Xe,activeTexture:rt,bindTexture:gt,unbindTexture:B,compressedTexImage2D:w,compressedTexImage3D:Q,texImage2D:W,texImage3D:k,updateUBOMapping:O,uniformBlockBinding:Y,texStorage2D:S,texStorage3D:F,texSubImage2D:le,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Ie,scissor:P,viewport:N,reset:ge}}function kv(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,w){return p?new OffscreenCanvas(B,w):ha("canvas")}function g(B,w,Q){let le=1,pe=gt(B);if((pe.width>Q||pe.height>Q)&&(le=Q/Math.max(pe.width,pe.height)),le<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let se=Math.floor(le*pe.width),Ie=Math.floor(le*pe.height);f===void 0&&(f=x(se,Ie));let S=w?x(se,Ie):f;return S.width=se,S.height=Ie,S.getContext("2d").drawImage(B,0,0,se,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+Ie+")."),S}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),B;return B}function m(B){return B.generateMipmaps}function d(B){n.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(B,w,Q,le,pe=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let se=w;if(w===n.RED&&(Q===n.FLOAT&&(se=n.R32F),Q===n.HALF_FLOAT&&(se=n.R16F),Q===n.UNSIGNED_BYTE&&(se=n.R8)),w===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(se=n.R8UI),Q===n.UNSIGNED_SHORT&&(se=n.R16UI),Q===n.UNSIGNED_INT&&(se=n.R32UI),Q===n.BYTE&&(se=n.R8I),Q===n.SHORT&&(se=n.R16I),Q===n.INT&&(se=n.R32I)),w===n.RG&&(Q===n.FLOAT&&(se=n.RG32F),Q===n.HALF_FLOAT&&(se=n.RG16F),Q===n.UNSIGNED_BYTE&&(se=n.RG8)),w===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(se=n.RG8UI),Q===n.UNSIGNED_SHORT&&(se=n.RG16UI),Q===n.UNSIGNED_INT&&(se=n.RG32UI),Q===n.BYTE&&(se=n.RG8I),Q===n.SHORT&&(se=n.RG16I),Q===n.INT&&(se=n.RG32I)),w===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Q===n.UNSIGNED_INT&&(se=n.RGB32UI),Q===n.BYTE&&(se=n.RGB8I),Q===n.SHORT&&(se=n.RGB16I),Q===n.INT&&(se=n.RGB32I)),w===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Q===n.UNSIGNED_INT&&(se=n.RGBA32UI),Q===n.BYTE&&(se=n.RGBA8I),Q===n.SHORT&&(se=n.RGBA16I),Q===n.INT&&(se=n.RGBA32I)),w===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),w===n.RGBA){let Ie=pe?is:ht.getTransfer(le);Q===n.FLOAT&&(se=n.RGBA32F),Q===n.HALF_FLOAT&&(se=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(se=Ie===St?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(B,w){let Q;return B?w===null||w===ir||w===Ta?Q=n.DEPTH24_STENCIL8:w===ri?Q=n.DEPTH32F_STENCIL8:w===wa&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ir||w===Ta?Q=n.DEPTH_COMPONENT24:w===ri?Q=n.DEPTH_COMPONENT32F:w===wa&&(Q=n.DEPTH_COMPONENT16),Q}function M(B,w){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==bn&&B.minFilter!==ei?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function C(B){let w=B.target;w.removeEventListener("dispose",C),E(w),w.isVideoTexture&&u.delete(w)}function L(B){let w=B.target;w.removeEventListener("dispose",L),v(w)}function E(B){let w=i.get(B);if(w.__webglInit===void 0)return;let Q=B.source,le=h.get(Q);if(le){let pe=le[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&y(B),Object.keys(le).length===0&&h.delete(Q)}i.remove(B)}function y(B){let w=i.get(B);n.deleteTexture(w.__webglTexture);let Q=B.source,le=h.get(Q);delete le[w.__cacheKey],s.memory.textures--}function v(B){let w=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let pe=0;pe<w.__webglFramebuffer[le].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[le][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)n.deleteFramebuffer(w.__webglFramebuffer[le]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=B.textures;for(let le=0,pe=Q.length;le<pe;le++){let se=i.get(Q[le]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),s.memory.textures--),i.remove(Q[le])}i.remove(B)}let D=0;function U(){D=0}function T(){let B=D;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),D+=1,B}function V(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function K(B,w){let Q=i.get(B);if(B.isVideoTexture&&Xe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Q.__version!==B.version){let le=B.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(Q,B,w);return}}else B.isExternalTexture&&(Q.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+w)}function G(B,w){let Q=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){ne(Q,B,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+w)}function ie(B,w){let Q=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){ne(Q,B,w);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+w)}function j(B,w){let Q=i.get(B);if(B.version>0&&Q.__version!==B.version){q(Q,B,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+w)}let de={[ua]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},me={[bn]:n.NEAREST,[Lp]:n.NEAREST_MIPMAP_NEAREST,[ws]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},Se={[Fp]:n.NEVER,[Vp]:n.ALWAYS,[Bp]:n.LESS,[Of]:n.LEQUAL,[Np]:n.EQUAL,[Hp]:n.GEQUAL,[Op]:n.GREATER,[zp]:n.NOTEQUAL};function ke(B,w){if(w.type===ri&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ei||w.magFilter===hl||w.magFilter===ws||w.magFilter===nr||w.minFilter===ei||w.minFilter===hl||w.minFilter===ws||w.minFilter===nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,de[w.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,de[w.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,de[w.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,me[w.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,me[w.minFilter]),w.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==ws&&w.minFilter!==nr||w.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function He(B,w){let Q=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",C));let le=w.source,pe=h.get(le);pe===void 0&&(pe={},h.set(le,pe));let se=V(w);if(se!==B.__cacheKey){pe[se]===void 0&&(pe[se]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Q=!0),pe[se].usedTimes++;let Ie=pe[B.__cacheKey];Ie!==void 0&&(pe[B.__cacheKey].usedTimes--,Ie.usedTimes===0&&y(w)),B.__cacheKey=se,B.__webglTexture=pe[se].texture}return Q}function Ze(B,w,Q){return Math.floor(Math.floor(B/Q)/w)}function Fe(B,w,Q,le){let se=B.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Q,le,w.data);else{se.sort((k,P)=>k.start-P.start);let Ie=0;for(let k=1;k<se.length;k++){let P=se[Ie],N=se[k],O=P.start+P.count,Y=Ze(N.start,w.width,4),ge=Ze(P.start,w.width,4);N.start<=O+1&&Y===ge&&Ze(N.start+N.count-1,w.width,4)===Y?P.count=Math.max(P.count,N.start+N.count-P.start):(++Ie,se[Ie]=N)}se.length=Ie+1;let S=n.getParameter(n.UNPACK_ROW_LENGTH),F=n.getParameter(n.UNPACK_SKIP_PIXELS),W=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let k=0,P=se.length;k<P;k++){let N=se[k],O=Math.floor(N.start/4),Y=Math.ceil(N.count/4),ge=O%w.width,H=Math.floor(O/w.width),ce=Y,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,ge,H,ce,ue,Q,le,w.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,S),n.pixelStorei(n.UNPACK_SKIP_PIXELS,F),n.pixelStorei(n.UNPACK_SKIP_ROWS,W)}}function ne(B,w,Q){let le=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=n.TEXTURE_3D);let pe=He(B,w),se=w.source;t.bindTexture(le,B.__webglTexture,n.TEXTURE0+Q);let Ie=i.get(se);if(se.version!==Ie.__version||pe===!0){t.activeTexture(n.TEXTURE0+Q);let S=ht.getPrimaries(ht.workingColorSpace),F=w.colorSpace===Ui?null:ht.getPrimaries(w.colorSpace),W=w.colorSpace===Ui||S===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let k=g(w.image,!1,r.maxTextureSize);k=rt(w,k);let P=a.convert(w.format,w.colorSpace),N=a.convert(w.type),O=A(w.internalFormat,P,N,w.colorSpace,w.isVideoTexture);ke(le,w);let Y,ge=w.mipmaps,H=w.isVideoTexture!==!0,ce=Ie.__version===void 0||pe===!0,ue=se.dataReady,ye=M(w,k);if(w.isDepthTexture)O=_(w.format===Aa,w.type),ce&&(H?t.texStorage2D(n.TEXTURE_2D,1,O,k.width,k.height):t.texImage2D(n.TEXTURE_2D,0,O,k.width,k.height,0,P,N,null));else if(w.isDataTexture)if(ge.length>0){H&&ce&&t.texStorage2D(n.TEXTURE_2D,ye,O,ge[0].width,ge[0].height);for(let fe=0,oe=ge.length;fe<oe;fe++)Y=ge[fe],H?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Y.width,Y.height,P,N,Y.data):t.texImage2D(n.TEXTURE_2D,fe,O,Y.width,Y.height,0,P,N,Y.data);w.generateMipmaps=!1}else H?(ce&&t.texStorage2D(n.TEXTURE_2D,ye,O,k.width,k.height),ue&&Fe(w,k,P,N)):t.texImage2D(n.TEXTURE_2D,0,O,k.width,k.height,0,P,N,k.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,O,ge[0].width,ge[0].height,k.depth);for(let fe=0,oe=ge.length;fe<oe;fe++)if(Y=ge[fe],w.format!==Xn)if(P!==null)if(H){if(ue)if(w.layerUpdates.size>0){let Te=Xf(Y.width,Y.height,w.format,w.type);for(let Ve of w.layerUpdates){let ot=Y.data.subarray(Ve*Te/Y.data.BYTES_PER_ELEMENT,(Ve+1)*Te/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ve,Y.width,Y.height,1,P,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Y.width,Y.height,k.depth,P,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,O,Y.width,Y.height,k.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Y.width,Y.height,k.depth,P,N,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,O,Y.width,Y.height,k.depth,0,P,N,Y.data)}else{H&&ce&&t.texStorage2D(n.TEXTURE_2D,ye,O,ge[0].width,ge[0].height);for(let fe=0,oe=ge.length;fe<oe;fe++)Y=ge[fe],w.format!==Xn?P!==null?H?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Y.width,Y.height,P,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,O,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Y.width,Y.height,P,N,Y.data):t.texImage2D(n.TEXTURE_2D,fe,O,Y.width,Y.height,0,P,N,Y.data)}else if(w.isDataArrayTexture)if(H){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,O,k.width,k.height,k.depth),ue)if(w.layerUpdates.size>0){let fe=Xf(k.width,k.height,w.format,w.type);for(let oe of w.layerUpdates){let Te=k.data.subarray(oe*fe/k.data.BYTES_PER_ELEMENT,(oe+1)*fe/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,k.width,k.height,1,P,N,Te)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,P,N,k.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,k.width,k.height,k.depth,0,P,N,k.data);else if(w.isData3DTexture)H?(ce&&t.texStorage3D(n.TEXTURE_3D,ye,O,k.width,k.height,k.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,P,N,k.data)):t.texImage3D(n.TEXTURE_3D,0,O,k.width,k.height,k.depth,0,P,N,k.data);else if(w.isFramebufferTexture){if(ce)if(H)t.texStorage2D(n.TEXTURE_2D,ye,O,k.width,k.height);else{let fe=k.width,oe=k.height;for(let Te=0;Te<ye;Te++)t.texImage2D(n.TEXTURE_2D,Te,O,fe,oe,0,P,N,null),fe>>=1,oe>>=1}}else if(ge.length>0){if(H&&ce){let fe=gt(ge[0]);t.texStorage2D(n.TEXTURE_2D,ye,O,fe.width,fe.height)}for(let fe=0,oe=ge.length;fe<oe;fe++)Y=ge[fe],H?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,P,N,Y):t.texImage2D(n.TEXTURE_2D,fe,O,P,N,Y);w.generateMipmaps=!1}else if(H){if(ce){let fe=gt(k);t.texStorage2D(n.TEXTURE_2D,ye,O,fe.width,fe.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,P,N,k)}else t.texImage2D(n.TEXTURE_2D,0,O,P,N,k);m(w)&&d(le),Ie.__version=se.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function q(B,w,Q){if(w.image.length!==6)return;let le=He(B,w),pe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+Q);let se=i.get(pe);if(pe.version!==se.__version||le===!0){t.activeTexture(n.TEXTURE0+Q);let Ie=ht.getPrimaries(ht.workingColorSpace),S=w.colorSpace===Ui?null:ht.getPrimaries(w.colorSpace),F=w.colorSpace===Ui||Ie===S?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let W=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,P=[];for(let oe=0;oe<6;oe++)!W&&!k?P[oe]=g(w.image[oe],!0,r.maxCubemapSize):P[oe]=k?w.image[oe].image:w.image[oe],P[oe]=rt(w,P[oe]);let N=P[0],O=a.convert(w.format,w.colorSpace),Y=a.convert(w.type),ge=A(w.internalFormat,O,Y,w.colorSpace),H=w.isVideoTexture!==!0,ce=se.__version===void 0||le===!0,ue=pe.dataReady,ye=M(w,N);ke(n.TEXTURE_CUBE_MAP,w);let fe;if(W){H&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,ge,N.width,N.height);for(let oe=0;oe<6;oe++){fe=P[oe].mipmaps;for(let Te=0;Te<fe.length;Te++){let Ve=fe[Te];w.format!==Xn?O!==null?H?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,0,0,Ve.width,Ve.height,O,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,ge,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,0,0,Ve.width,Ve.height,O,Y,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,ge,Ve.width,Ve.height,0,O,Y,Ve.data)}}}else{if(fe=w.mipmaps,H&&ce){fe.length>0&&ye++;let oe=gt(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,ge,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(k){H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,P[oe].width,P[oe].height,O,Y,P[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ge,P[oe].width,P[oe].height,0,O,Y,P[oe].data);for(let Te=0;Te<fe.length;Te++){let ot=fe[Te].image[oe].image;H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,0,0,ot.width,ot.height,O,Y,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,ge,ot.width,ot.height,0,O,Y,ot.data)}}else{H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,O,Y,P[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ge,O,Y,P[oe]);for(let Te=0;Te<fe.length;Te++){let Ve=fe[Te];H?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,0,0,O,Y,Ve.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,ge,O,Y,Ve.image[oe])}}}m(w)&&d(n.TEXTURE_CUBE_MAP),se.__version=pe.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function X(B,w,Q,le,pe,se){let Ie=a.convert(Q.format,Q.colorSpace),S=a.convert(Q.type),F=A(Q.internalFormat,Ie,S,Q.colorSpace),W=i.get(w),k=i.get(Q);if(k.__renderTarget=w,!W.__hasExternalTextures){let P=Math.max(1,w.width>>se),N=Math.max(1,w.height>>se);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,F,P,N,w.depth,0,Ie,S,null):t.texImage2D(pe,se,F,P,N,0,Ie,S,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),Pe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,pe,k.__webglTexture,0,$e(w)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,pe,k.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(B,w,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,B),w.depthBuffer){let le=w.depthTexture,pe=le&&le.isDepthTexture?le.type:null,se=_(w.stencilBuffer,pe),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=$e(w);Pe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,S,se,w.width,w.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,S,se,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,se,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,B)}else{let le=w.textures;for(let pe=0;pe<le.length;pe++){let se=le[pe],Ie=a.convert(se.format,se.colorSpace),S=a.convert(se.type),F=A(se.internalFormat,Ie,S,se.colorSpace),W=$e(w);Q&&Pe(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,F,w.width,w.height):Pe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,F,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,F,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(B,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(w.depthTexture);le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),K(w.depthTexture,0);let pe=le.__webglTexture,se=$e(w);if(w.depthTexture.format===da)Pe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(w.depthTexture.format===Aa)Pe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function xe(B){let w=i.get(B),Q=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let le=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",pe)};le.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=le}if(B.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let le=B.texture.mipmaps;le&&le.length>0?te(w.__webglFramebuffer[0],B):te(w.__webglFramebuffer,B)}else if(Q){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=n.createRenderbuffer(),ee(w.__webglDepthbuffer[le],B,!1);else{let pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,se)}}else{let le=B.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ee(w.__webglDepthbuffer,B,!1);else{let pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(B,w,Q){let le=i.get(B);w!==void 0&&X(le.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&xe(B)}function z(B){let w=B.texture,Q=i.get(B),le=i.get(w);B.addEventListener("dispose",L);let pe=B.textures,se=B.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=w.version,s.memory.textures++),se){Q.__webglFramebuffer=[];for(let S=0;S<6;S++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[S]=[];for(let F=0;F<w.mipmaps.length;F++)Q.__webglFramebuffer[S][F]=n.createFramebuffer()}else Q.__webglFramebuffer[S]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let S=0;S<w.mipmaps.length;S++)Q.__webglFramebuffer[S]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let S=0,F=pe.length;S<F;S++){let W=i.get(pe[S]);W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture(),s.memory.textures++)}if(B.samples>0&&Pe(B)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let S=0;S<pe.length;S++){let F=pe[S];Q.__webglColorRenderbuffer[S]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[S]);let W=a.convert(F.format,F.colorSpace),k=a.convert(F.type),P=A(F.internalFormat,W,k,F.colorSpace,B.isXRRenderTarget===!0),N=$e(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,N,P,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+S,n.RENDERBUFFER,Q.__webglColorRenderbuffer[S])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(Q.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ke(n.TEXTURE_CUBE_MAP,w);for(let S=0;S<6;S++)if(w.mipmaps&&w.mipmaps.length>0)for(let F=0;F<w.mipmaps.length;F++)X(Q.__webglFramebuffer[S][F],B,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+S,F);else X(Q.__webglFramebuffer[S],B,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0);m(w)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let S=0,F=pe.length;S<F;S++){let W=pe[S],k=i.get(W),P=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(P=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,k.__webglTexture),ke(P,W),X(Q.__webglFramebuffer,B,W,n.COLOR_ATTACHMENT0+S,P,0),m(W)&&d(P)}t.unbindTexture()}else{let S=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(S=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(S,le.__webglTexture),ke(S,w),w.mipmaps&&w.mipmaps.length>0)for(let F=0;F<w.mipmaps.length;F++)X(Q.__webglFramebuffer[F],B,w,n.COLOR_ATTACHMENT0,S,F);else X(Q.__webglFramebuffer,B,w,n.COLOR_ATTACHMENT0,S,0);m(w)&&d(S),t.unbindTexture()}B.depthBuffer&&xe(B)}function Ne(B){let w=B.textures;for(let Q=0,le=w.length;Q<le;Q++){let pe=w[Q];if(m(pe)){let se=b(B),Ie=i.get(pe).__webglTexture;t.bindTexture(se,Ie),d(se),t.unbindTexture()}}}let Ae=[],Re=[];function Ce(B){if(B.samples>0){if(Pe(B)===!1){let w=B.textures,Q=B.width,le=B.height,pe=n.COLOR_BUFFER_BIT,se=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(B),S=w.length>1;if(S)for(let W=0;W<w.length;W++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let F=B.texture.mipmaps;F&&F.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let W=0;W<w.length;W++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),S){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[W]);let k=i.get(w[W]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,Q,le,0,0,Q,le,pe,n.NEAREST),l===!0&&(Ae.length=0,Re.length=0,Ae.push(n.COLOR_ATTACHMENT0+W),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ae.push(se),Re.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),S)for(let W=0;W<w.length;W++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[W]);let k=i.get(w[W]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let w=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function $e(B){return Math.min(r.maxSamples,B.samples)}function Pe(B){let w=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(B){let w=s.render.frame;u.get(B)!==w&&(u.set(B,w),B.update())}function rt(B,w){let Q=B.colorSpace,le=B.format,pe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Q!==Er&&Q!==Ui&&(ht.getTransfer(Q)===St?(le!==Xn||pe!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function gt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=ie,this.setTextureCube=j,this.rebindTextures=Ue,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Pe}function Pv(n,e){function t(i,r=Ui){let a,s=ht.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Df)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lf)return n.BYTE;if(i===If)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===Ff)return n.ALPHA;if(i===Bf)return n.RGB;if(i===Xn)return n.RGBA;if(i===da)return n.DEPTH_COMPONENT;if(i===Aa)return n.DEPTH_STENCIL;if(i===gl)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===Nf)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Ts||i===As||i===Es||i===Cs)if(s===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ts)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===As)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Es)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ts)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===As)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Es)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ml||i===Sl||i===bl||i===wl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ml)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===El)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Tl||i===Al)return s===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===El)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cl||i===Rl||i===kl||i===Pl||i===Ll||i===Il||i===Dl||i===Ul||i===Fl||i===Bl||i===Nl||i===Ol||i===zl||i===Hl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Cl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Gl||i===Wl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Vl)return s===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Xl||i===Yl||i===Kl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ql)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new hs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:Lv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends Ci{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new au,d={},b=t.getContextAttributes(),A=null,_=null,M=[],C=[],L=new Je,E=null,y=new Ht;y.viewport=new vt;let v=new Ht;v.viewport=new vt;let D=[y,v],U=new nl,T=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let q=M[ne];return q===void 0&&(q=new ya,M[ne]=q),q.getTargetRaySpace()},this.getControllerGrip=function(ne){let q=M[ne];return q===void 0&&(q=new ya,M[ne]=q),q.getGripSpace()},this.getHand=function(ne){let q=M[ne];return q===void 0&&(q=new ya,M[ne]=q),q.getHandSpace()};function K(ne){let q=C.indexOf(ne.inputSource);if(q===-1)return;let X=M[q];X!==void 0&&(X.update(ne.inputSource,ne.frame,c||s),X.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ie);for(let ne=0;ne<M.length;ne++){let q=C[ne];q!==null&&(C[ne]=null,M[ne].disconnect(q))}T=null,V=null,m.reset();for(let ne in d)delete d[ne];e.setRenderTarget(A),p=null,h=null,f=null,r=null,_=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ee=null,te=null;b.depth&&(te=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=b.stencil?Aa:da,ee=b.stencil?Ta:ir);let xe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(xe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new qn(h.textureWidth,h.textureHeight,{format:Xn,type:ii,depthTexture:new ds(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let X={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new qn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(ne){for(let q=0;q<ne.removed.length;q++){let X=ne.removed[q],ee=C.indexOf(X);ee>=0&&(C[ee]=null,M[ee].disconnect(X))}for(let q=0;q<ne.added.length;q++){let X=ne.added[q],ee=C.indexOf(X);if(ee===-1){for(let xe=0;xe<M.length;xe++)if(xe>=C.length){C.push(X),ee=xe;break}else if(C[xe]===null){C[xe]=X,ee=xe;break}if(ee===-1)break}let te=M[ee];te&&te.connect(X)}}let j=new $,de=new $;function me(ne,q,X){j.setFromMatrixPosition(q.matrixWorld),de.setFromMatrixPosition(X.matrixWorld);let ee=j.distanceTo(de),te=q.projectionMatrix.elements,xe=X.projectionMatrix.elements,Ue=te[14]/(te[10]-1),z=te[14]/(te[10]+1),Ne=(te[9]+1)/te[5],Ae=(te[9]-1)/te[5],Re=(te[8]-1)/te[0],Ce=(xe[8]+1)/xe[0],$e=Ue*Re,Pe=Ue*Ce,Xe=ee/(-Re+Ce),rt=Xe*-Re;if(q.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(rt),ne.translateZ(Xe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),te[10]===-1)ne.projectionMatrix.copy(q.projectionMatrix),ne.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let gt=Ue+Xe,B=z+Xe,w=$e-rt,Q=Pe+(ee-rt),le=Ne*z/B*gt,pe=Ae*z/B*gt;ne.projectionMatrix.makePerspective(w,Q,le,pe,gt,B),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Se(ne,q){q===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(q.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let q=ne.near,X=ne.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(X=m.depthFar)),U.near=v.near=y.near=q,U.far=v.far=y.far=X,(T!==U.near||V!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),T=U.near,V=U.far),U.layers.mask=ne.layers.mask|6,y.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let ee=ne.parent,te=U.cameras;Se(U,ee);for(let xe=0;xe<te.length;xe++)Se(te[xe],ee);te.length===2?me(U,y,v):U.projectionMatrix.copy(y.projectionMatrix),ke(ne,U,ee)};function ke(ne,q,X){X===null?ne.matrix.copy(q.matrixWorld):(ne.matrix.copy(X.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(q.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(q.projectionMatrix),ne.projectionMatrixInverse.copy(q.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Bo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ne){return d[ne]};let He=null;function Ze(ne,q){if(u=q.getViewerPose(c||s),x=q,u!==null){let X=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ee=!1;X.length!==U.cameras.length&&(U.cameras.length=0,ee=!0);for(let z=0;z<X.length;z++){let Ne=X[z],Ae=null;if(p!==null)Ae=p.getViewport(Ne);else{let Ce=f.getViewSubImage(h,Ne);Ae=Ce.viewport,z===0&&(e.setRenderTargetTextures(_,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(_))}let Re=D[z];Re===void 0&&(Re=new Ht,Re.layers.enable(z),Re.viewport=new vt,D[z]=Re),Re.matrix.fromArray(Ne.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ne.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),z===0&&(U.matrix.copy(Re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ee===!0&&U.cameras.push(Re)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let z=f.getDepthInformation(X[0]);z&&z.isValid&&z.texture&&m.init(z,r.renderState)}if(te&&te.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let z=0;z<X.length;z++){let Ne=X[z].camera;if(Ne){let Ae=d[Ne];Ae||(Ae=new hs,d[Ne]=Ae);let Re=f.getCameraImage(Ne);Ae.sourceTexture=Re}}}}for(let X=0;X<M.length;X++){let ee=C[X],te=M[X];ee!==null&&te!==void 0&&te.update(ee,q,c||s)}He&&He(ne,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let Fe=new xm;Fe.setAnimationLoop(Ze),this.setAnimationLoop=function(ne){He=ne},this.dispose=function(){}}},Nr=new Pn,Dv=new st;function Uv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Gf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,A,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(m,d):d.isMeshToonMaterial?(a(m,d),f(m,d)):d.isMeshPhongMaterial?(a(m,d),u(m,d)):d.isMeshStandardMaterial?(a(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(a(m,d),x(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),g(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,b,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Kt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Kt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),A=b.envMap,_=b.envMapRotation;A&&(m.envMap.value=A,Nr.copy(_),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Nr)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=A*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fv(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){let _=A.program;i.uniformBlockBinding(b,_)}function c(b,A){let _=r[b.id];_===void 0&&(x(b),_=u(b),r[b.id]=_,b.addEventListener("dispose",m));let M=A.program;i.updateUBOMapping(b,M);let C=e.render.frame;a[b.id]!==C&&(h(b),a[b.id]=C)}function u(b){let A=f();b.__bindingPointIndex=A;let _=n.createBuffer(),M=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,_),_}function f(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let A=r[b.id],_=b.uniforms,M=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let C=0,L=_.length;C<L;C++){let E=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,v=E.length;y<v;y++){let D=E[y];if(p(D,C,y,M)===!0){let U=D.__offset,T=Array.isArray(D.value)?D.value:[D.value],V=0;for(let K=0;K<T.length;K++){let G=T[K],ie=g(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,U+V,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,A,_,M){let C=b.value,L=A+"_"+_;if(M[L]===void 0)return typeof C=="number"||typeof C=="boolean"?M[L]=C:M[L]=C.clone(),!0;{let E=M[L];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return M[L]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function x(b){let A=b.uniforms,_=0,M=16;for(let L=0,E=A.length;L<E;L++){let y=Array.isArray(A[L])?A[L]:[A[L]];for(let v=0,D=y.length;v<D;v++){let U=y[v],T=Array.isArray(U.value)?U.value:[U.value];for(let V=0,K=T.length;V<K;V++){let G=T[V],ie=g(G),j=_%M,de=j%ie.boundary,me=j+de;_+=de,me!==0&&M-me<ie.storage&&(_+=M-me),U.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ie.storage}}}let C=_%M;return C>0&&(_+=M-C),b.__size=_,b.__cache={},this}function g(b){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),A}function m(b){let A=b.target;A.removeEventListener("dispose",m);let _=s.indexOf(A.__bindingPointIndex);s.splice(_,1),n.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function d(){for(let b in r)n.deleteBuffer(r[b]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}var ka=class{constructor(e={}){let{canvas:t=Gp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let x=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=zt;let C=0,L=0,E=null,y=-1,v=null,D=new vt,U=new vt,T=null,V=new Be(0),K=0,G=t.width,ie=t.height,j=1,de=null,me=null,Se=new vt(0,0,G,ie),ke=new vt(0,0,G,ie),He=!1,Ze=new va,Fe=!1,ne=!1,q=new st,X=new $,ee=new vt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ue(){return E===null?j:1}let z=i;function Ne(R,Z){return t.getContext(R,Z)}try{let R={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",fe,!1),z===null){let Z="webgl2";if(z=Ne(Z,R),z===null)throw Ne(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ae,Re,Ce,$e,Pe,Xe,rt,gt,B,w,Q,le,pe,se,Ie,S,F,W,k,P,N,O,Y,ge;function H(){Ae=new ey(z),Ae.init(),O=new Pv(z,Ae),Re=new Y1(z,Ae,e,O),Ce=new Rv(z,Ae),Re.reversedDepthBuffer&&h&&Ce.buffers.depth.setReversed(!0),$e=new iy(z),Pe=new xv,Xe=new kv(z,Ae,Ce,Pe,Re,O,$e),rt=new $1(_),gt=new Q1(_),B=new cx(z),Y=new q1(z,B),w=new ty(z,B,$e,Y),Q=new ay(z,w,B,$e),k=new ry(z,Re,Xe),S=new K1(Pe),le=new mv(_,rt,gt,Ae,Re,Y,S),pe=new Uv(_,Pe),se=new yv,Ie=new wv(Ae),W=new W1(_,rt,gt,Ce,Q,p,l),F=new Ev(_,Q,Re),ge=new Fv(z,$e,Re,Ce),P=new X1(z,Ae,$e),N=new ny(z,Ae,$e),$e.programs=le.programs,_.capabilities=Re,_.extensions=Ae,_.properties=Pe,_.renderLists=se,_.shadowMap=F,_.state=Ce,_.info=$e}H();let ce=new su(_,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(G,ie,!1))},this.getSize=function(R){return R.set(G,ie)},this.setSize=function(R,Z,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,ie=Z,t.width=Math.floor(R*j),t.height=Math.floor(Z*j),re===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(G*j,ie*j).floor()},this.setDrawingBufferSize=function(R,Z,re){G=R,ie=Z,j=re,t.width=Math.floor(R*re),t.height=Math.floor(Z*re),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,Z,re,ae){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,Z,re,ae),Ce.viewport(D.copy(Se).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,Z,re,ae){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,Z,re,ae),Ce.scissor(U.copy(ke).multiplyScalar(j).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(R){Ce.setScissorTest(He=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,re=!0){let ae=0;if(R){let J=!1;if(E!==null){let ve=E.texture.format;J=ve===_l||ve===vl||ve===yl}if(J){let ve=E.texture.type,Ee=ve===ii||ve===ir||ve===wa||ve===Ta||ve===ml||ve===xl,De=W.getClearColor(),Le=W.getClearAlpha(),qe=De.r,Ke=De.g,ze=De.b;Ee?(x[0]=qe,x[1]=Ke,x[2]=ze,x[3]=Le,z.clearBufferuiv(z.COLOR,0,x)):(g[0]=qe,g[1]=Ke,g[2]=ze,g[3]=Le,z.clearBufferiv(z.COLOR,0,g))}else ae|=z.COLOR_BUFFER_BIT}Z&&(ae|=z.DEPTH_BUFFER_BIT),re&&(ae|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),W.dispose(),se.dispose(),Ie.dispose(),Pe.dispose(),rt.dispose(),gt.dispose(),Q.dispose(),Y.dispose(),ge.dispose(),le.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Qt),ce.removeEventListener("sessionend",Hn),oi.stop()};function ue(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=$e.autoReset,Z=F.enabled,re=F.autoUpdate,ae=F.needsUpdate,J=F.type;H(),$e.autoReset=R,F.enabled=Z,F.autoUpdate=re,F.needsUpdate=ae,F.type=J}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let Z=R.target;Z.removeEventListener("dispose",oe),Te(Z)}function Te(R){Ve(R),Pe.remove(R)}function Ve(R){let Z=Pe.get(R).programs;Z!==void 0&&(Z.forEach(function(re){le.releaseProgram(re)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,re,ae,J,ve){Z===null&&(Z=te);let Ee=J.isMesh&&J.matrixWorld.determinant()<0,De=v0(R,Z,re,ae,J);Ce.setMaterial(ae,Ee);let Le=re.index,qe=1;if(ae.wireframe===!0){if(Le=w.getWireframeAttribute(re),Le===void 0)return;qe=2}let Ke=re.drawRange,ze=re.attributes.position,lt=Ke.start*qe,bt=(Ke.start+Ke.count)*qe;ve!==null&&(lt=Math.max(lt,ve.start*qe),bt=Math.min(bt,(ve.start+ve.count)*qe)),Le!==null?(lt=Math.max(lt,0),bt=Math.min(bt,Le.count)):ze!=null&&(lt=Math.max(lt,0),bt=Math.min(bt,ze.count));let Bt=bt-lt;if(Bt<0||Bt===1/0)return;Y.setup(J,ae,De,re,Le);let Ct,Tt=P;if(Le!==null&&(Ct=B.get(Le),Tt=N,Tt.setIndex(Ct)),J.isMesh)ae.wireframe===!0?(Ce.setLineWidth(ae.wireframeLinewidth*Ue()),Tt.setMode(z.LINES)):Tt.setMode(z.TRIANGLES);else if(J.isLine){let Ge=ae.linewidth;Ge===void 0&&(Ge=1),Ce.setLineWidth(Ge*Ue()),J.isLineSegments?Tt.setMode(z.LINES):J.isLineLoop?Tt.setMode(z.LINE_LOOP):Tt.setMode(z.LINE_STRIP)}else J.isPoints?Tt.setMode(z.POINTS):J.isSprite&&Tt.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)pa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Tt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ge=J._multiDrawStarts,It=J._multiDrawCounts,yt=J._multiDrawCount,An=Le?B.get(Le).bytesPerElement:1,Yr=Pe.get(ae).currentProgram.getUniforms();for(let En=0;En<yt;En++)Yr.setValue(z,"_gl_DrawID",En),Tt.render(Ge[En]/An,It[En])}else if(J.isInstancedMesh)Tt.renderInstances(lt,Bt,J.count);else if(re.isInstancedBufferGeometry){let Ge=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,It=Math.min(re.instanceCount,Ge);Tt.renderInstances(lt,Bt,It)}else Tt.render(lt,Bt)};function ot(R,Z,re){R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,ao(R,Z,re),R.side=Ei,R.needsUpdate=!0,ao(R,Z,re),R.side=un):ao(R,Z,re)}this.compile=function(R,Z,re=null){re===null&&(re=R),d=Ie.get(re),d.init(Z),A.push(d),re.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),R!==re&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let ae=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ve=J.material;if(ve)if(Array.isArray(ve))for(let Ee=0;Ee<ve.length;Ee++){let De=ve[Ee];ot(De,re,J),ae.add(De)}else ot(ve,re,J),ae.add(ve)}),d=A.pop(),ae},this.compileAsync=function(R,Z,re=null){let ae=this.compile(R,Z,re);return new Promise(J=>{function ve(){if(ae.forEach(function(Ee){Pe.get(Ee).currentProgram.isReady()&&ae.delete(Ee)}),ae.size===0){J(R);return}setTimeout(ve,10)}Ae.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ye=null;function Et(R){Ye&&Ye(R)}function Qt(){oi.stop()}function Hn(){oi.start()}let oi=new xm;oi.setAnimationLoop(Et),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(R){Ye=R,ce.setAnimationLoop(R),R===null?oi.stop():oi.start()},ce.addEventListener("sessionstart",Qt),ce.addEventListener("sessionend",Hn),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Z),Z=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Z,E),d=Ie.get(R,A.length),d.init(Z),A.push(d),q.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ze.setFromProjectionMatrix(q,Qn,Z.reversedDepth),ne=this.localClippingEnabled,Fe=S.init(this.clippingPlanes,ne),m=se.get(R,b.length),m.init(),b.push(m),ce.enabled===!0&&ce.isPresenting===!0){let ve=_.xr.getDepthSensingMesh();ve!==null&&Nc(ve,Z,-1/0,_.sortObjects)}Nc(R,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(de,me),xe=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,xe&&W.addToRenderList(m,R),this.info.render.frame++,Fe===!0&&S.beginShadows();let re=d.state.shadowsArray;F.render(re,R,Z),Fe===!0&&S.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,J=m.transmissive;if(d.setupLights(),Z.isArrayCamera){let ve=Z.cameras;if(J.length>0)for(let Ee=0,De=ve.length;Ee<De;Ee++){let Le=ve[Ee];mh(ae,J,R,Le)}xe&&W.render(R);for(let Ee=0,De=ve.length;Ee<De;Ee++){let Le=ve[Ee];ph(m,R,Le,Le.viewport)}}else J.length>0&&mh(ae,J,R,Z),xe&&W.render(R),ph(m,R,Z);E!==null&&L===0&&(Xe.updateMultisampleRenderTarget(E),Xe.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,Z),Y.resetDefaultState(),y=-1,v=null,A.pop(),A.length>0?(d=A[A.length-1],Fe===!0&&S.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Nc(R,Z,re,ae){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ze.intersectsSprite(R)){ae&&ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Ee=Q.update(R),De=R.material;De.visible&&m.push(R,Ee,De,re,ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ze.intersectsObject(R))){let Ee=Q.update(R),De=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ee.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ee.copy(Ee.boundingSphere.center)),ee.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(De)){let Le=Ee.groups;for(let qe=0,Ke=Le.length;qe<Ke;qe++){let ze=Le[qe],lt=De[ze.materialIndex];lt&&lt.visible&&m.push(R,Ee,lt,re,ee.z,ze)}}else De.visible&&m.push(R,Ee,De,re,ee.z,null)}}let ve=R.children;for(let Ee=0,De=ve.length;Ee<De;Ee++)Nc(ve[Ee],Z,re,ae)}function ph(R,Z,re,ae){let J=R.opaque,ve=R.transmissive,Ee=R.transparent;d.setupLightsView(re),Fe===!0&&S.setGlobalState(_.clippingPlanes,re),ae&&Ce.viewport(D.copy(ae)),J.length>0&&ro(J,Z,re),ve.length>0&&ro(ve,Z,re),Ee.length>0&&ro(Ee,Z,re),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function mh(R,Z,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ae.id]===void 0&&(d.state.transmissionRenderTarget[ae.id]=new qn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?rr:ii,minFilter:nr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ve=d.state.transmissionRenderTarget[ae.id],Ee=ae.viewport||D;ve.setSize(Ee.z*_.transmissionResolutionScale,Ee.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Le=_.getActiveCubeFace(),qe=_.getActiveMipmapLevel();_.setRenderTarget(ve),_.getClearColor(V),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),xe&&W.render(re);let Ke=_.toneMapping;_.toneMapping=Di;let ze=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),d.setupLightsView(ae),Fe===!0&&S.setGlobalState(_.clippingPlanes,ae),ro(R,re,ae),Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let bt=0,Bt=Z.length;bt<Bt;bt++){let Ct=Z[bt],Tt=Ct.object,Ge=Ct.geometry,It=Ct.material,yt=Ct.group;if(It.side===un&&Tt.layers.test(ae.layers)){let An=It.side;It.side=Kt,It.needsUpdate=!0,xh(Tt,re,ae,Ge,It,yt),It.side=An,It.needsUpdate=!0,lt=!0}}lt===!0&&(Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve))}_.setRenderTarget(De,Le,qe),_.setClearColor(V,K),ze!==void 0&&(ae.viewport=ze),_.toneMapping=Ke}function ro(R,Z,re){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,ve=R.length;J<ve;J++){let Ee=R[J],De=Ee.object,Le=Ee.geometry,qe=Ee.group,Ke=Ee.material;Ke.allowOverride===!0&&ae!==null&&(Ke=ae),De.layers.test(re.layers)&&xh(De,Z,re,Le,Ke,qe)}}function xh(R,Z,re,ae,J,ve){R.onBeforeRender(_,Z,re,ae,J,ve),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(_,Z,re,ae,R,ve),J.transparent===!0&&J.side===un&&J.forceSinglePass===!1?(J.side=Kt,J.needsUpdate=!0,_.renderBufferDirect(re,Z,ae,J,R,ve),J.side=Ei,J.needsUpdate=!0,_.renderBufferDirect(re,Z,ae,J,R,ve),J.side=un):_.renderBufferDirect(re,Z,ae,J,R,ve),R.onAfterRender(_,Z,re,ae,J,ve)}function ao(R,Z,re){Z.isScene!==!0&&(Z=te);let ae=Pe.get(R),J=d.state.lights,ve=d.state.shadowsArray,Ee=J.state.version,De=le.getParameters(R,J.state,ve,Z,re),Le=le.getProgramCacheKey(De),qe=ae.programs;ae.environment=R.isMeshStandardMaterial?Z.environment:null,ae.fog=Z.fog,ae.envMap=(R.isMeshStandardMaterial?gt:rt).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",oe),qe=new Map,ae.programs=qe);let Ke=qe.get(Le);if(Ke!==void 0){if(ae.currentProgram===Ke&&ae.lightsStateVersion===Ee)return yh(R,De),Ke}else De.uniforms=le.getUniforms(R),R.onBeforeCompile(De,_),Ke=le.acquireProgram(De,Le),qe.set(Le,Ke),ae.uniforms=De.uniforms;let ze=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=S.uniform),yh(R,De),ae.needsLights=M0(R),ae.lightsStateVersion=Ee,ae.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.lightProbe.value=J.state.probe,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.directionalShadowMap.value=J.state.directionalShadowMap,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotShadowMap.value=J.state.spotShadowMap,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMap.value=J.state.pointShadowMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Ke,ae.uniformsList=null,Ke}function gh(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Ra.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function yh(R,Z){let re=Pe.get(R);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function v0(R,Z,re,ae,J){Z.isScene!==!0&&(Z=te),Xe.resetTextureUnits();let ve=Z.fog,Ee=ae.isMeshStandardMaterial?Z.environment:null,De=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Er,Le=(ae.isMeshStandardMaterial?gt:rt).get(ae.envMap||Ee),qe=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ke=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ze=!!re.morphAttributes.position,lt=!!re.morphAttributes.normal,bt=!!re.morphAttributes.color,Bt=Di;ae.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Bt=_.toneMapping);let Ct=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Tt=Ct!==void 0?Ct.length:0,Ge=Pe.get(ae),It=d.state.lights;if(Fe===!0&&(ne===!0||R!==v)){let pn=R===v&&ae.id===y;S.setState(ae,R,pn)}let yt=!1;ae.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==It.state.version||Ge.outputColorSpace!==De||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Le||ae.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==S.numPlanes||Ge.numIntersection!==S.numIntersection)||Ge.vertexAlphas!==qe||Ge.vertexTangents!==Ke||Ge.morphTargets!==ze||Ge.morphNormals!==lt||Ge.morphColors!==bt||Ge.toneMapping!==Bt||Ge.morphTargetsCount!==Tt)&&(yt=!0):(yt=!0,Ge.__version=ae.version);let An=Ge.currentProgram;yt===!0&&(An=ao(ae,Z,J));let Yr=!1,En=!1,qa=!1,Dt=An.getUniforms(),Vn=Ge.uniforms;if(Ce.useProgram(An.program)&&(Yr=!0,En=!0,qa=!0),ae.id!==y&&(y=ae.id,En=!0),Yr||v!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Dt.setValue(z,"projectionMatrix",R.projectionMatrix),Dt.setValue(z,"viewMatrix",R.matrixWorldInverse);let _n=Dt.map.cameraPosition;_n!==void 0&&_n.setValue(z,X.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&Dt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Dt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,En=!0,qa=!0)}if(J.isSkinnedMesh){Dt.setOptional(z,J,"bindMatrix"),Dt.setOptional(z,J,"bindMatrixInverse");let pn=J.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Dt.setValue(z,"boneTexture",pn.boneTexture,Xe))}J.isBatchedMesh&&(Dt.setOptional(z,J,"batchingTexture"),Dt.setValue(z,"batchingTexture",J._matricesTexture,Xe),Dt.setOptional(z,J,"batchingIdTexture"),Dt.setValue(z,"batchingIdTexture",J._indirectTexture,Xe),Dt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Dt.setValue(z,"batchingColorTexture",J._colorsTexture,Xe));let Gn=re.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&k.update(J,re,An),(En||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,Dt.setValue(z,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Vn.envMap.value=Le,Vn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Z.environment!==null&&(Vn.envMapIntensity.value=Z.environmentIntensity),En&&(Dt.setValue(z,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&_0(Vn,qa),ve&&ae.fog===!0&&pe.refreshFogUniforms(Vn,ve),pe.refreshMaterialUniforms(Vn,ae,j,ie,d.state.transmissionRenderTarget[R.id]),Ra.upload(z,gh(Ge),Vn,Xe)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ra.upload(z,gh(Ge),Vn,Xe),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Dt.setValue(z,"center",J.center),Dt.setValue(z,"modelViewMatrix",J.modelViewMatrix),Dt.setValue(z,"normalMatrix",J.normalMatrix),Dt.setValue(z,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let pn=ae.uniformsGroups;for(let _n=0,Oc=pn.length;_n<Oc;_n++){let gr=pn[_n];ge.update(gr,An),ge.bind(gr,An)}}return An}function _0(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function M0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,Z,re){let ae=Pe.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Pe.get(R.texture).__webglTexture=Z,Pe.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let re=Pe.get(R);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0};let S0=z.createFramebuffer();this.setRenderTarget=function(R,Z=0,re=0){E=R,C=Z,L=re;let ae=!0,J=null,ve=!1,Ee=!1;if(R){let Le=Pe.get(R);if(Le.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(z.FRAMEBUFFER,null),ae=!1;else if(Le.__webglFramebuffer===void 0)Xe.setupRenderTarget(R);else if(Le.__hasExternalTextures)Xe.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ze=R.depthTexture;if(Le.__boundDepthTexture!==ze){if(ze!==null&&Pe.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ee=!0);let Ke=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[Z])?J=Ke[Z][re]:J=Ke[Z],ve=!0):R.samples>0&&Xe.useMultisampledRTT(R)===!1?J=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[re]:J=Ke,D.copy(R.viewport),U.copy(R.scissor),T=R.scissorTest}else D.copy(Se).multiplyScalar(j).floor(),U.copy(ke).multiplyScalar(j).floor(),T=He;if(re!==0&&(J=S0),Ce.bindFramebuffer(z.FRAMEBUFFER,J)&&ae&&Ce.drawBuffers(R,J),Ce.viewport(D),Ce.scissor(U),Ce.setScissorTest(T),ve){let Le=Pe.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le.__webglTexture,re)}else if(Ee){let Le=Z;for(let qe=0;qe<R.textures.length;qe++){let Ke=Pe.get(R.textures[qe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,re,Le)}}else if(R!==null&&re!==0){let Le=Pe.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,re)}y=-1},this.readRenderTargetPixels=function(R,Z,re,ae,J,ve,Ee,De=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){Ce.bindFramebuffer(z.FRAMEBUFFER,Le);try{let qe=R.textures[De],Ke=qe.format,ze=qe.type;if(!Re.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-ae&&re>=0&&re<=R.height-J&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(Z,re,ae,J,O.convert(Ke),O.convert(ze),ve))}finally{let qe=E!==null?Pe.get(E).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,Z,re,ae,J,ve,Ee,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le)if(Z>=0&&Z<=R.width-ae&&re>=0&&re<=R.height-J){Ce.bindFramebuffer(z.FRAMEBUFFER,Le);let qe=R.textures[De],Ke=qe.format,ze=qe.type;if(!Re.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(Z,re,ae,J,O.convert(Ke),O.convert(ze),0);let bt=E!==null?Pe.get(E).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,bt);let Bt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wp(z,Bt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.deleteBuffer(lt),z.deleteSync(Bt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,re=0){let ae=Math.pow(2,-re),J=Math.floor(R.image.width*ae),ve=Math.floor(R.image.height*ae),Ee=Z!==null?Z.x:0,De=Z!==null?Z.y:0;Xe.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,re,0,0,Ee,De,J,ve),Ce.unbindTexture()};let b0=z.createFramebuffer(),w0=z.createFramebuffer();this.copyTextureToTexture=function(R,Z,re=null,ae=null,J=0,ve=null){ve===null&&(J!==0?(pa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=J,J=0):ve=0);let Ee,De,Le,qe,Ke,ze,lt,bt,Bt,Ct=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(re!==null)Ee=re.max.x-re.min.x,De=re.max.y-re.min.y,Le=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,Ke=re.min.y,ze=re.isBox3?re.min.z:0;else{let Gn=Math.pow(2,-J);Ee=Math.floor(Ct.width*Gn),De=Math.floor(Ct.height*Gn),R.isDataArrayTexture?Le=Ct.depth:R.isData3DTexture?Le=Math.floor(Ct.depth*Gn):Le=1,qe=0,Ke=0,ze=0}ae!==null?(lt=ae.x,bt=ae.y,Bt=ae.z):(lt=0,bt=0,Bt=0);let Tt=O.convert(Z.format),Ge=O.convert(Z.type),It;Z.isData3DTexture?(Xe.setTexture3D(Z,0),It=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Xe.setTexture2DArray(Z,0),It=z.TEXTURE_2D_ARRAY):(Xe.setTexture2D(Z,0),It=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let yt=z.getParameter(z.UNPACK_ROW_LENGTH),An=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Yr=z.getParameter(z.UNPACK_SKIP_PIXELS),En=z.getParameter(z.UNPACK_SKIP_ROWS),qa=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ze);let Dt=R.isDataArrayTexture||R.isData3DTexture,Vn=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let Gn=Pe.get(R),pn=Pe.get(Z),_n=Pe.get(Gn.__renderTarget),Oc=Pe.get(pn.__renderTarget);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,_n.__webglFramebuffer),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oc.__webglFramebuffer);for(let gr=0;gr<Le;gr++)Dt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(R).__webglTexture,J,ze+gr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(Z).__webglTexture,ve,Bt+gr)),z.blitFramebuffer(qe,Ke,Ee,De,lt,bt,Ee,De,z.DEPTH_BUFFER_BIT,z.NEAREST);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Pe.has(R)){let Gn=Pe.get(R),pn=Pe.get(Z);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,b0),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,w0);for(let _n=0;_n<Le;_n++)Dt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gn.__webglTexture,J,ze+_n):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Gn.__webglTexture,J),Vn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,ve,Bt+_n):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,ve),J!==0?z.blitFramebuffer(qe,Ke,Ee,De,lt,bt,Ee,De,z.COLOR_BUFFER_BIT,z.NEAREST):Vn?z.copyTexSubImage3D(It,ve,lt,bt,Bt+_n,qe,Ke,Ee,De):z.copyTexSubImage2D(It,ve,lt,bt,qe,Ke,Ee,De);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Vn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(It,ve,lt,bt,Bt,Ee,De,Le,Tt,Ge,Ct.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(It,ve,lt,bt,Bt,Ee,De,Le,Tt,Ct.data):z.texSubImage3D(It,ve,lt,bt,Bt,Ee,De,Le,Tt,Ge,Ct):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,lt,bt,Ee,De,Tt,Ge,Ct.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,lt,bt,Ct.width,Ct.height,Tt,Ct.data):z.texSubImage2D(z.TEXTURE_2D,ve,lt,bt,Ee,De,Tt,Ge,Ct);z.pixelStorei(z.UNPACK_ROW_LENGTH,yt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,An),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yr),z.pixelStorei(z.UNPACK_SKIP_ROWS,En),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qa),ve===0&&Z.generateMipmaps&&z.generateMipmap(It),Ce.unbindTexture()},this.initRenderTarget=function(R){Pe.get(R).__webglFramebuffer===void 0&&Xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xe.setTextureCube(R,0):R.isData3DTexture?Xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xe.setTexture2DArray(R,0):Xe.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){C=0,L=0,E=null,Ce.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Hr=class n extends it{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;let i=this,r=t.color!==void 0?new Be(t.color):new Be(8355711),a=t.textureWidth||512,s=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Sn,f=new $,h=new $,p=new $,x=new st,g=new $(0,0,-1),m=new vt,d=new $,b=new $,A=new vt,_=new st,M=this.camera,C=new qn(a,s,{samples:c,type:rr}),L=new tn({name:l.name!==void 0?l.name:"unspecified",uniforms:$l.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});L.uniforms.tDiffuse.value=C.texture,L.uniforms.color.value=r,L.uniforms.textureMatrix.value=_,this.material=L,this.onBeforeRender=function(E,y,v){if(h.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(v.matrixWorld),x.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(x),d.subVectors(h,p),d.dot(f)>0===!0&&this.forceUpdate===!1)return;d.reflect(f).negate(),d.add(h),x.extractRotation(v.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(p),b.subVectors(h,g),b.reflect(f).negate(),b.add(h),M.position.copy(d),M.up.set(0,1,0),M.up.applyMatrix4(x),M.up.reflect(f),M.lookAt(b),M.far=v.far,M.updateMatrixWorld(),M.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(M.projectionMatrix),_.multiply(M.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let U=M.projectionMatrix;A.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],A.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],A.z=-1,A.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(A)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-o,U.elements[14]=m.w,i.visible=!1;let T=E.getRenderTarget(),V=E.xr.enabled,K=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(C),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(y,M),E.xr.enabled=V,E.shadowMap.autoUpdate=K,E.setRenderTarget(T);let G=v.viewport;G!==void 0&&E.state.viewport(G),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),i.material.dispose()}}};Hr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var cr={};A0(cr,{active:()=>Ws,advance:()=>Ac,agencies:()=>lr,amenities:()=>dr,base:()=>pr,book:()=>wt,borrow:()=>jd,branchIncome:()=>Vm,branchProjects:()=>_c,branchQuote:()=>hn,branchState:()=>qt,calendar:()=>mt,capacity:()=>Gs,categories:()=>Yd,choose:()=>qs,cities:()=>Hm,clamp:()=>ct,cost:()=>wc,counter:()=>$d,current:()=>kt,date:()=>ur,delegate:()=>Qd,departments:()=>Sc,eventFor:()=>Ua,events:()=>Xd,experiences:()=>Gd,forecast:()=>Jd,free:()=>hi,fresh:()=>mi,gmFee:()=>Ys,goals:()=>Da,host:()=>eh,instalment:()=>Xs,inventory:()=>Tc,invitation:()=>$s,loan:()=>Hs,manage:()=>Zd,market:()=>Oi,mission:()=>Fa,money:()=>he,note:()=>Nt,number:()=>_t,offers:()=>Na,packagePrice:()=>zs,pct:()=>At,properties:()=>We,purchase:()=>Vs,quote:()=>jt,rand:()=>ft,recommended:()=>hr,reviewBonus:()=>Ks,reward:()=>Ba,rivals:()=>Jt,sign:()=>Kd,siteCost:()=>Mc,staffing:()=>Gm,standings:()=>Cc,styles:()=>Os,sum:()=>pt,tier:()=>pi,validSave:()=>Ec,wages:()=>bc});var lu=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];var cu=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var fu=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var uu=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var du=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var hu=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];var pu=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];var mu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];var xu=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var gu=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];var yu=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var nc=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var vu=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];var _u=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var ic=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];var rc=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];var Mu=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];var Su=[["path",{d:"M20 6 9 17l-5-5"}]];var bu=[["path",{d:"m6 9 6 6 6-6"}]];var wu=[["path",{d:"m9 18 6-6-6-6"}]];var Tu=[["path",{d:"m18 15-6-6-6 6"}]];var Au=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];var Ls=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var Eu=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var Cu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var Ru=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var ku=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var Pu=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var Lu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var Iu=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"}],["path",{d:"M20 16a8 8 0 1 0-16 0"}],["path",{d:"M12 4v4"}],["path",{d:"M10 4h4"}]];var Du=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1"}],["path",{d:"M17 14v7"}],["path",{d:"M7 14v7"}],["path",{d:"M17 3v3"}],["path",{d:"M7 3v3"}],["path",{d:"M10 14 2.3 6.3"}],["path",{d:"m14 6 7.7 7.7"}],["path",{d:"m8 6 8 8"}]];var Uu=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var ac=[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"}],["circle",{cx:"18",cy:"16",r:"3"}],["circle",{cx:"6",cy:"19",r:"3"}]];var Fu=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var Bu=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var Nu=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Ou=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];var sc=[["path",{d:"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{d:"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{d:"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{d:"M8 18h1"}]];var zu=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var Hu=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Vu=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Gu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];var Wu=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var qu=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var Xu=[["circle",{cx:"6",cy:"15",r:"4"}],["circle",{cx:"18",cy:"15",r:"4"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"}]];var Yu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var Ku=[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 16 6 6"}],["circle",{cx:"16",cy:"9",r:"2.9"}],["circle",{cx:"6",cy:"5",r:"3"}]];var $u=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"}],["path",{d:"m21 3 1 11h-2"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"}],["path",{d:"M3 4h8"}]];var Zu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var Ju=[["path",{d:"M10 22v-6.57"}],["path",{d:"M12 11h.01"}],["path",{d:"M12 7h.01"}],["path",{d:"M14 15.43V22"}],["path",{d:"M15 16a5 5 0 0 0-6 0"}],["path",{d:"M16 11h.01"}],["path",{d:"M16 7h.01"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 7h.01"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var ju=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var Qu=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];var ed=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var oc=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var td=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];var nd=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var id=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var rd=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var ad=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var sd=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var od=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];var ld=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var cd=[["path",{d:"M5 12h14"}]];var fd=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var ud=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var dd=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var lc=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var hd=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var pd=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]];var md=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];var xd=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var cc=[["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6"}],["path",{d:"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6"}],["path",{d:"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5"}],["circle",{cx:"16",cy:"4",r:"1",fill:"currentColor"}]];var gd=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var yd=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var vd=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var _d=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var Md=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var Sd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var bd=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];var wd=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Td=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Ad=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];var Ed=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Cd=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];var Rd=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var kd=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var Pd=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var Is=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];var Ld=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var Ds=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];var fc=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var Id=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var uc=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];var Dd=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Ud=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var Fd=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var dc=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Bd=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var Nd=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Mm={Settings:Td,ChevronUp:Tu,ChevronDown:bu,ChevronRight:wu,ChevronsRight:Au,Wallet:Fd,BedDouble:pu,Star:Cd,Plus:vd,Minus:cd,Expand:Fu,Sun:Rd,Moon:fd,CloudRain:Ru,Volume2:Dd,VolumeX:Ud,MapPin:id,Menu:sd,Users:Id,Globe:Yu,Utensils:uc,Waves:dc,Gift:qu,Heart:Zu,Sailboat:bd,Camera:_u,Clock:Cu,MessageCircle:od,Coffee:ku,ConciergeBell:Iu,Anchor:lu,Leaf:nd,Music:ac,Landmark:ed,SlidersHorizontal:Ed,Bell:mu,ChartNoAxesCombined:Mu,Map:rd,HandCoins:Ku,Wrench:Bd,FileSignature:sc,TrendingUp:Ld,Building2:nc,BriefcaseBusiness:yu,CircleHelp:Ls,ChartPie:rc,KeyRound:Qu,Footprints:Vu,Hotel:Ju,Pause:xd,Play:yd,FastForward:Ou,Award:hu,Flag:zu,Boxes:gu,Eye:Nu,EyeOff:Bu,Move3d:lc,Fullscreen:Gu,Maximize:ad,Minimize:ld,X:Nd,Check:Su,CalendarDays:vu,ArrowRight:uu,RotateCcw:Sd,RefreshCw:Md,Save:wd,TriangleAlert:Ds,ArrowUpRight:du,PanelTop:md,NotebookText:pd,Download:Uu,Info:ju,Sunset:kd,Armchair:cu,Compass:Lu,MousePointer2:ud,Target:Pd,BookOpen:xu,Handshake:$u,Construction:Du,LayoutGrid:td,ChartColumn:ic,ShieldCheck:Ad,Gem:Wu,Layers:oc,Receipt:_d,Coins:Pu,ClipboardList:Eu,Accessibility:cc,Navigation:hd,Focus:Hu,ArrowLeft:fu,Glasses:Xu,UserRound:fc,Mouse:dd,Plane:gd,PalmTree:Is,Umbrella:Is},_e=(n,e=20)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(Mm[n]||Mm.Info).map(([t,i])=>"<"+t+" "+Object.entries(i).filter(([r])=>r!=="key").map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")+"</svg>";var{round:di,floor:Us,min:La,max:Sm}=Math,Od=[["Sadakat kul\xFCb\xFC","Her kademede komisyonsuz sat\u0131\u015F pay\u0131 4 puan artar.","Heart"],["Sat\u0131n alma","Her kademede oda ve servis gideri %4 azal\u0131r.","Receipt"],["Otel akademisi","Her kademede g\xFCnl\xFCk hizmet puan\u0131 0,12 artar.","Users"],["B\xF6lge ofisi","Her kademede \u015Fubelerin sabit gideri %5 azal\u0131r.","Building2"]],Fs=(n,e)=>n.season?.skills[e]||0;function ai(n){return n.season??(n.season={origin:n.day,skills:[0,0,0,0],stars:0,league:0,history:[],points:[0,0,0,0,0],plan:{},trust:[0,0,0,0,0,0],wins:0,loyal:0,guest:[],results:[],bids:[],delivery:0})}function wm(n,e){let t=ai(n);return!Od[e]||t.skills[e]>=3||t.stars<1+t.skills[e]?!1:(t.stars-=1+t.skills[e]++,!0)}var Fi=n=>n.day-(n.season?.origin??n.day),hc=n=>1+Us(Fi(n)/28),Un=n=>1+Fi(n)%28,sr=["Koy","Marina","Ege","Akdeniz","D\xFCnya"],pc=["Dolu odalar","Gelir ustal\u0131\u011F\u0131","Kusursuz hizmet","B\xFCy\xFCk final"],zd=[[55,25,20],[20,60,20],[20,20,60],[33,34,33]],mc=n=>Us((Un(n)-1)/7);function Bs(n,e){let t=[e.occ,ct(e.revpar/(5900*e.m.index),0,1),ct((e.satisfaction-6)/4,0,1)];return di(pt(t.map((i,r)=>i*zd[mc(n)][r])))}function Hd(n){return(n.season?.points||[0,0,0,0,0]).map((e,t)=>({i:t,points:e,name:t===4?"Marea":Jt[t]})).sort((e,t)=>t.points-e.points||t.i-e.i)}function Tm(n,e){let t=ai(n),i=[],r=o=>{Nt(n,o),i.push(o)};n.work?.due===n.day+1&&r(We[n.work.id].name+" yar\u0131n teslim edilebilir.");let a=Bs(n,e);t.points[4]+=a;for(let o=0;o<4;o++){let l=66+3.8*t.league+2*o+(o===mc(n)?6:0),c=Object.values(n.owners).filter(u=>u===o).length;t.points[o]+=La(100,di(l+La(3,c/3)+16*(ft(n.day,o+830)-.5)))}delete t.plan[n.day];for(let o of n.contracts){if(o.left!==1||o.start>n.day)continue;let l=lr.indexOf(o.agent);if(o.start){let c=e.satisfaction>=o.minRating;t.trust[l]=ct(t.trust[l]+(c?2:-2),0,10),c?(t.delivery++,t.stars++):wt(n,o.agent+" \xB7 kalite kesintisi",-di(o.amount*.12)),r(o.agent+" \xB7 "+(c?"Grup s\xF6z\xFCn\xFC tuttun. +1 y\u0131ld\u0131z":"Hizmet hedefi ka\xE7t\u0131. Kesinti "+he(di(o.amount*.12))))}else t.trust[l]=La(10,t.trust[l]+1)}let s=nn(n);if(s.stage===2){let o=Ns(n),l=o>=5;l&&(t.stars++,t.loyal++,wt(n,s.name+" \xB7 etkinlik primi",42e3)),t.guest.some(c=>c>=0)&&(n.rating=ct(n.rating+(l?.12:-.06),4,10),r(s.name+" \xB7 "+(l?s.end+" +42.000 \u20BA ve 1 y\u0131ld\u0131z.":"\u201CBelki bir dahaki sefere.\u201D Puan \u22120,06.")),t.results.unshift({id:s.id,day:n.day,total:o}),t.results.length=La(16,t.results.length)),t.guest=[]}else t.guest.length<=s.stage&&t.guest.push(-1);if(Bv(n,r),Un(n)===28){let o=Hd(n).findIndex(u=>u.i===4)+1,l=[25e4,13e4,65e3,0,0][o-1]*(1+t.league),c=[4,3,2,1,1][o-1];l&&wt(n,"K\u0131y\u0131 Ligi \xF6d\xFCl\xFC",l),t.stars+=c,t.history.unshift({season:hc(n),league:t.league,points:t.points[4],rank:o,reward:l}),t.history.length=La(24,t.history.length),t.league=ct(t.league+(o<=2?1:o===5?-1:0),0,4),r("K\u0131y\u0131 Ligi \xB7 "+o+". s\u0131ra, "+c+" y\u0131ld\u0131z ve "+he(l)+". Yeni lig \xB7 "+sr[t.league]),t.points.fill(0)}for(let o of[...n.owned])n.portfolio[o].until===n.day&&(n.owned.splice(n.owned.indexOf(o),1),delete n.portfolio[o],n.selected===o&&(n.selected=-1),r(We[o].name+" \xB7 kira bitti, otel sahibine d\xF6nd\xFC."));return{pts:a,news:i}}var or=n=>n.owned.filter(e=>!n.portfolio?.[e]?.until);function Bi(n){let e=We[n],t=di(e.price*.075),i=di(e.price*.005);return{entry:t,rent:i,buyout:e.price-t}}function Am(n,e){if(n.work?.id===e||n.over||!We[e]||n.owned.includes(e)||n.owners[e]!=null)return!1;let{entry:t}=Bi(e);return n.cash<t?!1:(n.portfolio??(n.portfolio={}),n.portfolio[e]={...qt(n,e),open:n.day,paid:t,until:n.day+27},n.owned.push(e),n.selected=e,wt(n,We[e].name+" \xB7 kira giri\u015Fi",-t),Nt(n,We[e].name+" 28 gece kiraland\u0131."),!0)}function Em(n,e){if(!n.portfolio?.[e]?.until||n.over)return!1;let{buyout:t}=Bi(e);return n.cash<t?!1:(wt(n,We[e].name+" \xB7 tapu",-t),n.portfolio[e].paid+=t,delete n.portfolio[e].until,Nt(n,We[e].name+" art\u0131k senin."),!0)}var bm=[["Yelken tak\u0131m\u0131",8,4,4,8.1],["Berlin k\xFClt\xFCr turu",11,5,6,8.5],["Tasar\u0131m bienali",6,3,5,9],["\u0130skandinav y\xFCr\xFCy\xFC\u015F grubu",13,6,7,8.3],["\u0130skele d\xFC\u011F\xFCn\xFC",9,3,4,9.2],["T\u0131p kongresi",12,4,6,8.7],["Gastronomi rotas\u0131",7,5,5,8.6],["K\u0131\u015F kamp\u0131",15,7,7,8]];function Vr(n,e=0,t=30){let i=Us(Fi(n)/4),r=n.day-Fi(n)%4,a=i%6,[s,o,l,c,u]=bm[i%bm.length],f=r+c,h=n.season?.trust[a]||0,p=(i+2)%4,x=di(pt(Array.from({length:l},(A,_)=>Oi(n,f+_).index))*4600/l*.86/50)*50,g=di(x*(.91+ft(r,990)*.18)/50)*50,m=di(x*(1+e/100)/50)*50,d=g*(1+(n.rating-8.5)*.04+.012*h-(t-30)*.0016),b=o*l*m;return{key:i,title:s,q:o,n:l,start:f,agent:lr[a],k:a,trust:h,minRating:u,anchor:x,rival:p,competitor:g,net:m,amount:b,advance:Us(m*o*t/100)*l,won:m<=d,days:4-Fi(n)%4,available:hi(n,l,f),result:n.season?.bids.find(A=>A.key===i)}}function Cm(n,e,t){if(n.over||![-15,-10,-5,0,5,10,15].includes(e)||![0,30,60].includes(t))return!1;let i=Vr(n,e,t);if(i.result||i.available<i.q)return!1;let r=ai(n),{key:a,net:s,competitor:o,won:l,rival:c,agent:u,n:f,q:h,amount:p,advance:x,start:g,minRating:m,title:d}=i;return r.bids.unshift({key:a,net:s,competitor:o,won:l,rival:c,title:d,day:n.day}),r.bids.length=La(16,r.bids.length),l&&(r.wins++,n.signed++,n.contracts.push({agent:u,q:h,n:f,net:s,advance:x,amount:p,left:f,start:g,minRating:m}),x&&wt(n,d+" \xB7 \xF6n \xF6deme",x)),Nt(n,d+" ihalesini "+(l?"Marea":Jt[c])+" kazand\u0131."),!0}function Rm(n,e,t){if(n.over||!Number.isInteger(e)||e<n.day||e>=n.day+14||![-20,-10,0,10,20,30].includes(t))return!1;let i=ai(n);return t===0?delete i.plan[e]:i.plan[e]=t,!0}var Ni=(n,e)=>n.season?.plan[e]||0,km=(n,e,t)=>t.map(i=>di(i*(100+Ni(n,e))/100)),Ia=[["Defne & Can","Kay\u0131p kaset","\u201CGelecek y\u0131l ayn\u0131 masada bulu\u015Fal\u0131m.\u201D",[1,"Babamla \xE7ekilmi\u015F son tatil videomuz bu kasette. D\xFC\u011F\xFCn provas\u0131nda oynatabilir miyiz?","Eski kameray\u0131 tamire yolla",-6800,2,"Foto\u011Fraflarla slayt haz\u0131rla",-900,1],[8,"Tamirci g\xF6r\xFCnt\xFCy\xFC kurtard\u0131 ama ses bozuk. Babam\u0131n sesini duymay\u0131 \xE7ok isterdim.","Foto\u011Fraflardan birinde babam ud \xE7al\u0131yor. Bir m\xFCzisyen bulabilir miyiz?","Ses st\xFCdyosunu ara",-8900,2,"Oteldeki piyanisti \xE7a\u011F\u0131r",-2100,1],[5,"\u0130skeledeki son dans\u0131 yaln\u0131z yapabilir miyiz?","\u0130skeleye iki sandalye koy",-700,2,"D\xFC\u011F\xFCn \xE7ekimini markaya sat",18500,-1]],["Cem Arda","R\xFCzg\xE2r\u0131 beklerken","\u201CEkibin gelecek kamp\u0131n\u0131 buraya ta\u015F\u0131yorum.\u201D",[5,"Yar\u0131\u015Fa \xFC\xE7 g\xFCn kald\u0131. Yedek yelken g\xFCmr\xFCkte. Bize kimin yard\u0131m edebilece\u011Fini biliyor musun?","Marinadan yelken kirala",-9600,2,"Deniz kul\xFCb\xFCne mesaj b\u0131rak",0,1],[3,"Yelken haz\u0131r. Yar\u0131n ilk \u0131\u015F\u0131kta denize \xE7\u0131kaca\u011F\u0131z, \u015Fef o saatte burada olur mu?","Kul\xFCp bir tekne bulmu\u015F ama kaptan sabah alt\u0131da kalk\u0131yor. Kahvalt\u0131 ne olacak?","Sandvi\xE7leri gece haz\u0131rla",-1800,2,"B\xFCfeyi a\xE7mak i\xE7in mesai yaz",-6200,1],[7,"D\xFCmeni tutan arkada\u015F\u0131m\u0131z\u0131n omzu yoruldu. Bug\xFCn bir saat bo\u015Flu\u011Funuz var m\u0131?","Masaj\u0131 ikram et",-2600,2,"Ekibe paket sat",8500,0]],["Selin Koral","Mavi saat","\u201CKapa\u011Fa sizin oteli koyuyoruz.\u201D",[12,"Derginin son say\u0131s\u0131na g\xFCn do\u011Fumunu \xE7ekiyorum. Balkondaki mobilyalar\u0131 kald\u0131rabilir miyiz?","Dekor ekibi \xE7a\u011F\u0131r",-4200,2,"Di\u011Fer balkonu g\xF6ster",0,1],[4,"A\xE7\u0131 g\xFCzel ama camda beyaz nevresim yans\u0131yor.","Di\u011Fer balkon yan cephede. Odan\u0131n i\xE7inden deneyebilir miyiz?","Koyu fon kur",-2400,2,"D\xFCzenleme hizmeti sat",6300,0],[2,"Son karede suyun hi\xE7 k\u0131p\u0131rdamamas\u0131 gerek. Havuzun a\xE7\u0131l\u0131\u015F\u0131n\u0131 bekleyeyim mi?","\u015Eafakta kap\u0131y\u0131 a\xE7",-1100,2,"Havuzu \xF6\u011Flene kadar kirala",19e3,1]],["Ege Aksoy","K\u0131rk y\u0131ll\u0131k tarif","\u201C\u015Eefinizle ortak bir men\xFC \xE7\u0131kar\u0131yoruz.\u201D",[3,"Anneannem bu koyda kabak \xE7i\xE7e\u011Fi toplard\u0131. O tad\u0131 ar\u0131yorum.","Sabah pazar\u0131na ara\xE7 yolla",-3100,2,"Tad\u0131m men\xFCs\xFCn\xFC \xF6ner",5400,0],[8,"Pazarc\u0131 aile tarifinin eski bir dergide oldu\u011Funu s\xF6yledi.","Men\xFCdeki dolma \xE7ok farkl\u0131. Eski bir tarif kitab\u0131 var m\u0131?","Yerel ar\u015Fivleri tara",-4300,2,"\u015Eefin defterini getir",0,1],[3,"Bunu herkes tats\u0131n istiyorum. Bu ak\u015Fam bir masa kurabilir miyiz?","Kom\u015Fular\u0131 davet et",-7600,2,"Biletli at\xF6lye a\xE7",12e3,1]],["Duru Tan","Sessiz kat","\u201CRoman\u0131n son sat\u0131r\u0131nda bu koy var.\u201D",[8,"Edit\xF6re \xFC\xE7 g\xFCn sonra teslimim var. Sadece sessiz bir masa istiyorum.","Salonda k\xF6\u015Fe ay\u0131r",-800,2,"\xD6zel ofis kirala",3800,1],[11,"Salondaki masada bitirdim. Yaz\u0131c\u0131 m\xFCrekkebi bitti.","Ofisin interneti kesildi. Metni k\xE2\u011F\u0131da basabilir miyiz?","K\u0131rtasiyeye kurye g\xF6nder",-1900,2,"Yar\u0131n sabaha s\u0131ra ver",0,0],[12,"Final konusunda karars\u0131z\u0131m. \u0130lk okurum olur musun?","Vardiya sonras\u0131 oku",-3e3,2,"Edit\xF6rle g\xF6r\xFC\u015Fme sat",9800,0]],["Nil & Ada","\u0130lk kula\xE7","\u201CYazlar\u0131 art\u0131k buraday\u0131z.\u201D",[2,"K\u0131z\u0131m suya al\u0131\u015Fmaya \xE7al\u0131\u015F\u0131yor. Kalabal\u0131kta \xE7ok \xE7ekiniyor.","Havuz a\xE7\u0131lmadan ders ayarla",-3200,2,"Grup kursu \xF6ner",2600,0],[5,"Art\u0131k denizi de g\xF6rmek istiyor. Koyda bal\u0131k var m\u0131?","Kalabal\u0131\u011F\u0131 sevmedi. \u0130skeleden denizi seyredebilir miyiz?","Cam tabanl\u0131 tekne ayarla",-8200,2,"D\xFCrb\xFCn getir",-400,1],[4,"Bug\xFCn\xFC unutmamak i\xE7in odada k\xFC\xE7\xFCk bir s\xFCrpriz haz\u0131rlayabilir miyiz?","\u0130lk kula\xE7 madalyas\u0131 yapt\u0131r",-1200,2,"Hat\u0131ra alb\xFCm\xFC sat",4100,1]],["Mert Ekin","Son vapur","\u201CTurnenin kapan\u0131\u015F konseri sizin.\u201D",[1,"\xC7ellom vapurda kalm\u0131\u015F. Yar\u0131n \xF6zel bir prova yapmam gerekiyor.","Kaptana ula\u015F",-500,2,"Kiral\u0131k enstr\xFCman \xF6ner",5100,0],[13,"Kaptan buldu. \xC7ello bu gece limana inecek.","Kiral\u0131k \xE7ello yar\u0131n gelecek, hi\xE7 zaman\u0131m kalmayacak.","\xD6zel prova salonu a\xE7",-3900,2,"Salona sabah rezervasyonu yap",0,1],[5,"Kaptana te\u015Fekk\xFCr etmek i\xE7in iskelede \xE7almak istiyorum.","K\xFC\xE7\xFCk bir dinleti kur",-5600,2,"Sponsorlu sahne teklif et",17400,0]],["Lara Deniz","Mercan defteri","\u201CK\u0131y\u0131 izleme istasyonumuz burada olacak.\u201D",[5,"Koydaki deniz \xE7ay\u0131rlar\u0131n\u0131 harital\u0131yorum. K\u0131y\u0131ya zarar vermeden nas\u0131l a\xE7\u0131l\u0131r\u0131z?","Kano ver",-700,2,"B\xFCy\xFCk tekne kirala",8700,0],[9,"K\xFCrek \xE7ekmek beni yordu. Biraz dinlenebilir miyim?","Dalgalar y\xFCz\xFCnden \xE7al\u0131\u015Famad\u0131m. Sessiz bir yer var m\u0131?","Sessiz seans ay\u0131r",-2400,2,"Bekleme salonunu g\xF6ster",0,1],[8,"Yerel \xE7ocuklara su alt\u0131 foto\u011Fraflar\u0131mla bir sunum yapmak istiyorum.","Mahalle okuluna servis g\xF6nder",-7200,2,"\xDCcretli sergi a\xE7",11400,1]]];function nn(n){let e=Us(Fi(n)/3)%Ia.length,t=Fi(n)%3,[i,r,a,...s]=Ia[e],o=n.season?.guest||[],[l,c,...u]=s[t];if(t===1){let f=u.shift();c=o[0]>=0&&o[0]%2===0?c:f}return{id:e,name:i,title:r,end:a,stage:t,spot:l,text:c,done:o.length>t,choices:[u.slice(0,3),u.slice(3)]}}function Ns(n){return pt((n.season?.guest||[]).map((e,t)=>e<0?0:Ia[nn(n).id][3+t].at(e%2?-1:-4)+(e>=2?1:0)))}function xc(n,e,t=-1){let i=nn(n);if(n.over||i.done||![0,1].includes(e))return!1;let[r,a]=i.choices[e];return a<0&&n.cash+a<0?!1:(ai(n).guest.push(e+(t===i.spot&&kt(n)===-1?2:0)),wt(n,i.name+" \xB7 "+r,a),Nt(n,i.title+" \xB7 "+r),!0)}function Pm(n){let e=n.season,t=(a,s,o)=>Number.isInteger(a)&&a>=s&&a<=o,i=(a,s,o)=>Array.isArray(a)&&a.length<=s&&a.every(o),r=(a,s,o,l)=>i(a,s,c=>t(c,o,l))&&a.length===s;return!n.owned.every(a=>{let s=n.portfolio?.[a];return s?.until===void 0||t(s.until,n.day,n.day+27)&&s.until===s.open+27})||!n.contracts.every(a=>a.start===void 0||t(a.start,1,n.day+7)&&t(a.amount,1,1e9)&&a.amount===a.q*a.net*a.n&&t(a.n,1,7)&&a.left===a.n-Sm(0,n.day-a.start)&&a.minRating>=8&&a.minRating<=10&&Number.isFinite(a.minRating))?!1:e===void 0?!0:e?.licenses!==void 0&&(!e.licenses||typeof e.licenses!="object"||Array.isArray(e.licenses)||!Object.entries(e.licenses).every(([a,s])=>["0","1","2"].includes(a)&&s&&t(s.begin,Sm(1,n.day-27),n.day)&&t(s.ok,0,(n.day-s.begin)%7)))?!1:!!e&&t(e.origin,1,n.day)&&r(e.skills,4,0,3)&&r(e.trust,6,0,10)&&r(e.points,5,0,2800)&&t(e.league,0,4)&&[e.stars,e.wins,e.delivery,e.loyal].every(a=>t(a,0,1e7))&&i(e.guest,3,a=>t(a,-1,3))&&[Fi(n)%3,Fi(n)%3+1].includes(e.guest.length)&&e.plan&&typeof e.plan=="object"&&!Array.isArray(e.plan)&&Object.entries(e.plan).every(([a,s])=>t(+a,n.day,n.day+13)&&[-20,-10,10,20,30].includes(s))&&i(e.history,24,a=>a&&t(a.league,0,4)&&t(a.rank,1,5)&&[a.season,a.points,a.reward].every(Number.isFinite))&&i(e.bids,16,a=>a&&Number.isInteger(a.key)&&t(a.rival,0,3)&&typeof a.title=="string"&&[a.net,a.competitor,a.day].every(Number.isFinite)&&typeof a.won=="boolean")&&i(e.results,16,a=>a&&t(a.id,0,Ia.length-1)&&t(a.day,1,n.day)&&t(a.total,-3,9))}var ar=[["Sak\u0131z","Limandaki han","Klasik",2,8.5,0,32e4,26e3],["Kotor","K\xF6rfez oteli","Koleksiyon",4,8.9,1,74e4,59e3],["Taormina","Kayal\u0131k saray","\u0130mza",7,9.2,2,136e4,114e3]];function gc(n){let e=or(n);return(n.rating+pt(e.map(t=>qt(n,t).rating)))/(e.length+1)}function Vd(n,e){let t=ar[e];return!!t&&or(n).length>=t[3]&&gc(n)>=t[4]&&(n.season?.league||0)>=t[5]}function Lm(n,e){if(n.over||!Vd(n,e)||n.season?.licenses?.[e]||n.cash<ar[e][6])return!1;let t=ai(n);return t.licenses??(t.licenses={}),t.licenses[e]={begin:n.day,ok:0},wt(n,ar[e][0]+" \xB7 marka kurulumu",-ar[e][6]),Nt(n,ar[e][0]+" ile 28 g\xFCnl\xFCk isim hakk\u0131 s\xF6zle\u015Fmesi."),!0}function Bv(n,e){let t=ai(n);for(let i of Object.keys(t.licenses||{})){let r=ar[i],a=t.licenses[i],s=n.day-a.begin+1;if(gc(n)>=r[4]&&a.ok++,s%7===0){let o=a.ok>=5,l=o?7*r[7]:0;o?wt(n,r[0]+" \xB7 isim hakk\u0131",l):n.rating=ct(n.rating-.12,4,10),e(r[0]+" denetimi \xB7 "+a.ok+"/7 g\xFCn. "+(o?"\u0130sim hakk\u0131 +"+he(l):"\xD6deme yok, ana otel puan\u0131 \u22120,12.")+(s===28?" S\xF6zle\u015Fme bitti.":"")),a.ok=0,s===28&&delete t.licenses[i]}}}var Nv=n=>"assets/coast/"+n%10+".webp";function fr(n){let e=pi(n);return`<span class="facade"><i style="background-image:url('${Nv(n)}');background-position:${e%2?99.5:.5}% ${e>=2?99.5:.5}%"></i></span>`}var Im=["Marinadan kalkan guletlerle sakin koylara yelken a\xE7\u0131l\u0131yor.","Badem a\u011Fa\xE7lar\u0131n\u0131n alt\u0131nda yerel \xFCreticilerle tad\u0131m sofralar\u0131 kuruluyor.","R\xFCzg\xE2rl\u0131 koyda ilk kez s\xF6rf yapacak misafirlere ders veriliyor.","Dal\u0131\u015F ekibi k\xFC\xE7\xFCk gruplar\u0131 sabah teknesiyle a\xE7\u0131k denize \xE7\u0131kar\u0131yor.","Misafirler lag\xFCn\xFCn sakin sular\u0131nda rehberli bir geziye kat\u0131l\u0131yor.","Plajda \xF6zel servisli g\xF6lgelikler g\xFCnl\xFCk rezerve ediliyor.","G\xFCn bat\u0131m\u0131n\u0131n ard\u0131ndan terasta akustik konser ba\u015Fl\u0131yor.","Sabah y\xFCr\xFCy\xFC\u015F\xFC \xE7am orman\u0131ndan ge\xE7ip tenha bir koyda bitiyor.","Zeytinya\u011F\u0131 tad\u0131m\u0131nda misafirlere yerel \xFCreticiler e\u015Flik ediyor.","Rehberler g\xFCn\xFCn ilk \u0131\u015F\u0131\u011F\u0131yla kanyon rotas\u0131na \xE7\u0131k\u0131yor."],vc=[["site","Hotel","Otelim"],["priceDesk","TrendingUp","Fiyatlar"],["local","Compass","Deneyim"],["serviceDesk","Users","Hizmet"],["works","Building2","Yat\u0131r\u0131m"],["siteCash","ChartColumn","Finans"],["chain","Globe","Zincir"]];function Dm(n){let{btn:e,action:t,box:i,section:r,line:a,tiles:s,tile:o,bar:l,p:c,positive:u,cash:f,signed:h}=n,p=-1,x=0,g=(M,C)=>{M==="class"&&(p=C),M==="sort"&&(x=C),M==="reset"&&(p=-1)},m=M=>`<div class="buttons">${M.join("")}</div>`;function d(M,C){let L=We[M];return`<div class="handover">${_e("KeyRound",40)}<small>${C?"28 GECE K\u0130RALANDI":"DEV\u0130R TAMAMLANDI"}</small><h2>${L.name}</h2><p>${L.rooms} oda art\u0131k senin y\xF6netiminde.</p></div>`}function b(M,C,L){let E=We[C];return`<div class="overline">${_e("MapPin",15)} ${Os[pi(C)].toLocaleUpperCase("tr")} &nbsp; / &nbsp; ${E.rooms} ODA</div><h2>${E.name}</h2>
   <div class="heroInfo"><span>${L.sold} oda dolu</span> <i></i> ${e("open:siteCash",h(L.profit)+" bug\xFCn "+_e("ArrowUpRight",14))}</div>
   <div class="heroActions">${e("open:site",_e("SlidersHorizontal",17)+" Oteli y\xF6net","glass")}${e("switch:-1",_e("ArrowLeft",16)+" Bodrum\u2019a d\xF6n","glass")}</div>`}function A(M,C){let L=kt(M),E=We.filter(T=>C===1?M.owned.includes(T.id):C===2?M.owners[T.id]!=null:!M.owned.includes(T.id)&&M.owners[T.id]==null);E=E.filter(T=>p<0||pi(T.id)===p);let y=Oi(M),v=jt(M),D=E.map(T=>({...T,q:hn(M,T.id,M.day,y),cost:zs(M,T.id)}));D.sort((T,V)=>x===1?V.q.profit-T.q.profit:x===2?V.rooms-T.rooms:T.cost-V.cost);function U(T){let V=T.id,K=C===1,G=V===-1;return e(K?"switch:"+V:"property:"+V,`<div class="postcard">${G?'<span class="originalHotel"></span>':fr(V)}
    <small class="stamp">${_e(G?"Star":K?"KeyRound":M.owners[V]!=null?"Award":"BedDouble",14)}${G?"Ana otel":M.work?.id===V?"\u015Eantiyen":K?M.portfolio?.[V]?.until?"Kiral\u0131k":"Portf\xF6y\xFCm":Jt[M.owners[V]]||Os[pi(V)]}</small>
    <div class="cardName"><h2>${T.name}</h2><span>${T.rooms} oda &nbsp; \xB7 &nbsp; ${At(T.q.occ)} doluluk</span></div></div>
    <div class="cardBase"><div><small>${K?"G\xFCnl\xFCk k\xE2r":"Devir bedeli"}</small><b>${K?h(T.q.profit):he(T.cost)}</b></div>
    <span>${K?L===V?"Aktif":"Ge\xE7":"\u0130ncele"} ${_e("ArrowRight",14)}</span></div>`,"propertyCard"+(V===L?" active":""))}return`<div class="shelf">
    <div class="shelfTop"><div><small>MAREA &nbsp; / &nbsp; COLLECTION</small>
    <h2>K\u0131y\u0131daki oteller</h2></div>
    ${e("open:rank",_e("Award",17)+" S\u0131ralama","rankLink")}</div>
    <div class="totals">${_e("Building2",16)} ${1+M.owned.length} otel <i></i>${v.rooms+pt(M.owned.map(T=>We[T].rooms))} oda<i></i>${_e("Wallet",15)} ${f(M.cash)}</div>
    ${M.work?t("design:"+M.work.id,"\u015Eantiye \xB7 "+We[M.work.id].name,"Construction","secondary"):""}
    <div class="options">${["Pazar","Otellerim","Rakipler"].map((T,V)=>e("tab:"+V,T+" "+[40-M.owned.length-Object.keys(M.owners).length,M.owned.length+1,Object.keys(M.owners).length][V],V===C?"on":"")).join("")}</div>
    <div class="filterRow">${["T\xFCm\xFC","Maison","Marina","Palace","Grand"].map((T,V)=>e("filter:class:"+(V-1),T,V-1===p?"on":"")).join("")}</div>
    <div class="sortRow"><small>${C===2?"Rakip devir pay\u0131 %35":C===1?"Y\xF6netmek i\xE7in bir otel se\xE7":"Sat\u0131n al veya 28 gece kirala"}</small>${e("filter:sort:"+(x+1)%3,["Fiyat \u2191","K\xE2r \u2193","Oda \u2193"][x])}</div>
    <div class="shelfCards">${C===1&&p===-1?U({id:-1,name:"Marea Bodrum",rooms:v.rooms,q:{...v,profit:v.profit-v.branch}}):""}${D.map(U).join("")}</div>
    ${!D.length&&!(C===1&&p===-1)?c("Bu se\xE7imde otel yok. Di\u011Fer gruplar\u0131 inceleyebilirsin."):""}</div>`}function _(M,C,L){let E=We[C],y=hn(M,C),v=qt(M,C),D=C%10,[U,T,V]=Gd[D],K=zs(M,C),G=`<div class="postcard cover">${fr(C)}<div class="cardName"><small>${Os[pi(C)].toLocaleUpperCase("tr")} \xB7 ${y.rooms} ODA</small><h2>${E.name}</h2></div></div>`,ie=s(o("Doluluk",At(y.occ)),o("Gecelik",he(y.rate)),o("G\xFCnl\xFCk k\xE2r",h(y.profit),u(y.profit))),j=vc.slice(1,6).map(([ne,q,X])=>e("open:"+ne,_e(q,18)+X+_e("ChevronRight",15),"siteRow")).join(""),de=r(E.name,_t(y.rating,2)+" / 10")+ie,me=t("open:site","Otel \xF6zetine d\xF6n","ArrowLeft","secondary"),{entry:Se,rent:ke,buyout:He}=Bi(C),Ze=v.until?i(a("Kiral\u0131k \xB7 "+mt(v.until)+" son gece",he(ke)+" / g\xFCn")+c("Kira bitmeden sat\u0131n al\u0131rsan giri\u015F bedeli fiyattan d\xFC\u015Fer. Aksi halde yat\u0131r\u0131mlarla birlikte sahibine d\xF6ner.")+t("convert:"+C,"Tapuyu al \xB7 "+he(He),"KeyRound","primary",M.cash<He),"quest"):"",Fe=i(a("Oda cirosu",he(y.roomRevenue))+a("Ek hizmetler",he(y.extra))+a(T,he(y.tours))+a("Giderler",he(-y.costs+y.rent))+(y.rent?a("G\xFCnl\xFCk kira",he(-y.rent)):"")+"<hr>"+a("G\xFCnl\xFCk net",h(y.profit),u(y.profit)));if(L==="property")return M.work?.id===C?G+t("design:"+C,"Yenileme projesine d\xF6n","Construction"):G+ie+(!M.work&&M.owners[C]==null?t("design:"+C,"Yenileyerek devral \xB7 Plan \xE7iz","Construction","secondary"):"")+m([t("inspect:"+C,"3B \xF6n izleme","Footprints","secondary"),t("open:chain","Pazara d\xF6n","ArrowLeft","secondary")])+i(a("Sat\u0131c\u0131",Jt[M.owners[C]]||"Ba\u011F\u0131ms\u0131z i\u015Fletme")+a("Devir bedeli",he(K))+a("Kalan b\xFCt\xE7e",he(M.cash-K),u(M.cash-K))+t("buy:buy:"+C,"Sat\u0131n al ve otele ge\xE7","KeyRound","primary",K>M.cash))+(M.owners[C]==null?i(r("28 gece kirala")+a("Giri\u015F bedeli",he(Se))+a("G\xFCnl\xFCk kira",he(ke))+a("Bug\xFCn kira sonras\u0131",h(y.profit-ke),u(y.profit-ke))+a("28 gece tahmini",h(pt(Array.from({length:28},(ne,q)=>hn(M,C,M.day+q).profit-ke))-Se))+c("Tahmine giri\u015F bedeli d\xE2hil. Bu bedeli 28 gece i\xE7inde tapu fiyat\u0131ndan d\xFC\u015Febilirsin. Sat\u0131n almazsan yapt\u0131\u011F\u0131n yat\u0131r\u0131mlar otelde kal\u0131r, giri\u015F bedeli iade edilmez.")+t("lease:"+C,"Kirala \xB7 "+he(Se),"FileSignature","primary",M.cash<Se),"quest"):"")+(K>M.cash?c("Bu tesisi devralmak i\xE7in "+he(K-M.cash)+" daha gerekiyor."):"")+r(U)+c(Im[D])+r("Bug\xFCnk\xFC tahmin")+Fe;if(L==="site")return G+ie+Ze+t("open:season","Sezon merkezi","Award","secondary")+t("walk:1","Lobiden tura ba\u015Fla","Footprints","secondary")+r("\u015Eube y\xF6netimi",_t(y.rating,2)+" / 10")+j+t("open:chain","Otellerim","Globe","secondary")+t("switch:-1","Marea Bodrum\u2019a d\xF6n","ArrowLeft","secondary");if(L==="priceDesk")return de+i(a("Piyasa \xF6nerisi",he(y.guide))+a("Dolu oda",y.sold+" / "+y.rooms)+l(y.occ*100)+r("Gecelik fiyat")+`<div class="priceControl">${e("manage:price:-1",_e("Minus",18),"icon",'aria-label="250 lira azalt"')}<h2>${he(y.rate)}</h2>${e("manage:price:1",_e("Plus",18),"icon",'aria-label="250 lira art\u0131r"')}</div>`+c(v.rate?"Bu \u015Fubede sabit fiyat kullan\u0131l\u0131yor.":"Fiyat piyasa ve puanla birlikte g\xFCncelleniyor.")+t("manage:auto:0","Otomatik fiyat","RefreshCw","secondary",!v.rate))+r("Yedi g\xFCnl\xFCk tahmin")+Array.from({length:7},(ne,q)=>{if(v.until<M.day+q)return"";let X=hn(M,C,M.day+q);return a(mt(M.day+q)+" \xB7 "+At(X.occ),h(X.profit),u(X.profit))}).join("")+me;if(L==="serviceDesk")return de+r("Hizmet standard\u0131")+`<div class="options">${["Ekonomik","Klasik","\u0130mza"].map((ne,q)=>e("manage:service:"+q,ne,v.service===q?"on":"")).join("")}</div>`+c("Hizmet seviyesi maliyeti, talebi ve kapan\u0131\u015Fta misafir puan\u0131n\u0131 etkiler.")+i(a("Bug\xFCnk\xFC puan",_t(y.rating,2))+a("Beklenen hizmet puan\u0131",_t(y.target,2))+l(y.target*10))+Fe+me;if(L==="local")return G+r(U)+c(Im[D])+i(a("G\xFCnl\xFCk organizasyon",he(200*Math.round(y.rooms*.7)))+a("Kat\u0131l\u0131mc\u0131",y.guests+" ki\u015Fi")+a("Kat\u0131l\u0131mc\u0131 ba\u015F\u0131na",he(820+30*D))+a("Beklenen ciro",he(y.tours))+t("manage:experience:0",T+(v.experience?" \xB7 Kapat":" \xB7 A\xE7"),V,v.experience?"secondary":"primary"))+ie+me;if(L==="works")return de+Ze+r("Kal\u0131c\u0131 yat\u0131r\u0131mlar",f(M.cash))+_c.map(([ne,q,X],ee)=>{let te=v.projects[ee],xe=Mc(M,C,ee);return i(a(_e(X,18)+" "+ne,te+" / 3")+l(te*100/3)+c(q)+(te===3?c("Tamamland\u0131"):t("manage:project:"+ee,"Geli\u015Ftir \xB7 "+he(xe),"","secondary",xe>M.cash)))}).join("")+me;if(L==="siteCash")return de+Fe+Ze+r("Yat\u0131r\u0131m\u0131n geri d\xF6n\xFC\u015F\xFC")+i(a("Takip edilen g\xFCn",v.nights)+a("Toplam yat\u0131r\u0131m",he(v.paid))+a("Birikmi\u015F k\xE2r",h(v.earned),u(v.earned))+(v.paid?a("Kar\u015F\u0131lanan pay",At(v.earned/v.paid))+l(100*v.earned/v.paid):c("Mali takip bu s\xFCr\xFCmde ba\u015Flad\u0131.")))+c("Net sonu\xE7 grup kasas\u0131na otomatik eklenir. Grup raporu t\xFCm tesislerin toplam\u0131n\u0131 g\xF6sterir.")+t("open:finance","Grup finans\u0131","ChartColumn","secondary")+me}return{gallery:A,sitePanel:_,hud:b,init:g,welcome:d}}var Wd=[["Bo\u015F","Plus"],["S\xFCit","BedDouble"],["Cabana","PalmTree"],["Enerji","Sun"],["Lobi","ConciergeBell"],["Havuz","Waves"]],qd=(n,e)=>n.work?.id===e;function Um(n){let e=Array(12).fill(0);return e[n%4]=4,e[4+(n*3+1)%4]=5,e}function Gr(n,e){let t=We[n],i=[0,0,0],r=[],a=e.indexOf(4),s=e.indexOf(5),o=(h,p)=>Math.abs(h%4-p%4)+Math.abs(Math.floor(h/4)-Math.floor(p/4))===1,l=0;e.forEach((h,p)=>{if(!h||h>3)return;l++,(h===1?p>=8||o(p,a):h===2?o(p,s):p<4)&&i[h-1]<3&&(i[h-1]++,r.push(p))});let c=7+l*2+pi(n)*3,u=Math.round(t.price*.25),f=Math.round(t.price*(.64+.04*l));return{projects:i,good:r,size:l,days:c,deposit:u,total:f,balance:f-u}}function Fm(n,e){return We[n]&&Array.isArray(e)&&e.length===12&&Um(n).every((t,i)=>t?e[i]===t:[0,1,2,3].includes(e[i]))}function Bm(n){let e=n.work;if(e===void 0)return!0;if(!e||!Number.isInteger(e.id)||!Fm(e.id,e.grid)||n.owners[e.id]!=null||n.owned.includes(e.id))return!1;let t=Gr(e.id,e.grid);return t.size>=4&&t.size<=6&&Number.isInteger(e.begin)&&e.begin>=1&&e.begin<=n.day&&e.due===e.begin+t.days}function Ov(n,e,t){if(n.work||n.over||n.owned.includes(e)||n.owners[e]!=null||!Fm(e,t))return!1;let i=Gr(e,t);return i.size<4||i.size>6||i.deposit>n.cash?!1:(n.work={id:e,grid:[...t],begin:n.day,due:n.day+i.days},wt(n,We[e].name+" \xB7 yenileme avans\u0131",-i.deposit),Nt(n,We[e].name+" kapand\u0131. Yenileme "+mt(n.work.due)+" tarihinde bitecek."),!0)}function Nm(n){if(!n.work||n.over||n.day<n.work.due)return!1;let{id:e,grid:t}=n.work,i=Gr(e,t);return n.cash<i.balance?!1:(wt(n,We[e].name+" \xB7 teslim",-i.balance),n.portfolio??(n.portfolio={}),n.portfolio[e]={...qt(n,e),projects:i.projects,open:n.day,paid:i.total,blueprint:t},n.owned.push(e),n.selected=e,Nt(n,We[e].name+" yenilendi ve hizmete girdi."),delete n.work,!0)}function Om(n){return!n.work||n.over?!1:(Nt(n,We[n.work.id].name+" projesinden vazge\xE7ildi. Avans iade edilmedi."),delete n.work,!0)}function zm({btn:n,action:e,section:t,line:i,bar:r,box:a,p:s,signed:o}){let l,c,u,f=(x,g)=>{l=x.work?.id??g,c=x.work?.grid??Um(l),u=1},h=(x,g)=>{if(!(x.work||c[g]>=4)){if(!c[g]&&Gr(l,c).size>=6)return"En fazla 6 alan. Kald\u0131rmak i\xE7in se\xE7ili par\xE7aya tekrar dokun.";c[g]=c[g]===u?0:u}};function p(x){let g=Gr(l,c),m=We[l],d=x.work,b={...qt(x,l),projects:g.projects},A=hn({...x,portfolio:{...x.portfolio,[l]:b}},l,Math.max(d?.due||x.day+g.days,x.day)),M='<div class="blueprint"><small>KUZEY &nbsp; / &nbsp; \xC7ATI</small><div>'+c.map((E,y)=>n("plot:"+y,_e(Wd[E][1],21)+"<span>"+(E?Wd[E][0]:String.fromCharCode(65+Math.floor(y/4))+(y%4+1))+"</span>",E>3?"fixed":g.good.includes(y)?"fits":E?"poor":"",E>3||d?"disabled":"")).join("")+"</div><small>G\xDCNEY &nbsp; / &nbsp; DEN\u0130Z</small></div>",C='<div class="options">'+Wd.slice(1,4).map(([E,y],v)=>n("material:"+(v+1),_e(y,15)+E,u===v+1?"on":"")).join("")+"</div>",L=d?a(i(d.due>x.day?"\u015Eantiye \xB7 "+(d.due-x.day)+" g\xFCn kald\u0131":"Teslim haz\u0131r",mt(d.due))+r((x.day-d.begin)*100/g.days)+s("Avans \xF6dendi. Teslim alana kadar kalan \xF6deme bekler ve tesis gelir \xFCretmez.")):"";return'<div class="spread"><div>'+t(m.name,g.size+" / 6 alan")+(d?L:C)+M+(d?"":s("Par\xE7ay\u0131 se\xE7ip plana dokun. Ayn\u0131 par\xE7ayla tekrar dokunursan kald\u0131r\u0131rs\u0131n. Ye\u015Fil alanlar a\xE7\u0131l\u0131\u015Fta yat\u0131r\u0131m seviyesi kazand\u0131r\u0131r. Turuncu alanlar yaln\u0131zca maliyet getirir."))+i("S\xFCit \xB7 deniz hatt\u0131 veya lobi yan\u0131",g.projects[0]+" / 3")+i("Cabana \xB7 havuz yan\u0131",g.projects[1]+" / 3")+i("Enerji \xB7 kuzey hatt\u0131",g.projects[2]+" / 3")+s("Kom\u015Fulukta \xE7apraz say\u0131lmaz.")+'</div><div><div class="postcard cover">'+fr(l)+'<div class="cardName"><small>TESL\u0130M HEDEF\u0130 \xB7 '+m.rooms+" ODA</small><h2>"+m.name+"</h2></div></div>"+i("Do\u011Frudan sat\u0131n alma",he(m.price))+i("Proje maliyeti \xB7 "+g.days+" g\xFCn",he(g.total),"green")+i("\u0130lk \xF6deme",he(g.deposit))+i("Teslimde kalan",he(g.balance))+i("Ortak kasa",he(x.cash))+i("A\xE7\u0131l\u0131\u015F g\xFCn\xFC tahmini k\xE2r",o(A.profit))+(d?e("handover","Teslim al \xB7 "+he(g.balance),"KeyRound","primary",x.day<d.due||x.cash<g.balance)+e("open:season","Sezona d\xF6n","ArrowLeft","secondary")+e("open:cancelWork","Projeden vazge\xE7","X","secondary"):s("4\u20136 alan yerle\u015Ftir. Proje boyunca tesis kapal\u0131 kal\u0131r, rakipler alamaz. Tek seferde bir yenileme yapabilirsin. Vazge\xE7ersen avans yanar.")+e("construct","Ba\u015Flat \xB7 "+he(g.deposit),"Construction","primary",g.size<4||x.cash<g.deposit)+e("property:"+l,"Teklife d\xF6n","ArrowLeft","secondary"))+"</div></div>"}return{init:f,paint:h,select:x=>u=x,render:p,submit:x=>Ov(x,l,c)}}var ct=(n,e,t)=>Math.min(t,Math.max(e,n)),pt=n=>n.reduce((e,t)=>e+t,0),Lt=Math.round,he=n=>Lt(n).toLocaleString("tr-TR")+" \u20BA",At=n=>"%"+Lt(n*100),_t=(n,e=1)=>n.toFixed(e).replace(".",","),ur=n=>new Date(Date.UTC(2027,5,n)),mt=(n,e={day:"numeric",month:"long"})=>ur(n).toLocaleDateString("tr-TR",{...e,timeZone:"UTC"});function ft(n,e=0){let t=Math.imul(2654435761,n+1)^Math.imul(1597334677,e+9);return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}var Yd=["Bah\xE7e Deluxe","Deniz Deluxe","Panorama S\xFCit"],pr=[4600,6800,10200],Sc=["\xD6n b\xFCro","Kat hizmetleri","Mutfak & servis","Teknik servis"],bc=[1580,1360,1650,1850],dr=[["Sahil kanad\u0131","BedDouble",142e4,"Her katta 6 bah\xE7e, 3 deniz odas\u0131 ve 1 s\xFCit a\xE7ar.",3],["Ala\xE7at\u0131 mutfa\u011F\u0131","Utensils",335e3,"Konaklayan oda ba\u015F\u0131na 320 \u20BA ek sat\u0131\u015F ve daha y\xFCksek talep.",3],["Cabana kul\xFCb\xFC","Umbrella",48e4,"Havuzda \xF6zel alan a\xE7ar. G\xFCne\u015Fli g\xFCnlerde oda ba\u015F\u0131na 420 \u20BA ek sat\u0131\u015F.",3],["Ta\u015F spa","Waves",65e4,"Oda ba\u015F\u0131na 380 \u20BA ek sat\u0131\u015F, k\u0131\u015F aylar\u0131nda daha g\xFC\xE7l\xFC talep.",3],["Tasar\u0131m s\xFCitler","Gem",715e3,"T\xFCm oda s\u0131n\u0131flar\u0131n\u0131n piyasa de\u011Ferini %6 art\u0131r\u0131r.",4],["G\xFCne\u015F panelleri","Sun",49e4,"G\xFCnl\xFCk sabit giderleri %16 d\xFC\u015F\xFCr\xFCr.",3],["Do\u011Frudan sat\u0131\u015F","Globe",375e3,"Her a\u015Famada sat\u0131\u015Flar\u0131n 10 puan\u0131n\u0131 komisyonsuz kanala ta\u015F\u0131r.",4]],wc=(n,e)=>Lt(dr[e][2]*1.65**n.level[e]/1e3)*1e3,Tc=n=>[22+6*n.level[0],10+3*n.level[0],4+n.level[0]],Gs=n=>pt(Tc(n)),lr=["Poyraz Travel","Nereid Holidays","Lale Turizm","Opal Reisen","Maris Events","Atlas Escapes"],Jt=["Luna Collection","Riva Hotels","Vento Group","Solis Resorts"],Hm=["G\xF6cek","Dat\xE7a","Ala\xE7at\u0131","Ka\u015F","Fethiye","\xC7e\u015Fme","Bodrum","Marmaris","Ayval\u0131k","Antalya"],We=Array.from({length:40},(n,e)=>{let t=Math.floor(e/10),i=18+t*42+Math.floor(ft(e,23)*20);return{id:e,rooms:i,name:Hm[e%10]+" "+["Maison","Marina","Palace","Grand"][t],price:Lt(i*(123e3+t*31e3+ft(e,25)*46e3)/1e4)*1e4}}),Xd=[["\u0130skelede bir ak\u015Fam","Bir tekne kaptan\u0131, 24 konu\u011Funa g\xFCn bat\u0131m\u0131 sofras\u0131 ay\u0131rmak istiyor. \u015Eefin ekibi ek mesai yapacak.","\xD6zel men\xFC haz\u0131rla",18500,.06,-5,"Sadece i\xE7ecek sun",6200,.01,0,"Utensils"],["S\xFCitte klima ar\u0131zas\u0131","Balay\u0131 \xE7ifti geceyi s\u0131cakta ge\xE7irmi\u015F. \xC7\u0131k\u0131\u015F \xF6ncesi telafi bekliyorlar.","Tekne turu hediye et",-9600,.09,0,"\xD6z\xFCr notu b\u0131rak",0,-.1,0,"Wrench"],["Sezonun ilk d\xFC\u011F\xFCn\xFC","Bir \xE7ift, iskelede d\xFC\u011F\xFCn provas\u0131 talep ediyor. Sessizlik isteyen m\xFCdavimler de otelde.","\u0130skeleyi kapat",34e3,-.09,-4,"Sakin bir kokteyl d\xFCzenle",8700,.035,-2,"Heart"],["Erken var\u0131\u015F","Sabah u\xE7a\u011F\u0131yla gelen bir grup odalar\u0131n\u0131 bekliyor. Havuz hen\xFCz a\xE7\u0131lmad\u0131.","Ekibe mesai yaz",-5200,.075,3,"Normal saati beklet",0,-.07,0,"Clock"],["Usta \u015Fefin daveti","Yerel \xFCreticilerin kat\u0131laca\u011F\u0131 bir tad\u0131m gecesi i\xE7in karar vermen gerekiyor.","Teras\u0131 a\xE7",12100,.04,-5,"Ekibe izin ver",-2500,0,9,"Utensils"],["\u0130skelede bak\u0131m","Ah\u015Fap iskeledeki y\u0131pranmay\u0131 teknik ekip bildirdi.","Bug\xFCn onar",-11e3,.04,-1,"\u0130skeleyi kapat",-1200,-.09,2,"Anchor"],["Son dakika \xE7ekimi","Bir moda markas\u0131 havuz ba\u015F\u0131nda \xFC\xE7 saatlik \xE7ekim yapmak istiyor.","\xC7ekime izin ver",25500,-.08,-3,"Havuzu a\xE7\u0131k tut",0,.025,0,"Camera"],["Y\u0131ld\xF6n\xFCm\xFC s\xFCrprizi","Be\u015Finci kez gelen misafirlerimiz bu ak\u015Fam evlilik y\u0131ld\xF6n\xFCm\xFCn\xFC kutluyor.","Odalar\u0131na \xE7i\xE7ek yolla",-3300,.065,1,"Kart imzala",-250,.01,0,"Gift"],["Tedarik s\u0131k\u0131nt\u0131s\u0131","Kahvalt\u0131da kulland\u0131\u011F\u0131m\u0131z mandalina re\xE7eli t\xFCkeniyor. K\xF6y kooperatifinde stok var.","Yerel \xFCr\xFCn al",-5800,.07,3,"Men\xFCy\xFC daralt",3100,-.055,0,"Coffee"],["Servis plan\u0131","Ge\xE7 u\xE7u\u015Fu olan konuklar\u0131m\u0131z otelden ayr\u0131lmadan \xF6nce dinlenmek istiyor.","Lobide ikram yap",-2100,.045,-1,"\xDCcretli transfer sat",6700,-.02,1,"ConciergeBell"],["Marinada yar\u0131\u015F","Yelkenciler sabah 05.00\u2019te kahvalt\u0131 talep ediyor.","\xD6zel b\xFCfe a\xE7",16e3,.045,-7,"Paket haz\u0131rla",2400,.005,0,"Sailboat"],["Gece vardiyas\u0131","Gece m\xFCd\xFCr\xFC yo\u011Fun vardiya sonras\u0131 iki \xE7al\u0131\u015Fan\u0131n\u0131n dinlenmesini istiyor.","Takviye personel \xE7a\u011F\u0131r",-7400,.025,11,"Ekibi vardiyada tut",0,-.025,-5,"Users"],["Zeytin hasad\u0131","Bir \xFCretici, bah\xE7esinde misafirlerimize \xF6zel hasat gezisi teklif etti.","Tur d\xFCzenle",12400,.025,-4,"Personel gezisi yap",-4800,0,12,"Leaf"],["Misafir yorumu","\xC7ocu\u011Funun kaybolan oyunca\u011F\u0131 i\xE7in bir aile resepsiyondan yard\u0131m bekliyor.","Yeni oyuncak al",-1700,.06,1,"Arama kayd\u0131 a\xE7",0,-.01,0,"MessageCircle"],["K\u0131y\u0131 temizli\u011Fi","Yak\u0131ndaki koyun temizli\u011Fi i\xE7in g\xF6n\xFCll\xFC ekip toplan\u0131yor.","Ula\u015F\u0131m\u0131 \xFCstlen",-6500,.075,6,"Sadece su g\xF6nder",-900,.01,1,"Waves"],["Terasta konser","Akustik m\xFCzik grubu bir gecelik sahne teklif ediyor.","Biletli etkinlik yap",19800,-.055,-3,"Dinleti d\xFCzenle",-4500,.055,2,"Music"]],Ua=n=>Xd[n===1?0:Math.floor(ft(n,51)*Xd.length)],Da=[["\u0130lk misafirler","Lobide bug\xFCn\xFCn karar\u0131n\u0131 ver.",n=>+!!n.decision,1,12e3],["Masada ilk imza","Bir acente veya grup kontrat\u0131 imzala.",n=>n.signed,1,35e3],["S\xF6z\xFCn\xFC tut","K\xE2rl\u0131 bir g\xFCn kapat.",n=>n.green,1,25e3],["\u0130z b\u0131rak","\u0130lk kal\u0131c\u0131 yat\u0131r\u0131m\u0131 tamamla.",n=>pt(n.level),1,55e3],["Dolu dolu","En az %85 dolulukla \xFC\xE7 g\xFCn kapat.",n=>n.full,3,7e4],["Ev sahibi","On g\xFCn boyunca k\xE2r et.",n=>n.green,10,12e4],["M\xFCdavimler","Bir g\xFCn\xFC 9,0 ve \xFCzeri puanla kapat.",n=>n.best*10,90,15e4],["Yeni kanat","Otelini 46 odaya \xE7\u0131kar.",Gs,46,2e5],["\u0130lk \u015Fube","\u0130kinci tesisi sat\u0131n al.",n=>or(n).length,1,25e4],["Ad\u0131n\u0131 duyur","Otuz g\xFCn k\xE2r et.",n=>n.green,30,38e4],["Ege zinciri","Ana otelinle birlikte 4 tesise ula\u015F.",n=>n.owned.length+1,4,5e5],["K\u0131y\u0131lar\u0131n sahibi","10 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,10,1e6],["Marea miras\u0131","20 oteli ayn\u0131 anda y\xF6net.",n=>n.owned.length+1,20,25e5],["T\xFCm k\u0131y\u0131","K\u0131rk tesisi de portf\xF6y\xFCne kat.",n=>or(n).length,40,5e6]];function Fa(n){if(n.goal<Da.length)return Da[n.goal];let e=(n.goal-Da.length+1)*365;return["Bir y\u0131l daha","\u0130\u015Fletmeni "+e+" g\xFCn a\xE7\u0131k tut.",t=>t.day-1,e,1e6]}function mi(){return{v:1,day:1,minute:540,cash:125e4,rates:pr.slice(),staff:[3,5,5,2],level:dr.map(()=>0),rating:8.6,condition:94,morale:84,training:0,decision:0,boost:0,contracts:[],closed:[],talk:{},signed:0,goal:0,best:0,full:0,green:0,history:[],notes:[],owned:[],owners:{},debt:0,term:0,service:1,menu:1,pool:1,ledger:[],auto:!1,maintenance:!1,seen:0,over:!1,total:0,yearProfit:0}}function wt(n,e,t){n.cash+=t,n.ledger.push([e,t])}function Nt(n,e){n.notes.unshift([n.day,e]),n.notes.length=Math.min(40,n.notes.length)}function Ba(n){let e=[];for(;;){let[t,,i,r,a]=Fa(n);if(i(n)+1e-8<r)break;n.goal++,wt(n,t,a),e.push(t+" \xB7 +"+he(a)),Nt(n,e.at(-1))}return e}function Oi(n,e=n.day){let t=ur(e).getUTCMonth(),i=[5,6].includes(ur(e).getUTCDay()),r=e!==1&&ft(e,34)<[.38,.35,.24,.18,.13,.05,.01,.025,.08,.16,.29,.42][t],a=[14,15,18,22,25,29,33,34,29,24,19,15][t]+Math.floor(ft(e,98)*5)-2-(r?3:0),s=e%27>=23?"Yelken haftas\u0131":e%19===8?"Gastronomi festivali":e%39===16?"Marina konseri":"",o=[.49,.5,.58,.7,.84,1,1.13,1.16,.99,.78,.6,.56][t],l=o+(i?.105:0)+(s?.21:0)-(r?.08:0)+(e===1?0:(ft(e,13)-.5)*.13),c=.53+o*.47+(i?.09:0)+(s?.15:0)+(ft(e,16)-.5)*.06,u=Jt.map((f,h)=>Lt(4600*(c+(h-1.5)*.058+(ft(e,54+h)-.5)*.085)/50)*50);return{rain:r,temperature:a,fest:s,demand:l,competitors:u,index:pt(u)/4/4600,weekend:i,season:o}}var hr=(n,e=n.day)=>pr.map(t=>Lt(t*Oi(n,e).index*(1+n.level[4]*.06+(n.rating-8.5)*.03)/50)*50);function Na(n){return[0,1,2].map(e=>{let t=n.day,i=e+32,r=Lt(ft(t,i)*3)+[4,6,8][e],a=[7,14,3][e],s=[.16,.2,.06][e],o=Lt(4600*Oi(n).index*(1+n.level[4]*.06)*(1+.05*ft(t,i+3))/50)*50,l=[.1,.14,0][e],c=[.3,.6,.15][e],u=n.talk[e]||0,f=Lt(o*(1-l)*(1-s)*(1+u*.05));return{i:e,agent:lr[(t-1+e*2)%6],q:r,n:a,rack:o,eb:l,av:c,commission:s,counter:u,net:f,amount:r*f*a,advance:Math.floor(f*r*c)*a,limit:1+Math.floor(ft(t,i+10)*3)}})}var Ws=(n,e,t)=>t>=Math.max(n.day,e.start||0)&&t<Math.max(n.day,e.start||0)+e.left;function hi(n,e=14,t=n.day){let i=0;for(let r=t;r<t+e;r++)i=Math.max(i,pt(n.contracts.filter(a=>Ws(n,a,r)).map(a=>a.q)));return Tc(n)[0]-i}function Kd(n,e){let t=Na(n)[e];return!t||hi(n,t.n)<t.q||n.closed.includes(e)?!1:(n.contracts.push({...t,left:t.n}),n.signed++,n.closed.push(e),wt(n,t.agent+" avans\u0131",t.advance),Nt(n,t.agent+" ile "+t.q+" oda, "+t.n+" gece garantili sat\u0131\u015F."),!0)}function $d(n,e){let t=Na(n)[e];return!t||n.closed.includes(e)?!1:t.counter>=t.limit?(n.closed.push(e),!1):(n.talk[e]=t.counter+1,!0)}function qs(n,e){if(n.decision||![1,2].includes(e))return;let t=Ua(n.day),i=e===1?2:6;n.decision=e,wt(n,t[i],t[i+1]),n.rating=ct(n.rating+t[i+2],4,10),n.morale=ct(n.morale+t[i+3],15,100),Nt(n,t[0]+" \xB7 "+t[i])}var Hs=15e5,Xs=28e3,zs=(n,e)=>Lt(We[e].price*(n.owners[e]!==void 0?1.35:1)),Gd=[["Koyda g\xFCn bat\u0131m\u0131","Yelken turu","Sailboat"],["Badem bah\xE7esi","Bah\xE7ede tad\u0131m","Leaf"],["R\xFCzg\xE2r kul\xFCb\xFC","S\xF6rf dersi","Waves"],["Sualt\u0131 ke\u015Ffi","Dal\u0131\u015F turu","Anchor"],["\xD6l\xFCdeniz rotas\u0131","Lag\xFCn turu","Sun"],["Plaj kul\xFCb\xFC","Cabana servisi","PalmTree"],["Marina geceleri","Teras konseri","Music"],["\xC7am orman\u0131","Orman y\xFCr\xFCy\xFC\u015F\xFC","Leaf"],["Zeytin hasad\u0131","Zeytinya\u011F\u0131 tad\u0131m\u0131","Utensils"],["Toros rotas\u0131","Kanyon gezisi","Compass"]],Os=["Butik otel","Yat oteli","Saray oteli","B\xFCy\xFCk resort"],_c=[["Tasar\u0131m odalar","Piyasa fiyat\u0131n\u0131 her seviyede %7 y\xFCkseltir.","Armchair"],["\xD6zel cabana","Her dolu oda i\xE7in 240 \u20BA net ek sat\u0131\u015F sa\u011Flar.","PalmTree"],["G\xFCne\u015F enerjisi","Sabit gideri her seviyede %12 d\xFC\u015F\xFCr\xFCr.","Sun"]],pi=n=>Math.floor(n/10),kt=n=>n.owned.includes(n.selected)?n.selected:-1,qt=(n,e)=>n.portfolio?.[e]||{rate:0,service:1,projects:[0,0,0],rating:8.2+ft(e,50)*.63,open:0,experience:!1,nights:0,earned:0,paid:0};function hn(n,e,t=n.day,i=Oi(n,t)){let r=We[e],a=qt(n,e),s=pi(e),o=e%10,{rooms:l}=r,{projects:c,service:u,rating:f}=a,h=i,p=h.demand+(ft(t,236+o)-.5)*.135+(o===9&&h.season<.8?.19:0),x=50*Lt((4050+s*680+o*48)*h.index*(1+.07*c[0]+.028*(f-8.5))/50),g=a.rate||x,m=(p*.815+.052*(f-8.4)+.014*(n.rating-8)+.034*(u-1))*Math.exp(-1.63*(g/x-1)),d=ct(Lt(l*m),0,l),b=d/l,A=d*g,_=d*(c[1]*240+[190,410,735][u]),M=Lt(d*(a.experience?(h.rain?.11:.35)+ft(e,t+152)*.26:0)),C=M*(820+30*o),L=Lt(l*(920+s*115)*(1-.12*c[2])*(1-.05*Fs(n,3)))+(a.experience?200*Lt(l*.7):0),E=a.until?Bi(e).rent:0,y=E+Lt(A*.137)+L+d*(1240+s*145+[0,395,886][u]),v=A+_+C-y,D=ct(8.55+.56*(u-1)+c[0]*.13+c[1]*.08+(a.experience?.21:0)-Math.max(0,g/x-1)*2.3-Math.max(0,b-.93)*2.2,4,10);return{id:e,rooms:l,guide:x,rate:g,sold:d,occ:b,profit:v,roomRevenue:A,extra:_,tours:C,rent:E,costs:y,guests:M,target:D,rating:f,m:h}}function Vm(n,e,t=n.day){return pt(n.owned.map(i=>n.portfolio?.[i]?.until<t?0:hn(n,i,t,e).profit))}function Mc(n,e,t){let i=qt(n,e);return 1e3*Lt(We[e].rooms*[19,12,15][t]*(1+i.projects[t]*.7))}function Zd(n,e,t,i){if(!n.owned.includes(e)||n.over)return"\xD6nce tesisi devral.";let r=qt(n,e);if(t==="service"&&[0,1,2].includes(i))r.service=i;else if(t==="experience")r.experience=!r.experience;else if(t==="auto")r.rate=0;else if(t==="price"&&[-1,1].includes(i))r.rate=ct(hn(n,e).rate+i*250,1500,21500);else if(t==="project"&&[0,1,2].includes(i)){if(r.projects[i]>=3)return"Bu yat\u0131r\u0131m tamamland\u0131.";let a=Mc(n,e,i);if(n.cash<a)return"Ortak kasada yeterli para yok.";let s=We[e].name+" \xB7 "+_c[i][0];wt(n,s,-a),Nt(n,s),r.projects[i]++,r.paid+=a}else return"Ge\xE7ersiz se\xE7im.";return n.portfolio??(n.portfolio={}),n.portfolio[e]=r,""}function Hv(n,e){if(n.owned.length){n.portfolio??(n.portfolio={});for(let t of n.owned){let i=qt(n,t),r=hn(n,t,n.day,e);i.earned+=r.profit,i.nights++,i.rating=ct(i.rating+(r.target-i.rating)*.19,4,10),n.portfolio[t]=i}}}function Vv(n){return n.selected!==void 0&&n.selected!==-1&&!n.owned.includes(n.selected)?!1:n.portfolio?Array.isArray(n.portfolio)||typeof n.portfolio!="object"?!1:Object.entries(n.portfolio).every(([e,t])=>String(+e)===e&&n.owned.includes(Number(e))&&t&&typeof t=="object"&&Number.isInteger(t.rate)&&(t.rate===0||t.rate>=1500&&t.rate<=21500)&&[0,1,2].includes(t.service)&&Array.isArray(t.projects)&&t.projects.length===3&&t.projects.every(i=>Number.isInteger(i)&&i>=0&&i<=3)&&typeof t.experience=="boolean"&&[t.rating,t.nights,t.paid,t.earned,t.open].every(Number.isFinite)&&t.rating>=4&&t.rating<=10):n.portfolio===void 0}function Gm(n,e){let t=[Math.ceil(e/12),Math.ceil(e/6),Math.ceil(e*(n.menu===2?.205:.166)),Math.ceil(Gs(n)/22)],i=t.map((r,a)=>ct(n.staff[a]/Math.max(1,r),0,1.12));return{need:t,coverage:i,eff:pt(i)/4}}function jt(n,e=n.day){let t=Oi(n,e),i=Tc(n),r=Gs(n),a=n.contracts.filter(T=>Ws(n,T,e)),s=pt(a.map(T=>T.q)),o=pt(a.map(T=>T.net*T.q)),l=pt(a.map(T=>T.advance/T.n)),c=km(n,e,n.auto&&e>n.day?hr(n,e):n.rates),u=hr(n,e),f=i.map((T,V)=>{let K=.78*t.demand+(n.rating-8.6)*.055+(n.condition-90)*.0025+(n.service-1)*.034+Math.max(0,n.boost-(e-n.day))*.025+n.level[1]*.013+n.level[3]*(t.season<.86?.052:.009)+(n.pool?0:-.042),G=c[V]/u[V],ie=K*Math.exp(-1.72*(G-1))*(.97+ft(e,9+V)*.07);return ct(Lt(T*ie),0,T-(V?0:s))}),h=pt(f)+s,p=h/r,x=pt(f.map((T,V)=>T*c[V])),g=x+o,m=ct(.32+Fs(n,0)*.04+Math.min(.12,(n.season?.loyal||0)*.01)+.1*n.level[6]+(n.rating-8.5)*.035+(n.boost>e-n.day?.17:0),0,.94),d=Lt(x*(1-m)*.18),b=h*([400,820,1420][n.menu]+320*n.level[1]+(n.pool?(t.rain?80:420)*n.level[2]+175:0)+380*n.level[3]),A=Lt((1-.04*Fs(n,1))*h*([590,780,1020][n.service]+[230,450,850][n.menu]+n.level[1]*125+n.level[3]*125+n.level[2]*88)),_=pt(n.staff.map((T,V)=>T*bc[V])),M=Lt((14200+r*2480/10+(n.pool?4300:0))*(1-.16*n.level[5])),C=Vm(n,t,e),L=n.term>e-n.day?Xs:0,E=g+b-d-A-_-M+C-(L?3e3:0),y=E-l-(L?25e3:0),v=Gm(n,h),D=h===s?1:x/Math.max(1,pt(f.map((T,V)=>T*u[V]))),U=ct(8.95+.12*Fs(n,2)+(v.eff-1)*3.8+(n.condition-90)*.022+(n.morale-80)*.018+(n.service-1)*.38+(n.menu-1)*.18+n.training*.11+n.level[4]*.035-(n.pool?0:.36)-Math.max(0,D-1.02)*2.6,4,10);return{m:t,inv:i,rooms:r,sold:f,count:h,rates:c,guaranteed:s,occ:p,deal:o,individual:x,fee:d,direct:m,extra:b,serviceCost:A,payroll:_,fixed:M,revenue:g,profit:E,branch:C,flow:y,offset:l,crew:v,satisfaction:U,installment:L,adr:Lt(g/Math.max(1,h)),revpar:Lt(g/r)}}function Vs(n,e,t){let i=e==="buy"?zs(n,t):e==="build"?wc(n,t):{care:34e3,teach:6e4,boost:24e3,rest:18e3}[e];if(!i||i>n.cash)return"Bu i\u015Flem i\xE7in kasada yeterli para yok.";let r;if(e==="build"){if(n.level[t]>=dr[t][4])return"Son a\u015Famaya ula\u015Ft\u0131n.";r=dr[t][0],n.level[t]++}else if(e==="buy"){if(qd(n,t))return"Tesis yenileniyor.";if(n.owned.includes(t))return"Bu tesis zaten sana ait.";r=We[t].name,n.owned.push(t),n.selected=t,n.portfolio??(n.portfolio={}),n.portfolio[t]={...qt(n,t),paid:i,open:n.day},delete n.owners[t]}else if(e==="care"){if(n.condition>=100||n.maintenance)return"Bak\u0131m tamamland\u0131.";r="Genel bak\u0131m",n.condition=Math.min(100,n.condition+28),n.maintenance=!0}else if(e==="teach"){if(n.training>=5)return"T\xFCm e\u011Fitimleri tamamlad\u0131n.";r="Ekip e\u011Fitimi",n.training++,n.morale=ct(n.morale+8,15,100)}else if(e==="boost"){if(n.boost)return"Kampanya h\xE2l\xE2 aktif.";r="Dijital kampanya",n.boost=4}else if(e==="rest"){if(n.morale>=100)return"Ekip morali tam.";r="Ekip primi",n.morale=Math.min(100,n.morale+18)}else return"Ge\xE7ersiz i\u015Flem.";return wt(n,r,-i),Nt(n,r+" \xB7 "+he(-i)),""}function Jd(n){return Array.from({length:7},(e,t)=>jt(n,n.day+t))}function Ac(n){if(n.over)return;n.decision||qs(n,2);let e=jt(n),t=n.cash-pt(n.ledger.map(c=>c[1]));Hv(n,e.m),n.cash+=e.flow,n.total+=e.profit,n.yearProfit+=e.profit,n.debt&&(n.term--,n.debt-=25e3),n.rating=ct(n.rating+(e.satisfaction-n.rating)*.16,4,10),n.morale=ct(n.morale+ct((e.crew.eff-1)*16,-8,2)+n.training*.18-.65,15,100),n.condition=ct(n.condition-(.65+.8*e.occ)/e.crew.coverage[3],10,100);let i=Tm(n,e);n.contracts=n.contracts.filter(c=>c.start>n.day?!0:--c.left===0?(Nt(n,c.agent+" anla\u015Fmas\u0131 tamamland\u0131. "+c.q+" oda serbest."),!1):!0),e.profit>0&&n.green++,e.occ>=.85&&n.full++,n.best=Math.max(n.best,n.rating);let r=Ba(n);if(n.day%6===0){let c=We.filter(u=>!qd(n,u.id)&&!n.owned.includes(u.id)&&n.owners[u.id]===void 0);if(c.length){let u=c[Math.floor(ft(n.day,8)*c.length)],f=Math.floor(ft(n.day,10)*Jt.length);n.owners[u.id]=f,Nt(n,Jt[f]+", "+u.name+" tesisini sat\u0131n ald\u0131.")}}let a=n.condition<67?"Konum g\xFCzel ama odan\u0131n bak\u0131ma ihtiyac\u0131 var.":e.crew.eff<.9?"Manzara harika, servisi epey bekledik.":e.satisfaction>9.15?["Kahvalt\u0131da herkes bizi ismimizle kar\u015F\u0131lad\u0131. Yine gelece\u011Fiz!","G\xFCn bat\u0131m\u0131nda iskelede olmak unutulmazd\u0131.","Ekibin ilgisine hayran kald\u0131k."][n.day%3]:e.satisfaction>8.3?"Havuz ve odam\u0131z \xE7ok g\xFCzeldi. Tekrar gelmek isteriz.":"Fiyat\u0131na g\xF6re hizmeti biraz zay\u0131f bulduk.",s={day:n.day,profit:e.profit,flow:n.cash-t,occ:e.occ,rating:n.rating,adr:e.adr,revpar:e.revpar,revenue:e.revenue+e.extra,review:a};n.history.push(s),n.history.length>365&&n.history.shift();let o;ur(n.day).getUTCMonth()===4&&ur(n.day).getUTCDate()===31&&(o=n.yearProfit,Nt(n,"Y\u0131l sonu faaliyet sonucu \xB7 "+he(o)),n.yearProfit=0);let l=n.ledger;return n.decision=0,n.maintenance=!1,n.talk={},n.closed=[],n.ledger=[],n.boost=Math.max(0,n.boost-1),n.day++,n.minute=480,n.auto&&(n.rates=hr(n)),n.cash<-5e5&&(n.over=!0),{...s,q:e,earned:r,changes:l,yearly:o,season:i}}function jd(n){return n.debt||n.over?!1:(n.term=60,n.debt=Hs,wt(n,"\u0130\u015Fletme kredisi",Hs),!0)}function Ec(n){if(!n||typeof n!="object"||!Array.isArray(n.contracts))return!1;let e=i=>typeof i=="number"?Number.isFinite(i)&&Math.abs(i)<1e15:typeof i=="string"?i.length<400&&!/[<>]/.test(i):typeof i=="boolean"?!0:i===null||typeof i!="object"?!1:Object.keys(i).every(r=>/^[a-zA-Z0-9]+$/.test(r)&&r!=="constructor"&&e(i[r]));if(!e(n))return!1;let t=(i,r,a,s)=>Array.isArray(i)&&i.length===r&&i.every(o=>Number.isInteger(o)&&o>=a&&o<=s);return!Object.keys(mi()).every(i=>Array.isArray(mi()[i])?Array.isArray(n[i]):typeof n[i]==typeof mi()[i])||!t(n.owned,n.owned.length,0,39)||new Set(n.owned).size!==n.owned.length||n.history.length>365||!n.contracts.every(i=>i&&lr.includes(i.agent)&&t([i.q,i.n,i.left,i.net],4,1,1e8)&&t([i.advance],1,0,1e8)&&i.advance<=i.net*i.q*i.n&&i.left<=i.n&&i.advance%i.n===0)||!n.history.every(i=>i&&[i.day,i.profit,i.occ,i.rating].every(Number.isFinite)&&typeof i.review=="string")||!n.notes.every(i=>Array.isArray(i)&&Number.isInteger(i[0])&&typeof i[1]=="string")||!n.ledger.every(i=>Array.isArray(i)&&typeof i[0]=="string"&&Number.isFinite(i[1]))||!t([n.service,n.menu,n.decision],3,0,2)||![0,1].includes(n.pool)||!Number.isInteger(n.goal)||n.goal<0||n.goal>1e4||n.term*25e3!==n.debt||!n.level.every((i,r)=>i<=dr[r]?.[4])||!Object.keys(n.owners).every(i=>We[i]&&Jt[n.owners[i]]&&!n.owned.includes(+i))?!1:Vv(n)&&n.v===1&&Sh(n)&&Bm(n)&&Pm(n)&&hi(n)>=0&&Number.isInteger(n.day)&&n.day>=1&&n.day<1e6&&Number.isFinite(n.cash)&&Number.isFinite(n.rating)&&Number.isFinite(n.minute)&&t(n.staff,4,1,25)&&t(n.rates,3,1e3,42e3)&&t(n.level,7,0,4)&&Array.isArray(n.history)&&Array.isArray(n.ledger)&&Array.isArray(n.notes)&&Array.isArray(n.contracts)&&Array.isArray(n.owned)&&Object.keys(mi()).every(i=>typeof n[i]==typeof mi()[i])}var Ys=6500;function Qd(n,e,t=0){if(![7,30].includes(e)||n.over||n.day<4||n.cash<1e5)return null;let i=n.cash,r=n.rating,a=[],s=n.day,o=0,l=0;for(let u=0;u<e&&!n.over&&n.cash>=1e5;u++){if(!n.decision){let f=Ua(n.day),h=p=>f[p+1]+f[p+2]*[145e3,35e3,37e4][t]+f[p+3]*(n.morale<60?2200:690);qs(n,h(2)>h(6)?1:2)}n.season?.autoGuest&&!nn(n).done&&xc(n,t===1?1:0),n.condition<73&&!n.maintenance&&!Vs(n,"care")&&o++,n.morale<54&&!Vs(n,"rest")&&l++,wt(n,"Genel m\xFCd\xFCr \xFCcreti",-Ys),a.push(Ac(n))}let c={notices:a.flatMap(u=>u.season.news),first:s,last:n.day-1,count:a.length,net:n.cash-i,rating:r,profit:pt(a.map(u=>u.profit)),occ:pt(a.map(u=>u.occ))/a.length,maintenance:o,bonus:l};return Nt(n,"Genel m\xFCd\xFCr \xB7 "+c.count+" g\xFCn, net nakit de\u011Fi\u015Fimi "+he(c.net)),c}function Cc(n){let e=Jt.map((t,i)=>{let r=Object.keys(n.owners).filter(a=>n.owners[a]===i).map(Number);return{name:t,rooms:36+i*5+pt(r.map(a=>We[a].rooms)),count:1+r.length}});return e.push({name:"Marea",rooms:Gs(n)+pt(n.owned.map(t=>We[t].rooms)),count:n.owned.length+1}),e.sort((t,i)=>i.rooms-t.rooms)}function Ks(n,e){let t=kt(n),i=t===-1?n:qt(n,t);i.rating=ct(i.rating+e,4,10),t!==-1&&(n.portfolio??(n.portfolio={}),n.portfolio[t]=i)}function $s(n,e){let t=kt(n),i=t<0?n:qt(n,t),r=t<0?jt(n):hn(n,t),a=Math.min(e==="spa"?8:12,Math.floor((t<0?r.count:r.sold)*(.24+ft(n.day,t+98)*.16)));if(e==="exclusive"){let l=t<0?r.adr:r.rate;return{count:a?1:0,choices:[["\xDCcretli y\xFCkseltme",Lt(l*.68/50)*50,.016],["Balay\u0131 ikram\u0131",-920,.1]],done:i[e]===n.day}}let o=e==="spa"?[["\xD6zel hamam seans\u0131",a*950,.015],["Misafirlere ikram et",-a*180,.085]]:[["\xC7ay ve kitap saati",a*380,.03],["Yerel yazar bulu\u015Fmas\u0131",-a*145,.07]];return{count:a,choices:o,done:i[e]===n.day}}function eh(n,e,t){if(n.over||!["spa","salon","exclusive"].includes(e)||![0,1].includes(t))return!1;let{count:i,choices:r,done:a}=$s(n,e),[s,o,l]=r[t];if(!i||a||n.cash+o<0&&o<0)return!1;Ks(n,l);let c=kt(n),u=c<0?n:n.portfolio[c];u[e]=n.day;let f=(c<0?"Marea Bodrum":We[c].name)+" \xB7 "+s;return wt(n,f,o),Nt(n,f+" \xB7 "+i+" ki\u015Fi"),!0}var{PI:zi,sin:Fn,cos:Oa}=Math,th=zi*2,Wm=`
uniform mat4 textureMatrix;
varying vec4 uvp;
varying vec3 wp;
void main(){
 uvp=textureMatrix*vec4(position,1.);
 wp=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,qm=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 v){
 vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}`;function Gv(n,e){let t=new tr().load("assets/materials.webp");t.colorSpace=zt;let i=e===1,r=e===2,a=new $(i?-.19:.24,i?.155:.38,-1).normalize(),s={sun:{value:a},mode:{value:e},time:{value:0},pan:{value:t},textureMatrix:{value:new st}},o=new it(new In(820,48,24),new tn({side:Kt,depthWrite:!1,vertexShader:Wm,uniforms:s,fragmentShader:`
 varying vec3 wp;
 uniform float mode;
 uniform sampler2D pan;
 uniform vec3 sun;
 ${qm}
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
 }`}));n.add(o);let l=`
 varying vec3 wp;
 varying vec4 uvp;
 uniform sampler2D tDiffuse;
 uniform vec3 sun,boat;
 uniform float time,mode,velocity;
 uniform vec3 banks[10];
 ${qm}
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
 }`,c=new Hr(new xn(1450,1450),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.002,shader:{vertexShader:Wm,fragmentShader:l,uniforms:{sun:{value:a},mode:{value:e},textureMatrix:{value:new st},time:{value:0},tDiffuse:{value:null},color:{value:null},banks:{value:vr.map(([f,h,p])=>new $(f,h,p))},velocity:{value:0},boat:{value:new $}}}});c.rotation.x=-zi/2,n.add(c);let u=new Ir(r?11980543:i?16760707:16773074,r?1.1:2.25);return u.position.set(-.5,.85,-.45),n.add(u,new Lr(r?7446233:i?16767182:16317439,10469580,r?.68:1.8)),n.fog=new Cr(r?2503769:i?15643539:13231856,.0033),{update(f,h){let p=c.material.uniforms;p.time.value=h,p.boat.value.set(f.x,f.z,f.yaw),p.velocity.value=f.speed/11},dispose(){c.dispose(),t.dispose()}}}function Rc(n){let e={block:new wn,rock:new ps(.5),cone:new kr(.5,1,8),pole:new Ln(.5,.5,1,14),oval:new In(.5,16,10),light:new wn},t={},i=new Ut;function r(s,o,l,c,u,f,h,p,x=0,g=0,m=0){i.position.set(l,c,u),i.rotation.set(x,g,m),i.scale.set(f,h,p),i.updateMatrix(),(t[s]??(t[s]=[])).push([i.matrix.clone(),new Be(o)])}function a(){for(let[s,o]of Object.entries(t)){let l=new Pi(e[s],s==="light"?new fn:new ni({roughness:.64,flatShading:s==="rock"}),o.length);o.forEach(([c,u],f)=>{l.setMatrixAt(f,c),l.setColorAt(f,u)}),n.add(l)}}return{part:r,flush:a}}function Wv(n,e){let{part:t,flush:i}=Rc(n),r=e===2,a=4,s=()=>ft(++a,515);for(let o=0;o<vr.length;o++){let[l,c,u,f]=vr[o],h=new Ln(1,1,1,56,8,!0),p=h.attributes.position,x=m=>f*(1-m*m)*.92;for(let m=0;m<p.count;m++){let d=.5-p.getY(m),b=p.getX(m),A=p.getZ(m),_=d*u*(1+.046*Fn(b*11+A*5)+.028*Fn(A*19));p.setXYZ(m,_*b,x(d)+d*(s()-.57)*1.3,_*A)}h.computeVertexNormals();let g=new it(h,new Yt({color:8944988}));g.position.set(l,0,c),n.add(g);for(let m=0;m<92;m++){let d=s()*th,b=.86+s()*.105;t("rock",[15325113,11445133,10062201,13218970][m%4],l+u*b*Fn(d),s()*1.3,c+u*b*Oa(d),u*.23,2+s()*f*.38,u*.26,s(),s(),s())}for(let m=0;m<135;m++){let d=s()*th,b=.22+s()*.67,A=l+u*b*Fn(d),_=c+u*b*Oa(d),M=x(b),C=2+s()*4;o%3===1&&A>l-5&&_>c-5||(t("pole",6441780,A,M+.84,_,.24,2.7,.24),m%4?t("rock",[3824437,5401658,6912068,3429696][m%4],A,M+1.7,_,C,C*.7,C*.87,0,d,.22):t("cone",2114861,A,M+C*.47,_,1.35,C*1.7,1.35))}if(o%3===1)for(let m=0;m<16;m++){let d=l+m%4*6,b=c+Math.floor(m/4)*5.2,A=x(Math.hypot(d-l,b-c)/u)+3+s()*2;t("block",16773079,d,A-4,b,5.95,8,5.3),t("block",15655624,d,A,b,6.23,.27,5.6);for(let _ of[-1.7,0,1.7])t(r?"light":"block",r?16763770:2446186,d+_,A-1.6,b+2.66,.9,1.55,.08),t(r?"light":"block",r?16764033:2446186,d+3,A-1.6,b+_,.09,1.55,.87);t("block",4489889,d,A-1,b+3.26,5.7,.13,1.3,-.16)}if(o===0||o===2||o===6){let m=x(0);t("pole",16772821,l,m+4,c,4,10,4),t("pole",11815221,l,m+6,c,4.05,1.35,4.05),t("pole",2701383,l,m+9,c,5.1,.55,5.1),t("light",16768133,l,m+10.4,c,2.22,2.6,2.22),t("cone",11483690,l,m+12.4,c,4.2,2,4.2);for(let d=0;d<8;d++)t("pole",2899275,l+1.5*Fn(d*zi/4),m+10.4,c+1.5*Oa(d*zi/4),.14,2.4,.14)}}for(let o=0;o<20;o++){let l=-38+o*1.02;if(t("block",o%2?9528388:10054985,l,.64,121,1,.32,3.3),o%4===0||o===19)for(let c of[-1,1])t("pole",5652015,l,.31,121+c*1.57,.32,2.48,.32),t("light",16768927,l,1.59,121+c*1.57,.31,.22,.31)}for(let o=0;o<4;o++)t("pole",16051936,-36+o%2*5,2.54,119.56+Math.floor(o/2)*3,.2,4.14,.2);t("block",15916986,-33.5,4.59,121,6,.21,4);for(let o=0;o<8;o++)t("block",10187595,-36.3+.8*o,4.8,121,.18,.21,4.5);for(let o=0;o<23;o++){let l=o*th/23,c=Fn(l)*244,u=Oa(l)*244;t("oval",16775400,c,.7,u,11,2.2,3,0,l),t("pole",3294039,c,7,u,.1,14,.1);let f=new Vt;f.setAttribute("position",new Mt([0,14,0,-6,2,0,0,2,1,.35,12,0,.35,2,0,4,2,.5],3));let h=new it(f,new fn({color:o%4?16576727:13333071,side:un}));h.rotation.y=l,h.position.set(c,0,u),n.add(h)}i()}function qv(n,e){let t=new mn,{part:i,flush:r}=Rc(t);n.add(t);let a=e.index===2?935758:1060420,s=16774102,o=13076040,l=11425328,c=[[-4.65,.028],[-4.25,.44],[-3.1,1.12],[-2.1,1.43],[-1.05,1.56],[1,1.57],[3.36,1.42],[3.62,1.27]],u=m=>.83+Math.max(0,-m-1)*.09;function f(m,d,b={}){let A=[],_=[],M=m.length;for(let L=0;L<c.length;L++){let[E,y]=c[L];for(let v=0;v<M;v++){let[D,U]=m[v];if(A.push(y*D,u(E)+U,E),L&&v){let T=L*M+v;_.push(T-M-1,T-1,T,T-M-1,T,T-M)}}}let C=new Vt;C.setAttribute("position",new Mt(A,3)),C.setIndex(_),C.computeVertexNormals(),t.add(new it(C,new ni({color:d,side:un,roughness:.31,...b})))}f([[-1,0],[-.99,-.26],[-.92,-.73],[-.68,-1.12],[0,-1.53],[.68,-1.12],[.92,-.73],[.99,-.26],[1,0]],a),f([[-1,.01],[1,.01]],o);for(let m of[-1,1]){f([[m*.82,.025],[m*1.01,.025],[m*1.01,-.115]],s),f([[m*.97,-.52],[m*.965,-.57]],s),f([[m*.77,.034],[m*.8,.034]],a);for(let d=1;d<=10;d++)f([[m*d*.071,.019],[m*(d*.071+.009),.019]],6502436)}i("block",a,0,.37,3.5,2.5,.88,.23),i("block",o,0,.47,3.82,2.43,.14,.57);for(let m=0;m<4;m++)i("block",7881509,0,.547,3.6+m*.13,2.4,.012,.016);for(let m of[-1,1]){i("block",s,m*1.17,1.015,.68,.19,.43,4.45),i("block",l,m*1.06,1.02,.52,.055,.21,3.16),i("pole",12500928,m*.97,1.485,-1.36,.045,.86,.045,.39),i("block",s,m*.56,1.22,.19,.81,.77,.21,.135),i("block",l,m*.56,1.22,.32,.7,.64,.065,.135),i("oval",s,m*.56,1.54,.26,.79,.27,.25);for(let d=0;d<3;d++)i("pole",13096149,m*1.25,1.055,.65+d,.043,.45,.043);i("pole",13882837,m*1.25,1.28,1.65,.054,2.16,.054,zi/2)}i("block",a,0,1.15,-1.52,2.35,.53,.49),i("block",10181689,0,1.36,-1.25,2.14,.19,.2);let h=new it(new wn(2.23,.58,.035),new ji({color:6728379,opacity:.57,transparent:!0}));h.position.set(0,1.575,-1.41),h.rotation.x=.39,t.add(h),i("pole",13819360,0,1.838,-1.3,.055,2.25,.055,0,0,zi/2);for(let m=0;m<(e.guests?2:1);m++){let d=m?-.56:.56,b=13142882;i("oval",m?12867897:s,d,1.47,-.15,.58,.74,.41),i("oval",b,d,1.94,-.18,.295,.37,.32),i("oval",4663578,d,2.02,-.145,.322,.26,.34),i("pole",m?15580787:a,d,2.095,-.19,.47,.04,.45),i("oval",m?15580787:s,d,2.12,-.18,.33,.2,.32);for(let A of[-1,1])i("oval",b,d+A*.27,1.447,-.44,.126,.16,.64,-.33)}i("block",s,0,1.095,1.48,2.29,.38,1.64),i("block",s,0,1.304,2.22,2.32,.62,.22,.16);for(let m=0;m<6;m++){let d=(m-2.5)*.375;i("block",m%2?s:15982529,d,1.04,2.79,.36,.22,.92),i("block",l,d,1.306,2.36,.344,.44,.055,.16)}if(i("pole",13615532,1.05,1.56,3.36,.033,1.49,.033),i("block",12267559,1.26,2.08,3.59,.66,.39,.026,0,-.81),i("oval",16773325,1.26,2.08,3.63,.155,.155,.034,0,-.81),i("light",16559954,0,.79,3.64,2.33,.033,.035),e.mods[0])for(let m of[-1,1])i("block",1800572,.8*m,1.24,2.66,.62,.18,.52);let p=document.createElement("canvas");p.width=512,p.height=92;let x=p.getContext("2d");x.font="bold 71px Georgia, serif",x.fillStyle="#ffedbb",x.textAlign="center",x.fillText("M A R E A",256,72);let g=new it(new xn(1.69,.32),new fn({map:new Li(p),transparent:!0}));return g.position.set(0,.64,3.632),t.add(g),r(),t}function Xv(n){let e=new mn,{part:t,flush:i}=Rc(e);for(let r=-1;r<2;r++){let a=r*2,s=r?-.7:0,o=r?-1:0;t("oval",6322053,a,s,o,2.69,.72,.69),t("oval",12308179,a,s-.159,o,2.34,.48,.66),t("oval",7638429,a+1.31,s-.07,o,.9,.22,.29),t("cone",4348265,a-.16,s+.5,o,.43,.64,.12,0,0,.34),t("oval",5071476,a-1.35,s-.038,o,.64,.15,1.04),t("oval",1778990,a+.94,s+.08,o+.238,.065,.072,.065);for(let l of[-1,1])t("oval",5071476,a+.18,s-.27,o+.44*l,.28,.22,.83,.43*l,-.36*l)}return i(),n.add(e),e}function Xm(n,e){let t=new ka({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=new Rr,r=new Ht(58,1,.14,1200),a=Gv(i,e.index);Wv(i,e.index);let s=qv(i,e),o=Xv(i),l=new mn,c=new fn({color:16763483}),u=new it(new ci(10,.12,6,80),c);u.rotation.x=zi/2,l.add(u);let{part:f,flush:h}=Rc(l);for(let M=0;M<8;M++){let C=10*Fn(M*zi/4),L=10*Oa(M*zi/4);f("pole",16022310,C,.57,L,.68,1.26,.68),f("pole",16775386,C,.72,L,.7,.34,.7),f("light",16763483,C,1.29,L,.23,.24,.23)}h(),i.add(l);let p=new it(new xs(1.28),c);l.add(p);let x=new Vt,g=new Float32Array(720);x.setAttribute("position",new ln(g,3));let m=new us(x,new _a({size:.06,color:e.index===2?5175021:16318463,transparent:!0,opacity:.66,depthWrite:!1}));m.frustumCulled=!1,s.add(m);let d=0,b=0,A;function _(M,C,L){let E=["ready","choice","done"].includes(e.phase);(d!==innerWidth||b!==innerHeight||A!==e.phase)&&(A=e.phase,d=innerWidth,b=innerHeight,r.aspect=d/b,r.fov=r.aspect<.7?69:55,r.clearViewOffset(),E?d/b<1?r.setViewOffset(d,b,0,b*.175,d,b):r.setViewOffset(d,b,Math.min(d*.23,193),0,d,b):e.phase==="photo"&&b<=520&&d>b&&r.setViewOffset(d,b,Math.min(d*.2,133),0,d,b),t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(145e4/(d*b)),1.8)),t.setSize(d,b,!1));let y=L?0:1;s.position.set(e.x,.044*Fn(M*2.5)*y,e.z),s.rotation.order="YXZ",s.rotation.set((e.speed*.004+Fn(2.3*M)*.009)*y,-e.yaw,(-e.turn*.13+Fn(M*1.7)*.02)*y);let v=_i(e)||e.path.at(-1);if(l.position.set(v[0],.18+.055*Fn(M*2),v[1]),p.position.y=4.4+Fn(M*2)*.48,p.rotation.y=M,l.visible=e.phase!=="photo"&&e.phase!=="done",a.update(e,M),m.visible=e.speed>.9&&e.phase==="sail",m.visible){for(let T=0;T<240;T++){let V=(M*1.68+T*.618)%1;g[T*3]=(T%2?1:-1)*(1.35+V*(1.6+ft(T,449)*2.8)),g[T*3+1]=.14+V*(1-V)*ft(T,21)*e.speed*.32,g[T*3+2]=V*(5+e.speed*.23)-.25+ft(T,17)*1.44}x.attributes.position.needsUpdate=!0}let D=Fn(e.yaw),U=Oa(e.yaw);if(o.visible=e.phase==="photo",o.visible){let T=$r(e);o.position.set(v[0]+T*4.3*U,2.2-T*T*3.35,v[1]+T*4.3*D),o.rotation.set(0,-e.yaw,-T*.99,"YXZ"),r.position.set(v[0]-D*13,2.75,v[1]+U*13),r.lookAt(v[0],1.57,v[1])}else{let T=C===1&&!E,V=C===2&&!E,K=T?-1.73:V?19:E?14:r.aspect<.7?11.4:12,G=T?2.16:V?20:5.45;r.position.set(e.x-D*K,G,e.z+U*K),r.lookAt(e.x+D*6,T?1.58:V?.66:r.aspect<.7?1.92:2.15,e.z-U*6)}return t.render(i,r),r.view?.enabled?r.view.offsetX/d:0}return{paint:_,dispose(){a.dispose(),i.traverse(M=>{M.isInstancedMesh&&M.dispose(),M.geometry?.dispose(),M.material?.map?.dispose(),M.material?.dispose()}),t.dispose(),t.forceContextLoss()}}}var Km=n=>n?(n/1e3).toFixed(1).replace(".",",")+" sn":"\u2014";function $m(n,e){let{action:t,box:i,p:r,section:a,line:s,tiles:o,tile:l}=e,c=yr(n),u=jt(n),f=kh(),h=c.day===n.day?"Bug\xFCn\xFCn seferi tamam. Serbest turlar kasay\u0131 ve puan\u0131 etkilemez.":u.count?"Alt\u0131n \u015Famand\u0131ralar\u0131 takip edip otele d\xF6n. Her oyun g\xFCn\xFCnde ilk tamamlanan sefer gelir ve puan kazand\u0131r\u0131r.":"Otelde misafir yok. Bug\xFCn serbest tur yapabilirsin.";return'<div class="marinaHero"><div>'+_e("Sailboat",24)+"<small>MAREA &nbsp; / &nbsp; BODRUM</small></div><h2>Mavi Rota</h2></div>"+r(h)+Cn.map((p,x)=>{let g=lo(n,x,u);return i('<small class="gold">'+p.hour+" &nbsp; / &nbsp; "+(c.stamps[x]?c.stamps[x]+" TUR \xB7 "+Km(c.best[x]):"\u0130LK SEFER")+"</small><h2>"+p.name+"</h2>"+r(p.desc)+(g?(g.practice?"":s(g.guests+" misafir \xB7 Tur bedeli",he(g.guests*p.pay)))+t("launch:"+x,g.practice?"Serbest tur":"Denize a\xE7\u0131l","Sailboat",x===0?"primary":"secondary"):r("Gece rotas\u0131n\u0131 a\xE7mak i\xE7in di\u011Fer iki rotada birer \xFCcretli sefer tamamla.")),"marinaCard")}).join("")+a("Kaptan g\xFCnl\xFC\u011F\xFC")+o(l("Sefer",c.trips),l("Foto\u011Fraf",c.photos),l("Toplam gelir",he(c.net)))+r("Hasars\u0131z d\xF6nersen 4.500 \u20BA al\u0131rs\u0131n. Ayn\u0131 turda s\xFCre hedefine yeti\u015Firsen 5.500 \u20BA, mesafenin en az %75\u2019ini kendin y\xF6netirsen 9.000 \u20BA daha kazan\u0131rs\u0131n.")+(f?a("Koy alb\xFCm\xFC")+f+r("Bu cihazda her rotan\u0131n son kartpostal\u0131 saklan\u0131r. Kartpostallar kay\u0131t dosyas\u0131na eklenmez."):"")+a("Tersane",he(n.cash))+oo.map(([p,x,g,m],d)=>i(s(_e(x)+p,c.mods[d]?"Tak\u0131ld\u0131":he(g))+r(m)+(c.mods[d]?"":t("refit:"+d,"Tekneye ekle","Plus","secondary",g>n.cash)))).join("")+r("T\xFCm \xF6demeler oyun paras\u0131ndad\u0131r. Saatler rotan\u0131n \u0131\u015F\u0131\u011F\u0131n\u0131 belirler. Turda otelin saati durur. Tamamlamadan ayr\u0131l\u0131rsan \xFCcret veya ceza i\u015Flemez.")}var Wr=(n,e,t="",i="")=>'<button type="button" data-sail="'+n+'" class="'+i+'" '+(t?'aria-label="'+t+'"':"")+">"+e+"</button>",Ym=(n,e,t)=>Wr(n,_e(e),t,"helmIcon");function Yv(n){return'<div id="helmTop">'+Ym("pause","Pause","Duraklat")+'<div class="course"><i id="bearing">'+_e("Navigation",21)+'</i><span><small id="leg"></small><b id="waypoint"></b></span></div>'+Ym("view","Camera","Kamera de\u011Fi\u015Ftir")+'</div><div id="instrument"><span id="knots"></span><span id="clockSea"></span><span id="bumps"></span></div><div id="sonar"><svg viewBox="-240 -240 480 480">'+vr.map(([e,t,i])=>'<circle cx="'+e+'" cy="'+t+'" r="'+i+'" fill="#8eac88"/>').join("")+'<path id="trail" fill="none" stroke="#e8f7ff" stroke-width="5" stroke-dasharray="9 11"/><circle id="beacon" r="21" fill="#ffcf75" stroke="#463c23" stroke-width="5"/><path id="pointerBoat" fill="#fff" stroke="#133f45" stroke-width="4" d="M0 -37 L24 22 L0 12 L-24 22 Z"/></svg></div><div id="navText" role="status"></div><div id="throttle"><div>'+Wr("left",_e("ChevronRight",26),"Sola d\xF6n")+Wr("right",_e("ChevronRight",26),"Sa\u011Fa d\xF6n")+"</div><div>"+Wr("brake",_e("ChevronsRight",22),"Yava\u015Fla")+Wr("fast",_e("FastForward",23)+'<i id="power"></i>',"H\u0131zlan")+"</div></div>"+Wr("assist","","D\xFCmen yard\u0131m\u0131","pilot")+'<div id="seaSheet"></div>'}function Kv(n){if(!n)return()=>{};let e=n.createGain();e.gain.value=0;let t=n.createOscillator(),i=n.createOscillator();return t.type="triangle",t.connect(e),i.connect(e),e.connect(n.destination),t.start(),i.start(),r=>{let a=n.currentTime;if(r<0){t.stop(),i.stop(),e.disconnect();return}e.gain.setTargetAtTime(r?.013+r*67e-5:0,a,.12),t.frequency.setTargetAtTime(42+r*2.5,a,.14),i.frequency.setTargetAtTime(85+r*5.1,a,.14)}}function Zm(n,e,t){let i=document.createElement("section");i.id="voyage",i.innerHTML='<canvas aria-label="\xDC\xE7 boyutlu Marea koylar\u0131"></canvas><div id="controlsSea">'+Yv(e)+"</div>";let r=T=>i.querySelector("#"+T),a=r("seaSheet");document.body.appendChild(i);let s=document.getElementById("app");s.inert=!0;let o;try{o=Xm(i.querySelector("canvas"),e)}catch(T){throw console.error(T),s.inert=!1,i.remove(),T}let l=Kv(t.ac),c="",u=0,f=!1,h=!1,p="",x=0,g=-1,m=0,d=new Map,b=new AbortController,A=(T,V,K)=>T.addEventListener(V,K,{signal:b.signal}),_=(T,V)=>{r(T).textContent!==V&&(r(T).textContent=V)},M=T=>{_("navText",T),m=x+2};function C(){l(-1),h=!0,b.abort(),d.clear(),o.dispose(),i.remove(),s.inert=!1,t.leave()}function L(){e.phase!=="done"&&(l(0),d.clear(),f=!0,D())}function E(T){if(!h){if(T==="leave"){C();return}if(T==="pause"){L();return}if(T==="resume"&&(f=!1),T==="start"&&e.phase==="ready"&&(e.phase="sail",M("Alt\u0131n halkadan ge\xE7")),T==="view"&&!f&&e.phase==="sail"&&(u=(u+1)%3,M(["Takip","D\xFCmen","Havadan"][u])),T==="assist"&&(e.assist=!e.assist,U(),M(e.assist?"D\xFCmen yard\u0131m\u0131 a\xE7\u0131k":"D\xFCmen sende")),(T==="swim"||T==="photo")&&(bh(e,T),M(T==="photo"?"Yeni durak \xB7 Yunus resifi":e.practice?"Y\xFCzme molas\u0131":"Y\xFCzme molas\u0131 \xB7 +0,10 puan"),t.chime()),T==="snap"&&e.phase==="photo"){if(Math.abs($r(e))<.36)try{let V=o.paint(x,u,t.reduce);c=Ch(i.querySelector("canvas"),e,V)}catch{}Th(e),M(e.photo?"Foto\u011Fraf\u0131 yakalad\u0131n!":"Yunuslar dald\u0131"),e.photo&&t.chime(!0)}D()}}let y={ArrowRight:"right",KeyD:"right",ArrowLeft:"left",KeyA:"left",ArrowUp:"fast",KeyW:"fast",ArrowDown:"brake",KeyS:"brake"};A(i,"pointerdown",T=>{let V=T.target.closest("button");!V||!["left","right","fast","brake"].includes(V.dataset.sail)||(T.preventDefault(),V.setPointerCapture(T.pointerId),d.set(T.pointerId,V.dataset.sail))});for(let T of["pointercancel","pointerup","lostpointercapture"])A(i,T,V=>d.delete(V.pointerId));A(i,"click",T=>{T.stopPropagation();let V=T.target.closest("button");V&&E(V.dataset.sail)}),A(document,"keydown",T=>{T.repeat&&!y[T.code]||(y[T.code]?(d.set(T.code,y[T.code]),T.preventDefault()):T.code==="Escape"?E(f?"resume":"pause"):T.code==="Space"?(T.preventDefault(),E(f?"resume":e.phase==="ready"?"start":e.phase==="photo"?"snap":"pause")):T.code==="KeyC"&&E("view"))}),A(document,"keyup",T=>d.delete(T.code)),A(document,"visibilitychange",()=>{document.hidden&&L()}),A(window,"blur",L);let v=(T,V,K=!1)=>Wr(T,V,"","action "+(K?"secondary":"primary"));function D(){let T=f?"paused":e.phase;if(T===p)return;p=T,d.clear(),i.dataset.phase=T;let V=Cn[e.index].name,K="",G=v("leave","Marinaya d\xF6n",!0);if(f)K="<small>SEFER DURAKLATILDI</small><h2>"+V+"</h2><p>Oklarla veya A ve D ile y\xF6n ver. H\u0131zlanmak i\xE7in sa\u011Fdaki d\xFC\u011Fmeyi ya da W tu\u015Funu bas\u0131l\u0131 tut. Virajlarda yava\u015Fla. Yard\u0131m\u0131 kapat\u0131p mesafenin %75\u2019ini kendin y\xF6netirsen hasars\u0131z turda 9.000 \u20BA ek prim var.</p>"+v("resume","Devam et")+v("leave","Seferi iptal et",!0);else if(T==="ready")K="<small>"+(e.practice?"SERBEST TUR":e.guests+" M\u0130SAF\u0130R")+" &nbsp; / &nbsp; "+e.path.length+" DURAK</small><h2>"+V+"</h2><p>Sol oklarla y\xF6n ver, sa\u011Fdan h\u0131zlan veya yava\u015Fla. D\xFCmeni b\u0131rakt\u0131\u011F\u0131nda yard\u0131mc\u0131 seni alt\u0131n halkaya y\xF6neltir. "+(e.practice?"Bu tur serbest.":"Hasars\u0131z "+Ya(e)+" sn i\xE7inde d\xF6n, 5.500 \u20BA prim al.")+"</p>"+v("start",_e("Anchor",17)+" Demir al")+G;else if(T==="choice")K="<small>2. DURAK &nbsp; / &nbsp; KAPTANIN KARARI</small><h2>Koyda bir mola</h2><p>Misafirlerin y\xFCzmek istiyor. Biraz a\xE7\u0131kta ise yunuslar g\xF6r\xFCnd\xFC. Hangisini se\xE7iyorsun?</p>"+v("swim",e.practice?"Y\xFCzme molas\u0131":"Y\xFCzme molas\u0131 \xB7 +0,10 puan")+v("photo",e.practice?"Yunuslar\u0131 \xE7ek":"Yunuslar\u0131 \xE7ek \xB7 +"+he(14500+8e3*e.mods[2]),!0);else if(T==="photo")K='<small>YUNUS RES\u0130F\u0130</small><p>\u0130\u015Faret alt\u0131n b\xF6lgedeyken \xE7ek.</p><div class="timing"><b></b><i id="cursorSea"></i></div>'+v("snap",_e("Camera",18)+" Foto\u011Fraf\u0131 \xE7ek");else if(T==="done"){let ie=Vc(e),j=(de,me)=>'<div class="line"><span>'+de+"</span><b>"+me+"</b></div>";K="<small>"+(e.practice?"SERBEST TUR":"SEFER TAMAMLANDI")+" &nbsp; / &nbsp; "+Km(e.t*1e3)+"</small><h2>"+V+"</h2>"+(e.practice?"<p>Serbest tur tamamland\u0131. Kasa ve misafir puan\u0131 de\u011Fi\u015Fmedi.</p>":j("Biletler",he(ie.base))+(ie.tip?j("Hasars\u0131z tur",he(ie.tip)):"")+(ie.sprint?j("S\xFCre primi",he(ie.sprint)):"")+(ie.skipper?j("Usta kaptan",he(ie.skipper)):"")+(ie.souvenir?j("Foto\u011Fraf",he(ie.souvenir)):"")+(ie.damage?j("Onar\u0131m",he(-ie.damage)):"")+j("Kasaya giren",he(ie.paid))+j("Otel puan\u0131",(ie.rating>0?"+":"")+_t(ie.rating,3))+(e.index!==2&&n.sea.stamps[e.index]===1&&n.sea.stamps[1-e.index]?"<p>Yakamoz rotas\u0131 a\xE7\u0131ld\u0131.</p>":""))+Gc(e.index,c)+v("leave","Marinaya d\xF6n")}a.innerHTML=K?"<article>"+K+"</article>":""}function U(){let T=_i(e);if(!T)return;_("leg",e.next+1+" / "+e.path.length+"  \xB7  "+Math.round(Hc(e))+" m"),_("waypoint",T[2]),r("bearing").style.transform="rotate("+(zc(e)-Math.PI/4)+"rad)",_("knots",Math.round(e.speed*1.944)+" kn"),_("clockSea",Math.floor(e.t/60)+":"+String(Math.floor(e.t)%60).padStart(2,"0")+(e.practice||e.hits||e.t>Ya(e)?"":" / "+Ya(e)+" sn")),_("bumps",e.hits?"Hasar \xD7 "+e.hits:"Hasars\u0131z"),r("power").style.width=e.boost*12.5+"%";let V=i.querySelector(".pilot");V.textContent=e.assist?"Yard\u0131m a\xE7\u0131k":"Manuel",V.classList.toggle("active",e.assist),r("trail").setAttribute("d","M"+e.x+" "+e.z+e.path.slice(e.next).map(K=>" L"+K[0]+" "+K[1]).join("")),r("beacon").setAttribute("cx",T[0]),r("beacon").setAttribute("cy",T[1]),r("pointerBoat").setAttribute("transform","translate("+e.x+" "+e.z+") rotate("+e.yaw*180/Math.PI+")"),x>=m&&_("navText",""),r("cursorSea")&&(r("cursorSea").style.left=50+$r(e)*49+"%")}return D(),T=>{if(!h){if(!f){x+=T;let V=[...d.values()],K={steer:Number(V.includes("right"))-Number(V.includes("left")),brake:V.includes("brake"),fast:V.includes("fast")},G=e.next,ie=e.hits;e.phase==="photo"&&(e.focus+=T),wh(e,K,T),l(e.phase==="sail"?e.speed:0),e.hits>ie&&M("S\u0131\u011Fl\u0131k \xB7 Yava\u015Fla ve d\xF6n"),e.next!==G&&(e.phase==="done"?(Ah(n,e,cr),t.save(),c&&Rh(e,c),t.chime(!0)):t.chime()),D()}(!f||x!==g)&&(U(),o.paint(x,u,t.reduce),g=x)}}}var gn=Math.PI,Zs=gn*2;function nh(n){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=512,t.fillStyle="#fffbf4",t.fillRect(0,0,512,512);let i=n==="wood";for(let a=0;a<12e3;a++){let s=ft(a,2);t.fillStyle="rgba(84,53,25,"+(i?.07:s<.05?.23:.095)*ft(a,6)+")",t.fillRect(ft(a,3)*512,ft(a,5)*512,i?ft(a,7)*78:1+s*5,ft(a,9)*2+.5)}if(n==="floor")for(let a=0;a<8;a++)for(let s=0;s<4;s++)t.fillStyle="rgba(131,97,73,"+ft(a,s)*.105+")",t.fillRect(s*128,a*64,128,64),t.strokeStyle="#948574aa",t.lineWidth=.9,t.strokeRect(s*128,a*64,128,64);let r=new Li(e);return r.wrapS=r.wrapT=ua,r.anisotropy=4,r.colorSpace=zt,r}function qr(n,e,t,i,r,a,s){let o=document.createElement("canvas");o.width=1024,o.height=220;let l=o.getContext("2d");l.font="145px Cormorant, Georgia, serif",l.fillStyle="#ffdfa1",l.textAlign="center",l.fillText(e,512,153,980);let c=new Li(o);c.colorSpace=zt;let u=new it(new xn(t,i),new fn({map:c,transparent:!0,depthWrite:!1}));u.position.set(r,a,s),n.add(u)}function Jm(n,e,t,i){let r=t?Math.floor(t.id/10):-1,a=t?t.id%10:-1,s=t?t.name.toLocaleUpperCase("tr"):"M A R E A",[o,l,c,u,f]=[[1464418,11300933,4074529,14731424,15721681],[7439474,9531980,3950140,14733234,16051163],[3570609,11701602,2115434,15589571,16775921],[2193026,8737597,2435114,12099200,14734015],[4292208,8935224,3749676,13218452,16116694],[6398894,12159074,4348247,15653312,16776178],[2119310,10713425,2178392,15654863,16776178],[3497545,8932913,3878948,12690823,15983821],[9653054,9324854,4599594,13078130,15652792],[10043196,8471344,3483934,15254420,16113607]][a]||[6851470,9788213,4993831,14337961,15655627],h=16775144,p=r===2?14988116:13738592,x=2700342,g=r===0?2:r===3?5+a%2:3,m=(g-3)*3.52,d=11.285+m,b=(S,F)=>{let W=e.clone();return W.repeat.set(.324,.324),W.offset.set(.004+S/3,.004+(2-F)/3),W.needsUpdate=!0,W},A=b(0,1),_=b(1,1),M=b(2,1),C=b(2,2),L=b(0,2),E=i||b(1,2),y=document.createElement("canvas");y.width=y.height=128;let v=y.getContext("2d"),D=v.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"rgba(41,20,7,.63)"),D.addColorStop(.45,"rgba(41,20,7,.34)"),D.addColorStop(1,"rgba(41,20,7,0)"),v.fillStyle=D,v.fillRect(0,0,128,128);let U=new Li(y);function T(S,F,W,k,P=.012){q("flat","contact",16777215,S,P,F,W,k,1,-gn/2)}let V=t?(t.id+1)*12289:0,K=()=>ft(++V,665),G=(S,F)=>S+K()*(F-S),ie=nh("floor"),j=nh("rock"),de=nh("wood"),me={contact:new fn({map:U,transparent:!0,depthWrite:!1}),stone:new Yt({map:A}),trim:new Yt({map:_}),rug:new Yt({map:L}),art:new Yt({map:E}),view1:new ni({map:M,emissiveMap:M,emissive:16768154,emissiveIntensity:.42}),view2:new ni({map:C,emissiveMap:C,emissive:16768154,emissiveIntensity:.35}),wall:new Yt({map:j}),wood:new Yt({map:de}),solid:new Yt,cloth:new Yt({side:un}),glass:new ji({shininess:55,specular:12442859,transparent:!0,opacity:.29,depthWrite:!1}),light:new fn,pane:new ji({specular:11126731,shininess:44,emissive:16754513,emissiveIntensity:.03}),hill:new Yt({flatShading:!0})},Se={arch:new ci(1,.088,8,32,gn),dome:new In(.5,24,12,0,Zs,0,gn/2),flat:new xn,cube:new wn,ell:new In(.5,10,7),ball:new ms(.5,0),cyl:new Ln(.5,.5,1,12),disc:new Ln(.5,.5,1,24),pot:new Ln(.5,.36,1,12),cone:new Ln(.04,.5,1,10),taper:new Ln(.3,.5,1,10)},ke=new Map,He=new Ut,Ze=[],Fe=0,ne=[];function q(S,F,W,k,P,N,O,Y,ge,H=0,ce=0,ue=0){let ye=S+":"+F+":"+Fe;ke.has(ye)||ke.set(ye,[]),He.position.set(k,P,N),He.rotation.set(H,ce,ue),He.scale.set(O,Y,ge),He.updateMatrix(),ke.get(ye).push([He.matrix.clone(),W])}function X(S,F,W,k,P,N,O,Y="wall",ge=0,H=0,ce=0){q("cube",Y,O,S,F,W,k,P,N,ge,H,ce)}function ee(S,F,W,k,P,N,O=l,Y=0,ge=0,H=0){X(S,F,W,k,P,N,O,"wood",Y,ge,H)}function te(S,F,W,k,P,N,O="solid",Y="cyl"){q(Y,O,N,S,F,W,k,P,k)}function xe(S,F,W,k){Ze.push([S-W/2-.21,S+W/2+.21,F-k/2-.21,F+k/2+.21])}function Ue(S,F,W,k,P=f){let N=ie.clone();N.repeat.set(W/6,k/6);let O=new it(new xn(W,k),new Yt({map:N,color:P}));O.rotation.x=-gn/2,O.position.set(S,0,F),O.receiveShadow=!0,n.add(O),X(S,-1.06,F,W,2.1,k,u)}Ue(0,-4.5,68,21),Ue(0,17.75,68,3.5);for(let S of[-1,1])Ue(23.5*S,11,21,10);X(0,-1.3,11,26,.1,10,4704975);for(let S of[-1,1])X(0,.016,11+5.15*S,26.6,.044,.3,h),X(13.15*S,.016,11,.3,.044,10,h);xe(0,11,26,10),X(0,3.84,-14.2,15,7.68,.5,f),X(0,7.66,-9.3,15.4,.4,11.4,u),ee(0,7.14,-3.6,15.3,.82,.56,c),ee(0,5.08,-3.72,14.4,.16,.3,c),X(0,5.9,-3.81,14,1.6,.045,6524825,"glass");for(let S=-6;S<=6;S++)ee(S,5.94,-3.74,.065,1.72,.1,c);qr(n,s,5.3,.95,0,7.14,-3.31);for(let S=0;S<42;S++)ee(-7.2+S*.35,7.38,-9,.12,.23,10.35,l);for(let S of[-1,1]){for(let[F,W]of[[-11.25,7.5],[-4.35,1.5]])X(S*7,3.63,F,.42,7.3,W,f,"stone"),xe(S*7,F,.42,W);X(S*7,4.95,-6.3,.42,4.66,2.4,f,"stone"),ee(S*7,2.59,-6.3,.54,.17,2.42,l);for(let F of[-7.46,-5.14])ee(S*7,1.3,F,.52,2.6,.13,c);ee(S*5.65,2.8,-4.11,2.7,.55,.23,c),qr(n,S===1?"S P A   \u2192":"\u2190   S \xDC \u0130 T",2.4,.48,S*5.65,2.8,-3.98);for(let F=0;F<8;F++)ee(S*(4.44+.34*F),3.43,-3.82,.14,6.86,.64,c);xe(S*5.7,-3.82,2.8,.64),ee(S*3.77,2.5,-3.73,.18,5,.18,c),xe(S*3.77,-3.73,.18,.18),X(S*4.95,.36,-8.55,1.38,.56,3.5,14205348),X(S*5.49,.74,-8.55,.36,.92,3.5,f),xe(S*4.95,-8.55,1.4,3.6);for(let F=0;F<3;F++)X(S*4.98,.86,-9.58+F,.34,.59,.79,F===1?o:h,"solid",0,0,S*-.16);te(S*3.3,.29,-8.55,1.32,.08,l,"wood","disc"),te(S*3.3,.14,-8.55,.23,.29,c),xe(S*3.3,-8.55,1.2,1.2)}ee(0,3.45,-13.8,9.8,6.8,.25,c);for(let S=-23;S<=23;S++)ee(.21*S,3.48,-13.6,.06,6.8,.17,l);qr(n,s,5,1,0,3.25,-13.45),X(0,.57,-11.6,6.6,1.14,1.15,16775389,"stone"),ee(0,1.17,-11.6,6.75,.09,1.24,c),xe(0,-12.5,6.68,3);for(let S=-1;S<=1;S++)X(S*2,1.5,-11.86,.65,.39,.075,x),X(S*2,1.31,-11.86,.09,.25,.09,x);for(let S=0;S<18;S++){let F=G(-3.6,3.6),W=G(-10.8,-5.2),k=G(3.36,6.4);te(F,(7.55+k)/2,W,.022,7.55-k,c),q("ell","light",16768404,F,k,W,.36,.53,.36),te(F,k+.25,W,.12,.13,p)}function z(S,F,W){ee(S,F+.28,W,2.64,.46,2.7,l),X(S,F+.604,W,2.58,.33,2.71,h),X(S,F+.786,W+.7,2.66,.07,.72,o,"rug");for(let k of[-1,1])q("ell","solid",16774623,S+.59*k,F+.88,W-1,1.06,.38,.74,.27),ee(S+1.65*k,F+.37,W-1.04,.54,.64,.63,l),te(S+1.65*k,F+.9,W-1.04,.07,.48,p),te(S+1.65*k,F+1.2,W-1.04,.42,.34,16768942,"light","taper")}function Ne(S,F,W=!1,k=!1){let P=F*3.52;if(X(S,P+1.76,-13.94,5.2,3.52,.34,f),!W&&!k&&X(S,P+1.76,-9.17,5.15,3.52,9.4,13151374),W){X(S,1.52,-13.64,4.6,3,.16,16773086,"trim"),X(S,2.08,-13.5,2.15,1.3,.105,c),X(S,2.08,-13.436,2.02,1.19,.03,16774895,"art"),X(S-2.18,1.68,-8.96,.08,1.4,2.16,c),X(S-2.125,1.68,-8.96,.03,1.26,2,1384741,"pane"),X(S+1.49,.19,-8.4,.51,.33,.51,p),te(S+1.48,.67,-8.4,.18,.35,5469300);for(let N=0;N<21;N++)q("ball","solid",N%2?11674461:15882132,S+1.48+G(-.18,.18),.84+G(-.08,.17),-8.4+G(-.15,.15),.144,.17,.14);if(T(S,-11.96,4.65,4.68,.07),T(S+1.46,-8.46,1.34,1.34,.07),z(S,P,-12.05),r===0){for(let N=-2;N<=2;N++)ee(S,3.24,-9.57+1.69*N,4.7,.23,.19,l);for(let N of[-1,1]){for(let O=0;O<8;O++)ee(S+N*1.59,1.55+O*.15,-13.43,.66,.115,.08,o);ee(S+N*1.59,2.105,-13.38,.06,1.27,.06,c)}}else if(r===1)for(let N of[-1,1]){let O=S+N*1.68;q("disc","solid",p,O,2.15,-13.42,.89,.06,.89,gn/2),q("disc","pane",o,O,2.15,-13.38,.77,.05,.77,gn/2);for(let Y=0;Y<8;Y++)q("ell","light",h,O+.41*Math.cos(Y*gn/4),2.15+.41*Math.sin(Y*gn/4),-13.38,.04,.04,.04);ee(S+N*1.97,3.18,-9.1,.12,.17,8.84,l)}else if(r===2){for(let N of[-1,1]){let O=S+N*1.36;ee(O,2.78,-12.05,.083,.12,2.8,p),ee(S,2.78,-12.05+N*1.34,2.79,.12,.12,p);for(let Y of[-13.38,-10.72]){te(O,1.41,Y,.078,2.82,p),q("ell","solid",p,O,2.88,Y,.159,.193,.159);for(let ge=0;ge<4;ge++)q("ell","cloth",f,O+N*.05,1.63,Y+.074*ge-.105,.16,2.51,.128,0,0,N*.03)}}X(S,2.82,-12.05,2.67,.024,2.65,f,"rug")}else if(r===3)for(let N of[-1,1]){for(let O=0;O<5;O++)X(S+N*(1.2+O*.205),1.68,-13.44,.194,3.21,.24,o,"solid");X(S+N*1.145,1.71,-13.29,.044,3.24,.024,16765594,"light"),X(S+N*1.945,3.29,-9.03,.041,.028,8.24,16768687,"light")}for(let N of[-1,1])q("ell","solid",f,S+.56*N,.937,-12.86,1.12,.42,.65,.28),q("ell","solid",o,S+.43*N,.915,-12.56,.75,.36,.42,.22);xe(S,-12,4,3),X(S,P+.04,-9.2,4,.05,3,16771269,"rug"),te(S+1.48,P+.46,-8.4,.95,.09,f,"wall","disc"),te(S+1.48,P+.23,-8.4,.22,.43,c),xe(S+1.48,-8.4,.95,.95),X(S-2.35,1.75,-9.3,.24,3.5,10,u),xe(S-2.35,-9.3,.24,10);for(let N=0;N<11;N++)ee(S+2.36,1.75,-13.51+N*.29,.08,3.5,.11,c)}X(S,P+3.54,-8.27,5.22,.26,12.1,f);for(let N of[-1,1]){X(S+N*2.45,P+1.69,-3.52,.29,3.44,2.33,16248799,"stone"),ee(S+N*2.23,P+1.68,-4.33,.13,3.35,.18,c),!W&&!k&&N===1&&X(S,P+1.68,-4.41,4.6,3.26,.058,16775935,K()<.5?"view1":"view2");for(let O=0;O<(W?5:1);O++)X(S+N*(2.12-.135*O),P+1.59,-4.24+Math.sin(O*3)*.06,.14,3.15,.23,f)}!W&&!k&&ee(S,P+1.65,-4.3,.115,3.3,.19,c),ee(S,P+3.17,-3.56,4.82,.23,2.75,l);for(let N=0;N<6;N++)ee(S,P+3.03,-4.2+N*.38,4.66,.1,.11,c);if(F){if(X(S,P+.61,-2.28,4.95,.94,.05,10079186,"glass"),ee(S,P+1.1,-2.28,5.17,.075,.095,c),k)return;te(S+.65,P+.49,-3.45,.86,.08,l,"wood"),te(S+.65,P+.27,-3.45,.1,.46,x),X(S-.67,P+.36,-3.44,.73,.55,.72,f),X(S-.67,P+.79,-3.78,.73,.38,.13,f)}}for(let S of[-1,1]){for(let F=0;F<4;F++){let W=S*(9.65+F*5.17),k=S===1&&F<3,P=S===-1&&F===0;for(let N=0;N<g;N++)Ne(W,N,P&&N===0,k&&N===0||S===-1&&F<3&&N===1);if(!P&&!k)xe(W,-8.28,5.17,12);else for(let N of[-1,1])xe(W+N*2.36,-3.52,.47,2.33);if(F!==1)for(let N=0;N<65;N++){let O=K(),Y=-2.14+G(0,.32);q("ball","solid",K()<.36?4745005:K()<.5?14557546:11606870,W+1.89+G(-.92,.97)*(1-O*.7),Math.min(d-.15,7.59)-3.4*O,Y,G(.17,.52),G(.27,.63),.34)}}X(S*17.39,m+10.86,-8.3,20.9,.64,12.15,u),X(S*17.39,m+11.22,-8.3,20.96,.13,12.24,h)}for(let S=1;S<=3;S++)Fe=S,Ne(-30.3,S-1),S===1&&xe(-30.3,-8.28,5.17,12);Fe=0;function Ae(){let S=(k,P)=>{for(let N of[-1,1]){ee(k+N*1.68,1.6,-4.41,1.21,3.26,.2,c);for(let O=-2;O<=2;O++)ee(k+N*1.68+O*.22,1.6,-4.293,.068,3.26,.08,l);xe(k+N*1.78,-4.41,1.42,.2),te(k+N*1.25,1.73,-4.2,.104,.57,16767892,"light")}ee(k,2.86,-4.38,2.26,.8,.28,c),qr(n,P,2,.5,k,2.85,-4.22)};for(let k of[12.24,17.405]){X(k,1.74,-10.64,.22,3.48,6.26,f,"stone"),xe(k,-10.64,.22,6.26),X(k,1.74,-4.73,.22,3.48,.9,f,"stone"),xe(k,-4.73,.22,.9),ee(k,2.96,-6.35,.34,.95,2.43,c);for(let P of[-7.5,-5.17])ee(k,1.4,P,.33,2.8,.12,l)}X(22.49,1.75,-9.16,.23,3.5,9.4,u,"stone"),xe(22.49,-9.16,.23,9.4);for(let k=0;k<3;k++){let P=9.65+5.17*k;S(P,["M A S A J","S P A","S A L O N"][k]),X(P,.025,-6.28,5.17,.046,1.81,o,"rug");for(let N of[-1,1])X(P,.051,-6.28+N*.83,5.17,.016,.03,p);for(let N=-6;N<=6;N++)ee(P+N*.388,3.34,-9.11,.08,.11,9.1,l);for(let N of[-1,1])te(P+N*1.36,3.13,-6.23,.028,.46,p),te(P+N*1.36,2.89,-6.23,.36,.23,16766358,"light","disc");X(P,1.68,-13.68,5.16,3.37,.12,h,k===1?"stone":"trim"),X(P,3.18,-13.5,5.12,.035,.1,16768940,"light")}function F(k,P,N,O){te(k,P+O/2,N,.124,O,h),q("ell","light",16758603,k,P+O+.041,N,.032,.087,.032)}for(let k=0;k<2;k++){let P=8.37+2.48*k;xe(P,-10.32,1.22,2.65),T(P,-10.28,2.4,4.05);for(let N of[-1,1])ee(P,.37,-10.32+N*.86,.77,.72,.13,l);ee(P,.7,-10.32,1.18,.15,2.63,c),X(P,.86,-10.32,1.19,.21,2.65,h),X(P,.985,-9.68,1.21,.06,.83,o,"rug"),q("ell","solid",h,P,1.014,-11.25,.81,.27,.58);for(let N=0;N<3;N++)q("disc","solid",f,P,1.104+(N===2?.143:0),-9.83+[-.096,.096,0][N],.18,.61,.18,0,0,gn/2)}for(let k=0;k<3;k++){ee(9.69,.74+k*.6,-13.35,3.76,.073,.4,l);for(let P=0;P<10;P++){let N=8.24+P*.32,O=.15+K()*.16,Y=.8+k*.6;P%4===0?F(N,Y,-13.32,.16):(te(N,Y+O*.5,-13.32,.125,O,[c,o,11499580][P%3]),te(N,Y+O+.04,-13.32,.068,.078,p))}}let W=14.82;for(let k=0;k<3;k++)te(W,.1+k*.19,-10.11,2.92-.28*k,.2,k===1?p:h,"stone","disc");xe(W,-10.11,2.64,2.64),T(W,-10.11,5.1,5.1),q("disc","solid",p,W,1.93,-13.58,2.36,.09,2.36,gn/2),q("disc","solid",o,W,1.93,-13.514,2.26,.09,2.26,gn/2),qr(n,"S P A",1.5,.49,W,1.93,-13.41);for(let k of[-1,1]){let P=W+k*1.78;te(P,.26,-12.92,.47,.52,u,"stone"),te(P,.62,-12.92,.85,.35,h,"stone","pot"),te(P,.8,-12.92,.72,.02,5539466,"pane","disc"),te(P,1.05,-13.4,.05,.54,p),q("cyl","solid",p,P,1.32,-13.16,.053,.54,.053,gn/2),xe(P,-12.92,.86,.86),X(W+k*2.21,.33,-10.11,.54,.66,4.14,f,"stone"),xe(W+k*2.21,-10.11,.54,4.14);for(let N=0;N<8;N++)F(W+k*2.21,.67,-11.85+N*.5,.09+K()*.24)}for(let k=0;k<9;k++){let P=k*Zs/9,N=W+Math.cos(P)*1.21,O=-10.11+Math.sin(P)*1.21,Y=2.58+Math.sin(3*P)*.25;te(N,(3.42+Y)/2,O,.022,3.42-Y,p),q("ell","light",16765587,N,Y,O,.31,.46,.31);for(let ge of[-1,1])te(N,Y+.18*ge,O,.21,.075,p)}for(let k=0;k<6;k++){let P=.31+k*.49;if(ee(19.97,P,-13.35,4.8,.057,.49,c),k<5)for(let N=0;N<35;N++){let O=17.74+N*.131,Y=.25+K()*.17;if(N%11===2){F(O,P+.03,-13.28,.19);continue}ee(O,P+Y/2+.03,-13.31,.118,Y,.27,[o,8012595,f,3163972,l][Math.floor(K()*5)]),X(O,P+.08,-13.169,.107,.013,.01,p)}}xe(19.97,-13.35,4.8,.49);for(let k of[-1,1]){let P=19.97+k*1.936;T(P,-10.29,2.37,4.7),ee(P,.24,-10.29,.95,.44,3.16,c),X(P,.54,-10.29,.97,.24,3.17,f),X(P+k*.44,.89,-10.29,.29,.78,3.17,o,"solid",0,0,-k*.16);for(let N=0;N<3;N++)X(P+k*.16,.93,-11.31+N,.31,.57,.69,N%2?h:u,"rug",0,0,-k*.35);xe(P,-10.29,.98,3.16)}X(19.98,.024,-10.21,3.8,.04,4.3,f,"rug"),te(19.98,.31,-10.21,.28,.56,p),te(19.98,.6,-10.21,1.22,.083,l,"wood","disc"),xe(19.98,-10.21,1.13,1.13);for(let k of[-1,1])te(19.98+k*.47,.66,-10.16,.305,.03,h,"solid","disc"),te(19.98+k*.47,.756,-10.16,.18,.17,h,"solid","pot"),te(19.98+k*.47,.842,-10.16,.149,.012,c);for(let k=0;k<3;k++)F(19.83+k*.15,.643,-10.4,.12+k*.061);te(19.98,3,-10.21,.046,1,p),te(19.98,2.49,-10.21,1.35,.52,l,"wood","taper"),te(19.98,2.22,-10.21,1.21,.023,16768151,"light","disc")}Ae();let Re=[];function Ce(){function F(P,N,O,Y){Re.push([P-O/2-.2,P+O/2+.2,N-Y/2-.2,N+Y/2+.2])}function W(P,N,O,Y){ee(P,N+1.52,O,1.98,3.04,.16,c);for(let ge of[-1,1])X(P+.406*ge,N+1.24,O+.11,.8,2.48,.061,p,"solid"),ee(P+.84*ge,N+1.26,O+.16,.064,2.57,.06,l),X(P+.755*ge,N+1.26,O+.16,.026,2.41,.03,16768930,"light");qr(n,Y,1.66,.34,P,N+2.76,O+.095),X(P+.93,N+1.16,O+.16,.084,.27,.05,2369835,"solid"),q("ell","light",16766340,P+.93,N+1.19,O+.195,.05,.05,.03)}W(-5.84,0,-13.77,"01  \u2191  S \xDC \u0130 T"),W(-9.38,3.7,-13.55,"00  \u2193  L O B \u0130"),X(-14.82,3.7-.015,-8.12,15.32,.03,11.65,16774879,"trim");for(let[P,N,O]of[[-22.42,-9.07,9.43],[-7.11,-9.09,9.43],[-17.41,-11.64,4.34],[-17.41,-5.52,2.31]])X(P,3.7+1.61,N,.19,3.24,O,f,"stone"),F(P,N,.19,O);ee(-17.41,3.7+2.91,-8.08,.26,.55,2.83,c);for(let P of[-9.49,-6.68])ee(-17.41,3.7+1.33,P,.26,2.68,.15,l);for(let P of[-9.65,-14.82,-19.99]){for(let N of[-1,1]){let O=P+2.27*N;F(O,-3.57,.57,2.38);for(let Y=0;Y<6;Y++)q("cyl","solid",Y%2?h:f,O-N*.103*Y,3.7+1.56,-4.61+.043*(Y%2),.136,3.13,.159);F(P+1.96*N,-4.58,.75,.22),ee(P+N*1.12,3.7+1.58,-4.35,.07,3.14,.12,c),X(P+N*1.58,3.7+1.58,-4.36,.87,3.13,.025,12969710,"glass"),F(P+N*1.62,-4.35,1.09,.08)}for(let N of[-1,1])X(P+2*N,3.7+3.14,-9.06,.047,.038,8.35,16767127,"light");for(let N=0;N<6;N++)ee(P,3.7+3.14,-13+N*.47,5.15,.143,.12,l);ee(P,3.7+.03,-3.33,4.23,.055,1.83,l);for(let N=0;N<11;N++)ee(P,3.7+.058,-4.1+N*.151,4.21,.022,.127,N%2?l:11303504)}ee(-8.09,3.7+.78,-8.11,.95,.12,3.3,l);for(let P of[-9.44,-6.8])ee(-8.09,3.7+.4,P,.94,.79,.11,c);F(-8.09,-8.11,1.01,3.3);for(let P=0;P<4;P++)X(-8.14,3.7+.87+.066*P,-7.36,.46,.061,.62,[o,f,c,u][P],"solid",0,.12*P);te(-8.13,3.7+1.19,-9.03,.049,.71,p),te(-8.13,3.7+1.53,-9.03,.62,.42,16768675,"light","taper"),ee(-11.24,3.7+.21,-12.54,1.45,.087,.78,l);for(let P of[-1,1]){te(-11.24+.65*P,3.7+.94,-12.54,.051,1.44,p);for(let N of[-1,1])q("disc","solid",x,-11.24+.54*P,3.7+.113,-12.54+.24*N,.212,.094,.212,gn/2);X(-11.24+.292*P,3.7+.65,-12.54,.515,.78,.45,P<0?o:l,"solid"),ee(-11.24+.292*P,3.7+1.11,-12.54,.22,.083,.061,c)}q("arch","solid",p,-11.24,3.7+1.66,-12.54,.65,.37,.32),F(-11.24,-12.54,1.45,.78),ee(-14.85,3.7+1.54,-13.54,4.62,3.09,.13,c),X(-14.85,3.7+1.85,-13.44,2.8,1.61,.095,16776182,"art"),X(-14.82,3.7+.039,-10.75,4.37,.06,4.17,f,"rug"),ee(-14.82,3.7+.27,-12.36,3.81,.43,1.17,l),X(-14.82,3.7+.74,-12.86,3.91,1.06,.28,f);for(let P=-1;P<=1;P++)X(-14.82+P*1.24,3.7+.56,-12.24,1.22,.22,1,h),q("ell","solid",P?o:u,-14.82+P*1.29,3.7+.94,-12.57,.82,.75,.3,-.28);F(-14.82,-12.36,3.89,1.29),te(-14.82,3.7+.28,-10.37,.48,.44,c),te(-14.82,3.7+.55,-10.37,1.59,.11,h,"stone","disc"),F(-14.82,-10.37,1.46,1.46),T(-14.82,-10.37,3.2,3.2,3.7+.073);for(let P=0;P<10;P++){let N=P*Zs/10,O=-14.82+.9*Math.cos(N),Y=-10.37+.9*Math.sin(N);te(O,3.7+2.9,Y,.011,.65,p),q("ell","light",16764543,O,3.7+2.51,Y,.186,.29,.186),q("ell","solid",P%3===1?12011293:14852409,-14.82+.19*Math.cos(N),3.7+.71,Y*.22-8.09,.145,.16,.15)}for(let P of[-1,1])te(-14.82+.49*P,3.7+.622,-10.04,.286,.03,f),te(-14.82+.49*P,3.7+.698,-10.04,.147,.13,h,"wall","pot"),te(-14.82+.49*P,3.7+.765,-10.04,.125,.012,c);let k=-19.99;X(k,3.7+.048,-10.76,4.44,.068,4.69,f,"rug");for(let P=-6;P<=6;P++)X(k+P*.326,3.7+1.21,-13.52,.315,2.39,.22,o,"solid");X(k,3.7+2.46,-13.5,4.27,.064,.18,p),z(k,3.7,-11.96),F(k,-11.94,3.94,3.04),T(k,-11.94,4.63,4.54,3.7+.09);for(let P of[-1,1])q("ell","solid",o,k+P*.42,3.7+.96,-12.56,.74,.45,.43,.28),te(k+P*1.59,3.7+2.78,-13.02,.02,.89,p),q("ell","light",16767396,k+P*1.59,3.7+2.23,-13.02,.33,.34,.33);qr(n,s,3.2,.58,k,3.7+1.86,-13.38);for(let P of[-9.65,-19.99]){te(P,3.7+.5,-3.16,.68,.085,h,"stone","disc"),te(P,3.7+.28,-3.16,.12,.48,l),F(P,-3.16,.71,.71);for(let N of[-1,1])X(P+N*.94,3.7+.31,-3.16,.61,.49,.64,u),X(P+N*1.21,3.7+.68,-3.16,.127,.46,.64,l),F(P+N*.94,-3.16,.66,.65)}}Ce();for(let S of[17.7,24.3,30.9])for(let F of[.7,7.2,13.7])ee(S,2.2,F,.34,4.4,.34,c),xe(S,F,.34,.34),ee(S,4.19,7.24,.27,.36,14.34,c);for(let S of[.54,7.2,13.86])ee(24.3,4.28,S,14.4,.43,.32,l);for(let S=0;S<48;S++)ee(17.25+S*.3,4.55,7.2,.19,.19,14.37,l);for(let S of[20.9,27.6])for(let F of[3.8,10.3]){T(S,F,4.84,4.84),te(S,.8,F,2.3,.12,f,"wall","disc"),te(S,.4,F,.36,.86,c),xe(S,F,3.6,3.6);for(let W=0;W<6;W++){let k=W*Zs/6,P=Math.cos(k),N=Math.sin(k);te(S+P*.89,.869,F+N*.89,.43,.014,12027734),te(S+P*1.44,.56,F+N*1.44,.59,.1,f,"solid","disc"),T(S+P*1.44,F+N*1.44,1.04,1.04),te(S+P*.89,.88,F+N*.89,.35,.035,h),te(S+P*.78,.99,F+N*.66,.095,.24,9485251,"glass"),te(S+P*1.44,.47,F+N*1.44,.63,.14,l,"wood"),te(S+P*1.44,.237,F+N*1.44,.24,.49,c),ee(S+P*1.71,.83,F+N*1.71,.095,.69,.56,l,0,-k)}te(S,1.04,F,.24,.39,10785391);for(let W=0;W<8;W++)q("ball","solid",12789090,S+G(-.19,.19),1.31+K()*.1,F+G(-.19,.19),.21,.21,.21);te(S,3.85,F,.035,1.35,c),q("ell","light",16765588,S,3.08,F,.71,.89,.71)}for(let S=0;S<66;S++)ee(0,-.1,19.62+S*.27,4,.19,.259,S%2?10053187:11369816);for(let S of[-1,1])for(let F=0;F<8;F++){let W=19.66+2.43*F;te(S*1.9,-.75,W,.22,3.1,c,"wood"),te(S*1.9,.83,W,.24,.105,16772029,"light"),F<7&&ee(S*1.9,.57,W+1.21,.068,.068,2.42,p)}function $e(S,F){T(S,F,1.66,3.28),ee(S,.27,F,.91,.19,2.1,l);for(let W of[-1,1])ee(S,.12,F+W*.85,.8,.26,.09,c);X(S,.43,F+.35,.84,.14,1.41,h),X(S,.67,F-.68,.84,.16,.85,h,"solid",.62),X(S,.52,F+.71,.86,.06,.38,o)}function Pe(S,F){te(S,1.31,F,.055,2.62,c),te(S,2.57,F,3.35,.53,r<0||r===2?h:o,"cloth","cone"),te(S,2.87,F,.09,.15,p);for(let W=0;W<10;W++){let k=Zs*W/10;q("cube","wood",u,S+.789*Math.sin(k),2.562,F+.789*Math.cos(k),.025,.035,1.56,Math.cos(k)*.29,k,-Math.sin(k)*.29)}}for(let S of[-11.2,-7.35,-3.5,3.5,7.35,11.2]){for(let F of[-1,1])$e(S+.71*F,4.6);Pe(S,3.86),xe(S,4.58,2.27,2.14)}for(let S=1;S<=3;S++){Fe=S+3;let F=1+5*S;for(let W of[-1.8,1.8])for(let k of[-1.8,1.8])ee(-21+W,1.49,F+k,.105,3,.105,l);X(-21,3,F,3.8,.19,3.8,h),X(-21,.43,F,3,.64,3,f),X(-21,.89,F-1.2,3,.39,.59,9089707)}Fe=0;for(let S=1;S<=3;S++){Fe=6+S;for(let F of[-1,1])for(let W=0;W<5;W++){let k=F*(8.84+2.96*W);X(k,r===-1?13.72:d+.28,-13.06+S*1.46,2.86,.14,1.4,2442843,"solid",.19);for(let P=-2;P<=2;P++)X(k+P*.56,r===-1?13.798:d+.358,-13.06+S*1.46,.025,.015,1.39,7706794,"solid",.19)}}Fe=11;for(let S of[-1,1]){ee(-9.65+S*1.74,3.28,-9.05,.45,.19,8.71,c);for(let F=0;F<6;F++)te(-9.65+S*1.74,3.175,-12.56+F*1.34,.153,.02,16765069,"light")}Fe=12,ee(-9.65,.29,-10.47,2.26,.36,.39,c),X(-9.65,.51,-10.47,2.29,.17,.41,o,"rug"),Fe=10;for(let S of[-1,1]){let F=-9.65+S*1.69;X(F,1.45,-13.43,.6,2.82,.08,16772556,"stone"),te(F,2.73,-13.03,.018,1.37,p),q("ell","light",16768152,F,1.91,-13.03,.24,.32,.24)}Fe=0;let Xe=[],rt=[];function gt(S,F,W,k){Xe.push(...S,...F,...W);for(let P=0;P<3;P++)rt.push(k.r,k.g,k.b)}function B(S,F,W){T(S,F,3.7,3.7),xe(S,F,.72,.72),te(S,W/2,F,.43,W,7820089,"wood","taper");for(let k=0;k<W/.19;k++)te(S,.192*k,F,.46-k*.004,.072,k%2?7557172:9597772,"wood","pot");for(let k=0;k<19;k++){let P=k*2.4,N=Math.cos(P),O=Math.sin(P),Y=G(2.2,3.5)*(1-k*.021),ge=1.5+k*.145,H=G(2.1,3.1),ce=new Be().setHSL(.189+G(-.036,.045),.47,G(.095,.225)),ue=(ye,fe=0)=>[S+Y*N*ye-O*fe,W+ye*ge-ye*ye*H-Math.abs(fe)*.63,F+Y*O*ye+N*fe];for(let ye=0;ye<17;ye++){let fe=ye/17,oe=ue(fe),Te=ue(fe+.066);for(let Ve of[-1,1]){let ot=(.13+.33*Math.sin(fe*gn))*Ve,Ye=ue(fe+.12,ot),Et=ue(fe+.158,ot*.91),Qt=ue(fe+.08,ot*.54);gt(oe,Te,Qt,ce),gt(oe,Ye,Et,ce),gt(Et,Te,oe,ce)}}}for(let k=0;k<14;k++){let P=k*2.4;q("ell","solid",K()<.5?5338935:7441973,S+.38*Math.cos(P),.21,F+.38*Math.sin(P),.37,.68,.41)}}for(let[S,F,W]of[[-14.85,4.35,6.1],[14.8,4.35,5.6],[-16.2,14.64,6.9],[16.2,15.6,6.5],[-6,0,5.7],[6,0,5.5],[-26,1.8,7.1],[32.3,16.25,6.3],[-27,16.3,5.6],[31,-3,7.8]])B(S,F,W);let w=new Vt;w.setAttribute("position",new Mt(Xe,3)),w.setAttribute("color",new Mt(rt,3)),w.computeVertexNormals();let Q=new it(w,new Yt({vertexColors:!0,side:un}));Q.castShadow=!0,Q.receiveShadow=!0,n.add(Q);function le(S,F,W){xe(S,F,W,.92),X(S,.29,F,W,.58,.92,u);for(let k=0;k<W*9;k++){let P=S+(K()-.5)*W,N=.58+K()*.48,O=F+(K()-.5)*.62;if(q("ball","solid",K()<.6?5073203:7438905,P,N,O,.79,.78,.68),k%2)for(let Y=0;Y<4;Y++)q("ball","solid",K()<.62?14889070:11281222,P+G(-.22,.22),N+.25+K()*.14,O+.13,.23,.2,.26)}}for(let S of[-1,1]){le(S*18.4,-.42,10.8),le(S*8.24,18.52,10.7),q("ell","hill",9861461,40*S,-3.13,-9,20,8.3,40);for(let F=0;F<55;F++){let W=G(35,43)*S,k=G(-30,4);q("ell","hill",K()<.5?3694389:6518582,W,G(-.7,.2),k,G(3,6),G(3,5),G(3,6))}}for(let S=0;S<85;S++){let F=G(-35,35);q("ball","hill",K()<.5?11243637:8943970,F,-1.36,G(19.3,20.38),G(.46,1.51),G(.5,2.82),G(.66,2.1))}if(r>=0)for(let S of[-1,1]){let F=S*17.39;for(let W=0;W<4;W++){let k=S*(9.65+W*5.17);if(r===0){let P=a===6||a===2?15326146:10963243;for(let N of[-1,1]){X(k,d+.49,-5.13+N*1.59,5.34,.18,3.42,P,"wall",.31*N);for(let O=-8;O<=8;O++)X(k+O*.31,d+.59,-5.13+N*1.59,.074,.065,3.42,12945249,"wall",.31*N);for(let O=0;O<2;O++)for(let Y=0;Y<8;Y++)ee(k+2.17*N,3.52*O+1.02+Y*.21,-2.24,.54,.17,.11,o)}for(let N=0;N<2;N++){X(k,3.52*N+2.9,-1.91,4.26,.1,1.37,f,"cloth",.33);for(let O=-4;O<=4;O++)X(k+O*.46,3.52*N+2.97,-1.91,.16,.06,1.37,o,"cloth",.33)}}else if(r===1){for(let P=1;P<=g;P++){let N=P*3.52;q("disc","wall",f,k,N,-2.17,5.41,.31,3.48),q("disc","solid",o,k,N-.11,-2.16,5.42,.083,3.5),q("disc","glass",7451592,k,N+.63,-2.17,5.28,.98,3.45),q("disc","wood",l,k,N+1.12,-2.17,5.31,.08,3.5)}for(let P=-1;P<=1;P+=2)ee(k+2.27*P,d+1.27,-3,.14,2.54,.14,l);for(let P=-5;P<=5;P++)ee(k+P*.46,d+2.5,-4.32,.19,.15,4.9,l)}else if(r===2){for(let P=0;P<3;P++){let N=P*3.52;q("arch","stone",h,k,N+1.87,-2.05,2.31,1.37,3.12);for(let O of[-1,1]){let Y=k+O*2.31;te(Y,N+.97,-2.05,.39,1.94,h,"stone");for(let ge of[.16,1.74])te(Y,N+ge,-2.05,.51,.19,p);P===0&&xe(Y,-2.05,.51,.51)}}(W===0||W===3)&&(te(k,d+.64,-4.97,4.67,1.28,f,"stone","disc"),te(k,d+1.28,-4.97,4.99,.19,p,"solid","disc"),q("dome","wall",o,k,d+1.35,-4.97,4.95,4.3,4.95),te(k,d+3.93,-4.97,.1,1.13,p),q("ell","solid",p,k,d+4.29,-4.97,.29,.44,.29))}else{for(let P=1;P<=g;P++){let N=1.05+Math.cos(W*1.5+P*.71)*.56;X(k,P*3.52,-2.18,5.18,.37,N*2,f),X(k,P*3.52+.62,-2.19+N,5.17,.9,.048,5739681,"glass"),ee(k,P*3.52+1.08,-2.19+N,5.17,.058,.074,c)}for(let P=-1;P<=1;P++)ee(k+2.13+.175*P,d*.5,-1.18,.13,d,.46,o);xe(k+2.13,-1.18,.51,.46)}}if(r===2){X(F,d+.21,-2.26,21.26,.42,.46,h);for(let W=0;W<28;W++)te(S*(7.48+W*.73),d+.72,-2.26,.15,.8,h);X(F,d+1.13,-2.26,21.26,.14,.36,p)}if(r===3&&S===1){for(let W=0;W<2;W++){let k=8.21+W*3.35;X(0,k,-8.55,15.45,.26,10.6,h),X(0,k+1.62,-8.96,14.6,3.07,9.26,3498345,"pane");for(let P=-10;P<=10;P++)ee(P*.69,k+1.63,-4.25,.074,3.08,.22,l);X(0,k+.58,-3.29,14.95,.99,.04,6987688,"glass")}X(0,14.89,-8.55,15.45,.36,10.6,h)}}for(let S of[-1,1]){if(r===-1)for(let F=0;F<4;F++){let W=S*(9.65+F*5.17);if(X(W,11.63,-13.78,5.19,.81,.25,f),X(W,11.56,-2.39,5.19,.62,.27,f),F<3){X(W,12.28,-10.72,5.24,2.1,5.5,16381163,"stone"),X(W,13.44,-10.72,5.34,.24,5.71,h),X(W,12.25,-7.933,4.71,2.05,.09,16777215,"view2");for(let k=0;k<11;k++)ee(W+(k-5)*.45,13.32,-6.4,.18,.13,3.21,l)}for(let k=0;k<6;k++)q("ell","solid",5534774,W+G(-2,2),11.72,-2.6,.63,G(.28,1.06),.88)}for(let F=0;F<3;F++)le(S*32.84,3+F*6,1.8);for(let F=0;F<86;F++){let W=S*G(33.8,36.5),k=G(-19,19);q("ell","hill",K()<.5?9139278:7956054,W,G(-1.25,-.58),k,2.45,G(1,2.98),2.32)}for(let F=0;F<5;F++){let W=S*(3.4+F*6.5);q("ell","hill",7889991,W,-3,-17,13.6,6.4,10);for(let k=0;k<12;k++)q("ell","hill",k%2?6452789:3887909,W+G(-4,4),G(-1,.19),-19.5+G(-2,2),4.3,G(2,6),3.7)}}for(let S=0;S<4;S++){let F=-10.78+S*7.11;for(let W=0;W<5;W++)X(F,3.25+W*.89,-14.449,5.8,.55,.12,l)}T(0,-11.32,10.4,3.8);for(let S of[-1,1]){T(S*4.63,-8.65,3.4,5.6),T(S*3.3,-8.55,2.3,2.3);for(let F of[-4.83,-11.68]){if(S===-1&&F<-10)continue;let W=S*5.4;xe(W,F,.68,.68),te(W,.49,F,.79,.98,10972225,"solid","pot");for(let k=0;k<23;k++){let P=k*2.4,N=G(.4,1);q("ell","solid",k%3?5336118:8491845,W+.33*Math.cos(P),1.37+N*.28,F+.33*Math.sin(P),.22,1.74*N,.23,Math.sin(P)*.55,0,-Math.cos(P)*.55)}T(W,F,2.46,2.46)}}for(let S of[-30.1,-25.7])for(let F of[5.34,11.87]){for(let W of[-1,1])$e(S+W*.63,F);Pe(S,F-.74),xe(S,F,2.27,2.14)}for(let S=0;S<8;S++){let F=r===1&&S<4?[-14,-24,12,27][S]:G(-90,90),W=r===1&&S<4?G(27,41):G(58,112);q("ell","solid",h,F,-.97,W,7.4,1.29,2.6),te(F,3,W,.094,8.7,f);let k=new Vt().setFromPoints([new $(F,.4,W),new $(F,7.41,W),new $(F+3.54,.49,W-.26)]);k.computeVertexNormals(),n.add(new it(k,me.cloth))}for(let[S,F]of ke){let[W,k,P]=S.split(":"),N=new Pi(Se[W],me[k],F.length);F.forEach(([O,Y],ge)=>{N.setMatrixAt(ge,O),N.setColorAt(ge,new Be(Y))}),N.castShadow=!["glass","hill","light","contact"].includes(k),N.receiveShadow=!["light","contact"].includes(k),N.computeBoundingSphere(),n.add(N),+P&&ne.push([N,+P])}Ze.push([-40,-1.64,19.22,40],[1.64,40,19.22,40]);let pe=Ze,se=!1,Ie=()=>se?Re:pe;return{floor(S){se=S},update(S){pe=Ze.concat([6,11,16].slice(0,S.level[2]).map(F=>[-23.15,-18.85,F-2.15,F+2.15]));for(let[F,W]of ne)F.visible=W<=3?S.level[0]>=W:W<=6?S.level[2]>=W-3:W<=9?S.level[5]>=W-6:S.level[4]>=W-9},tint(S){me.view1.emissiveIntensity=.33+S*.74,me.view2.emissiveIntensity=.24+S*.71},canWalk(S,F){return se&&(S<-22.12||S>-7.42||F<-13.22||F>-2.56)||Math.abs(S)>32.85||F<-13.5||F>36.85?!1:!Ie().some(([W,k,P,N])=>S>W&&S<k&&F>P&&F<N)},visible(S,F){let W=F.x-S.x,k=F.z-S.z;return!Ie().some(([P,N,O,Y])=>{let ge=0,H=1;if(W){let ye=(P-S.x)/W,fe=(N-S.x)/W;if(ge=Math.max(ge,Math.min(ye,fe)),H=Math.min(H,Math.max(ye,fe)),ge>=H)return!1}else if(S.x<=P||S.x>=N)return!1;if(!k)return S.z>O&&S.z<Y;let ce=(O-S.z)/k,ue=(Y-S.z)/k;return Math.max(ge,Math.min(ce,ue))<Math.min(H,Math.max(ce,ue))})}}}var ih=`
 varying vec3 wp;
 varying vec4 projected;
 uniform mat4 textureMatrix;
 void main(){
   projected=textureMatrix*vec4(position,1.);
   wp=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,jm=`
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
 }`;function Qm(n,e){let t=new it(new In(410,40,24),new tn({side:Kt,depthWrite:!1,uniforms:{atlas:{value:e},dark:{value:0},rain:{value:0}},vertexShader:ih,fragmentShader:`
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
 }`}));n.add(t);let i={textureMatrix:{value:new st},tDiffuse:{value:null},time:{value:0},dark:{value:0},pond:{value:0},color:{value:null}},r=new it(new xn(700,700),new tn({uniforms:i,vertexShader:ih,fragmentShader:jm}));r.rotation.x=-Math.PI/2,r.position.y=-1.42,n.add(r);let a=new Hr(new xn(26,10),{textureWidth:640,textureHeight:384,multisample:0,clipBias:.002,shader:{uniforms:i,vertexShader:ih,fragmentShader:jm}});a.material.uniforms.pond.value=1,a.rotation.x=-Math.PI/2,a.position.set(0,-.065,11),n.add(a);let s=a.onBeforeRender,o=!0;return a.onBeforeRender=function(...l){o&&(s.apply(a,l),o=!1)},(l,c,u,f)=>{o=f||o;for(let h of[r,a])h.material.uniforms.time.value=l,h.material.uniforms.dark.value=c;t.material.uniforms.dark.value=c,t.material.uniforms.rain.value=u?1:0}}function e0(n,e){let a=new Uint8Array(22139),s=u=>({x:(u%169-84)*.4,z:(Math.floor(u/169)-36)*.4}),o=u=>(Math.round(u.z/.4)+36)*169+Math.round(u.x/.4)+84,l=(u,f)=>Math.hypot(f.x-u.x,f.z-u.z);for(let u=0;u<22139;u++){let{x:f,z:h}=s(u);a[u]=Number(n(f,h))}function c(u,f,h){let p=-1,x=f,g=o(u),m=Math.ceil(f/.4);for(let d=-m;d<=m;d++)for(let b=-m;b<=m;b++){let A=g+d*169+b;if(!a[A]||h?.[A]===-1)continue;let _=s(A),M=l(u,_);M<x&&(f>1||e(u,_))&&(x=M,p=A)}return p}return(u,f)=>{if(n(f.x,f.z)&&e(u,f))return[f];let h=c(u,.95),p=c(f,1.8);if(h<0||p<0)return[];let x=new Int32Array(22139).fill(-1),g=new Int32Array(22139);x[h]=h,g[0]=h;let m=1;for(let _=0;_<m&&x[p]===-1;_++){let M=g[_];for(let C of[M-1,M+1,M+169,M-169])x[C]!==-1||!a[C]||(x[C]=M,g[m++]=C)}if(x[p]===-1&&(p=c(f,2.6,x)),p<0)return[];let d=[s(p)];n(f.x,f.z)&&e(d[0],f)&&d.unshift(f);for(let _=p;_!==h;_=x[_])d.push(s(x[_]));let b=[],A=u;for(;d.length;){let _=d.findIndex(M=>e(A,M));if(_<0)return[];A=d[_],b.push(A),d.length=_}return b}}var Xt=[{x:-14.2,z:16.9,yaw:-.596,pitch:.12,title:"Havuz teras\u0131",icon:"Waves",act:"pool"},{x:1.45,z:-4.16,yaw:.205,pitch:.115,title:"Lobi",icon:"ConciergeBell",act:"lobby"},{x:12.94,z:17.69,yaw:.635,pitch:.025,title:"Havuz ba\u015F\u0131",icon:"Waves",act:"pool"},{x:18.48,z:1.67,yaw:-2.37,pitch:-.07,title:"Teras restoran",icon:"Utensils",act:"food"},{x:-10.39,z:-6.42,yaw:-.145,pitch:-.09,title:"Deniz s\xFCiti",icon:"BedDouble",act:"rates"},{x:.04,z:34.7,yaw:0,pitch:.11,title:"\u0130skele",icon:"Anchor",act:"deal"},{x:0,z:0,yaw:.48,pitch:-.42,title:"Havadan bak\u0131\u015F",icon:"Camera",act:"spots"},{x:14.82,z:-6.14,yaw:0,pitch:-.078,title:"Mermer spa",icon:"Leaf",act:"spa"},{x:19.97,z:-6.18,yaw:0,pitch:-.09,title:"Okuma salonu",icon:"BookOpen",act:"salon"},{x:9.69,z:-6.19,yaw:0,pitch:-.105,title:"Masaj odas\u0131",icon:"Heart",act:"spa"},{x:-9.49,z:-10.48,yaw:1.96,pitch:-.14,title:"Asans\xF6r hol\xFC",icon:"Layers",act:"lift",upper:!0},{x:-19.99,z:-6.56,yaw:0,pitch:-.1,title:"\u0130mza s\xFCiti",icon:"BedDouble",act:"exclusive",upper:!0},{x:-14.82,z:-3.31,yaw:-2.58,pitch:-.235,title:"Manzara balkonu",icon:"Sunset",act:"exclusive",upper:!0},{x:-13.76,z:-6.65,yaw:.25,pitch:-.07,title:"\xD6zel salon",icon:"Armchair",act:"exclusive",upper:!0},{x:-5.75,z:-11.1,yaw:0,pitch:-.07,title:"Asans\xF6r",icon:"Layers",act:"lift"}],rh=[[-1,30,"\u0130skelenin ucunda"],[.9,-9.31,"Lobideki bankonun \xF6n\xFCnde"],[23.23,6.07,"Teras restoran\u0131n ortas\u0131nda"],[-10.22,-9.16,"S\xFCitte, yata\u011F\u0131n yan\u0131nda"],[-13.95,10,"Havuzun bat\u0131s\u0131nda"],[7.55,1.96,"G\xFCne\u015F \u015Femsiyelerinin arkas\u0131nda"],[14.78,-8.15,"Spada, mermer ta\u015F\u0131n yan\u0131nda"],[19.9,-8.64,"Okuma salonunda"],[9.58,-8.42,"Masaj odas\u0131nda"]],t0=[["Kahvalt\u0131 tepsisi","Restoran","S\xFCit",18.98,2.48,-10.39,-6.42],["Kar\u015F\u0131lama \xE7i\xE7ekleri","Lobi","\u0130skele",1.45,-4.16,0,34.7],["So\u011Fuk limonata","Restoran","Havuz",18.98,2.48,12.94,17.69],["Oda kart\u0131","Lobi","S\xFCit",1.45,-4.16,-10.39,-6.42],["Piknik sepeti","Restoran","\u0130skele",18.98,2.48,0,34.7],["Unutulan g\xF6zl\xFCk","S\xFCit","Lobi",-10.39,-6.42,1.45,-4.16],["S\u0131cak havlu","Masaj odas\u0131","Spa",9.67,-7.04,14.82,-7.06],["Bitki \xE7ay\u0131","Okuma salonu","S\xFCit",19.98,-7.26,-10.39,-6.42],["Misafir kitab\u0131","Lobi","Okuma salonu",1.45,-4.16,19.98,-7.26]];function $v(n){let e=new mn,t=new ni({color:16761152,emissive:14848537,emissiveIntensity:.64,metalness:.25,roughness:.32}),i=new it(new ci(.13,.034,8,24),t);e.add(i);for(let[r,a,s,o]of[[0,-.29,.06,.38],[.066,-.45,.12,.056],[.049,-.355,.09,.05]]){let l=new it(new wn(s,o,.061),t);l.position.set(r,a,0),e.add(l)}return e.rotation.z=-.68,n.add(e),e}function Zv(n){let e=new Pi(new In(1,13,10),new Yt,640);e.frustumCulled=!1,e.instanceMatrix.setUsage(zf),n.add(e);let t=[11029556,16771792,11453361,1458516,2121074,13074258,16768690,10726080],i=new Map,r=new st,a=new Ut,s=0;function o(l,c,u,f,h,p,x,g=0){i.has(l)||i.set(l,new Be(l)),a.position.set(c,u,f),a.rotation.set(g,0,0),a.scale.set(h,p,x),a.updateMatrix(),e.setMatrixAt(s,a.matrix.premultiply(r)),e.setColorAt(s++,i.get(l))}return(l,c,u,f)=>{s=0;for(let h=0;h<c+(f?1:0);h++){let p=h===c,x=h===0,g=p?Xt[f.spot]:null,m=h%4,d=[11,26,17,15][m],b=d*2+3.2,A=(l*(.86+h%3*.093)+h*13.25)%b,_=A%(b/2),M=A<b/2?1:-1,C=M*(Math.min(d,_)-d/2),L=p?g.x-1.82*Math.sin(g.yaw):x?1.5:m===0?-.48:m===1?C:m===2?14.16:C,E=p?g.z-1.82*Math.cos(g.yaw):x?-12.48:m===0?-3.8+C:m===1?1.78:m===2?8.71+C:17.46;if(Math.hypot(L-u.position.x,E-u.position.z)<1.17)continue;let y=p?Math.atan2(u.position.x-L,u.position.z-E):x?0:(m%2===0?0:Math.PI/2)+(M===1?0:Math.PI)+Math.PI*ct((_-d)/1.6,0,1),v=_<d&&!x&&!p,D=Math.sin(l*5.3+h)*.51*(v?1:0),U=p?f.id:h,T=[15118730,11892304,15516578,9920060][U%4],V=p?[32125,16241040,11424322,16772320][f.id%4]:x?2373702:t[h%8],K=U%2?15194559:3426388;r.makeRotationY(y),r.setPosition(L,(g?.upper?3.7:0)+.012+Math.abs(D)*.044,E),o(V,0,1.112,0,.203,.309,.139),o(V,0,1.295,0,.238,.115,.118),o(V,0,.951,0,.192,.142,.136),o(4798772,0,.919,0,.195,.028,.137),o(15319944,0,.919,.136,.028,.019,.007),o(16774886,0,1.367,.057,.112,.042,.07);for(let G=0;G<4;G++)o(16113331,0,1.29-.09*G,G===0?.117:.138,.008,.008,.006);if(p){o(4536369,0,1.595,-.04,.139,.16,.132);for(let G of[-1,1])o(4536369,G*.115,1.55,-.008,.023,.111,.076),U%2===0&&o(15316064,G*.128,1.52,.033,.011,.021,.01),o(16776436,G*.044,1.59,.123,.022,.012,.01)}o(K,0,.84,0,.19,.147,.133),o(T,0,1.553,.135,.014,.025,.014);for(let G of[-1,1])o(2498851,G*.044,1.59,.13,.012,.011,.01),o(5453610,G*.047,1.619,.115,.022,.005,.007),o(T,G*.114,1.568,.002,.021,.037,.026);o(8274229,0,1.505,.124,.032,.007,.01),o(T,0,1.41,0,.073,.127,.076),o(T,0,1.569,0,.12,.167,.137),o(U%3?3680803:8607537,0,1.644,-.036,.132,.115,.131),U%2?o(3614753,0,1.56,-.112,.112,.15,.09):x||o(14859132,0,1.674,0,.214,.026,.215);for(let G of[-1,1]){let ie=G*D,j=ie+(ie<0?-.33:0)*(v?1:0),de=Math.sin(ie)*.397,me=.81-Math.cos(ie)*.397;o(K,G*.099,(.81+me)/2,de/2,.089,.257,.092,-ie),o(T,G*.101,me-Math.cos(j)*.182,de+Math.sin(j)*.182,.058,.224,.061,-j),o(5718832,G*.101,me-Math.cos(j)*.362,de+Math.sin(j)*.362+.047,.071,.055,.137,-j*.65),o(V,G*.218,1.177,-Math.sin(ie)*.126,.073,.194,.076,ie),o(T,G*.223,1.31-.44*Math.cos(ie),-.44*Math.sin(ie),.051,.208,.056,ie)}}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}function n0(n,e){let t=new ka({canvas:n,antialias:!0,powerPreference:"high-performance"}),i=new Rr,r=new Ht(66,1,.055,520);r.rotation.order="YXZ",t.shadowMap.enabled=!0,t.shadowMap.type=il,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let a=new Lr(16774631,11716315,1.82),s=new Ir(16771782,2.35);s.position.set(-46,37,29),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-37,right:37,top:29,bottom:-29,near:.5,far:128}),s.shadow.mapSize.setScalar(e.quality?2048:1024),s.shadow.normalBias=.029,s.shadow.bias=-23e-5,i.fog=new Cr(16772316,.0071),i.add(a,s);let o=[];for(let[O,Y,ge]of[[0,3.5,-9],[23,3,6],[-9.7,2.15,-10],[-11,2.5,2],[14.82,2.89,-9.88],[9.65,2.5,-9.68],[19.98,2.32,-10.21],[-14.85,6.25,-10.36],[-19.99,6.16,-10.73]]){let H=new vs(16757342,0,14,1.48);H.position.set(O,Y,ge),i.add(H),o.push(H)}let l=!1,c=new tr().load("assets/materials.webp",()=>{l=!0,rt=!0},void 0,()=>{l=!0,rt=!0});c.colorSpace=zt,c.anisotropy=4;let u=Qm(i,c),f=$v(i),h=Zv(i),p=new mn,x=new fn({color:16764777}),g=new it(new ci(.47,.026,6,36),x);g.rotation.x=Math.PI/2;let m=new it(new kr(.13,.34,8),x);m.rotation.x=Math.PI,m.position.y=1.16,p.add(g,m),i.add(p);let d=new it(new gs(.205,.264,36),x);d.rotation.x=-Math.PI/2,d.visible=!1,i.add(d);let b=!1,A=0,_,M,C,L,E=[],y,v="",D,U=!1,T=!1,V=null;function K(O){if(_){let ge=new Set;_.traverse(H=>{if(H.isMesh){H.isInstancedMesh&&H.dispose(),ge.add(H.geometry),ge.add(H.material);for(let ce of["map","emissiveMap"]){let ue=H.material[ce];ue&&ue!==c&&ge.add(ue)}}}),i.remove(_);for(let H of ge)H.dispose()}_=new mn;let Y;O>=0&&(Y=new tr().load("assets/coast/"+O%10+".webp",()=>{rt=!0}),Y.colorSpace=zt,Y.repeat.set(.489,.385),Y.offset.set(Math.floor(O/10)%2*.5+.0055,(O>=20?0:.5)+.0575),Y.anisotropy=4),M=Jm(_,c,We[O],Y),C=O,i.add(_),M.floor(b),L=null,G(),t.shadowMap.needsUpdate=!0}function G(){E=[],y=null,v="",T=!1,U=!1,V=null,d.visible=!1}function ie(O){if(O===-1){let Y=f.visible?f:p.visible?p:null;return Y?{x:Y.position.x,z:Y.position.z,title:f.visible?"Alt\u0131n anahtar":ne.picked===ne.day?Ze[2]:Ze[1]}:null}return Xt[O]}function j(O,Y){let ge=Y||ie(O);if(!ge||($e&&S(0),!Y&&!!ge.upper!==b))return;Ie(),L??(L=e0(M.canWalk,M.visible));let H=L(r.position,ge);if(!H.length){e.toast("Uygun bir zemin se\xE7.");return}if(O===-1){let ue=H.at(-1),ye=H.at(-2)||r.position,fe=Math.hypot(ye.x-ue.x,ye.z-ue.z);fe>1.5&&Math.hypot(ue.x-ge.x,ue.z-ge.z)<.42&&(H[H.length-1]={x:ue.x+(ye.x-ue.x)*1.33/fe,z:ue.z+(ye.z-ue.z)*1.33/fe})}E=H,y=ge,v=ge.title||"Se\xE7ilen nokta",T=!0;let ce=H.at(-1);d.position.set(ce.x,A+.095,ce.z),d.visible=!0,He(),rt=!0}let de=new Sn(new $(0,1,0),0),me=new Ms;function Se(O){if($e||!D||D.id!==O.pointerId||D.diff>7)return;let Y=new $;de.constant=-A,me.setFromCamera(new Je(2*O.clientX/innerWidth-1,1-2*O.clientY/innerHeight),r),me.ray.intersectPlane(de,Y)&&Math.abs(Y.x)<34&&Y.z>=-14&&Y.z<38&&j(null,Y)}function ke(O,Y){let ge=r.position,H=E[0];if(!H)return;let ce=H.x-ge.x,ue=H.z-ge.z,ye=Math.hypot(ce,ue),fe=Math.atan2(-ce,-ue),oe=Math.atan2(Math.sin(fe-Ae),Math.cos(fe-Ae));if(!U&&!Y&&(Ae+=ct(oe,-O*3.1,O*3.1),Re+=(-.075-Re)*Math.min(1,O*4)),ye>.05&&!U&&!Y&&Math.abs(oe)>1.12)return;let Te=Math.min(1,O*4.6/Math.max(ye,.001)),Ve=ge.x+ce*Te,ot=ge.z+ue*Te;if(!M.canWalk(Ve,ot)){G();return}if(ge.x=Ve,ge.z=ot,Ce+=O*8.3,ge.y=A+1.64+(Y?0:Math.sin(Ce)*.013),Te===1&&(E.shift(),!E.length)){let Ye=!U&&y.yaw!=null?y:null;ge.y=A+1.64,G(),Ye&&(Y?(Ae=Ye.yaw,Re=Ye.pitch):V=Ye)}}function He(){let O=document.getElementById("here");if(!O)return;let Y=r.position;O.setAttribute("transform","translate("+Y.x+" "+Y.z+") rotate("+-Ae*180/Math.PI+")"),O.style.display=$e?"none":"",document.getElementById("trace").setAttribute("points",T?[Y,...E].map(ce=>ce.x+","+ce.z).join(" "):"");let H=document.getElementById("nowWalking");if(H&&(H.hidden=!T,T)){let ce=E.reduce((ye,fe,oe)=>{let Te=E[oe-1]||Y;return ye+Math.hypot(Te.x-fe.x,Te.z-fe.z)},0),ue=v+" \xB7 "+Math.ceil(ce)+" m";H.firstElementChild.textContent!==ue&&(H.firstElementChild.textContent=ue)}}let Ze,Fe=e.quality,ne,q=null,X=1,ee=!1,te="",xe=0,Ue=[0,0],z=new Set,Ne=null,Ae=0,Re=0,Ce=0,$e=!1,Pe=-1,Xe=-1,rt=!0,gt=rh[0],B=new Be(7572682),w=new Be(16771782),Q=new Be(16772316),le=new Be(1517894);function pe(){let O=innerWidth,Y=innerHeight;r.aspect=O/Y,r.fov=O/Y<.9?77:63,r.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,Fe?1.58:1.1,Math.sqrt((Fe?235e4:108e4)/(O*Y)))),t.setSize(O,Y,!1),rt=!0}window.addEventListener("resize",()=>{n.hidden||pe()});function se(O){Fe=O;let Y=Fe?2048:1024;s.shadow.mapSize.x!==Y&&(s.shadow.map?.dispose(),s.shadow.map=null,s.shadow.mapSize.setScalar(Y),t.shadowMap.needsUpdate=!0),pe()}function Ie(){G(),D=null,z.clear(),Ue=[0,0],Ne=null}addEventListener("blur",Ie),addEventListener("keydown",O=>{n.hidden||!document.getElementById("overlay").hidden||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(O.code)&&(z.add(O.code),O.preventDefault())}),addEventListener("keyup",O=>z.delete(O.code)),n.onpointerdown=O=>{D={x:O.clientX,y:O.clientY,id:O.pointerId,diff:0},Ne=[O.clientX,O.clientY,O.pointerId],n.setPointerCapture(O.pointerId)},n.onpointermove=O=>{!Ne||Ne[2]!==O.pointerId||(D&&(D.diff=Math.max(D.diff,Math.hypot(O.clientX-D.x,O.clientY-D.y)),D.diff>7&&T&&(U=!0)),Ae-=(O.clientX-Ne[0])*.005,Re=ct(Re-(O.clientY-Ne[1])*.0045,$e?-1.29:-1.27,$e?-.12:1.3),Ne=[O.clientX,O.clientY,O.pointerId],rt=!0)},n.onpointerup=Se,n.onlostpointercapture=()=>{D=null,Ne=null};function S(O){let Y=Xt[O]||Xt[0];Ie(),Xe=-1,$e=O===6,b=!!Y.upper,A=b?3.7:0,M?.floor(b),L=null,Ae=Y.yaw,Re=Y.pitch,r.position.set(Y.x,A+1.64,Y.z),r.rotation.set(Re,Ae,0),rt=!0}function F(O,Y,ge=-1,H=!1){ge!==C&&K(ge),ne=O,ee=Y.m.rain,q=!H&&ge===-1&&!nn(ne).done?nn(ne):null,X=1+Math.round(Y.occ*10),gt=rh[(ne.day-1)%rh.length],f.visible=!H&&ne.found!==ne.day,f.position.set(gt[0],1.12,gt[1]),Ze=t0[(ne.day-1)%t0.length],p.visible=!H&&!f.visible&&ne.served!==ne.day;let ce=ne.picked===ne.day?5:3;p.position.set(Ze[ce],.12,Ze[ce+1]);let ue=ne.level.join("-");M.last!==ue&&(G(),L=null,M.update(ne),!$e&&!M.canWalk(r.position.x,r.position.z)&&S(0),M.last=ue,t.shadowMap.needsUpdate=!0),rt=!0}function W(){let{x:O,z:Y}=r.position;return $e?Xt[6]:b?Y>-4.36?Xt[12]:O<-17.4?Xt[11]:O>-11.66&&Y<-8.3?Xt[10]:Xt[13]:O<-4.18&&O>-6.85&&Y<-10.24?Xt[14]:f.visible&&Math.hypot(O-gt[0],Y-gt[1])<2.7?{act:"key",title:"Anahtar\u0131 al",icon:"KeyRound"}:p.visible&&Math.hypot(O-p.position.x,Y-p.position.z)<2.16?ne.picked===ne.day?{act:"deliver",title:"Teslim et",icon:"Gift"}:{act:"pickup",title:"Teslim al",icon:"ConciergeBell"}:Y<-.3&&O>7&&O<22.6?Xt[O<12.24?9:O<17.4?7:8]:Y>19?Xt[5]:O>16&&Y>0?Xt[3]:Y<.8&&O<-7?Xt[4]:Y<2.4?Xt[1]:Xt[2]}let k=(O,Y)=>Number(z.has(O)||z.has(Y));function P(O,Y,ge,H,ce){if(!ne||!l||H&&!rt)return;O=Math.min(.13,O);let ue=Ue[0]+k("KeyD","ArrowRight")-k("KeyA","ArrowLeft"),ye=Ue[1]+k("KeyS","ArrowDown")-k("KeyW","ArrowUp"),fe=Math.hypot(ue,ye);if(!H){if(xe+=O,V)if(fe||Ne)V=null;else{let Ye=Math.atan2(Math.sin(V.yaw-Ae),Math.cos(V.yaw-Ae)),Et=1-Math.exp(-O*7);Ae+=Ye*Et,Re+=(V.pitch-Re)*Et,Math.abs(Ye)+Math.abs(V.pitch-Re)<.003&&(V=null),rt=!0}if($e)Ae+=O*(ue*.68+(ce||Ne?0:.027)),Re=ct(Re+O*ye*.5,-1.29,-.12),r.position.set(Math.sin(Ae)*Math.cos(Re)*57,4-Math.sin(Re)*57,Math.cos(Ae)*Math.cos(Re)*57+3),rt=!0;else if(T&&!fe)ke(O,ce),rt=!0;else if(fe){T&&G();let Ye=Math.min(O,.083)*4.42/Math.max(1,fe),Et=(Math.cos(Ae)*ue+Math.sin(Ae)*ye)*Ye,Qt=(Math.cos(Ae)*ye-Math.sin(Ae)*ue)*Ye,Hn=r.position;M.canWalk(Hn.x+Et,Hn.z)&&(Hn.x+=Et),M.canWalk(Hn.x,Hn.z+Qt)&&(Hn.z+=Qt),Ce+=O*9,r.position.y=A+1.64+(ce?0:Math.sin(Ce)*.018),rt=!0}}if(!rt&&Y-Pe<(ce?90:Fe?28:41))return;let oe=ct((ge-1020)/198,0,1);a.intensity=1.7-oe*1.14,a.color.copy(w).lerp(B,oe),s.color.copy(w).lerp(B,oe),s.intensity=(ee?1.38:2.22)*(1-oe*.81),i.fog.color.copy(Q).lerp(le,oe),o.forEach((Ye,Et)=>Ye.intensity=(Et>=4?7.8:Et===0||Et===2?5:.15)+oe*28),r.rotation.set(Re,Ae,0),m.position.y=.91+.105*Math.sin(xe*2.85);let Te=W(),Ve=document.getElementById("guideArrow");if(Ve){let Ye=(f.visible?f:p).position,Et=Ye.x-r.position.x,Qt=Ye.z-r.position.z;Ve.style.transform="rotate("+(Math.atan2(Et,-Qt)+Ae)+"rad)";let Hn=Math.round(Math.hypot(Et,Qt))+" m",oi=document.getElementById("distance");oi.textContent!==Hn&&(oi.textContent=Hn)}te!==Te.title+N()&&(e.moveButton(Te),te=Te.title+N()),He(),M.tint(oe),f.rotation.y=xe*1.65,f.position.y=1.19+Math.sin(xe*2.1)*.08,h(xe,X,r,q);let ot=Xe<0||Y-Xe>(rt?Fe?32:78:Fe?150:350);ot&&(Xe=Y),u(ce?0:xe,oe,ee,ot),t.render(i,r),rt=!1,Pe=Y}function N(){if(!q||$e)return-1;let O=Xt[q.spot];return!!O.upper===b&&Math.hypot(r.position.x-O.x,r.position.z-O.z)<2.4?q.spot:-1}return{besideGuest:N,navigate:j,renderPlan:He,upstairs:()=>b,resize:pe,quality:se,spot:S,spots:Xt,nearest:W,update:F,frame:P,stop:Ie,joy:(O,Y)=>Ue=[O,Y],clue:()=>gt[2],order:()=>Ze}}var Pc={franchise:"\u0130sim hakk\u0131",season:"Sezon",auction:"Grup ihalesi",diary:"Misafir defteri",league:"K\u0131y\u0131 Ligi",academy:"Marka yetenekleri",planner:"Sat\u0131\u015F takvimi",press:"K\u0131y\u0131 Postas\u0131"},kc=n=>n>0?"+"+n:String(n),Yn=n=>mt(n,{day:"numeric",month:"short"}),ah=(n,e)=>"<span><small>"+n+"</small><b>"+e+"</b></span>",za=(n,e)=>'<div class="spread"><div>'+n+"</div><div>"+e+"</div></div>";function i0(n){let{btn:e,action:t,section:i,line:r,box:a,bar:s,p:o,signed:l,positive:c,cash:u}=n,f=(L,E,y,v,D="")=>e("open:"+L,_e(E,20)+"<span><b>"+y+"</b><small>"+v+"</small></span>"+(D?"<em>"+D+"</em>":"")+_e("ChevronRight",15),"route"),h=t("open:season","Sezona d\xF6n","ArrowLeft","secondary"),p=(L,E,y)=>'<div class="ribbon">'+_e(L,21)+"<span><b>"+E+"</b><small>"+y+"</small></span></div>",x=(L,E,y,v=D=>D)=>'<div class="options">'+E.map(D=>e(L+":"+D,v(D),D===y?"on":"")).join("")+"</div>",g=0,m=30,d=0;function b(L){L==="auction"&&(g=0,m=30),L==="planner"&&(d=0)}function A(L,E){L==="net"&&(g=E),L==="deposit"&&(m=E),L==="date"&&(d=E)}function _(L){return Cm(L,g,m)}function M(L,E){return Rm(L,L.day+d,E)}function C(L,E,y,v){let D=ai(E),U=nn(E),T=Vr(E,g,m),V=Hd(E),K=V.findIndex(q=>q.i===4)+1,G=v===U.spot&&kt(E)===-1,ie=E.owned.filter(q=>E.portfolio?.[q]?.until),j=mc(E),de=mt(E.day,{day:"numeric",month:"long",weekday:"long"}),me=sr[D.league]+" Ligi",Se=f("diary","BookOpen",U.title,U.name+" \xB7 "+(U.stage+1)+". g\xFCn",U.done?"Yan\u0131tland\u0131":"Yeni"),ke=f("auction","Handshake",T.title,T.agent+" \xB7 "+T.q+" oda \xD7 "+T.n+" gece",T.result?T.result.won?"Sende":"Kapand\u0131":T.days+" g\xFCn"),He=f("academy","Gem","Marka yetenekleri","Kal\u0131c\u0131 avantajlar",D.stars+" \u2605"),Ze=f("league","Award",me,pc[j]+" \xB7 "+Bs(E,y)+" puan tahmini",Un(E)===1?"Ba\u015Flad\u0131":K+". s\u0131ra"),Fe=D.history[0]&&Un(E)===1?"Marea ligi "+D.history[0].rank+". bitirdi":y.m.fest?y.m.fest+" ba\u015Fl\u0131yor":E.notes.find(([q,X])=>q>=E.day-1&&/satın aldı|kazandı|kiralandı|döndü/.test(X))?.[1]||(y.occ>.9?"Bodrum\u2019da bo\u015F oda bulmak zor":y.m.rain?"Ya\u011Fmurla g\xF6zler spaya \xE7evrildi":y.m.weekend?"Hafta sonu k\u0131y\u0131ya ak\u0131n var":"Marinada sabah hareketlili\u011Fi"),ne=ie.map(q=>f("lease"+q,"KeyRound",We[q].name,"Sat\u0131n alma opsiyonu \xB7 "+Yn(E.portfolio[q].until),E.portfolio[q].until-E.day+1+" g\xFCn").replace("open:lease","switch:")).join("");if(L==="season"){let q=e("open:league","<small>"+_e("Award",15)+" "+me.toLocaleUpperCase("tr")+" &nbsp; / &nbsp; SEZON "+hc(E)+"</small><h2>"+pc[j]+'</h2><div class="stripe">'+[0,1,2,3].map(X=>'<i style="--v:'+ct((Un(E)-7*X)*100/7,0,100)+'%"></i>').join("")+'</div><div class="counters">'+ah("Sezon g\xFCn\xFC",Un(E)+" / 28")+ah("S\u0131ralama",Un(E)>1?K+" / 5":"\u2014")+ah("Y\u0131ld\u0131z",D.stars+" \u2605")+"</div>","coverstory week"+j);return za(q+i("Bug\xFCn\xFCn ajandas\u0131",Yn(E.day))+(E.work?t("design:"+E.work.id,We[E.work.id].name+" \xB7 "+(E.day>=E.work.due?"Teslim haz\u0131r":"\u015Eantiye "+Yn(E.work.due)),"Construction","secondary"):"")+Se+ke+f("planner","CalendarDays","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131",Object.keys(D.plan).length+" \xF6zel tarife \xB7 "+E.contracts.length+" kontrat")+f("home","LayoutGrid","Otel \xF6zeti","Marea Bodrum \xB7 "+At(y.occ)+" dolu"),i("K\u0131y\u0131 Postas\u0131",de)+e("open:press","<h2>"+Fe+"</h2><small>Gazeteyi oku "+_e("ArrowRight",15)+"</small>","edition")+i("Y\xF6netim kurulu")+Ze+He+f("franchise","Globe","Yurt d\u0131\u015F\u0131na a\xE7\u0131l","\u0130sim hakk\u0131 s\xF6zle\u015Fmeleri",Object.keys(D.licenses||{}).length+" / 3")+f("chain","Building2","Yeni tesis","Kirala, sat\u0131n al veya yenile",E.owned.length+1+" otel")+ne+o("Lig, ihale ve tarifeler Bodrum\u2019a ait. \u015Eubeler ortak kasaya \xE7al\u0131\u015F\u0131r. Saat bu ekran a\xE7\u0131kken durur."))}if(L==="league"){let q=[25e4,13e4,65e3].map(X=>he(X*(1+D.league)));return za(p("Award",me+" \xB7 "+hc(E)+". sezon",Un(E)+". g\xFCn / 28 \xB7 "+(29-Un(E))+" kapan\u0131\u015F kald\u0131")+V.map(({name:X,i:ee,points:te},xe)=>'<div class="race '+(ee===4?"mine":"")+'">'+r(xe+1+". "+X,te+" puan")+s(100*te/Math.max(1,V[0].points))+"</div>").join("")+a(r("Bug\xFCnk\xFC tahmin",Bs(E,y)+" / 100","green")+r("Doluluk",At(y.occ))+r("RevPAR / hedef",he(y.revpar)+" / "+he(5900*y.m.index))+r("Hizmet",_t(y.satisfaction,2)+" / 10")+t("open:planner","Tarifeni d\xFCzenle","CalendarDays","secondary")),i("Haftal\u0131k a\u011F\u0131rl\u0131klar")+o("S\u0131ras\u0131yla doluluk, oda ba\u015F\u0131na gelir ve hizmetten alabilece\u011Fin puanlar. Hizmet 6 puandan sonra, gelir ise piyasa hedefiyle orant\u0131l\u0131 puan getirir.")+pc.map((X,ee)=>r(ee+1+". "+X,zd[ee].join(" \xB7 "),ee===j?"green":"")).join("")+i("K\xFCrs\xFC \xF6d\xFClleri")+q.map((X,ee)=>r(ee+1+". s\u0131ra",X+" ve "+(4-ee)+" \u2605")).join("")+o("\u0130lk iki tak\u0131m y\xFCkselir, sonuncu d\xFC\u015Fer. Son iki tak\u0131m 1 y\u0131ld\u0131z al\u0131r. E\u015Fitlikte \xF6ncelik sende. Ligler s\u0131ras\u0131yla "+sr.join(", ")+".")+(D.history.length?i("\u015Eeref defteri")+D.history.map(X=>r(X.season+". sezon \xB7 "+sr[X.league],X.rank+". s\u0131ra \xB7 "+X.points+" puan")).join(""):"")+He+h)}if(L==="franchise"){let q=or(E).length,X=gc(E);return za(p("Globe","Marea International",me+" \xB7 "+q+" tapulu \u015Fube \xB7 "+_t(X,2)+" ortalama puan")+o("Ba\u011F\u0131ms\u0131z i\u015Fletmelere 28 g\xFCnl\xFC\u011F\xFCne Marea ismini ver. Bu otelleri ortaklar\u0131n i\u015Fletir. Sen yaln\u0131zca kurulum bedelini \xF6der, denetimden ge\xE7ersen haftal\u0131k isim hakk\u0131n\u0131 al\u0131rs\u0131n.")+a(i("Marka denetimi")+o("Her hafta en az be\u015F kapan\u0131\u015Fta ortalama puan hedefini tuttur. Aksi halde o haftan\u0131n \xF6demesini kaybedersin ve Bodrum puan\u0131n 0,12 d\xFC\u015Fer. Kiral\u0131k oteller hesaba girmez. Lig \u015Fart\u0131 yaln\u0131zca imzada aran\u0131r.")+r("Marea Bodrum",_t(E.rating,2))+or(E).map(ee=>r(We[ee].name,_t(qt(E,ee).rating,2))).join(""))+t("open:chain","Zinciri y\xF6net","Building2","secondary"),ar.map(([ee,te,xe,Ue,z,Ne,Ae,Re],Ce)=>{let $e=D.licenses?.[Ce],Pe=$e?E.day-$e.begin:0;return a("<small>"+ee.toLocaleUpperCase("tr")+" \xB7 "+xe.toLocaleUpperCase("tr")+"</small><h2>"+te+"</h2>"+r("Haftal\u0131k isim hakk\u0131",he(7*Re),"green")+r("Ortalama puan hedefi",_t(z),X>=z?"green":"bad")+($e?r("Denetime kalan",7-Pe%7+" g\xFCn")+r("Ba\u015Far\u0131l\u0131 g\xFCn",$e.ok+" / 5")+s($e.ok*20)+r("S\xF6zle\u015Fme biti\u015Fi",mt($e.begin+27)):r("Tapulu \u015Fube",Ue+" ve \xFCzeri",q>=Ue?"green":"bad")+r("Asgari lig",sr[Ne],D.league>=Ne?"green":"bad")+t("license:"+Ce,"\u0130mzala \xB7 "+he(Ae),"FileSignature","primary",!Vd(E,Ce)||E.cash<Ae)))}).join("")+h)}if(L==="academy")return p("Gem","Kullan\u0131labilir y\u0131ld\u0131z \xB7 "+D.stars,"Lig finallerinden, grup ve misafir hedeflerinden kazan.")+'<div class="skillgrid">'+Od.map(([q,X,ee],te)=>{let xe=D.skills[te];return a(r(_e(ee)+q,xe+" / 3")+s(xe*100/3)+o(X)+t("learn:"+te,xe===3?"Tamamland\u0131":"Geli\u015Ftir \xB7 "+(1+xe)+" \u2605","","primary",xe===3||D.stars<=xe))}).join("")+"</div>"+h;if(L==="diary"){let q=Ns(E),X=Xt[U.spot].title,ee=D.guest[U.stage],te='<div class="letter"><small>MAREA &nbsp; / &nbsp; M\u0130SAF\u0130R NOTU &nbsp; \xB7 &nbsp; '+(U.stage+1)+" / 3</small><h2>"+U.title+"</h2><p>\u201C"+U.text+"\u201D</p><b>"+U.name+"</b></div>";return za(te+r("Yak\u0131nl\u0131k \xB7 hedef 5",q+" / 9")+s(q*100/5)+(U.done?p("Check",U.choices[ee%2][0],U.stage===2?"Sonu\xE7 gece denetiminde.":"Hik\xE2ye yar\u0131n devam edecek."):G?p("MapPin",X+" \xB7 Y\xFCz y\xFCze","Her iki se\xE7enek de +1 ek yak\u0131nl\u0131k kazand\u0131r\u0131r."):t("visit","3B bulu\u015Fma \xB7 "+X,"Footprints","secondary"))+(U.done?"":U.choices.map(([xe,Ue,z],Ne)=>e("answer:"+Ne,"<b>"+xe+"</b><span>"+l(Ue)+" &nbsp; \xB7 &nbsp; "+kc(z+(G?1:0))+" yak\u0131nl\u0131k</span>","choice",Ue<0&&E.cash+Ue<0?"disabled":"")).join("")),i("\xDC\xE7 g\xFCnl\xFCk hik\xE2ye")+o("\xDC\xE7\xFCnc\xFC gece en az 5 yak\u0131nl\u0131k kazan. Ba\u015Far\u0131 sana 42.000 \u20BA, 1 y\u0131ld\u0131z, +0,12 puan ve kal\u0131c\u0131 1 puan do\u011Frudan sat\u0131\u015F pay\u0131 getirir. Kat\u0131ld\u0131\u011F\u0131n hik\xE2yeyi yar\u0131m b\u0131rak\u0131rsan veya hedefi ka\xE7\u0131r\u0131rsan puan\u0131n 0,06 d\xFC\u015Fer.")+a(r("Ba\u015Far\u0131l\u0131 konaklama",D.loyal)+r("Do\u011Frudan sat\u0131\u015F bonusu","+"+Math.min(D.loyal,12)+" / 12 puan"))+(D.results.length?i("Hat\u0131ralar")+D.results.slice(0,8).map(xe=>r(Yn(xe.day)+" \xB7 "+Ia[xe.id][1],xe.total+" / 9",xe.total>=5?"green":"bad")).join(""):"")+(v>=0?t("dismiss","Tura d\xF6n","Footprints","secondary"):h))}if(L==="auction"){let q=T.result,X=Array.from({length:T.n},(Ue,z)=>jt(E,T.start+z)),ee={...E,contracts:[...E.contracts,{...T,left:T.n}]},te=T.available<T.q?0:pt(X.map((Ue,z)=>jt(ee,T.start+z).profit-Ue.profit)),xe=p("Handshake",T.title,T.agent+" \xB7 "+Yn(T.start)+" \u2013 "+Yn(T.start+T.n-1))+r("Oda \xD7 gece",T.q+" \xD7 "+T.n)+r("\xC7\u0131k\u0131\u015F gecesi hizmet hedefi",_t(T.minRating)+" / 10")+r("Acente g\xFCveni",T.trust+" / 10");return za(xe+(q?a("<h2>"+(q.won?"\u0130hale senin!":Jt[q.rival]+" kazand\u0131")+"</h2>"+r("Teklifin",he(q.net))+r(Jt[q.rival],he(q.competitor))+o("Yeni ihale "+Yn(E.day+T.days)+" tarihinde a\xE7\u0131l\u0131r.")+t("open:planner","Takvimde g\xF6r","CalendarDays")):a(r("Net oda fiyat\u0131",he(T.net),"green")+x("net",[-15,-10,-5,0,5,10,15],g,kc)+r("Pe\u015Fin avans",he(T.advance))+x("deposit",[0,30,60],m,Ue=>"%"+Ue)+r("Toplam garanti",he(T.amount))+r("Tahmini k\xE2r fark\u0131",T.available<T.q?"\u2014":l(te),c(te))+t("bid",T.available<T.q?"Kontenjan yetmiyor":"Teklif ver \xB7 "+T.days+" g\xFCn kald\u0131","FileSignature","primary",T.available<T.q)+"<small>Tek teklif hakk\u0131n var. Kazan\u0131rsan kontrat ba\u011Flay\u0131c\u0131.</small>","quest")),i("Kapal\u0131 zarf",Jt[T.rival])+o("Rakibin net fiyat\u0131 "+he(T.anchor)+" civar\u0131nda (\xB1%9). \xDCstteki y\xFCzdeler bu tutar\u0131 de\u011Fi\u015Ftirir. D\xFC\u015F\xFCk fiyat, d\xFC\u015F\xFCk avans, y\xFCksek puan ve g\xFCven avantaj sa\u011Flar. K\xE2r fark\u0131 bireysel sat\u0131\u015F kayb\u0131n\u0131 i\xE7erir.")+o("Avans her gece mahsup edilir. Son gece hizmet hedefine ula\u015F\u0131rsan 1 y\u0131ld\u0131z ve 2 g\xFCven kazan\u0131rs\u0131n. Aksi halde toplam bedelin %12\u2019si kesilir ve 2 g\xFCven kaybedersin.")+i("Acente ili\u015Fkileri",D.wins+" ihale ald\u0131n")+lr.map((Ue,z)=>r(Ue,D.trust[z]+" / 10",z===T.k?"green":"")).join("")+o("Normal kontrat\u0131 tamamlamak da 1 g\xFCven kazand\u0131r\u0131r. Her g\xFCven puan\u0131 fiyat tolerans\u0131n\u0131 %1,2 art\u0131r\u0131r.")+(D.bids.length?i("\u0130hale ge\xE7mi\u015Fi")+D.bids.slice(0,5).map(Ue=>r(Yn(Ue.day)+" \xB7 "+Ue.title,Ue.won?"Marea":Jt[Ue.rival],Ue.won?"green":"")).join(""):"")+h)}if(L==="planner"){let q=E.day+d,X=Ni(E,q),ee=jt(E,q),te=Array.from({length:14},(Ue,z)=>{let Ne=E.day+z,Ae=jt(E,Ne);return e("date:"+z,"<small>"+mt(Ne,{weekday:"short"})+"</small><b>"+ur(Ne).getUTCDate()+"</b><span>"+At(Ae.occ)+"</span><i>"+(Ni(E,Ne)?kc(Ni(E,Ne)):"")+(Ae.guaranteed?" \u2022":"")+"</i>",(z===d?"picked ":"")+(Ae.m.fest?"festival":""))}).join(""),xe=[-20,-10,0,10,20,30].map(Ue=>{let z={...E,season:{...D,plan:{...D.plan,[q]:Ue}}},Ne=jt(z,q);return e("schedule:"+Ue,"<b>"+(Ue?kc(Ue)+"%":"Baz")+"</b><span>"+At(Ne.occ)+"</span><span>"+u(Ne.profit-Ne.branch)+"</span><b>"+Bs({...z,day:q},Ne)+"</b>",Ue===X?"picked":"")}).join("");return za(i("Bodrum \xB7 14 gece",Yn(E.day)+" \u2013 "+Yn(E.day+13))+'<div class="fortnight">'+te+"</div>"+o("Alt sat\u0131rdaki say\u0131 fiyat de\u011Fi\u015Fimi (%), nokta garantili oda, alt\u0131n tarih etkinlik demek.")+p(ee.m.rain?"CloudRain":"Sun",mt(q)+" \xB7 "+ee.m.temperature+"\xB0",ee.m.fest||(ee.m.weekend?"Hafta sonu":"Hafta i\xE7i"))+r("Dolu / garantili",ee.count+" oda / "+ee.guaranteed+" oda")+r("Bah\xE7e Deluxe",he(ee.rates[0]))+r("Hizmet tahmini",_t(ee.satisfaction,2))+E.contracts.filter(Ue=>Ws(E,Ue,q)).map(Ue=>r(Ue.agent+" \xB7 "+Ue.q+" oda",Ue.minRating?"Hedef "+_t(Ue.minRating):he(Ue.net))).join(""),i("Tek gecelik tarife",Yn(q))+'<div class="curve"><div><b>Fiyat</b><b>Dolu</b><b>Otel k\xE2r\u0131</b><b>Puan</b></div>'+xe+"</div>"+o("Se\xE7ti\u011Fin sat\u0131r an\u0131nda kaydolur. De\u011Fi\u015Fim o g\xFCn\xFCn \xFC\xE7 bireysel oda fiyat\u0131na uygulan\u0131r. Baz se\xE7ene\u011Fi kald\u0131r\u0131r. Tahminler mevcut ekip ve tesis ko\u015Fullar\u0131na g\xF6redir.")+t("open:rates","Baz fiyatlar","TrendingUp","secondary")+ke+h)}if(L==="press"){let q=E.history.at(-1);return'<div class="paper"><small>YALIKAVAK &nbsp; / &nbsp; SAYI '+E.day+" &nbsp; / &nbsp; "+de+"</small><h2>K\u0131y\u0131 Postas\u0131</h2><div></div><h3>"+Fe+"</h3><p>"+(q?"Marea d\xFCn\xFC "+At(q.occ)+" doluluk ve "+he(q.profit)+" faaliyet sonucuyla kapatt\u0131. ":"Marea, 36 odal\u0131 oteliyle kap\u0131lar\u0131n\u0131 a\xE7t\u0131. ")+(Un(E)>1?V[0].name+" ligde "+V[0].points+" puanla lider. ":"Bug\xFCn ligde yeni sezon ba\u015Fl\u0131yor. ")+" Bah\xE7e odalar\u0131nda en d\xFC\u015F\xFCk rakip fiyat\u0131 "+he(Math.min(...y.m.competitors))+".</p></div>"+Se+ke+ne+i("Son geli\u015Fmeler")+E.notes.slice(0,12).map(([X,ee])=>r(ee,Yn(X))).join("")+h}}return{reset:b,render:C,select:A,submit:_,plan:M}}var Lc=n=>document.querySelector(n);function r0(){let n=Lc("#scene"),e=Lc("#photo"),t=Lc("#pins"),i=e.getContext("2d"),r=document.createElement("div"),a=document.createElement("div");r.id="coast",r.append(a),n.prepend(r);let s=1,o=0,l=0,c=1,u=1,f=1,h=1,p=!0,x=0,g=-1,m=document.createElement("div");m.id="estate",m.hidden=!0,r.append(m);function d(U){g!==U&&(g=U,s=1,x=0,l=0,m.hidden=U<0,a.hidden=U>=0,r.classList.toggle("selectedHotel",U>=0),m.innerHTML=U>=0?fr(U):"",L())}let b=!1,A=new Map,_=0,M=!0,C=-1;function L(){f=innerWidth,h=innerHeight,b=f/h<1.11;let U=g>=0?4/3:b?911/1727:1672/941;r.classList.toggle("tall",b),c=Math.max(f,h*U)*s,u=c/U,(e.width!==f||e.height!==h)&&(e.width=f,e.height=h),o=Math.max(f-c,Math.min(0,(f-c)/2+x*c)),l=Math.max(h-u,Math.min(0,(h-u)/2+l)),r.style.cssText=`width:${c}px;height:${u}px;transform:translate3d(${o}px,${l}px,0)`,l-=(h-u)/2,M=!0,E()}function E(){for(let U of t.children){let T=+U.dataset.x,V=+U.dataset.y,K=o+c*T,G=(h-u)/2+l+u*V;if(b){let ie=+U.dataset.i;K=o+c*[.288,.618,.767,.418][ie],G=(h-u)/2+l+u*[.554,.492,.578,.624][ie]}else s<1.1&&h<540&&(G=Math.max(G,h*.45));if(s===1){let ie=b&&f<=710?56:f<=840?110:150;K=Math.min(Math.max(57,K),f-ie),b&&h<670&&+U.dataset.i==3&&(G=Math.min(G,h-230),K=f<420?f*.37:f*.49)}U.style.left=K+"px",U.style.top=G+"px",U.style.visibility=G<110||G>h-58||K<10||K>f-10?"hidden":""}}function y(U,T=f/2,V=h/2){let K=Math.max(1,Math.min(2.8,s*U))/s;s*=K,x+=(T-f/2)*(1-K)/(c*K),l=l*K+(V-h/2)*(1-K),s===1&&(x=0,l=0),L()}function v(U){if(!p||!A.has(U.pointerId))return;let T=A.get(U.pointerId),V=U.clientX-T[0],K=U.clientY-T[1],G=[...A.entries()].find(([ie])=>ie!==U.pointerId)?.[1];if(G){let ie=(j,de)=>Math.hypot(j-G[0],de-G[1]);y(ie(U.clientX,U.clientY)/Math.max(1,ie(...T)),U.clientX,U.clientY)}else s>1&&(x=(o-(f-c)/2+V)/c,l+=K,L());A.set(U.pointerId,[U.clientX,U.clientY]),_+=Math.abs(V)+Math.abs(K)}e.onpointerdown=U=>{e.setPointerCapture(U.pointerId),A.set(U.pointerId,[U.clientX,U.clientY]),_=0},e.onpointermove=v,e.onpointerup=e.onpointercancel=U=>A.delete(U.pointerId),e.onwheel=U=>{U.preventDefault(),y(Math.exp(-.0014*U.deltaY),U.clientX,U.clientY)},e.ondblclick=U=>y(s>1?.3:1.55,U.clientX,U.clientY);function D(U,T,V,K){if((f!==innerWidth||h!==innerHeight)&&L(),!p||!M&&U-C<(K?450:42))return;M=!1,C=U;let G=Math.max(0,Math.min(1,(T-1060)/170));if(a.style.opacity=G,g>=0&&m.style.setProperty("--twilight",G),r.style.filter=V?"saturate(.65) brightness(.8)":"",i.clearRect(0,0,f,h),K)return;let ie=U*.001;if(V){i.lineWidth=1.2,i.strokeStyle="rgba(228,240,252,.38)",i.beginPath();for(let j=0;j<270;j++){let de=(j*53.67+ie*122)%(f+30)-20,me=(j*j*2.67+ie*640)%h;i.moveTo(de,me),i.lineTo(de+2,me+11)}i.stroke()}else if(g<0){let j=(h-u)/2+l;for(let de=1;de<480;de++){let me=de*7.54321%1,Se=de*de*1.312167%1,ke=Math.sin(ie*(1+me*2)+de*73.2);if(ke<.64)continue;let He=de<135?.402+me*.216:.26+me*.74,Ze=b?de<135?.605+(Se-.5)*.015-.065*(He-.5):.73+Se*.24:de<135?.591+(Se-.5)*.045-.23*(He-.5):.835+Se*.16+(He<.5?.29*(.5-He):0),Fe=o+c*He,ne=j+u*Ze;i.fillStyle=G>.5?`rgba(255,207,123,${ke-.64})`:`rgba(255,255,239,${ke-.64})`,i.fillRect(Fe+Math.sin(ie+de)*4,ne,ke*3.7,1.2)}if(G<.75)for(let de=0;de<4;de++){let me=o+c*((.09+ie*.012+de*.018)%1.35),Se=j+u*((b?.32:.12)+Math.sin(ie*.32+de)*.011+de*.006),ke=c*(.0035+de*43e-5),He=Math.sin(ie*4+de)*ke*.42;i.strokeStyle=`rgba(30,48,62,${.72-G})`,i.lineWidth=1.4,i.beginPath(),i.moveTo(me-ke,Se-He),i.quadraticCurveTo(me-.5*ke,Se-.4*ke,me,Se),i.quadraticCurveTo(me+.5*ke,Se-.4*ke,me+ke,Se-He),i.stroke()}}}return window.addEventListener("resize",L),L(),{property:d,paint:D,position:E,scale:y,reset:()=>y(.1),setActive(U){p=U,e.hidden=r.hidden=!U,Lc("#world").hidden=U,U&&L()}}}var Qe=n=>document.getElementById(n),Vi=r0(),h0="marea.hotel.v1",Xr,an=-1,a0=0,dh=0,yn,Ga,yi=!1;function Jv(){try{let n=localStorage.getItem(h0);if(!n)return mi();let e=JSON.parse(n);if(Ec(e))return e;yi=!0}catch{yi=!0}return mi()}var I=Jv(),$n=0,zn="",rn=null,xt=!1,nt,vi=!1,Tn=!0,xr=matchMedia("(prefers-reduced-motion: reduce)").matches,eo=innerWidth>800?1:0,Uc=0,s0,Ft,sh,Ic,p0=!1;function Kn(){try{if(yi)return;localStorage.setItem(h0,JSON.stringify(I))}catch{yi=!0,Bn("Bu taray\u0131c\u0131da kay\u0131t yap\u0131lamad\u0131.")}}function Bn(n){Qe("toast").textContent=n,Qe("toast").classList.add("up"),clearTimeout(s0),s0=setTimeout(()=>Qe("toast").classList.remove("up"),3400)}function jv(){if(!Tn)try{if(!Ft){Ft=new AudioContext;let n=Ft.createBuffer(1,Ft.sampleRate*4,Ft.sampleRate),e=n.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=Ft.createBufferSource(),i=Ft.createBiquadFilter(),r=Ft.createOscillator(),a=Ft.createGain();sh=Ft.createGain(),Ic=Ft.createGain(),Ic.gain.value=.14,t.loop=!0,t.buffer=n,i.type="lowpass",i.frequency.value=550,a.gain.value=230,r.frequency.value=.128,r.connect(a).connect(i.frequency),t.connect(i).connect(sh).connect(Ft.destination),Ic.connect(Ft.destination),r.start(),t.start()}Ft.resume(),sh.gain.value=.105,Ot()}catch{Tn=!0,Bn("Bu taray\u0131c\u0131da ses a\xE7\u0131lam\u0131yor.")}}function Ot(n=!1){Tn||!Ft||(n?[392,493.88,587.33,783.99]:[523.25,659.26]).forEach((e,t)=>{let i=Ft.currentTime+t*.108,r=Ft.createOscillator(),a=Ft.createGain();r.type="sine",r.frequency.value=e,a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.24,i+.018),a.gain.exponentialRampToValueAtTime(1e-4,i+1.46),r.connect(a).connect(Ic),r.start(i),r.stop(i+1.5)})}var dt=(n,e,t="",i="")=>`<button type="button" data-act="${n}" class="${t}" ${i}>${e}</button>`,vn=(n,e,t,i="",r=20)=>dt(n,_e(e,r),"icon "+i,`title="${t}" aria-label="${t}"`),be=(n,e,t="",i="primary",r=!1)=>dt(n,(t?_e(t,17):"")+e,"action "+i,r?"disabled":""),Qv=[["season","Award","Sezon"],["rates","TrendingUp","Fiyatlar"],["deal","Handshake","Kontrat"],["team","Users","Personel"],["invest","Building2","Yat\u0131r\u0131m"],["finance","ChartColumn","Finans"],["chain","Globe","Zincir"]],e_=[["lobby","ConciergeBell","Lobi",.337,.455],["rates","BedDouble","Odalar",.582,.354],["food","Utensils","Restoran",.826,.511],["pool","Waves","Havuz",.484,.651]],o0='<span class="dot"></span>',Nn=n=>n>=0?"green":"bad",Gt=n=>(n>0?"+":"")+he(n),xi=n=>Math.abs(n)<1e7?he(n):_t(n/1e6,2)+" Mn \u20BA",oh=(n,e,t,i,r="")=>dt(n,`${_e(e,23)}<span><small>${t}</small><b class="${r}">${i}</b></span>`,"metric"),m0=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":");function no(){return an>=0?an:kt(I)}function Fc(){let n=no(),e=n>=0,t=jt(I),i=e?hn(I,n):t;Vi.property(n),Qe("hotelHud").innerHTML=e&&!xt?Hi.hud(I,n,i):"",Qe("hotelHud").hidden=!e||xt;let r=!I.decision||I.seen!==I.day;p0=t.m.rain,Qe("app").className=(xt?"walk ":"")+(vi?"clean ":"")+(zn?"open ":"")+(e?"branch ":"")+(an>=0?"preview ":""),Qe("head").innerHTML=xt?"":dt("portfolio",`<span class="emblem"></span><span>MAREA<small>${e?We[n].name.toLocaleUpperCase("tr"):"BODRUM \xB7 MAV\u0130 ROTA"}</small></span>${_e("ChevronDown",14)}`,"brand")+`<div class="stats glass">${oh("open:finance","Wallet",I.owned.length?"Grup kasas\u0131":"Kasa",xi(I.cash),I.cash<0?"bad":"")}${oh(e?"open:priceDesk":"open:rates","BedDouble","Doluluk",At(i.occ)+"<em>"+(i.sold instanceof Array?i.count:i.sold)+"/"+i.rooms+"</em>")}${oh(e?"open:serviceDesk":"open:team","Star","Puan",_t(e?i.rating:I.rating)+"<em>/ 10</em>")}</div>
 <div class="tools">${vn("sound",Tn?"VolumeX":"Volume2",Tn?"Sesi a\xE7":"Sesi kapat","glass sound")}${dt("open:news",_e("Bell")+(r?o0:""),"glass icon",'aria-label="Bildirimler" title="Bildirimler"')}${vn("open:settings","Settings","Ayarlar","glass")}</div>`;let a=Fa(I);if(Qe("mission").innerHTML=dt("open:tasks",`<span class="medal">${_e("Flag",19)}</span><span><small>HEDEF ${String(I.goal+1).padStart(2,"0")}</small><b>${a[0]}</b></span>${_e("ChevronRight",16)}`,"goal glass"),!xt&&!e){let s=sr[I.season?.league||0]+" Ligi",o=Un(I);Qe("mission").innerHTML+=dt("open:season",_e("Award",17)+"<span>"+s+" \xB7 "+o+'/28<i style="width:'+o/28*100+'%"></i></span>'+_e("ChevronRight",14),"seasonChip glass")}if(Qe("pins").innerHTML=xt||e?"":e_.map(([s,o,l,c,u],f)=>dt("open:"+s,`${_e(o,18)}<b>${l}</b>${f===0&&!I.decision?o0:""}<i></i>`,"pin",`data-x="${c}" data-y="${u}" data-i="${f}" aria-label="${l}"`)).join(""),Vi.position(),Qe("camera").innerHTML=xt?"":vi?vn("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${vn("zoom:1","Plus","Yak\u0131nla\u015F")+vn("zoom:0","Minus","Uzakla\u015F")}${vn("center","Focus","Kameray\u0131 ortala")}${vn("clean","EyeOff","Kontrolleri gizle")}</div>`,Qe("clock").innerHTML=`<div class="clockcard glass">${dt("open:forecast",`<span class="weather">${_e(t.m.rain?"CloudRain":I.minute>=1140?"Moon":"Sun",22)}<span>${t.m.temperature}\xB0</span></span><span class="when"><b id="date">${mt(I.day,{day:"numeric",month:"short"})} \xB7 ${mt(I.day,{weekday:"short"})}</b><span id="hour">${m0(I.minute)}</span></span>`,"time")}<div class="time-tools">${[0,1,3,8].map((s,o)=>dt("speed:"+s,o>1?s+"\xD7":_e(o?"Play":"Pause",15),$n===s?"selected":"",`aria-label="${["Duraklat","Oynat","3 kat h\u0131z","8 kat h\u0131z"][o]}"`)).join("")}</div></div>`,Qe("end").innerHTML=xt?"":dt("open:marina",_e("Sailboat",18)+"Mavi Rota","tour glass charter")+dt("walk",_e("Footprints",18)+"3B Gezinti","tour glass")+dt("open:close","G\xFCn\xFC bitir"+_e("ChevronsRight",21),"finish"),e&&!xt&&(Qe("mission").innerHTML=dt("portfolio",_e("Building2",16)+" Otellerim "+_e("ChevronDown",14),"goal glass")),document.querySelector("nav").innerHTML=(e?vc:Qv).map(([s,o,l])=>dt("open:"+s,_e(o,22)+"<span>"+l+"</span>",zn===s?"current":"")).join(""),xt&&nt){Qe("camera").innerHTML=vi?vn("clean","Eye","Kontrolleri g\xF6ster","glass"):`<div class="glass camgroup">${vn("sound",Tn?"VolumeX":"Volume2",Tn?"Sesi a\xE7":"Sesi kapat")}${vn("center","Focus","Havuz teras\u0131")}${vn("clean","EyeOff","Kontrolleri gizle")}</div>`,nt.joy(0,0);let s=e?qt(I,n):null,o=e?{...I,level:[0,0,s.projects[1],0,s.projects[0],s.projects[2],0]}:I;nt.update(o,i,n,an>=0),i_(nt.nearest())}}function t_(){return nt.upstairs()?dt("open:spots",`<svg viewBox="-24 -15 18.4 14" class="tourMap" aria-hidden="true">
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
 </svg><b>${_e("Layers",13)} 1. kat</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"'):dt("open:spots",`<svg viewBox="-34 -17 68 56" class="tourMap" aria-hidden="true">
 <rect x="-32.8" y="-14" width="65.6" height="33.4" rx="2" fill="#376168"/>
 <path d="M0 19V37" stroke="#c9a982" stroke-width="3.4"/>
 <g fill="#92aa9f"><rect x="-27.5" y="-14" width="55" height="11" rx=".8"/><rect x="17" y=".8" width="14" height="13" rx="1"/></g>
 <path d="M-12 -14V-3M-7 -14V-3M7 -14V-3M12.2 -14V-3M17.4 -14V-3M22.6 -14V-3" stroke="#163b41" stroke-width=".85"/>
 <rect x="-13" y="6" width="26" height="10" rx=".9" fill="#62cadd"/>
 <path d="M-10 -6.3H20M0 -6V2H14.1V17.4H0V19.5" fill="none" stroke="#ffedcb" stroke-width=".58" opacity=".61"/>
 <polyline id="trace" stroke="#ffe1a6" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
 <g id="here"><circle r="4.1" fill="#132c36"/><path fill="#ffe2a8" d="M0 -4L3 3L0 1.65L-3 3Z"/></g>
 </svg><b>${_e("MapPin",13)} Kat plan\u0131</b>`,"minimap glass",'aria-label="Kat plan\u0131 ve y\xFCr\xFCy\xFC\u015F rotalar\u0131"')}function n_(){let n=nt.upstairs(),e=n?[10,13,11,12]:[1,4,7,9,8,3,0,2,5,14],t=no()===-1?"Marea Bodrum":We[no()].name;return at(t)+Oe("Bir b\xF6l\xFCme y\xFCr\xFCyebilir veya do\u011Frudan ge\xE7ebilirsin. Serbest gezmek i\xE7in zemine dokun, bakmak i\xE7in s\xFCr\xFCkle.")+be("lift",n?"Asans\xF6r \xB7 Lobiye in":"Asans\xF6r \xB7 \u0130mza s\xFCitine \xE7\u0131k","Layers")+(!n&&an<0&&I.served!==I.day?be("go:-1","G\xF6reve y\xFCr\xFC","Navigation","secondary"):"")+`<div class="planRows">${e.map(i=>{let r=nt.spots[i];return`<div>${_e(r.icon,18)}<b>${r.title}</b>${dt("go:"+i,_e("Footprints",15)+" Y\xFCr\xFC")}${dt("spot:"+i,"Ge\xE7 "+_e("ArrowRight",14))}</div>`}).join("")}</div>`+be("spot:6","Havadan bak\u0131\u015F","Camera","secondary")+be("leave",an>=0?"Pazara d\xF6n":"Y\xF6netime d\xF6n","ArrowLeft","secondary")}function i_(n){if(!xt)return;let[e,t,i]=nt.order(),r=I.found===I.day,a=I.served===I.day,s=a?"G\xFCn\xFCn g\xF6revleri tamam":r?e+" \xB7 "+(I.picked===I.day?i:t):"Anahtar \xB7 "+nt.clue(),o=no(),l=o>=0?We[o].name:"Marea Bodrum",c=n===nt.spots[6],u=nt.upstairs();Qe("tourHud").innerHTML=`<div class="tourTop">${dt("open:spots",_e("Map",19)+"<span><small>"+(an>=0?"\xD6N \u0130ZLEME":"TES\u0130S TURU")+"</small>"+l+"</span>"+_e("ChevronDown",14),"tourTitle glass")}${dt("leave",_e("ArrowLeft",16)+(an>=0?"Pazara d\xF6n":"Otele d\xF6n"),"tourBack glass")}</div>`+(u?dt("lift",_e("Layers",16)+" 1. kat \xB7 Lobiye in","glass",'id="walktip"'):an>=0?"":dt("go:-1",_e(a?"Check":r?"ConciergeBell":"KeyRound",16)+s+(a?"":'<span id="guideArrow">'+_e("Navigation",15)+'</span><span id="distance"></span>'),"glass",'id="walktip"'+(a?" disabled":"")))+`<div id="stick"><span></span></div><div id="walkhelp">${c?"S\xFCr\xFCkle ve tesisi incele":"Zemine dokun ve y\xFCr\xFC  \xB7  S\xFCr\xFCkle ve etrafa bak"}</div>`+dt("halt","<span></span>"+_e("X",15),"glass",'id="nowWalking" hidden')+dt("open:diary",_e("MessageCircle",16)+nn(I).name+" ile konu\u015F","glass",'id="meet" hidden')+t_()+dt("interact","","interact glass"),x0(n),nt.renderPlan();let f=Qe("stick");function h(p){let x=f.getBoundingClientRect(),g=p.clientX-x.left-x.width/2,m=p.clientY-x.top-x.height/2,d=Math.max(30,Math.hypot(g,m));f.firstElementChild.style.transform=`translate(${g/d*29}px,${m/d*29}px)`,nt.joy(g/d,m/d)}f.onpointerdown=p=>{f.setPointerCapture(p.pointerId),h(p)},f.onpointermove=p=>{f.hasPointerCapture(p.pointerId)&&h(p)},f.onlostpointercapture=()=>{f.firstElementChild.style.transform="",nt.joy(0,0)}}function x0(n){let e=Qe("tourHud").querySelector(".interact"),t=nn(I),i=Qe("meet");i&&(i.hidden=an>=0||no()!==-1||t.done||hh()!==t.spot),e&&(e.innerHTML=n.act==="lift"?_e("Layers",17)+(nt.upstairs()?"Lobiye in":"S\xFCite \xE7\u0131k"):an>=0?_e("MapPin",17)+n.title+_e("ChevronRight",15):_e(n.icon,19)+n.title+"<kbd>E</kbd>")}var at=(n,e="")=>`<div class="section"><h3>${n}</h3><span>${e}</span></div>`,Oe=n=>"<p>"+n+"</p>",Me=(n,e,t="")=>`<div class="line"><span>${n}</span><b class="${t}">${e}</b></div>`,On=(n,e,t="")=>`<div><small>${n}</small><strong class="${t}">${e}</strong></div>`,Wa=(...n)=>'<div class="tiles">'+n.join("")+"</div>",tt=(n,e="")=>`<article class="${e}">${n}</article>`,si=(n,e,t)=>n===5&&kt(I)>=0?`<div class="postcard cover">${fr(kt(I))}<div class="cardName"><small>${t}</small><h2>${e}</h2></div></div>`:`<div class="pic pic${n}"><small>${t}</small><h2>${e}</h2></div>`,mr=(n,e,t)=>`<div class="row"><div><b>${n}</b><p>${e}</p></div>${t}</div>`,l0=(n,e,t=!1,i=!1)=>`<div class="step">${dt(n+":-1",_e("Minus",16),"icon",'aria-label="Azalt" '+(t?"disabled":""))}<b>${e}</b>${dt(n+":1",_e("Plus",16),"icon",'aria-label="Art\u0131r" '+(i?"disabled":""))}</div>`,gi=n=>`<div class="bar"><span style="width:${ct(n,0,100)}%"></span></div>`,lh=(n,e)=>'<div class="options">'+e.map((t,i)=>dt("set:"+n+":"+i,t,I[n]===i?"on":"")).join("")+"</div>",Js=(n,e,t,i=!1)=>be("buy:"+n,e+" \xB7 "+he(t),"","secondary",i),r_=["lobby","deal","close","invest","rates","close","team","invest","chain","close","chain","chain","chain","chain"];function c0(){let[n,e,t,i,r]=Fa(I),a=ct(t(I),0,i);return tt(`<small class="gold">${_e("Flag",15)} HEDEF ${I.goal+1}</small><h2>${n}</h2>${Oe(e)}${gi(100*a/i)}${Me("\xD6d\xFCl","+"+he(r),"green")}${be("open:"+(r_[I.goal]||"close"),"Hedefe git","ArrowRight")}`,"quest")}function ch(){if(I.decision)return tt(_e("Check",17)+" Bug\xFCn\xFCn karar\u0131 verildi."+Oe(Ua(I.day)[I.decision===1?2:6])+be("open:deal","Kontrat masas\u0131na ge\xE7","Handshake","secondary"));let n=Ua(I.day);return tt(`<small class="gold">${_e(n[10],16)} G\xDCN\xDCN KARARI</small><h2>${n[0]}</h2>${Oe(n[1])}`+[2,6].map((e,t)=>dt("choose:"+(t+1),`<b>${n[e]} ${_e("ChevronRight",16)}</b><span>${Gt(n[e+1])} &nbsp; \xB7 &nbsp; ${n[e+2]>=0?"+":""}${_t(n[e+2],3).replace(/0$/,"")} puan${n[e+3]?" \xB7 "+(n[e+3]>0?"+":"")+n[e+3]+" moral":""}</span>`,"choice")).join(""),"quest")}function f0(n){return tt(Me("Bireysel sat\u0131\u015F",he(n.individual))+Me("Garantili oda geliri",he(n.deal))+Me("Ek hizmetler",he(n.extra))+Me("Kanal komisyonu",he(-n.fee))+Me("Oda ve servis giderleri",he(-n.serviceCost))+Me("Maa\u015Flar",he(-n.payroll))+Me("Sabit giderler",he(-n.fixed))+(n.branch?Me("Di\u011Fer oteller \xB7 net",he(n.branch)):"")+(n.installment?Me("Kredi faizi",he(-3e3)):"")+"<hr>"+Me("Faaliyet sonucu",Gt(n.profit),Nn(n.profit))+(n.offset?Me("Avans mahsubu",he(-n.offset)):"")+(n.installment?Me("Anapara \xF6demesi",he(-25e3)):"")+Me("Kapan\u0131\u015Fta kasaya yans\u0131yacak",Gt(n.flow),Nn(n.flow)))}function Ha(n,e){return e?at(We[e.id].name)+Wa(On("Doluluk",At(e.occ)),On("Gecelik",he(e.rate)),On("\u015Eube k\xE2r\u0131",Gt(e.profit),Nn(e.profit)))+tt(Me("Grup k\xE2r\u0131",Gt(n.profit),Nn(n.profit))):Wa(On("Doluluk",At(n.occ)),On("Ort. fiyat",he(n.adr)),On(I.owned.length?"Grup k\xE2r\u0131":"K\xE2r",Gt(n.profit),Nn(n.profit)))}function u0(){let n=I.history.slice(-30);if(!n.length)return Oe("\u0130lk kapan\u0131\u015Ftan sonra son 30 g\xFCn\xFCn k\xE2r grafi\u011Fi burada g\xF6r\xFCn\xFCr.");let e=Math.max(...n.map(t=>Math.abs(t.profit)),1);return tt(`<div class="graph">${n.map(t=>`<i class="${t.profit<0?"loss":""}" title="${mt(t.day)} \xB7 ${he(t.profit)}" style="height:${Math.max(2,Math.abs(t.profit)*50/e)}%"></i>`).join("")}</div>`+Me(mt(n[0].day)+" \u2013 "+mt(n.at(-1).day),Gt(pt(n.map(t=>t.profit))))+Me("Ortalama doluluk",At(pt(n.map(t=>t.occ))/n.length)))}var Hi=Dm({btn:dt,action:be,box:tt,section:at,line:Me,tiles:Wa,tile:On,bar:gi,p:Oe,positive:Nn,cash:xi,signed:Gt}),Qs=zm({btn:dt,action:be,section:at,line:Me,bar:gi,box:tt,p:Oe,signed:Gt}),to=i0({btn:dt,action:be,section:at,line:Me,box:tt,bar:gi,p:Oe,signed:Gt,positive:Nn,cash:xi}),hh=()=>xt&&nt?nt.besideGuest():-1;function a_(n){if(vc.slice(0,6).some(r=>r[0]===n))return Hi.sitePanel(I,kt(I),n);let e=jt(I),t=e.m;if(Object.hasOwn(Pc,n))return to.render(n,I,e,hh());let i=r=>'<div class="buttons">'+r.join("")+"</div>";switch(n){case"marina":return $m(I,{action:be,box:tt,p:Oe,section:at,line:Me,tiles:Wa,tile:On});case"atelier":return Qs.render(I);case"cancelWork":return Oe("Bu projeyi iptal edersen "+he(Gr(I.work.id,I.work.grid).deposit)+" avans\u0131n tamam\u0131n\u0131 kaybedersin. Tesis pazara d\xF6ner.")+be("abandon","\u0130ptal et ve avanstan vazge\xE7","X","secondary")+be("design:"+I.work.id,"Projeye d\xF6n","ArrowLeft");case"home":return be("open:season","Sezon merkezi","Award","secondary")+si(4,"Marea Bodrum","YALIKAVAK  /  "+e.rooms+" ODA")+at("Bug\xFCn\xFCn tahmini",mt(I.day,{day:"numeric",month:"long",year:"numeric"}))+Ha(e)+(t.fest?tt(t.fest+Oe("B\xF6lgede talep y\xFCkseliyor. Fiyatlar\u0131 g\xF6zden ge\xE7ir.")):"")+c0()+at("Tesis durumu")+tt(Me("Bak\u0131m",At(I.condition/100))+gi(I.condition)+Me("Ekip morali",At(I.morale/100))+gi(I.morale)+Me("Hizmet beklentisi",_t(e.satisfaction)+" / 10"))+be("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+i([be("open:forecast","7 g\xFCnl\xFCk tahmin","CalendarDays","secondary"),be("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")]);case"lobby":return be("open:diary",nn(I).name+" \xB7 "+nn(I).title,"BookOpen","secondary")+si(3,"Lobi","M\u0130SAF\u0130R \u0130L\u0130\u015EK\u0130LER\u0130")+ch()+at("Bug\xFCnk\xFC konaklama")+tt(Me("Dolu oda",e.count+" / "+e.rooms)+Me("Garantili sat\u0131\u015F",e.guaranteed+" oda")+Me("Tahmini misafir",Math.round(e.count*1.84)+" ki\u015Fi"))+be(xt?"lift":"walk:10","Asans\xF6r \xB7 \u0130mza s\xFCiti","Layers","secondary")+be(xt?"go:1":"walk:1","Lobiyi gez","Footprints","secondary")+be("open:team","\xD6n b\xFCroyu y\xF6net","Users","secondary");case"tasks":return c0()+at("S\u0131radaki hedefler")+Da.slice(I.goal+1,I.goal+5).map(([r,a,,,s])=>mr(r,a,'<b class="gold">+'+he(s)+"</b>")).join("")+at("Kariyer")+Me("Tamamlanan hedefler",I.goal)+Me("K\xE2rl\u0131 g\xFCnler",I.green)+Me("\u0130mzalanan s\xF6zle\u015Fmeler",I.signed)+Me("En y\xFCksek puan",_t(I.best));case"rates":return si(0,"Oda fiyatlar\u0131","GEL\u0130R Y\xD6NET\u0130M\u0130")+be("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131"+(Ni(I,I.day)?" \xB7 Bug\xFCn %"+Ni(I,I.day):""),"CalendarDays")+be(xt?"go:4":"walk:4","Deniz s\xFCitini gez","Footprints","secondary")+Ha(e)+at("Baz fiyatlar",e.count+" / "+e.rooms+" oda")+Yd.map((r,a)=>mr(r,e.sold[a]+(a?0:e.guaranteed)+"/"+e.inv[a]+" dolu \xB7 "+(Ni(I,I.day)?"Sat\u0131\u015F "+he(e.rates[a])+" \xB7 ":"")+"\xD6neri "+he(hr(I)[a]),l0("rate:"+a,I.rates[a].toLocaleString("tr-TR")+" \u20BA",I.rates[a]<=pr[a]*.4,I.rates[a]>=pr[a]*2.2))).join("")+tt(Me("Oda ba\u015F\u0131 gelir (RevPAR)",he(e.revpar))+Me("Do\u011Frudan sat\u0131\u015F",At(e.direct))+Me("\xC7evrimi\xE7i acente komisyonu",he(e.fee)))+i([be("recommend","\xD6neriyi uygula","TrendingUp","secondary"),be("auto","Otomatik "+(I.auto?"a\xE7\u0131k":"kapal\u0131"),I.auto?"Check":"SlidersHorizontal",I.auto?"primary":"secondary")])+Oe("Fiyatlar an\u0131nda uygulan\u0131r. Otomatik y\xF6netim her sabah piyasa ve puan\u0131na g\xF6re fiyat belirler.")+at("Rakip fiyatlar\u0131","Bah\xE7e Deluxe")+Jt.map((r,a)=>Me(r,he(t.competitors[a]))).join("")+be("open:forecast","Talep takvimi","CalendarDays","secondary")+at("Pazarlama")+Oe("4 g\xFCnl\xFCk kampanya bireysel talebi ve komisyonsuz sat\u0131\u015F pay\u0131n\u0131 art\u0131r\u0131r.")+Js("boost",I.boost?I.boost+" g\xFCn kald\u0131":"Kampanyaya ba\u015Fla",24e3,!!I.boost);case"deal":return be("open:marina","\u0130skele \xB7 Mavi Rota","Sailboat","secondary")+be("open:auction","Grup ihalesi \xB7 "+Vr(I).title,"Handshake")+be("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131","CalendarDays","secondary")+at("Kontrat masas\u0131",hi(I)+" oda \xB7 14 gece ortak bo\u015Fluk")+Oe("Bah\xE7e Deluxe i\xE7in her gece garantili sat\u0131\u015F. \u0130mza an\u0131nda avans\u0131 al\u0131rs\u0131n. Tutar her gece e\u015Fit mahsup edilir. Kar\u015F\u0131 teklifte net fiyat %5 artar, acente masadan kalkabilir.")+(I.contracts.length?tt("<b>Y\xFCr\xFCrl\xFCkteki kontratlar</b>"+I.contracts.map(r=>Me(r.agent+" \xB7 "+r.q+" oda"+(r.start>I.day?" \xB7 "+mt(r.start):""),r.left+" gece \xD7 "+he(r.net*r.q))).join("")):"")+Na(I).filter(r=>!I.closed.includes(r.i)).map(r=>tt(`<small class="gold">${r.i===2?"GRUP":"ACENTE"} \xB7 ${r.q} ODA \xD7 ${r.n} GECE</small><h2>${r.agent}</h2>`+Me("Liste / EB / Komisyon",he(r.rack)+" / "+At(r.eb)+" / "+At(r.commission))+Me("Net oda"+(r.counter?" (+"+r.counter*5+"%)":""),he(r.net))+Me("Toplam garanti",he(r.amount))+Me("Pe\u015Fin avans \xB7 "+At(r.av),he(r.advance),"green")+i([be("counter:"+r.i,"Kar\u015F\u0131 teklif","","secondary",r.q>hi(I,r.n)),be("sign:"+r.i,r.q>hi(I,r.n)?"Yer yok":"\u0130mzala","FileSignature","primary",r.q>hi(I,r.n))]))).join("")+(I.closed.length===3?Oe("Bug\xFCnk\xFC g\xF6r\xFC\u015Fmeler bitti. Yar\u0131n yeni teklifler gelecek."):"");case"team":return be("open:gm","Genel m\xFCd\xFCr \xB7 Yetki devri","BriefcaseBusiness","secondary")+Wa(On("Personel",pt(I.staff)),On("Moral",At(I.morale/100)),On("G\xFCnl\xFCk \xFCcret",he(e.payroll)))+at("Vardiya plan\u0131","Mevcut / \u0130htiya\xE7")+Sc.map((r,a)=>mr(r,he(bc[a])+" / ki\u015Fi \xB7 "+(I.staff[a]<e.crew.need[a]?"Eksik ekip":"Yeterli"),l0("staff:"+a,I.staff[a]+" / "+e.crew.need[a],I.staff[a]===1,I.staff[a]===25))).join("")+Oe("\u0130\u015Fe al\u0131m ve ayr\u0131l\u0131\u015F ki\u015Fi ba\u015F\u0131 4.000 \u20BA. Eksik ekip, moral ve misafir puan\u0131n\u0131 etkiler.")+at("Hizmet standard\u0131",_t(e.satisfaction)+" / 10 beklenti")+lh("service",["Ekonomik","Klasik","\u0130mza"])+at("Ekip geli\u015Fimi","E\u011Fitim "+I.training+" / 5")+Js("teach","E\u011Fitim ver",6e4,I.training>=5)+Js("rest","Ekip primi ver",18e3,I.morale===100)+at("Teknik servis",At(I.condition/100))+gi(I.condition)+Js("care","Genel bak\u0131m +28",34e3,I.maintenance||I.condition===100)+at("Son yorumlar")+(I.history.slice(-4).reverse().map(r=>tt(Me(mt(r.day),_t(r.rating)+" / 10")+Oe("\u201C"+r.review+"\u201D"))).join("")||Oe("Misafirler ilk gece sonunda yorum b\u0131rakacak."));case"invest":return at("Tesis geli\u015Fimi",xi(I.cash))+Oe("Her geli\u015Ftirme kal\u0131c\u0131d\u0131r. Yeni oda a\xE7t\u0131\u011F\u0131nda personel ihtiyac\u0131n\u0131 kontrol et.")+dr.map(([r,a,,s,o],l)=>tt(`<div class="line"><b>${_e(a,19)} ${r}</b><small>${I.level[l]} / ${o}</small></div>`+Oe(s)+gi(100*I.level[l]/o)+(I.level[l]<o?Js("build:"+l,"Geli\u015Ftir",wc(I,l)):Oe("Tamamland\u0131")))).join("");case"food":return si(1,"Teras restoran","Y\u0130YECEK & \u0130\xC7ECEK")+Ha(e)+at("Men\xFC")+lh("menu",["Kahvalt\u0131","Yar\u0131m pansiyon","\u015Eef men\xFCs\xFC"])+Oe("Daha zengin men\xFC ek gelir ve memnuniyeti art\u0131r\u0131r. \u015Eef men\xFCs\xFC i\xE7in daha fazla servis personeli gerekir.")+tt(Me("Mutfak & servis",I.staff[2]+" / "+e.crew.need[2])+Me("G\xFCnl\xFCk men\xFC geliri",he(e.count*([400,820,1420][I.menu]+320*I.level[1])))+Me("Mutfak seviyesi",I.level[1]+" / 3"))+be(xt?"go:3":"walk:3","Restoran\u0131 gez","Footprints","secondary")+be("open:invest","Mutfa\u011F\u0131 geli\u015Ftir","Utensils","secondary")+be("open:team","Vardiya plan\u0131","Users","secondary");case"pool":return si(2,"Sonsuzluk havuzu","SAH\u0130L KUL\xDCB\xDC")+Ha(e)+at("Havuz operasyonu",t.temperature+"\xB0C")+lh("pool",["Kapal\u0131","A\xE7\u0131k"])+Oe("Havuzu a\xE7mak g\xFCnl\xFCk 4.300 \u20BA sabit gider ekler. Kapat\u0131rsan talep ve memnuniyet d\xFC\u015Fer. Ya\u011Fmurda cabana sat\u0131\u015Flar\u0131 azal\u0131r.")+tt(Me("G\xFCnl\xFCk havuz geliri",he(I.pool?e.count*(175+(t.rain?80:420)*I.level[2]):0))+Me("Cabana seviyesi",I.level[2]+" / 3")+Me("Spa seviyesi",I.level[3]+" / 3"))+be("open:invest","Sahile yat\u0131r\u0131m yap","Waves","secondary")+i([be(xt?"go:2":"walk:2","Havuza git","Waves","secondary"),be(xt?"go:7":"walk:7","Spaya git","Footprints","secondary")]);case"finance":return Wa(On("Kasa",xi(I.cash)),On("Y\u0131ll\u0131k sonu\xE7",xi(I.yearProfit),Nn(I.yearProfit)))+at(I.owned.length?"Grup tahmini":"G\xFCn sonu tahmini",mt(I.day))+f0(e)+(I.ledger.length?at("Kasaya i\u015Flenenler")+tt(I.ledger.map(([r,a])=>Me(r,Gt(a),Nn(a))).join("")):"")+at("Faaliyet k\xE2r\u0131")+u0()+at("\u0130\u015Fletme kredisi")+tt(I.debt?Me("Kalan anapara",he(I.debt))+Me("Kalan taksit",I.term+" \xD7 "+he(Xs))+be("repay","Borcu kapat","Wallet","secondary",I.cash<I.debt):Oe("1.500.000 \u20BA kredi al. 60 g\xFCn boyunca g\xFCnl\xFCk 28.000 \u20BA \xF6de. Toplam faiz 180.000 \u20BA. Erken kapat\u0131rsan sadece kalan anaparay\u0131 \xF6dersin.")+be("open:loan","Krediyi incele","Landmark","secondary"))+Oe("G\xFCn kapan\u0131\u015F\u0131nda kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ferse kariyer sona erer.");case"loan":return tt(Me("Kasaya yatacak",he(Hs))+Me("Toplam geri \xF6deme",he(Xs*60))+Me("Vade","60 g\xFCn")+be("borrow","Krediyi kullan","Landmark")+be("open:finance","Vazge\xE7","","secondary"));case"forecast":return be("open:planner","14 g\xFCnl\xFCk sat\u0131\u015F plan\u0131","CalendarDays")+at(I.owned.length?"Bodrum dolulu\u011Fu ve grup k\xE2r\u0131":"7 g\xFCnl\xFCk g\xF6r\xFCn\xFCm",mt(I.day,{year:"numeric"}))+Oe("Mevcut fiyat, personel ve kontratlar\u0131nla tahmin. Otomatik fiyat a\xE7\u0131ksa her g\xFCn i\xE7in \xF6nerilen tarife kullan\u0131l\u0131r.")+Jd(I).map((r,a)=>tt(Me(_e(r.m.rain?"CloudRain":"Sun",16)+" "+mt(I.day+a,{day:"numeric",month:"short",weekday:"short"})+" \xB7 "+r.m.temperature+"\xB0",At(r.occ)+" dolu")+gi(100*r.occ)+Me(r.m.fest||(r.m.weekend?"Hafta sonu":"Faaliyet k\xE2r\u0131"),Gt(r.profit),Nn(r.profit)))).join("")+be("open:rates","Fiyatlar\u0131 ayarla","TrendingUp");case"rank":return at("Ege s\u0131ralamas\u0131","Toplam kapasite")+Cc(I).map((r,a)=>tt(Me(a+1+". "+r.name,r.rooms+" oda",r.name==="Marea"?"gold":"")+gi(r.rooms/Cc(I)[0].rooms*100)+Oe(r.count+" otel"))).join("")+be("open:chain","Yat\u0131r\u0131m pazar\u0131na d\xF6n","Globe","secondary");case"gm":return si(3,"Genel m\xFCd\xFCr","OPERASYON DEVR\u0130")+Oe("M\xFCd\xFCr se\xE7ti\u011Fin s\xFCre boyunca g\xFCnleri kapat\u0131r, misafir isteklerine yan\u0131t verir ve ihtiya\xE7 halinde bak\u0131m ve prim \xF6der. Kontrat imzalamaz, kredi kullanmaz ve kadroyu de\u011Fi\u015Ftirmez.")+be("autoGuest","Misafir hik\xE2yeleri \xB7 "+(I.season?.autoGuest?"M\xFCd\xFCr yan\u0131tlas\u0131n":"Bana b\u0131rak"),"BookOpen","secondary")+Oe("Devredilen g\xFCnlerde yan\u0131ts\u0131z kalan hik\xE2yeler ilerler. Nakit modunda m\xFCd\xFCr ikinci, di\u011Fer modlarda ilk se\xE7ene\u011Fi uygular. Kira s\xFCreleri i\u015Flemeye devam eder.")+at("Karar \xF6nceli\u011Fi")+'<div class="options">'+["Denge","Nakit","Memnuniyet"].map((r,a)=>dt("mode:"+a,r,dh===a?"on":"")).join("")+"</div>"+tt(Me("G\xFCnl\xFCk \xFCcret",he(Ys))+Me("Oda fiyat\u0131",I.auto?"Otomatik":"Sabit")+Oe("Kasa 100.000 \u20BA alt\u0131na d\xFC\u015Ferse m\xFCd\xFCr yeni g\xFCn ba\u015Flatmaz. \u0130lerleme hemen kaydedilir.")+be("auto",I.auto?"Sabit fiyata ge\xE7":"Otomatik fiyat\u0131 a\xE7","TrendingUp","secondary"))+(I.day<4?Oe("Yetki devri 4. g\xFCnde a\xE7\u0131l\u0131r."):I.cash<1e5?Oe("Kasa 100.000 \u20BA alt\u0131ndayken yetki veremezsin."):Oe("S\xFCreyi se\xE7ti\u011Finde o g\xFCnleri hemen oynars\u0131n."))+i([7,30].map(r=>be("delegate:"+r,r+" g\xFCn ilerle","FastForward","primary",I.day<4||I.cash<1e5)));case"gmReport":return si(4,yn.count+" g\xFCnl\xFCk rapor","GENEL M\xDCD\xDCR")+at(mt(yn.first)+" \u2013 "+mt(yn.last))+tt(Me("Faaliyet sonucu",Gt(yn.profit))+Me("M\xFCd\xFCr \xFCcreti",he(-yn.count*Ys))+Me("Bak\u0131m / Prim",yn.maintenance+" / "+yn.bonus)+Me("Net nakit hareketi",Gt(yn.net),Nn(yn.net))+Me("Kasa",xi(I.cash))+Me("Ortalama doluluk",At(yn.occ))+Me("Puan",_t(yn.rating,2)+" \u2192 "+_t(I.rating,2)))+(yn.notices.length?tt(at("Devir s\xFCresince")+yn.notices.map(Oe).join("")):"")+u0()+be("dismiss","Otele d\xF6n","Hotel");case"chain":return Hi.gallery(I,Uc);case"property":return Hi.sitePanel(I,g0,n);case"news":return be("open:press","K\u0131y\u0131 Postas\u0131","NotebookText","secondary")+(I.decision?"":ch())+at("Bodrum g\xFCnl\xFC\u011F\xFC",mt(I.day))+tt("<b>"+(t.fest||"K\u0131y\u0131dan haberler")+"</b>"+Oe((t.rain?"Ya\u011F\u0131\u015F nedeniyle a\xE7\u0131k hava talebi zay\u0131flad\u0131. ":t.weekend?"Hafta sonu talebi g\xFC\xE7lendi. ":"")+"Bah\xE7e odalar\u0131nda piyasa ortalamas\u0131 "+he(4600*t.index)+".")+be("open:deal","Bug\xFCn\xFCn kontratlar\u0131","Handshake","secondary"))+I.notes.slice(0,15).map(([r,a])=>mr(a,mt(r),"")).join("");case"close":return si(5,"G\xFCn\xFC bitir",mt(I.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+Ha(e,kt(I)<0?null:hn(I,kt(I)))+(I.decision?"":ch())+tt(Me("Mevcut kasa",xi(I.cash))+Me("Kapan\u0131\u015F hareketi",Gt(e.flow))+Me("Beklenen kasa",xi(I.cash+e.flow),Nn(I.cash+e.flow)))+o_(e)+be("finish","G\xFCn\xFC tamamla","ChevronsRight","primary",!I.decision)+(I.decision?"":Oe("\xD6nce g\xFCn\xFCn karar\u0131n\u0131 ver."))+be("open:finance","Hesap d\xF6k\xFCm\xFC","Receipt","secondary");case"report":return si(5,rn.yearly!=null?"Y\u0131l sonu":"Gece denetimi",mt(rn.day,{day:"numeric",month:"long",year:"numeric"}).toLocaleUpperCase("tr"))+Ha(rn.q,rn.site)+(rn.yearly!=null?tt(Me("Y\u0131ll\u0131k faaliyet sonucu",Gt(rn.yearly))):"")+tt(Me("G\xFCnl\xFCk nakit de\u011Fi\u015Fimi",Gt(rn.flow),Nn(rn.flow))+Me("Yeni bakiye",xi(I.cash))+Me(I.owned.length?"Marea Bodrum puan\u0131":"Misafir puan\u0131",_t(rn.rating,2)+" / 10")+Oe("\u201C"+rn.review+"\u201D"))+tt(Me("K\u0131y\u0131 Ligi","+"+rn.season.pts+" puan")+rn.season.news.map(Oe).join("")+be("open:season","Sezona bak","Award","secondary"))+rn.earned.map(r=>Oe(r)).join("")+be("dismiss",mt(I.day)+" \xB7 Yeni g\xFCne ba\u015Fla","Sun")+at("Kapan\u0131\u015F detaylar\u0131")+f0(rn.q)+rn.changes.map(([r,a])=>Me(r,Gt(a))).join("");case"over":return si(5,"Sezon kapand\u0131","NAK\u0130T SINIRI A\u015EILDI")+Oe("Kasa \u2212500.000 \u20BA alt\u0131na d\xFC\u015Ft\xFC. Yeni kariyerinde avans ve kredi se\xE7eneklerini de\u011Ferlendir.")+Me("\u0130\u015Fletilen g\xFCn",I.day-1)+Me("Kasa",he(I.cash))+be("reset","Yeni kariyer ba\u015Flat","RotateCcw");case"exclusive":{let r=$s(I,n),a=kt(I);return at("\u0130mza s\xFCiti",a===-1?"Marea Bodrum":We[a].name)+tt(r.done?Oe("Bug\xFCn\xFCn misafirini a\u011F\u0131rlad\u0131n. Yeni talepler yar\u0131n a\xE7\u0131lacak."):r.count?Oe("Balay\u0131 \xE7ifti deniz manzaral\u0131 s\xFCite ge\xE7mek istiyor. Oday\u0131 ek \xFCcretle verebilir veya s\xFCrpriz bir ikram yapabilirsin.")+r.choices.map(([s,o,l],c)=>be("host:exclusive:"+c,s+" \xB7 "+Gt(o),c?"Heart":"Gem",c?"secondary":"primary",o<0&&I.cash+o<0)+Oe("Misafir puan\u0131 +"+_t(l,3))).join(""):Oe("Bug\xFCn s\xFCit talebi yok."))+be("go:12","Balkona y\xFCr\xFC","Sunset","secondary")+be("lift","Lobiye in","Layers","secondary")}case"spa":case"salon":{let{count:r,choices:a,done:s}=$s(I,n),o=kt(I)<0?"Marea Bodrum":We[kt(I)].name;return at(o,"G\xFCn "+I.day)+tt(s?Oe("Bug\xFCnk\xFC etkinli\u011Fi tamamlad\u0131n. Yar\u0131n yeni misafirler gelecek."):r<1?Oe("Bug\xFCn etkinlik i\xE7in yeterli talep yok."):Oe(n==="spa"?r+" misafir hamam i\xE7in rezervasyon istedi. \xD6zel seans a\xE7abilir veya konaklamaya dahil edebilirsin.":r+" misafir salonda vakit ge\xE7irmek istiyor. Bug\xFCnk\xFC program\u0131 sen belirle.")+a.map(([l,c,u],f)=>be("host:"+n+":"+f,l+" \xB7 "+Gt(c),f?"Heart":"Star",f?"secondary":"primary",c<0&&I.cash+c<0)+Oe("Misafir puan\u0131 +"+_t(u,3))).join(""))+be("dismiss","Gezintiye d\xF6n","Footprints","secondary")}case"spots":return n_();case"guide":return si(3,"Marea\u2019ya ho\u015F geldin","Y\xD6NET\u0130C\u0130 EL K\u0130TABI")+["Sezon men\xFCs\xFCnde haftan\u0131n lig hedefine bak. Y\xFCz y\xFCze g\xF6r\xFC\u015F\xFCp \xFC\xE7 g\xFCn i\xE7inde 5 yak\u0131nl\u0131k kazan. Her 4 g\xFCnde bir grup i\xE7in kapal\u0131 zarf teklifi verebilirsin.","14 g\xFCnl\xFCk takvimde gece se\xE7ip fiyat\u0131 ayarla. K\xE2r ve lig puan\u0131 aras\u0131ndaki fark\u0131 izle. Y\u0131ld\u0131zlar\u0131n\u0131 marka yeteneklerine yat\u0131r.","Zincir men\xFCs\xFCnde ba\u011F\u0131ms\u0131z tesisleri 28 gece kiralayabilir veya plan \xE7izerek yenileyebilirsin. \u0130ki tapulu \u015Fubeye ula\u015Ft\u0131\u011F\u0131nda isim hakk\u0131 anla\u015Fmalar\u0131n\u0131 kontrol et.","Lobide misafirin iste\u011Fine cevap ver. Sol \xFCstteki bayraktan hedefleri takip et.","Fiyatlar ekran\u0131nda rakiplerle kar\u015F\u0131la\u015Ft\u0131r. Doluluk, ciro ve personel ihtiyac\u0131n\u0131 birlikte izle.","Kontrat masas\u0131nda garantili gece sat. Acente avans\u0131 nakit sa\u011Flar, toplam gelirini ikiye katlamaz.","G\xFCn\xFC bitir ile hesab\u0131 kapat veya sol alttan zaman\u0131 ba\u015Flat. Saat 23.00\u2019te kapan\u0131\u015F a\xE7\u0131l\u0131r. Men\xFC a\xE7\u0131kken saat durur.","Yaz k\xE2r\u0131n\u0131 bak\u0131ma, e\u011Fitime ve yeni otellere yat\u0131r. K\u0131\u015F\u0131n fiyatlar\u0131 mevsime uyarla.","Zincir\u2019de tesisi se\xE7 ve sat\u0131n almadan \xF6nce 3B \xF6n izlemeyi a\xE7. Devirden sonra Otellerim\u2019den \u015Fubeler aras\u0131nda ge\xE7i\u015F yap.","3B Gezinti\u2019de zemine dokunarak, W A S D veya ekran \xE7ubu\u011Fuyla y\xFCr\xFC. Bakmak i\xE7in s\xFCr\xFCkle. Kat plan\u0131nda Y\xFCr\xFC rotay\u0131 izler, Ge\xE7 do\u011Frudan se\xE7ti\u011Fin alana g\xF6t\xFCr\xFCr.","Asans\xF6rle \xFCst kattaki \u0130mza s\xFCitine ve balkona \xE7\u0131k. Giri\u015F kat\u0131nda g\xF6rev kart\u0131na dokunarak hedefe y\xFCr\xFC. Anahtar\u0131 al, ard\u0131ndan g\xFCn\xFCn teslimat\u0131n\u0131 yap. Spa ve okuma salonunda misafirler i\xE7in etkinlik d\xFCzenleyebilirsin."].map((r,a)=>mr(String(a+1).padStart(2,"0"),r,"")).join("")+be("open:lobby","Lobiye git","ConciergeBell");case"import":return tt("<h2>Kariyere d\xF6n</h2>"+Me("Tarih",mt(Ga.day,{day:"numeric",month:"long",year:"numeric"}))+Me("Kasa",he(Ga.cash))+Oe("Devam edersen dosyadaki kariyer mevcut kayd\u0131n\u0131n yerini al\u0131r.")+be("restore","Bu kayd\u0131 y\xFCkle","Save")+be("open:settings","Vazge\xE7","","secondary"));case"settings":return at("Oyun se\xE7enekleri")+tt(mr("Deniz sesi",Tn?"Kapal\u0131":"A\xE7\u0131k",vn("sound",Tn?"VolumeX":"Volume2","Sesi de\u011Fi\u015Ftir"))+mr("Hareketi azalt",xr?"A\xE7\u0131k":"Kapal\u0131",vn("reduce",xr?"Check":"Waves","Hareketi de\u011Fi\u015Ftir"))+mr("3B grafikler",eo?"Y\xFCksek":"Dengeli",vn("quality","SlidersHorizontal","Kaliteyi de\u011Fi\u015Ftir")))+be("open:guide","Nas\u0131l oynan\u0131r?","BookOpen","secondary")+at("Kariyer",I.day+". g\xFCn")+Oe(yi?"Otomatik kay\u0131t kullan\u0131lam\u0131yor. Bu taray\u0131c\u0131daki site verilerini kontrol et.":"Bu cihaz\u0131n taray\u0131c\u0131s\u0131na otomatik kaydedilir. Site verilerini silersen ilerlemen kaybolur.")+be("save","\u015Eimdi kaydet","Save","secondary",yi)+be("download","Kay\u0131t dosyas\u0131n\u0131 indir","Download","secondary")+be("loadfile","Dosyadan geri y\xFCkle","RotateCcw","secondary")+be("open:reset","Yeni kariyer","RotateCcw","secondary")+Oe("MAREA \xB7 SIGNATURE  1.1   /   Three.js");case"reset":return tt("<h2>Yeniden ba\u015Fla</h2>"+Oe("Mevcut ilerlemen silinecek. 36 oda ve 1.250.000 \u20BA ile ba\u015Flars\u0131n.")+be("reset","\u0130lerlemeyi sil ve ba\u015Fla","RotateCcw")+be("open:settings","Vazge\xE7","","secondary"))}return""}var s_={marina:"Marina",...Pc,atelier:"Mimarl\u0131k at\xF6lyesi",cancelWork:"Yenileme iptali",exclusive:"S\xFCit y\xF6netimi",spa:"Spa ve hamam",salon:"Okuma salonu",site:"Otel y\xF6netimi",priceDesk:"Oda fiyatlar\u0131",serviceDesk:"Hizmet standard\u0131",local:"Yerel deneyim",works:"\u015Eube yat\u0131r\u0131mlar\u0131",siteCash:"\u015Eube finans\u0131",import:"Kariyeri y\xFCkle",gm:"Genel m\xFCd\xFCr",gmReport:"Devir raporu",rank:"Zincirler",home:"Genel bak\u0131\u015F",rates:"Fiyat y\xF6netimi",lobby:"\xD6n b\xFCro",tasks:"Kariyer hedefleri",deal:"Sat\u0131\u015F & kontrat",team:"Personel",invest:"Yat\u0131r\u0131mlar",food:"Restoran",pool:"Havuz & spa",finance:"Finans",forecast:"Takvim",chain:"Otel zinciri",property:"Yeni \u015Fube",loan:"Kredi",news:"Bildirimler",close:"Grup kapan\u0131\u015F\u0131",report:"G\xFCnl\xFCk rapor",over:"Kariyer \xF6zeti",settings:"Ayarlar",reset:"Yeni kariyer",guide:"Oyun rehberi",spots:"Kat plan\u0131"},g0=0;function Pt(n="",e=!1){I.over&&(n="over"),n==="chain"&&zn!=="chain"&&zn!=="property"&&zn!=="rank"&&!e&&(Hi.init("reset"),Uc=zn==="site"?1:0);let t=e&&Qe("body")?.scrollTop||0;zn=n,n==="news"&&(I.seen=I.day),Qe("overlay").hidden=!n,Qe("panel").className=["close","report","reset","loan","over","property"].includes(n)?"center":"",n==="atelier"&&(Qe("panel").className="desk"),Object.hasOwn(Pc,n)&&(e||to.reset(n),Qe("panel").className="desk desk-"+n),n==="chain"&&(Qe("panel").className="portfolio"),n&&(nt?.stop(),Qe("panel").innerHTML=`<div class="panelhead"><h1 id="panel-title">${s_[n]}</h1>${n==="over"?"":vn("dismiss","X","Kapat")}</div><div id="body">${a_(n)}</div>`,Qe("body").scrollTop=t),Fc()}function fh(n=0,e=-1){if(!nt)try{nt=n0(Qe("world"),{quality:eo,moveButton:x0,toast:Bn})}catch(t){console.error(t),Bn("3B gezinti i\xE7in WebGL 2 destekli taray\u0131c\u0131 gerekiyor.");return}Qe("welcome").hidden=!0,an=e,xt=!0,vi=!1,Vi.setActive(!1),nt.resize(),nt.spot(n),Pt()}function io(){an=-1,nt?.stop(),vi=!1,xt=!1,Vi.setActive(!0)}function js(n,e=!1){if(n!==-1&&!I.owned.includes(n))return;io(),I.selected=n,$n=0,Vi.reset(),Kn(),Pt(),clearTimeout(a0);let t=Qe("welcome");t.hidden=!e,e&&(t.innerHTML=Hi.welcome(n,!!I.portfolio[n].until),a0=setTimeout(()=>t.hidden=!0,2450))}function Dc(){if(an>=0){io(),Pt("property");return}nt&&nt.stop(),xt=!1,vi=!1,Vi.setActive(!0),Pt()}function o_(n){let e=[];I.work&&I.day>=I.work.due&&e.push(be("design:"+I.work.id,"Yenileme bitti \xB7 Teslim al","KeyRound","secondary")),nn(I).done||e.push(be("open:diary",nn(I).name+" \xB7 Misafir notu","BookOpen","secondary")),!Vr(I).result&&Vr(I).days===1&&e.push(be("open:auction","\u0130halenin son g\xFCn\xFC","Handshake","secondary"));for(let t of I.contracts)t.minRating&&t.left===1&&t.start<=I.day&&e.push(tt(Me(t.agent+" \xB7 Son gece",_t(n.satisfaction,2)+" / "+_t(t.minRating),n.satisfaction>=t.minRating?"green":"bad")+Oe("Hedefin alt\u0131nda kal\u0131rsan "+he(Math.round(t.amount*.12))+" kesilir.")+be("open:team","Ekibi d\xFCzenle","Users","secondary")));for(let t of I.owned)I.portfolio?.[t]?.until===I.day&&e.push(tt(Oe(We[t].name+" bu gece sahibine d\xF6necek.")+be("convert:"+t,"Sat\u0131n al \xB7 "+he(Bi(t).buyout),"KeyRound","secondary",I.cash<Bi(t).buyout)));return e.join("")}function l_(){xt&&io();let n=kt(I)<0?null:hn(I,kt(I));rn=Ac(I),rn.site=n,$n=0,Kn(),Ot(!0),Pt("report")}function Va(n){let[e,t,i]=n.split(":"),r=Number(t),a=Number(i);if(Xr||I.over&&e!=="reset"||Qe("liftDoors"))return;if(e==="lift"||xt&&e==="interact"&&nt.nearest().act==="lift"){if(!xt||Qe("liftDoors"))return;let u=!nt.upstairs(),f=()=>{xt&&(nt.spot(u?10:1),Pt(),Ot())};if(xr){f();return}nt.stop();let h=document.createElement("div");h.id="liftDoors",h.innerHTML="<div></div><div></div><b>"+(u?"01  /  \u0130MZA S\xDC\u0130T\u0130":"00  /  LOB\u0130")+"</b>",Qe("app").append(h),setTimeout(f,360),setTimeout(()=>h.remove(),1040);return}if(an>=0&&e==="interact"){Pt("spots");return}if(an>=0&&!["leave","spot","open","clean","center","dismiss","go","halt","sound"].includes(e)||an>=0&&e==="open"&&t!=="spots")return;let s="",o=zn,l=!0;switch(e){case"launch":{let u=lo(I,r,jt(I));if(!u||Xr)return;$n=0,xt&&io(),Kn(),Pt();try{Xr=Zm(I,u,{chime:Ot,save:Kn,reduce:xr,ac:Tn?null:Ft,leave(){Xr=null,Pt("marina")}})}catch{Pt("marina"),Bn("Tekne turu i\xE7in WebGL 2 deste\u011Fi gerekiyor.")}return}case"refit":Mh(I,r,wt)&&(s="Teknen yenilendi.",Ot(!0));break;case"design":Qs.init(I,r),Pt("atelier");return;case"material":Qs.select(r),Pt("atelier",!0);return;case"plot":s=Qs.paint(I,r),s&&Bn(s),Pt("atelier",!0);return;case"construct":if(!Qs.submit(I))return;s="Yenileme ba\u015Flad\u0131.",l=!1;break;case"handover":if(!Nm(I))return;Ba(I),Ot(!0),js(I.selected,!0);return;case"abandon":if(!Om(I))return;o="season",l=!1;break;case"visit":{let u=nn(I);if(u.done)return;kt(I)!==-1&&js(-1),fh(u.spot);return}case"answer":if(!xc(I,r,hh()))return;s="Yan\u0131t kaydedildi \xB7 "+Ns(I)+" yak\u0131nl\u0131k",Ot();break;case"net":case"date":case"deposit":to.select(e,r);break;case"schedule":if(!to.plan(I,r))return;s="Gece tarifesi kaydedildi.";break;case"bid":if(!to.submit(I))return;Ot(!0),l=!1;break;case"license":if(!Lm(I,r))return;s="\u0130sim hakk\u0131 anla\u015Fmas\u0131 y\xFCr\xFCrl\xFCkte.",Ot(!0);break;case"learn":if(!wm(I,r))return;s="Yetenek geli\u015Fti.",Ot(!0);break;case"autoGuest":ai(I).autoGuest=!I.season.autoGuest;break;case"lease":Am(I,r)&&(Ot(!0),js(r,!0));return;case"convert":if(!Em(I,r))return;s="Tapuyu ald\u0131n.",Ot(!0);break;case"switch":js(r);return;case"portfolio":Uc=I.owned.length?1:0,Hi.init("reset"),Pt("chain",!0),Qe("body").scrollTop=0;return;case"inspect":fh(0,r);return;case"filter":Hi.init(t,a),l=!1;break;case"manage":s=Zd(I,kt(I),t,a),!s&&t==="project"&&(Ot(!0),s="Yat\u0131r\u0131m tesise eklendi.");break;case"open":Pt(t);return;case"dismiss":Pt();return;case"center":xt?nt.spot(0):Vi.reset();return;case"clean":vi=!vi,Fc();return;case"zoom":Vi.scale(r?1.25:.8);return;case"walk":fh(r||0);return;case"leave":Dc();return;case"go":zn&&Pt(),nt.navigate(r);return;case"halt":nt.stop(),nt.renderPlan();return;case"host":if(!xt||nt.nearest().act!==t||!eh(I,t,a))return;Ot(!0),s="Misafir talebi kar\u015F\u0131land\u0131 \xB7 "+Gt(I.ledger.at(-1)[1]),o="";break;case"spot":nt.spot(r),Pt();return;case"interact":{let u=nt.nearest();if(u.act==="key"&&I.found!==I.day)I.found=I.day,wt(I,"Kay\u0131p anahtar",15500),Ks(I,.04),s="Anahtar\u0131 teslim ettin \xB7 +15.500 \u20BA",Ot(!0);else if(u.act==="pickup")I.picked=I.day,s="Teslim ald\u0131n. Oku takip ederek misafire ula\u015Ft\u0131r.",Ot();else if(u.act==="deliver"&&I.served!==I.day&&I.picked===I.day)I.served=I.day,wt(I,nt.order()[0],9100),Ks(I,.075),s="Sipari\u015F teslim edildi \xB7 +9.100 \u20BA",Ot(!0);else{let f={rates:"priceDesk",lobby:"site",pool:"works",food:"local",deal:"siteCash"};Pt(kt(I)>=0&&f[u.act]||u.act);return}break}case"speed":$n=r,Fc();return;case"finish":l_();return;case"sound":Tn=!Tn,Tn?Ft&&Ft.suspend():jv();break;case"quality":eo=1-eo,nt?.quality(eo);break;case"reduce":xr=!xr;break;case"save":Kn(),yi||Bn("Kariyer kaydedildi.");return;case"mode":dh=r;break;case"delegate":yn=Qd(I,r,dh),yn&&(xt&&io(),$n=0,o="gmReport",l=!1,Ot(!0));break;case"loadfile":Qe("file").click();return;case"restore":Ga&&(I=Ga,Ga=null,$n=0,yi=!1,Dc(),Kn(),Bn("Kariyer y\xFCklendi."));return;case"download":{let u=URL.createObjectURL(new Blob([JSON.stringify(I)],{type:"application/json"})),f=document.createElement("a");f.href=u,f.download="marea-gun-"+I.day+".json",f.click(),setTimeout(()=>URL.revokeObjectURL(u),3e3);return}case"reset":I=mi(),$n=0,yi=!1,rn=null,Dc(),Kn(),Bn("Yeni kariyer ba\u015Flad\u0131.");return;case"rate":I.auto=!1,I.rates[r]=ct(I.rates[r]+a*[200,250,400][r],pr[r]*.4,pr[r]*2.2);break;case"recommend":I.rates=hr(I),s="Piyasa fiyatlar\u0131 uyguland\u0131.";break;case"auto":I.auto=!I.auto,I.auto&&(I.rates=hr(I));break;case"set":I[t]=a;break;case"staff":if(I.cash<4e3){s="Kasa yetersiz.";break}I.staff[r]+=a,wt(I,Sc[r]+" \xB7 kadro de\u011Fi\u015Fimi",-4e3);break;case"choose":qs(I,r),s="Karar\u0131n uyguland\u0131.";break;case"counter":s=$d(I,r)?"Acente yeni fiyat\u0131 kabul etti. \u0130mza bekleniyor.":"Acente g\xF6r\xFC\u015Fmeyi sonland\u0131rd\u0131.";break;case"sign":Kd(I,r)&&(s="\u0130mzaland\u0131 \xB7 Avans kasaya girdi.",Ot(!0));break;case"buy":if(s=Vs(I,t,a),!s&&(Ot(),s="\u0130\u015Flem tamamland\u0131.",t==="buy")){let u=Ba(I);u.length&&Bn(u.join(" / ")),Ot(!0),js(a,!0);return}break;case"tab":Uc=r,Hi.init("reset"),l=!1;break;case"property":g0=r,o="property",l=!1;break;case"borrow":jd(I)&&(s="Kredi kasaya aktar\u0131ld\u0131."),o="finance",l=!1;break;case"repay":I.cash>=I.debt&&(wt(I,"Kredi erken kapama",-I.debt),I.term=0,I.debt=0,s="Borcun kapand\u0131.");break;default:return}let c=Ba(I);c.length&&(s="Hedef tamamland\u0131 \xB7 "+c.join(" / "),Ot(!0)),s&&Bn(s),Kn(),Pt(o,l)}Qe("file").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!!e)try{if(e.size>2e6)throw Error();let t=JSON.parse(await e.text());if(!Ec(t))throw Error();jt(t),Fa(t),Na(t),Ga=t,Pt("import")}catch{Bn("Ge\xE7erli bir Marea kay\u0131t dosyas\u0131 se\xE7.")}});document.addEventListener("click",n=>{let e=n.target.closest("button");e&&!e.disabled?Va(e.dataset.act):n.target===Qe("overlay")&&Pt()});document.addEventListener("keydown",n=>{if(!(Xr||n.repeat)){if(n.code==="Escape"){zn?Pt():vi?Va("clean"):xt&&Dc();return}if(zn){if(n.key==="Tab"){let e=[...Qe("panel").querySelectorAll("button:not(:disabled)")],t=e.indexOf(document.activeElement);e.length&&(n.preventDefault(),e[t<0?0:(t+(n.shiftKey?-1:1)+e.length)%e.length].focus())}return}xt&&n.code==="KeyE"&&Va("interact"),xt&&n.code==="KeyM"&&Va("open:spots"),n.code==="Space"&&!n.target.closest("button")&&(n.preventDefault(),Va("speed:"+($n?0:1))),n.code==="KeyH"&&Va("clean")}});document.addEventListener("visibilitychange",()=>{document.hidden?(Kn(),nt?.stop(),Ft?.suspend()):Tn||Ft?.resume(),Bc=performance.now()});window.addEventListener("pagehide",Kn);var Bc=performance.now(),d0=Bc,uh=-1;function y0(n){requestAnimationFrame(y0);let e=Math.min(.25,(n-Bc)/1e3);if(Bc=n,!document.hidden){if(Xr){Xr(e);return}if(!zn&&$n&&an<0&&!I.over){I.minute+=e*$n*4,I.minute>=1380&&(I.minute=1380,$n=0,vi=!1,Kn(),Pt("close"));let t=Math.floor(I.minute);uh!==t&&(Qe("hour").textContent=m0(t),t>=1140&&uh<1140&&Fc(),uh=t),n-d0>5500&&(Kn(),d0=n)}xt?nt.frame(e,n,I.minute,!!zn,xr):Vi.paint(n,I.minute,p0,xr)}}Pt();yi&&Bn("Yerel kayda eri\u015Filemiyor. Ayarlar\u0131 kontrol et.");window.addEventListener("load",()=>Qe("load").classList.add("ready"));setTimeout(()=>Qe("load").classList.add("ready"),3500);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./offline.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});requestAnimationFrame(y0);})();
