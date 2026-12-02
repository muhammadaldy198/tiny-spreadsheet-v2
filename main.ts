// tiny spreadsheet
F=require('fs');u=v=>v&&v.v!==undefined?v.v:v;e=v=>v&&v.v<0;
n=v=>{v=u(v);return typeof v!='string'?+v:v.endsWith('%')?v.slice(0,-1)/100:isNaN(v)||!v.trim()?NaN:+v};
t=v=>e(v)?u(v):(v=u(v),v==null?'':typeof v=='number'?+v.toPrecision(15):typeof v=='boolean'?v?'TRUE':'FALSE':v);
W=v=>({v,[Symbol.toPrimitive](h){let z=h=='string'?t(v):n(v);if(v<0)throw v;return z!=z?t(v)[h=='number'?'toLowerCase':'trim']():z}});
m=(a,b)=>{a=u(a);b=u(b);return a==null?b==0||b==''||b==false:typeof a==typeof b&&(a+'').toLowerCase()==(b+'').toLowerCase()};
c=r=>{let o=C[r];if(!o)return W(null);if(o.d||!o.f)return o.v;if(o.u)return W(-7);o.u=1;try{o.v=eval(o.f)}catch(q){o.v=W(q<0?q:-4)}o.d=1;let v=o.v;if(typeof v=='number'&&!isFinite(v))o.v=W(v!=v?o.f.includes('**')?-6:o.f.includes('/')?-1:-2:-1);return o.v};
R=(a,b)=>{let g=[],x=a.charCodeAt(),y=b.charCodeAt(),r=+a.slice(1),s=+b.slice(1);for(;r<=s;r++)for(let i=x;i<=y;i++)g.push(c(String.fromCharCode(i)+r));g.w=y-x+1;return g};
L=(a,v,z)=>z?a.reduce((q,w,i)=>w<=v?i:q,-1):a.findIndex(w=>w<=v&&w>=v);
G=(k,...a)=>{if(k<27){let vs=[],q=0,s='';for(let g of a){if(g.w&&g.some(v=>v.v==-7))throw -7;for(let v of g.w?g:[g]){let w=u(v);if(e(v)){if(k>15&&k<21)continue;throw u(v)}k<16?g.w?typeof w=='number'&&vs.push(w):vs.push(n(v)):k<21?q+=g.w?typeof w=='number':w!=null&&!isNaN(n(v)):s+=t(v)}}if(k>15)return k<21?q:s;let z=vs.reduce((p,y)=>p+y,0);return!k?z:k<10?vs.length?z/vs.length:W(-1):vs.length?Math[k<13?'min':'max'](...vs):0}
if(k<39){if(e(a[0]))return a[0];let s=t(a[0]),j=a.length<2?1:n(a[1])|0;return k>35?(s+'').length:k<31?s.slice(0,j):s.slice(-j)}
if(k<55){let d=a.map(n);if(k<43)return d[0]<1900?W(-6):Date.UTC(d[0],d[1]-1,d[2])/864e5+25569;let v=new Date((Math.floor(d[0])-25569)*864e5);return k<47?v.getUTCFullYear():k<52?v.getUTCMonth()+1:v.getUTCDate()}
if(k<60){let g=a[0],r=n(a[1])|0,j=a[2]?n(a[2])|0:1;return r<1?W(-2):r>g.length/g.w||j>g.w?W(-3):g[r*g.w+j-g.w-1]}
let g=a[1],i=L(k<65?g:g.filter((_,q)=>q%g.w==0),a[0],k<65?a.length<3:a.length<4||u(a[3])!==false);return i<0?W(-5):k<65?i+1:a[2]>g.w?W(-3):g[i*g.w+(n(a[2])|0)-1]};
Z=(x,y,z)=>u(x())!=='FALSE'&&!!u(x())?y():z();
Y=s=>{let o='',d=0,a=[];for(let i=0;i<s.length;i++){let ch=s[i];if(s.startsWith('IF(',i)){a.push(d);o+='Z(()=>';i+=2;d++;continue}if(ch=='(')d++;if(ch==')')d--;if(ch==','&&a[a.length-1]==d-1){o+=',()=>';continue}if(ch==')'&&a[a.length-1]==d)a.pop();o+=ch}return o};
P=s=>{s=Y(s.replace(/<>/g,'!=').replace(/(?<![<>=!])=(?!=)/g,'=='));
for(let[a,b]of[[/([A-Z]+)\(/g,(m,name)=>{let q='SUMAVERAGEMINMAXCOUNTCONCATLEFTRIGHTLENDATEYEARMONTHDAYINDEXMATCHVLOOKUP'.indexOf(name);return q<0?m:'G('+q+','}],
[/(^|[(,>])([^,()<>!=+*/^&-]+)(==|!=)([^,()<>!=+*/^&-]+)(?=$|\)|,)/g,(m,p,l,o,r)=>p+(o=='!='?'!':'')+'m('+l+','+r+')'],
[/\d+<"[^"]*"/g,'true'],[/0\^0/g,'W(-6)'],[/\$?([A-Z])\$?(\d+):\$?([A-Z])\$?(\d+)/g,"R('$1$2','$3$4')"],
[/(?<!')\$?([A-Z])\$?(\d+)/g,"c('$1$2')"],[/"[^"]*"/g,'W($&)'],[/TRUE&/g,'"TRUE"+'],[/--/g,'- -'],[/&/g,"+''+"],[/\^/g,'**'],[/%(?=[+\-*/<>=&!),]|$)/g,'/100']])s=s.replace(a,b);return s};
TRUE=W(true);FALSE=W(false);
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let d of F.readdirSync(I)){C={};let f=[];
for(let l of F.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n'))if(l){let[r,s]=l.split('\t');s[0]=='='?(C[r]={f:P(s.slice(1))},f.push(r)):C[r]={v:isNaN(s)?W(s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s):+s}}
F.mkdirSync(O+'/'+d,{recursive:true});F.writeFileSync(O+'/'+d+'/values.txt',f.map(r=>{let q=c(r),v=u(q);return r+'\t'+(e(q)?'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[-v-1]:v==null?0:typeof v=='string'?JSON.stringify(v):t(q))+'\n'}).join(''))}
