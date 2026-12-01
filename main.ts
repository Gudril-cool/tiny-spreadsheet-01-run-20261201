import*as A from'node:fs';
const X=v=>v&&v.e,er=c=>({e:c});
const D1='#DIV/0!',Y1='#VALUE!',F1='#REF!',M1='#NAME?',G1='#N/A',Z1='#NUM!';
const T=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?%?$/;
function n(v){if(typeof v!='string')return typeof v=='number'?v:typeof v=='boolean'?v?1:0:v==null?0:v;let s=v.trim();if(!T.test(s))return er(Y1);let p=s.endsWith('%'),x=+(p?s.slice(0,-1):s);return p?x/100:x}
const s=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':X(v)?v:v==0?'0':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?!1:X(v)?v:(v=v.toLowerCase())=='true'?!0:v=='false'?!1:er(Y1);
const Q=v=>{let x=n(v);return X(x)?x:Math.trunc(x)};
const E2=Date.UTC(1899,11,30);
function tz(w){let t=[],m,R=/\s+|"(?:[^"]|"")*"|\$?([A-Za-z]+)\$?(\d*)|\.?[\d]+\.?[\d]*|<=|>=|<>|./g;for(;m=R.exec(w);){let x=m[0];if(x[0]<=' ')continue;if(x[0]=='"'){t.push([1,x.slice(1,-1).replaceAll('""','"')]);continue}if(m[1]!==undefined){let d=m[2];if(d&&m[1].length==1)t.push([2,m[1].toUpperCase().charCodeAt(0)-65,+d]);else t.push([3,(m[1]+d).toUpperCase()]);continue}if(x[0]>='0'&&x[0]<='9'||x[0]=='.'){t.push([0,+x]);continue}t.push([4,x])}return t}
function ps(w){let K=tz(w),p=0;const k=()=>K[p]||[5],nx=()=>K[p++]||[5],op=v=>k()[0]==4&&k()[1]==v?(p++,1):0;
const bi=(f,o)=>{let l=f(),t;while((t=k())[0]==4&&o.includes(t[1])){p++;l=[6,t[1],l,f()]}return l};
const E=()=>bi(J,'=<><=>='),J=()=>bi(A,'&'),A=()=>bi(U,'+-'),U=()=>bi(W,'*/'),W=()=>bi(O,'^');
const O=()=>{let x=S();while(op('%'))x=[8,x];return x};
const S=()=>{let t=k();if(t[0]==4&&'+-'.includes(t[1])){p++;let x=S();return t[1]=='-'?[7,x]:[9,x]}return R()};
const R=()=>{let t=nx();if(t[0]<2)return[t[0],t[1]];if(t[0]==2){if(op(':')){let u=nx(),a=t[1],b=t[2],c=u[1],d=u[2];return[4,a<c?a:c,b<d?b:d,a<c?c:a,b<d?d:b]}return[3,t[1],t[2]]}if(t[0]==3){if(t[1]=='TRUE'||t[1]=='FALSE')return[2,t[1]=='TRUE'];if(k()[0]==4&&k()[1]=='('){p++;let a=[];for(;k()[1]!=')';){a.push(E());if(!op(','))break}op(')');return[5,t[1],a]}return[10,t[1]]}if(t[0]==4&&t[1]=='('){let x=E();op(')');return x}return[10,'?']};
return E()}
const K2=(c,r)=>String.fromCharCode(65+c)+r;
const pc=w=>w[0]=='='?{f:1,a:ps(w.slice(1))}:w[0]=="'"?{f:0,v:w.slice(1)}:w=='TRUE'?{f:0,v:!0}:w=='FALSE'?{f:0,v:!1}:/^-?\d+(\.\d+)?$/.test(w)?{f:0,v:+w}:{f:0,v:w};
const rc=a=>{let o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(K2(c,r));return o};
const wh=a=>a[0]==4?a[3]-a[1]+1:1,ht=a=>a[0]==4?a[4]-a[2]+1:1;
function dp(a,L,o){let k=a[0];if(k<3||k==10)return;if(k==3){let y=K2(a[1],a[2]);if(L[y]?.f)o.push(y)}else if(k==4){for(let y of rc(a))if(L[y]?.f)o.push(y)}else if(k==6){dp(a[2],L,o);dp(a[3],L,o)}else if(k==5){for(let x of a[2])dp(x,L,o)}else dp(a[1],L,o)}
const tr=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function cv(a,b){if(typeof a=='boolean')return a==b?0:a?1:-1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function ca(a,b){if(a==null&&b==null)return 0;if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':!1;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':!1;let x=tr(a),y=tr(b);return x!=y?x<y?-1:1:cv(a,b)}
export function e(w){let L={},O=[];for(let l of w.split('\n')){let p=l.split('\t');if(p.length>1){let c=pc(p[1]);L[p[0]]=c;if(c.f)O.push(p[0])}}
let D={};for(let r of O){let s=[];dp(L[r].a,L,s);D[r]=s}
let G={};for(let r of O){let s=new Set(),k=[...D[r]];for(;k.length;){let d=k.pop();if(d==r){G[r]=1;break}if(!s.has(d)){s.add(d);k.push(...D[d])}}}
let M={};
function V(r){let v=M[r];if(v!==undefined)return v;let c=L[r];v=!c?null:!c.f?c.v:G[r]?er('#CIRC!'):ev(c.a);if(v==null&&c&&c.f)v=0;M[r]=v;return v}
function lk(v,a,t){let w=typeof v,b=-1;for(let i=0;i<a.length;i++){let c=a[i];if(c==null||X(c)||typeof c!=w)continue;let d=cv(c,v);if(!t){if(!d)return i}else{if(t==1?d>0:d<0)break;b=i}}return b}
const ra=a=>a[0]==3?{c:[V(K2(a[1],a[2]))]}:a[0]==4?{c:rc(a).map(V)}:null;
function ev(z){let k=z[0];if(k<3)return z[1];if(k==3)return V(K2(z[1],z[2]));if(k==4)return er(Y1);if(k==10)return er(M1);if(k>6){if(k==9)return ev(z[1]);let v=n(ev(z[1]));return X(v)?v:k==7?(v==0?0:-v):v/100}if(k==6){let o=z[1],l=ev(z[2]);if(X(l))return l;if('+-*/^'.includes(o)){let a=n(l);if(X(a))return a;let r=ev(z[3]);if(X(r))return r;let b=n(r);if(X(b))return b;let u=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:a**b;if(o=='/'&&b==0)return er(D1);if(o=='^'){if(a==0&&b==0)return er(Z1);if(a==0&&b<0)return er(D1);if(u!=u)return er(Z1)}return isFinite(u)?u:er(Z1)}let r=ev(z[3]);if(X(r))return r;if(o=='&')return s(l)+s(r);let c=ca(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}return ec(z[1],z[2])}
function ec(F,A){let C=A.length;switch(F){
case'SUM':case'AVERAGE':case'MIN':case'MAX':case'COUNT':case'CONCAT':{if(!C)return er(Y1);let u=0,t=0,w=F=='MIN'?Infinity:-Infinity,o='',S2=F=='SUM'||F=='AVERAGE',CC=F=='CONCAT',CT=F=='COUNT',mm=F=='MIN'?Math.min:Math.max;for(let a of A){let r=ra(a);if(r){for(let v of r.c){if(CC){if(X(v))return v;o+=s(v)}else if(CT){if(typeof v=='number')t++}else{if(X(v))return v;if(typeof v=='number'){if(S2)u+=v;else w=mm(w,v);t++}}}}else{let v=ev(a);if(CT){if(X(v))continue;if(typeof v=='number'||typeof v=='boolean')t++;else if(typeof v=='string'&&!X(n(v)))t++;continue}if(CC){if(X(v))return v;o+=s(v);continue}if(X(v))return v;let x=n(v);if(X(x))return x;if(S2)u+=x;else w=mm(w,x);t++}}if(CC)return o;if(CT)return t;if(F=='SUM')return isFinite(u)?u:er(Z1);if(F=='AVERAGE'){if(!t)return er(D1);let y=u/t;return isFinite(y)?y:er(Z1)}return t?w:0}
case'IF':{if(C<2||C>3)return er(Y1);let c=ev(A[0]);if(X(c))return c;let b=B(c);if(X(b))return b;return b?ev(A[1]):C==3?ev(A[2]):!1}
case'VLOOKUP':{if(C<3||C>4)return er(Y1);let v=ev(A[0]);if(X(v))return v;if(v==null)return er(G1);let r=ra(A[1]);if(!r)return er(Y1);let o=Q(ev(A[2]));if(X(o))return o;let p=C==4?B(ev(A[3])):!0;if(X(p))return p;let w=wh(A[1]);if(o<1)return er(Y1);if(o>w)return er(F1);let f=r.c.filter((_,i)=>!(i%w));let j=lk(v,f,p?1:0);return j<0?er(G1):r.c[j*w+o-1]}
case'INDEX':{if(C<2||C>3)return er(Y1);let r=ra(A[0]);if(!r)return er(Y1);let w=wh(A[0]),h=ht(A[0]),x=Q(ev(A[1]));if(X(x))return x;let R=x,J=C==2?(h==1&&w>1?x:1):Q(ev(A[2]));if(X(J))return J;if(C==2&&h==1&&w>1)R=1;if(R<1||J<1)return er(Y1);if(R>h||J>w)return er(F1);return r.c[(R-1)*w+J-1]}
case'MATCH':{if(C<2||C>3)return er(Y1);let v=ev(A[0]);if(X(v))return v;if(v==null)return er(G1);let r=ra(A[1]);if(!r)return er(Y1);let t=C==3?Q(ev(A[2])):1;if(X(t))return t;t=t>0?1:t<0?-1:0;let w=wh(A[1]),h=ht(A[1]);if(h>1&&w>1)return er(G1);let j=lk(v,r.c,t);return j<0?er(G1):j+1}
case'LEFT':case'RIGHT':{if(C<1||C>2)return er(Y1);let t=s(ev(A[0]));if(X(t))return t;let y=C==2?Q(ev(A[1])):1;if(X(y))return y;if(y<0)return er(Y1);return F=='LEFT'?t.slice(0,y):y==0?'':t.slice(-y)}
case'LEN':{if(C!=1)return er(Y1);let t=s(ev(A[0]));return X(t)?t:t.length}
case'DATE':{if(C!=3)return er(Y1);let z=A.map(a=>Q(ev(a)));for(let v of z)if(X(v))return v;let[y,m,a]=z;if(y<1900||y>9999)return er(Z1);let s=(Date.UTC(y,m-1,a)-E2)/864e5;return s>=61&&s<=2958465?s:er(Z1)}
case'YEAR':case'MONTH':case'DAY':{if(C!=1)return er(Y1);let x=n(ev(A[0]));if(X(x))return x;let s=Math.floor(x);if(!(s>=61)||!(s<=2958465))return er(Z1);let t=new Date(E2+s*864e5);return F=='YEAR'?t.getUTCFullYear():F=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
default:return er(M1)}}
const fm=v=>v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
return O.map(r=>[r,fm(V(r))])}
if(process.argv[1]?.endsWith('main.ts')){const I2=process.env.MAKEFUN_INPUT_DIR??'/input',O2=process.env.MAKEFUN_OUTPUT_DIR??'/output';for(let id of A.readdirSync(I2).sort()){let w=A.readFileSync(I2+'/'+id+'/workbook.txt','utf8');A.mkdirSync(O2+'/'+id,{recursive:!0});A.writeFileSync(O2+'/'+id+'/values.txt',e(w).map(x=>x[0]+'\t'+x[1]+'\n').join(''))}}
