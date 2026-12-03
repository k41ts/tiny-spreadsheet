import{readdirSync as D,readFileSync as R,writeFileSync as W,mkdirSync as M}from'fs'
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
E=c=>'#'+c,X=v=>v?.[0]=='#',N=v=>typeof v=='number',Z=v=>typeof v=='string',B=v=>typeof v=='boolean',
C=s=>[s.charCodeAt(0)-64,+s.slice(1)],L=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],
P=s=>{let x=/(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([\d.]+)|"([^"]*)"|([A-Z]+)|([<>=]+|.)/y,t=[],i=0,m,
o=v=>t[i]==v,
e=(d=0)=>{if(d>4)return p();let a=e(d+1);while(L[d].includes(t[i]))a=['b',t[i++],a,e(d+1)];return a},
p=()=>{let a=u();while(o('%'))i++,a=['p',a];return a},
u=()=>o('-')?(i++,['u',u()]):q(),
q=(k=t[i++],g=[])=>{if(!Z(k))return k;if(k=='(')return k=e(),i++,k
if(o('(')){for(i++;!o(')');o(',')&&i++)g.push(e());i++;return['f',k,g]}return['l',k=='TRUE']}
for(;m=x.exec(s);)t.push(m[1]?(m=m[1].replace(/\$/g,'').split(':').map(C),m[1]?['g',...m[0],...m[1]]:['r',...m[0]]):m[2]?['l',+m[2]]:m[3]!=null?['l',m[3]]:m[4]||m[5])
return e()},
H=s=>{let S={},F=[],m,VE=E('VALUE!'),
V=(c,r,x=S[r*32+c])=>x?x.a?x.z?E('CIRC!'):x.v??=J(x.a)??0:x.v:null,
w=(x,o,q=G(x))=>(q?o.push(...K(q,(c,r)=>S[r*32+c]).filter(z=>z?.a)):x.map(y=>y?.map&&w(y,o)),o),
n=v=>N(v)||X(v)?v:v==null?0:B(v)?+v:(m=/^\s*([-+]?[\d.]+)\s*(%?)\s*$/.exec(v))?m[2]?m[1]/100:+m[1]:VE,
t=v=>Z(v)?v:v==null?'':B(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
b=v=>B(v)||X(v)?v:N(v)?v!=0:v==null?!1:(v=v.toUpperCase())=='TRUE'||(v=='FALSE'?!1:VE),
k=v=>N(v)?0:Z(v)?1:2,
d=(a,c,x,y)=>{if(a==null)a=c==null?0:[0,'',!1][k(c)];if(c==null)c=[0,'',!1][k(a)];x=k(a);y=k(c)
if(x==1)a=a.toLowerCase(),c=c.toLowerCase();return x-y||(a<c?-1:+(a>c))},
y=(a,c)=>a!=null&&c!=null&&!X(a)&&!X(c)&&k(a)==k(c),
G=x=>x[0]=='g'?x.slice(1):x[0]=='r'&&[x[1],x[2],x[1],x[2]],
K=(q,h=V,o=[])=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(h(c,r));return o},
g=(a,f,o=[],q)=>{for(let x of a)if(q=G(x)){for(x of K(q)){if(X(x))return x;N(x)&&o.push(x)}}else{if(X(x=n(J(x))))return x;o.push(x)}return f(o)},
U=x=>x.reduce((a,b)=>a+b,0),
l=(v,a,s,f=-1,i=0,o)=>{for(;i<a.length;i++)if(y(a[i],v)){o=d(a[i],v);if(!s){if(!o)return i}else if(o<=0)f=i;else break}return f},
Y=(a,i)=>+new Date((J(a[0])-25569)*864e5).toISOString().split(/-|T/)[i],
Q={SUM:a=>g(a,U),AVERAGE:a=>g(a,x=>U(x)/x.length),MIN:a=>g(a,x=>Math.min(...x)),MAX:a=>g(a,x=>Math.max(...x)),
COUNT:(a,c=0,q,v)=>{for(v of a)if(q=G(v))for(v of K(q))c+=N(v);else v=J(v),c+=N(v)||B(v)||Z(v)&&!X(n(v));return c},
IF:(a,c)=>X(c=b(J(a[0])))?c:J(a[c?1:2]),
VLOOKUP:(a,q=G(a[1]),c=J(a[2]),i=l(J(a[0]),K([q[0],q[1],q[0],q[3]]),a[3]?+J(a[3]):1))=>c>q[2]-q[0]+1?E('REF!'):i<0?E('N/A'):V(q[0]+c-1,q[1]+i),
INDEX:(a,q=G(a[0]),r=J(a[1]),c=a[2]?J(a[2]):1)=>X(r)?r:r<1?VE:r>q[3]-q[1]+1||c>q[2]-q[0]+1?E('REF!'):V(q[0]+c-1,q[1]+r-1),
MATCH:(a,i=l(J(a[0]),K(G(a[1])),a[2]?0:1))=>i<0?E('N/A'):i+1,
CONCAT:(a,s='',q,v)=>{for(v of a)for(v of(q=G(v))?K(q):[J(v)]){if(X(v=t(v)))return v;s+=v}return s},
LEFT:(a,s=t(J(a[0])))=>X(s)?s:s.slice(0,J(a[1])),
RIGHT:(a,s=t(J(a[0])))=>X(s)?s:s.slice(-(a[1]?J(a[1]):1)),
LEN:(a,s=t(J(a[0])))=>X(s)?s:s.length,
DATE:(a,[y,m,d]=a.map(J),s=Date.UTC(y,m-1,d)/864e5+25569)=>s<61?E('NUM!'):s,
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)},
J=x=>{let[z,p,a,c]=x,o
if(z=='l')return p;if(z=='r')return V(p,a)
if(z=='u')return X(o=n(J(p)))?o:-o
if(z=='p')return X(o=n(J(p)))?o:o/100
if(z=='f')return Q[p]?Q[p](a):E('NAME?')
a=J(a);c=J(c)
if(p=='&')return X(o=t(a))?o:X(x=t(c))?x:o+x
if(L[0].includes(p))return X(a)?a:X(c)?c:(o=d(a,c),p=='='?!o:p=='<>'?!!o:p=='<'?o<0:p=='>'?o>0:p=='<='?o<1:o>-1)
if(X(a=n(a)))return a;if(X(c=n(c)))return c
return p=='+'?a+c:p=='-'?a-c:p=='*'?a*c:p=='/'?c?a/c:E('DIV/0!'):a||c?isNaN(o=a**c)?E('NUM!'):o:E('NUM!')},
f=v=>X(v)?v:B(v)?v?'TRUE':'FALSE':Z(v)?JSON.stringify(v):''+v
for(let l of s.split('\n'))if(l){let[f,v]=l.split('\t'),[c,r]=C(f),z={f,c,r}
v[0]=='='?(z.a=P(v.slice(1)),F.push(z)):z.v=v[0]=="'"?v.slice(1):v=='TRUE'||(v=='FALSE'?!1:isNaN(v)?v:+v);S[r*32+c]=z}
for(let f of F)f.d=w(f.a,[])
for(let f of F){let s=new Set,q=[...f.d],g;while(g=q.pop())g==f?(f.z=1,q=[]):s.has(g)||s.add(g)&&q.push(...g.d)}
return F.map(z=>z.f+'\t'+f(V(z.c,z.r))+'\n').join('')}
for(let i of D(I))M(O+'/'+i,{recursive:!0}),W(O+'/'+i+'/values.txt',H(R(I+'/'+i+'/workbook.txt')+''))
