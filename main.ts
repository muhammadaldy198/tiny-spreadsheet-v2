// evaluator ini kutulis ulang dari nol supaya transkripnya bersih
({mkdirSync:Q,readdirSync:R,readFileSync:L,writeFileSync:Z}=require('fs'));J=require('path').join;M=Math;S=String;Y=JSON.stringify;
I=process.env.MAKEFUN_INPUT_DIR||'/input';O=process.env.MAKEFUN_OUTPUT_DIR||'/output';VE='\x01#VALUE!';NA='\x01#N/A';NM='\x01#NUM!';DV='\x01#DIV/0!';NE='\x01#NAME?';
th=v=>{throw v};e=v=>v?.[0]=='\x01';r=Array.isArray;t=v=>(typeof v)[0];u=v=>v&&(t(v)=='o'||t(v)=='f')&&'v'in v?u(v.v):v;X=v=>e(v)?th(v):r(v)?th(VE):v;
N=v=>e(v)?th(v):r(v)?th(VE):t(v)=='n'?v:t(v)=='b'?+v:v==null?0:(v=v.trim(),v.endsWith('%')?N(v.slice(0,-1))/100:v==''||isNaN(v=+v)?th(VE):v);
T=v=>t(v)=='s'?v:v==null?'':t(v)=='b'?v?'TRUE':'FALSE':S(+v.toPrecision(15));
B=v=>(X(v),t(v)=='b'?v:t(v)=='n'?!!v:v==null?0:(v=v.toUpperCase())=='TRUE'||v=='FALSE'?v=='TRUE':th(VE));
cp=(a,b,x,y)=>(a==null&&b!=null&&(a=[0,'',0]['nsb'.indexOf(t(b))]),b==null&&a!=null&&(b=[0,'',0]['nsb'.indexOf(t(a))]),a==null&&b==null?0:(x='nsb'.indexOf(t(a)),y='nsb'.indexOf(t(b)),x-y||(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)));
mk=(o,l,r)=>{let f=(p,q)=>mk(p,f,q);f.o=o;f.l=l;f.r=r;return f};W=(v,c)=>{v=u(v);let f=(o,r)=>mk(o,f,r);f.v=v;f.c=c;return f};
rg=(a,b,l,y,x)=>{l=[];for(y=M.min(+a.slice(1),+b.slice(1));y<=M.max(+a.slice(1),+b.slice(1));y++)for(x=M.min(a.charCodeAt(),b.charCodeAt());x<=M.max(a.charCodeAt(),b.charCodeAt());x++)l.push(S.fromCharCode(x)+y);return[l,M.abs(b.charCodeAt()-a.charCodeAt())+1,M.abs(+b.slice(1)-a.slice(1))+1]};
C=a=>W(cv(a),a);G=(a,b)=>W(rg(a,b));
F=(n,...a)=>{let f=(o,r)=>mk(o,f,r);f.f=n;f.a=a;return f};pr=o=>o=='%'?7:o[0]=='u'?6:o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:1;P=n=>(n.p=1,n);
rs=n=>{if(n.f)return W(ca(n.f,n.a));if(!n.o)return n;let s=[],i=0;while(n.o){s.push(n.l,n.o);n=n.r;if(n.p)break}s.push(n);let g=m=>{let l=rs(s[i++]);while(i<s.length&&pr(s[i])>=m){let o=s[i++];l=W(bn(o,l,g(pr(o)+1)))}return l};return g(1)};
vl=n=>u(rs(n));rc=a=>a?.c?[a.c]:r(a?.v)?a.v[0]:0;ia=a=>M.trunc(N(vl(a)));qq=v=>{try{return N(v)}catch{return VE}};
bn=(o,a,b,l,r,c)=>{if(o[0]=='u'){r=vl(b);X(r);if(o=='u+')return r;r=N(r);return isFinite(r)?-r||0:th(NM)}l=vl(a);X(l);if(o=='%'){l=N(l);return isFinite(l)?l/100:th(NM)}if(o=='&'){r=vl(b);X(r);return T(l)+T(r)}if(!'+-*/^'.includes(o)){r=vl(b);X(r);c=cp(l,r);return eval(c+(o=='='?'==':o=='<>'?'!=':o)+'0')}l=N(l);r=vl(b);X(r);r=N(r);if(o=='/'&&!r||o=='^'&&!l&&r<0)th(DV);if(o=='^'&&!l&&!r)th(NM);c=eval('('+l+')'+(o=='^'?'**':o)+'('+r+')');return isFinite(c)?c:th(NM)};
lk=(v,s,k,b,j,x,c)=>{b=-1;for(j=0;j<s.length;j++){x=s[j];if(x==null||e(x)||t(x)!=t(v))continue;c=cp(x,v);if(!k){if(!c)return j}else if(k>0){if(c>0)break;b=j}else{if(c<0)break;b=j}}return b};
ca=(n,a)=>{let v,x,c,p,q,d,s,w,z,u2,y,m,h,k,i;
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(n)){v=[];x='';c=0;p=n=='CONCAT';q=n=='COUNT';
for(d of a){s=rc(d);if(s)w=s.map(cv);else if(q){try{w=[vl(d)]}catch{w=[]}}else w=[vl(d)];
for(z of w){if(p){X(z);x+=T(z)}else if(q)c+=s?t(z)=='n':t(z)=='n'||t(z)=='b'||t(z)=='s'&&!e(qq(z));else{if(e(z))th(z);if(s){if(t(z)=='n')v.push(z)}else v.push(N(z))}}}
if(p)return x;if(q)return c;u2=v.reduce((p,q)=>p+q,0);return n=='SUM'?isFinite(u2)?u2:th(NM):n=='AVERAGE'?v.length?u2/v.length:th(DV):v.length?v.reduce((p,q)=>n=='MIN'?M.min(p,q):M.max(p,q)):0}
if(n=='IF')return B(vl(a[0]))?vl(a[1]):a[2]?vl(a[2]):false;
if(n=='LEN'||n=='LEFT'||n=='RIGHT'){z=vl(a[0]);X(z);x=T(z);if(n=='LEN')return x.length;c=a[1]?ia(a[1]):1;if(c<0)th(VE);return n=='LEFT'?x.slice(0,c):c?x.slice(-c):''}
if(n=='DATE'){y=ia(a[0]);m=ia(a[1]);d=ia(a[2]);if(y<1900||y>9999)th(NM);s=(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5;return s>=61&&s<=2958465?s:th(NM)}
if(/^(YEAR|MONTH|DAY)$/.test(n)){z=M.floor(N(vl(a[0])));if(z<61||z>2958465)th(NM);d=new Date((z-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
if(n=='VLOOKUP'||n=='MATCH'){z=vl(a[0]);X(z);if(z==null)th(NA);s=rc(a[1]);if(!s)th(VE);w=r(a[1]?.v)?a[1].v[1]:1;h=r(a[1]?.v)?a[1].v[2]:1;
if(n=='MATCH'){k=a[2]?ia(a[2]):1;if(h>1&&w>1)th(NA);i=lk(z,s.map(cv),M.sign(k));return i<0?th(NA):i+1}
c=ia(a[2]);p=a[3]?B(vl(a[3])):1;if(c<1)th(VE);if(c>w)th('\x01#REF!');i=lk(z,s.filter((_,j)=>j%w==0).map(cv),p?1:0);return i<0?th(NA):cv(s[i*w+c-1])}
if(n=='INDEX'){s=rc(a[0]);if(!s)th(VE);w=r(a[0]?.v)?a[0].v[1]:1;h=r(a[0]?.v)?a[0].v[2]:1;x=ia(a[1]);
if(a[2]){y=x;c=ia(a[2])}else if(h==1&&w>1){y=1;c=x}else{y=x;c=1}
if(y<1||c<1)th(VE);if(y>h||c>w)th('\x01#REF!');return cv(s[(y-1)*w+c-1])}
th(NE)};
tr=(f,o,p,k,j,n,s,q)=>{o='';p='';s=[0];q=0;rf=[];k=f.match(/"([^"]|"")*"|\$?[A-Za-z]\$?\d+(?::\$?[A-Za-z]\$?\d+)?|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+|[A-Za-z]+|<>|<=|>=|[-+*/^%&=<>(),:]/g)||[];
for(j=0;j<k.length;j++){z=k[j];
if(z[0]=='"'){o+=`W(${Y(z.slice(1,-1).replace(/""/g,'"'))})`;p='v'}
else if(/^\$?[A-Za-z]\$?\d/.test(z)){d=z.replace(/\$/g,'').toUpperCase().split(':');if(d[1])rf.push(...rg(d[0],d[1])[0]);else rf.push(d[0]);o+=d[1]?`G("${d[0]}","${d[1]}")`:`C("${d[0]}")`;p='v'}
else if(/^[\d.]/.test(z)){o+=`W(${z})`;p='v'}
else if(/^[A-Za-z]+$/.test(z)){n=z.toUpperCase();if(k[j+1]=='('){o+=`F("${n}",`;q=1;p='('}else{o+=n=='TRUE'||n=='FALSE'?`W(${n=='TRUE'})`:`W('${NE}')`;p='v'}}
else if(z=='('){if(q)q=0;else o+='P(';s.push(0);p='('}
else if(z==')'){o+=')'.repeat(s.pop()+1);p='v'}
else if(z==','){o+=')'.repeat(s[s.length-1])+',';s[s.length-1]=0;p=','}
else if(z=='%'){o+="('%',W(0))";p='v'}
else if((z=='+'||z=='-')&&p!='v'){o+=`W(0)('u${z}',`;s[s.length-1]++;p='o'}
else{o+=`('${z}',`;s[s.length-1]++;p='o'}}
return o+')'.repeat(s[0])};
cv=(a,w,v)=>{if(ci[a])return'\x01#CIRC!';if(a in me)return me[a];w=cl[a];
if(w===undefined)v=null;else if(w[0]=='='){try{v=u(rs(eval(as[a])));if(r(v))v=VE}catch(err){if(!e(err))throw err;v=err}}
else if(w[0]=="'")v=w.slice(1);else if(w=='TRUE'||w=='FALSE')v=w=='TRUE';else v=/^-?\d+(\.\d+)?$/.test(w)?+w:w;
return me[a]=v};
for(id of R(I).sort()){cl={};me={};ci={};as={};gr={};od=[];
for(l of L(J(I,id,'workbook.txt'),'utf8').split('\n')){if(!l)continue;j=l.indexOf('\t');a=l.slice(0,j);cl[a]=l.slice(j+1);if(l[j+1]=='=')od.push(a)}
for(a of od){as[a]=tr(cl[a].slice(1));gr[a]=rf}
for(a of od){sn={};st=[...gr[a]];while(st.length){q=st.pop();if(q==a){ci[a]=1;break}if(sn[q])continue;sn[q]=1;st.push(...(gr[q]||[]))}}
fm=v=>e(v)?v.slice(1):v==null?'0':t(v)=='b'?v?'TRUE':'FALSE':t(v)=='n'?S(v||0):Y(v);
Q(J(O,id),{recursive:true});Z(J(O,id,'values.txt'),od.map(a=>a+'\t'+fm(cv(a))+'\n').join(''))}
