F=require('fs');
T=Math.trunc;
E=c=>{throw{e:c}};V=()=>E('#VALUE!');NA=()=>E('#N/A');NM=()=>E('#NUM!');iG=Array.isArray;ty=v=>typeof v;
un=v=>iG(v)&&v.length<2?un(cell(v[0])):v;
num=v=>{v=un(v);return iG(v)?V():ty(v)!='string'?+v:/^[+-]?[\d.]+%?$/.test(v=v.trim())?parseFloat(v)/(v.endsWith('%')?100:1):V()};
txt=v=>{v=un(v);if(iG(v))V();return v==null?'':ty(v)=='number'?String(+v.toPrecision(15)):ty(v)=='boolean'?(v+'').toUpperCase():v};
bol=v=>{v=un(v);if(iG(v))V();return ty(v)!='string'?!!v:/^true$/i.test(v)||!/^false$/i.test(v)&&V()};
cmp=(a,b)=>{let r=v=>'nsb'.indexOf(ty(v)[0]);a??=[0,'',false][r(b)];b??=[0,'',false][r(a)];return r(a)-r(b)||(ty(a)=='string'?(a=a.toLowerCase(),b=b.toLowerCase()):0,(a>b)-(a<b))};
cell=r=>{let c=C[r];if(!c)return null;if(!c.f)return c.v;if(c.d)return c.e?E(c.v):c.v;if(c.u)E('#CIRC!');c.u=1;try{c.v=eval(c.f)}catch(e){c.d=c.e=1;c.v=e.e||'#VALUE!';throw e}c.d=1;return c.v};
R=(a,b=a)=>{let g=[],x=a.charCodeAt(),y=b.charCodeAt(),r=+a.slice(1),s=+b.slice(1);for(let j=r;j<=s;j++)for(let i=x;i<=y;i++)g.push(String.fromCharCode(i)+j);g.w=y-x+1;g.h=s-r+1;return g};
look=(vs,t,z)=>vs.reduce((q,v,i)=>v==null||ty(v)!=ty(t)?q:!z?!cmp(v,t)&&q<0?i:q:z>0?cmp(v,t)<=0?i:q:cmp(v,t)>=0?i:q,-1);
O=(o,l,r)=>{l=un(l);if(o=='&')return txt(l)+txt(r);if('=<>'.includes(o[0])){r=un(r);if(iG(l)||iG(r))V();let d=cmp(l,r);return o=='='?!d:o=='<>'?!!d:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}l=num(l);r=num(r);let z=o=='+'?l+r:o=='-'?l-r:o=='*'?l*r:o=='/'?r?l/r:E('#DIV/0!'):!l&&!r?NM():!l&&r<0?E('#DIV/0!'):l**r;return isFinite(z)?z:NM()};
Fn=(k,...A)=>{
if(k<27){let vs=[],c=0,s='';for(let q of A)for(let v of iG(q)?q.map(r=>{try{return un(cell(r))}catch(e){if(k>15&&k<21)return null;throw e}}):[q]){
if(k<16){if(iG(q)){if(iG(v))V();if(ty(v)=='number')vs.push(v)}else vs.push(num(v))}
else if(k<21){if(iG(q))c+=ty(v)=='number';else if(v=un(v),v!=null)try{num(v);c++}catch{}}
else s+=txt(v)}
if(k>15)return k<21?c:s;let z=vs.reduce((x,y)=>x+y,0);return!isFinite(z)?NM():!k?z:k<10?vs.length?z/vs.length:E('#DIV/0!'):vs.length?Math[k<13?'min':'max'](...vs):0}
if(k<39){let s=txt(A[0]);if(k>35)return s.length;let m=T(A.length<2?1:num(A[1]));return m<0?V():k<31?s.slice(0,m):m?s.slice(-m):''}
if(k<55){let d=A.map(num);
if(k<43){d=d.map(T);if(d[0]<1900||d[0]>9999)NM();let z=Date.UTC(d[0],d[1]-1,d[2])/864e5+25569;return z<61||z>2958465?NM():z}
let v=Math.floor(d[0]);if(v<61||v>2958465)NM();d=new Date((v-25569)*864e5);return k<47?d.getUTCFullYear():k<52?d.getUTCMonth()+1:d.getUTCDate()}
if(k<60){let g=A[0],r=T(num(A[1])),c=A.length>2?T(num(A[2])):1;return r<1||c<1?V():r>g.h||c>g.w?E('#REF!'):cell(g[r*g.w+c-g.w-1])}
let v=un(A[0]);if(iG(v))V();if(v==null)NA();let g=A[1],vals=g.map(r=>{try{return un(cell(r))}catch{return null}});
if(k<65){let i=look(vals,v,Math.sign(T(A.length>2?num(A[2]):1)));return i<0?NA():i+1}
let col=T(num(A[2])),ap=A.length>3?bol(A[3]):1;if(col<1)V();if(col>g.w)E('#REF!');
let i=look(vals.filter((_,j)=>j%g.w==0),v,ap?1:0);return i<0?NA():cell(g[i*g.w+col-1])};
P=s=>{let i=0;
let B=(p=1)=>{let a=Uu();while(1){let m=s.slice(i).match(/^(<=|>=|<>|[=<>+\-*/^&])/);if(!m)return a;let o=m[0],q=o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:1;if(q<p)return a;i+=o.length;a=`O('${o}',${a},${B(q+1)})`}};
let Uu=()=>{let c=s[i];if(c=='-'||c=='+'){i++;return c=='-'?`(-num(${Uu()})||0)`:`num(${Uu()})`}let a=pri();while(s[i]=='%'){i++;a=`(num(${a})/100)`}return a};
let ref=()=>{let m=s.slice(i).match(/^\$?([A-Z])\$?(\d+)/);if(!m)return 0;i+=m[0].length;return m[1]+m[2]};
let pri=()=>{let c=s[i],m;
if(c=='('){i++;let a=B();i++;return`(${a})`}
if(m=s.slice(i).match(/^"[^"]*"|^[\d.]+/)){i+=m[0].length;return m[0]}
m=s.slice(i).match(/^[A-Z]+/);
if(m&&s[i+m[0].length]=='('){let q='SUMAVERAGEMINMAXCOUNTCONCATLEFTRIGHTLENDATEYEARMONTHDAYINDEXMATCHVLOOKUPIF'.indexOf(m[0]);i+=m[0].length+1;let a=[];if(s[i]!=')')do a.push(B());while(s[i]==','&&i++);i++;
return q<0?"E('#NAME?')":q>71?`(bol(${a[0]})?${a[1]}:${a[2]||'false'})`:`Fn(${q},${a})`}
let r=ref();if(r)return s[i]==':'?(i++,`R('${r}','${ref()}')`):`R('${r}')`;
if(m){i+=m[0].length;return m[0]=='TRUE'?'true':m[0]=='FALSE'?'false':"E('#NAME?')"}
i++;return"E('#NAME?')"};
return B()};
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:Ou='/output'}=process.env;
for(let id of F.readdirSync(I)){C={};let forms=[];
for(let line of F.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;let[r,s]=line.split('\t');
if(s[0]=='='){C[r]={f:P(s.slice(1))};forms.push(r)}else C[r]={v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s}}
F.mkdirSync(Ou+'/'+id,{recursive:true});F.writeFileSync(Ou+'/'+id+'/values.txt',forms.map(r=>{let v;try{v=un(cell(r));if(iG(v))V()}catch(e){v=e}return r+'\t'+(v&&v.e?v.e:v==null?0:ty(v)=='boolean'?(v+'').toUpperCase():ty(v)=='string'?JSON.stringify(v):v)+'\n'}).join(''))}
