import{readdirSync as D,readFileSync as R,writeFileSync as W,mkdirSync as M}from'fs'
for(let i of D('/input')){let S={},F=[],m,x,y,
t=e=>{throw e},X=v=>v?.[0]=='#',N=v=>typeof v=='number',Z=v=>typeof v=='string',B=v=>typeof v=='boolean',
C=s=>[s.charCodeAt()-64,+s.slice(1)],L=['= <> < > <= >=','&','+ -','* /','^'].map(x=>x.split(' ')),
V=(c,r,z=S[r*32+c])=>{if(z?.a&&z.v===undefined)try{z.v=z.z?'#CIRC!':z.a()??0}catch(e){z.v=e}return z?z.v:null},
G=(c,r,x=V(c,r))=>X(x)?t(x):x,
K=(q,h=V,o=[])=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(h(c,r));return o},
n=v=>v==null?0:N(v)?v:B(v)?+v:(m=/^\s*([-+]?[\d.]+)\s*(%?)\s*$/.exec(v))?m[2]?m[1]/100:+m[1]:t('#VALUE!'),
s=v=>v==null?'':B(v)?v?'TRUE':'FALSE':N(v)?''+ +v.toPrecision(15):v,
b=v=>B(v)?v:N(v)?v!=0:v==null?!1:(v=v.toUpperCase())=='TRUE'||v!='FALSE'&&t('#VALUE!'),
k=v=>N(v)?0:Z(v)?1:2,
d=(a,c)=>{a??=c==null?0:[0,'',!1][k(c)];c??=[0,'',!1][k(a)];let x=k(a),y=k(c);if(x==1)a=a.toLowerCase(),c=c.toLowerCase();return x-y||(a<c?-1:+(a>c))},
l=(v,a,s,f=-1,i=0,o)=>{for(;i<a.length;i++)if(a[i]!=null&&!X(a[i])&&k(a[i])==k(v)){o=d(a[i],v);if(!s){if(!o)return i}else if(o<=0)f=i;else break}return f},
U=(a,o=[])=>{for(x of a)if(x.q)for(y of K(x.q))X(y)?t(y):N(y)&&o.push(y);else o.push(n(x()));return o},
Y=j=>([x])=>+new Date((x()-25569)*864e5).toISOString().split(/-|T/)[j],
Q={SUM:a=>U(a).reduce((x,y)=>x+y,0),AVERAGE:a=>Q.SUM(a)/U(a).length,MIN:a=>Math.min(...U(a)),MAX:a=>Math.max(...U(a)),
COUNT:(a,c=0)=>{for(x of a)if(x.q)for(y of K(x.q))c+=N(y);else try{y=x(),B(y)||n(y),c++}catch{}return c},
IF:([c,a,e])=>b(c())?a():e(),
VLOOKUP:([v,r,c,e],q=r.q,j)=>(c=c())>q[2]-q[0]+1?t('#REF!'):(j=l(v(),K([q[0],q[1],q[0],q[3]]),e?+e():1))<0?t('#N/A'):G(q[0]+c-1,q[1]+j),
INDEX:([r,a,c],q=r.q)=>(a=a(),c=c?c():1,a<1?t('#VALUE!'):a>q[3]-q[1]+1||c>q[2]-q[0]+1?t('#REF!'):G(q[0]+c-1,q[1]+a-1)),
MATCH:([v,r,e],j=l(v(),K(r.q),e?0:1))=>j<0?t('#N/A'):j+1,
CONCAT:a=>a.map(x=>x.q?K(x.q).map(y=>X(y)?t(y):s(y)).join(''):s(x())).join(''),
LEFT:([a,c])=>s(a()).slice(0,c()),RIGHT:([a,c])=>s(a()).slice(-(c?c():1)),LEN:([a])=>s(a()).length,
DATE:(a,j)=>(j=Date.UTC((a=a.map(x=>x()))[0],a[1]-1,a[2])/864e5+25569)<61?t('#NUM!'):j,
YEAR:Y(0),MONTH:Y(1),DAY:Y(2)},
O=(o,a,e)=>o=='&'?()=>s(a())+s(e()):L[0].includes(o)?(x=d(a(),e()))=>o=='='?!x:o=='<>'?!!x:o=='<'?x<0:o=='>'?x>0:o=='<='?x<1:x>-1
:(x=n(a()),y=n(e()))=>o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y?x/y:t('#DIV/0!'):x||y?isNaN(x**=y)?t('#NUM!'):x:t('#NUM!'),
P=(s,d)=>{let k=s.match(/\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?|[\d.]+|"[^"]*"|[A-Z]+|[<>=]+|./g),i=0,
e=l=>{if(l>4)return u();let a=e(l+1),o;while(L[l].includes(o=k[i]))i++,a=O(o,a,e(l+1));return a},
u=(a=k[i]=='-'?(i++,b=>()=>-n(b()))(u()):q())=>{for(;k[i]=='%';i++)a=(b=>()=>n(b())/100)(a);return a},
q=(x=k[i++],g=[],f)=>x=='('?(f=e(0),i++,f):/^[\d.]/.test(x)?()=>+x:x[0]=='"'?()=>x.slice(1,-1)
:/\d/.test(x)?(x=x.replace(/\$/g,'').split(':').map(C),d.push(f=[...x[0],...x[1]??x[0]]),x[1]?{q:f}:Object.assign(()=>G(...x[0]),{q:f}))
:k[i]=='('?(f=>{for(i++;k[i]!=')';k[i]==','&&i++)g.push(e(0));i++;return f?()=>f(g):()=>t('#NAME?')})(Q[x]):()=>x=='TRUE'
return e(0)}
for(let l of(R('/input/'+i+'/workbook.txt')+'').split('\n'))if(l){let[f,v]=l.split('\t'),[c,r]=C(f),z=S[r*32+c]={f,c,r,d:[]}
v[0]=='='?(z.a=P(v.slice(1),z.d),F.push(z)):z.v=v[0]=="'"?v.slice(1):v=='TRUE'||v!='FALSE'&&(isNaN(v)?v:+v)}
for(let f of F)f.d=f.d.flatMap(q=>K(q,(c,r)=>S[r*32+c]).filter(z=>z?.a))
for(let f of F){let s=new Set(f.d);for(let g of s)g.d.map(h=>s.add(h));f.z=s.has(f)}
M('/output/'+i);W('/output/'+i+'/values.txt',F.map(z=>z.f+'\t'+(X(y=V(z.c,z.r))?y:B(y)?y?'TRUE':'FALSE':Z(y)?JSON.stringify(y):''+y)+'\n').join(''))}
