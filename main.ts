import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const E=c=>({e:c}),I=v=>v&&typeof v.e=='string',F=Math.floor,K=v=>typeof v=='number',T=v=>typeof v=='string',H=v=>typeof v=='boolean';
const[D0,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const df=(y,m,d)=>{y-=m<=2?1:0;let e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cd=z=>{z+=719468;let e=F(z/146097),o=z-e*146097,y=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),w=o-(365*y+F(y/4)-F(y/100)),p=F((5*w+2)/153);return[y+e*400+(p<10?0:1),p+(p<10?3:-9),w-F((153*p+2)/5)+1]};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>K(v)?v:v==null?0:I(v)?v:H(v)?v?1:0:(m=NR.exec(v))?+m[1]/(m[2]=='%'?100:1):VL;
const S=v=>T(v)?v:v==null?'':I(v)?v:H(v)?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15);
const B=v=>H(v)?v:I(v)?v:v==null?false:K(v)?v!=0:{TRUE:1,FALSE:0}[v.toUpperCase()]??VL;
const R=v=>K(v)?0:T(v)?1:2;
const O=(a,b)=>{a=a==null?(b==null?0:K(b)?0:T(b)?'':false):a;b=b==null?(K(a)?0:T(a)?'':false):b;let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const J=x=>Number.isFinite(x)?x:NU;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tz(s){let o=[],g;for(TK.lastIndex=0;g=TK.exec(s);)o.push(g[1]?[0,+g[1]]:g[2]?[1,g[2].slice(1,-1).replaceAll('""','"')]:g[3]?[2,g[3].replace(/\$/g,'')]:g[4]?[3,g[4].toUpperCase()]:[4,g[5]]);return o}
function ps(s){let t=tz(s),i=0;
const op=v=>t[i]?.[0]==4&&t[i][1]==v;
const ex=v=>{if(!op(v))throw new SyntaxError;i++};
const OP=['=<><=>=','&','+-','*/','^'];
const pr=()=>{let x=t[i++];if(!x)throw new SyntaxError;
if(x[0]<2)return[0,x[1]];
if(x[0]==2){let[a,b]=x[1].split(':'),p=[a.charCodeAt(0)-64,+a.slice(1)];if(b===undefined)return[1,p[0],p[1]];let q=[b.charCodeAt(0)-64,+b.slice(1)];return[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}
if(x[0]==3){if(op('(')){i++;let a=[];if(!op(')')){a.push(bp(0));while(op(',')){i++;a.push(bp(0))}}ex(')');return[4,x[1],a]}return x[1]=='TRUE'||x[1]=='FALSE'?[0,x[1]=='TRUE']:[3,x[1]]}
let e=bp(0);ex(')');return e};
const un=()=>op('-')||op('+')?[5,t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=[6,a]}return a};
const bp=p=>{let a=p<5?bp(p+1):pc();while(p<5&&t[i]?.[0]==4&&OP[p].includes(t[i][1])){let o=t[i++][1];a=[7,o,a,bp(p+1)]}return a};
let r=bp(0);if(t[i])throw new SyntaxError;return r}
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const FV=v=>I(v)?v.e:H(v)?v?'TRUE':'FALSE':T(v)?JSON.stringify(v):''+(v==0?0:v);
export function e(text){
let cs=[],M=new Map();
for(let L of text.trim().split('\n')){let t=L.indexOf('\t'),d=L.slice(0,t),s=L.slice(t+1),q=s[0]=='=',x={d,c:d.charCodeAt(0)-64,r:+d.slice(1),s,a:q?ps(s.slice(1)):0,v:q?undefined:cf(s)};cs.push(x);M.set(x.r*32+x.c,x)}
function G(c,r){let x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v===undefined)x.v=V(x.a)??0;return x.v}
function Q(n){return n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null}
function A(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o}
function U(a){let o=[];for(let x of a){let q=Q(x);if(q)for(let v of A(q)){if(I(v))return v;K(v)&&o.push(v)}else{let v=N(V(x));if(I(v))return v;o.push(v)}}return o}
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||v==null||I(x)||I(v)||R(x)!=R(v))continue;let o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const W=a=>{let v=N(V(a));return I(v)?v:Math.trunc(v)};
function SD(a,l){if(a.length<1||a.length>2)return VL;let t=S(V(a[0]));if(I(t))return t;let n=a.length==2?W(a[1]):1;if(I(n))return n;if(n<0)return VL;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function PT(a,k){if(a.length!=1)return VL;let n=N(V(a[0]));if(I(n))return n;n=F(n);if(n<61||n>2958465)return NU;return cd(n-25569)[k]}
const MM=(a,h)=>{let x=U(a);if(I(x))return x;let m=x.length?x[0]:0;for(let v of x)if(h?v>m:v<m)m=v;return m};
const FN={
SUM:a=>{let x=U(a);return I(x)?x:J(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{let x=U(a);return I(x)?x:x.length?J(x.reduce((s,v)=>s+v,0)/x.length):D0},
MIN:a=>MM(a,0),MAX:a=>MM(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);if(q)for(let v of A(q))K(v)&&n++;else{let v=V(x);if(K(v))n++;else if(v!=null&&!I(v)&&!I(N(v)))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return VL;let c=B(V(a[0]));if(I(c))return c;return c?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return VL;let v=V(a[0]);if(I(v))return v;if(v==null)return NA;let q=Q(a[1]);if(!q)return VL;let c=W(a[2]);if(I(c))return c;let p=a.length==4?B(V(a[3])):true;if(I(p))return p;if(c<1)return VL;if(c>q[2]-q[0]+1)return RF;q[2]=q[0];let k=L(v,A(q),p?1:0);return k<0?NA:G(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return VL;let q=Q(a[0]);if(!q)return VL;let r=W(a[1]);if(I(r))return r;let c=1;if(a.length==3){c=W(a[2]);if(I(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VL;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return VL;let v=V(a[0]);if(I(v))return v;if(v==null)return NA;let q=Q(a[1]);if(!q)return VL;let t=1;if(a.length==3){t=W(a[2]);if(I(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;let k=L(v,A(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=Q(x);for(let v of q?A(q):[V(x)]){let t=S(v);if(I(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!=1)return VL;let t=S(V(a[0]));return I(t)?t:t.length},
DATE:a=>{if(a.length!=3)return VL;let p=a.map(W);for(let v of p)if(I(v))return v;if(p[0]<1900||p[0]>9999)return NU;let n=p[0]*12+p[1]-1,y=F(n/12),s=df(y,n-y*12+1,1)+p[2]-1+25569;if(s<61||s>2958465)return NU;return s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function BN(o,a,b){
if(o=='&'){let s=S(a);if(I(s))return s;let t=S(b);return I(t)?t:s+t}
if('<=>'.includes(o[0])){if(I(a))return a;if(I(b))return b;let r=O(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
let x=N(a);if(I(x))return x;let y=N(b);if(I(y))return y;
if(o=='/')return y?J(x/y):D0;
return o=='^'?(x==0&&y==0?NU:x==0&&y<0?D0:J(Math.pow(x,y))):J(o=='+'?x+y:o=='-'?x-y:x*y)}
function V(n){switch(n[0]){
case 0:return n[1];
case 1:return G(n[1],n[2]);
case 2:return VL;
case 3:return NM;
case 5:{let v=V(n[2]);if(n[1]=='+')return v;let x=N(v);return I(x)?x:-x||0}
case 6:{let x=N(V(n[1]));return I(x)?x:x/100}
case 4:return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):NM;
default:return BN(n[1],V(n[2]),V(n[3]))}}
const wk=(a,o)=>{if(!Array.isArray(a))return;if(a[0]==1){let y=M.get(a[2]*32+a[1]);if(y&&y.a)o.add(y)}else if(a[0]==2){let[c1,r1,c2,r2]=a.slice(1);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){let y=M.get(r*32+c);if(y&&y.a)o.add(y)}}else for(let z of a)wk(z,o)};
for(let x of M.values())if(x.a){let o=new Set();wk(x.a,o);x.b=[...o]}
for(let x of M.values())if(x.a){let s=new Set([x]),q=[x],c=0;while(q.length){let v=q.pop();for(let w of v.b)if(w==x)c=1;else if(!s.has(w)){s.add(w);q.push(w)}}if(c)x.v=CI}
return cs.filter(x=>x.s[0]=='=').map(x=>[x.d,FV(G(x.c,x.r))]);
}
if(process.argv[1]?.endsWith('main.ts')){let w=process.env,a=w.MAKEFUN_INPUT_DIR||'/input',b=w.MAKEFUN_OUTPUT_DIR||'/output';for(let id of readdirSync(a).sort()){let t=readFileSync(a+'/'+id+'/workbook.txt','utf8');mkdirSync(b+'/'+id,{recursive:true});writeFileSync(b+'/'+id+'/values.txt',e(t).map(([r,v])=>r+'\t'+v+'\n').join(''))}}
