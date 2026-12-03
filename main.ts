import*as f from'fs'
for(let i of f.readdirSync('/input')){let S={},F=[],m,x,y,o,q,
t=e=>{throw e},X=v=>v?.[0]=='#',k=v=>('ns'.indexOf((typeof v)[0])+3)%3,N=v=>!k(v),Z=v=>k(v)==1,
C=s=>[s.charCodeAt()-64,+s.slice(1)],L=['<=>=<>','&','+-','*/','^'],
H=(c,r)=>S[[c,r]],
V=(c,r,z=H(c,r))=>{try{z?.a&&(z.v??=z.a()??0)}catch(e){z.v=e}return z?.v},
G=(c,r,x=V(c,r))=>X(x)?t(x):x,
K=(q,h=V,o=[],r=q[1],c)=>{for(;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(h(c,r));return o},
n=v=>Z(v)?(m=/^\s*([-+]?[\d.]+)\s*(%?)\s*$/.exec(v))?m[2]?m[1]/100:+m[1]:t('#VALUE!'):+v||0,
s=v=>N(v)?''+ +v.toPrecision(15):Z(v)?v:v==null?'':v?'TRUE':'FALSE',
b=v=>N(v)?v!=0:Z(v)?(v=v.toUpperCase())=='TRUE'||v!='FALSE'&&t('#VALUE!'):!!v,
d=(a,c,x=k(a??=[0,'',!1][k(c??0)]),y=k(c??=[0,'',!1][x]))=>x-y||(x==1&&(a=a.toLowerCase(),c=c.toLowerCase()),(a>c)-(a<c)),
l=(v,a,s,f=-1,i=-1)=>{for(o of a)if(++i,o!=null&!X(o)&k(o)==k(v)){o=d(o,v);if(s?o>0:!o)return s?f:i;s&&(f=i)}return f},
U=a=>a.flatMap(x=>x.q?K(x.q,G).filter(N):n(x())),
Y=j=>([x])=>+new Date((x()-25569)*864e5).toISOString().split(/\D/)[j],
Q={SUM:a=>eval(U(a).join('+')||0),AVERAGE:a=>Q.SUM(a)/U(a).length,MIN:a=>Math.min(...U(a)),MAX:a=>Math.max(...U(a)),
COUNT:(a,c=0)=>{for(x of a)try{c+=x.q?K(x.q).filter(N).length:(y=x(),Z(y)&&n(y),1)}catch{}return c},
IF:([c,a,e])=>b(c())?a():e(),
VLOOKUP:([v,r,c,e],q=r.q,j)=>(c=q[0]+c()-1)>q[2]?t('#REF!'):(j=l(v(),K([q[0],q[1],q[0],q[3]]),e?e():1))<0?t('#N/A'):G(c,q[1]+j),
INDEX:([r,a,c=()=>1],q=r.q)=>(a=q[1]+a()-1,c=q[0]+c()-1,a<q[1]?t('#VALUE!'):a>q[3]|c>q[2]?t('#REF!'):G(c,a)),
MATCH:([v,r,e])=>l(v(),K(r.q),!e)+1||t('#N/A'),
CONCAT:a=>a.flatMap(x=>x.q?K(x.q,G).map(s):s(x())).join(''),
LEFT:([a,c])=>s(a()).slice(0,c()),RIGHT:([a,c=()=>1])=>s(a()).slice(-c()),LEN:([a])=>s(a()).length,
DATE:([y,m,d])=>(y=Date.UTC(y(),m()-1,d())/864e5+25569)<61?t('#NUM!'):y,
YEAR:Y(0),MONTH:Y(1),DAY:Y(2)},
O=(o,a,e)=>o=='&'?()=>s(a())+s(e()):o>';'&o<'?'?(x=d(a(),e()))=>eval(x+(o=='='?'==':o=='<>'?'!=':o)+0)
:(x=n(a()),y=n(e()))=>o=='/'&!y?t('#DIV/0!'):o=='^'?!x&!y|isNaN(x**=y)?t('#NUM!'):x:eval(x+o+'('+y+')'),
P=(s,d)=>{let k=s.match(/"[^"]*"|[\w.:]+|[<>=]+|./g),i=0,
A=g=>k[i++]==')'?g:A([...g,e(0)]),
e=(l,a=l>4?u():e(l+1))=>{for(;L[l]?.includes(k[i]);)a=O(k[i++],a,e(l+1));return a},
u=(a=k[i]=='-'?(i++,O('*',()=>-1,u())):q())=>{for(;k[i]=='%';i++)a=O('/',a,()=>100);return a},
q=(x=k[i++],g,f=Q[x])=>x=='('?(f=e(0),i++,f):k[i]=='('?(g=A([]),()=>f?f(g):t('#NAME?')):x<'A'?()=>eval(x)
:x[1]<'A'?(x=x.split(':').map(C),d.push(f=[...x[0],...x[1]??x[0]]),(g=()=>G(...x[0])).q=f,g):()=>x=='TRUE'
return e(0)}
for([,x,o,y]of(f.readFileSync('/input/'+i+'/workbook.txt')+'').replace(/\$/g,'').matchAll(/(\w+)\t(['=]?)(.*)/g)){let z=S[C(x)]={f:x,d:[]}
o>'('?(z.a=P(y,z.d),F.push(z)):z.v=o?y:y=='TRUE'||y!='FALSE'&&(isNaN(y)?y:+y)}
for(x of F){y=new Set([x.d]);for(o of y)for(q of o)K(q,H).map(h=>h&&y.add(h.d,h==x&&(x.v='#CIRC!')))}
f.mkdirSync(o='/output/'+i);f.writeFileSync(o+'/values.txt',F.map(z=>`${z.f}\t${N(y=V(...C(z.f)))|X(y)?y:Z(y)?'"'+y+'"':s(y)}\n`).join(''))}
