// tiny
F=require('fs')
u=v=>v?.v??v
n=v=>(v=u(v),v?.endsWith?.('%')?v.slice(0,-1)/100:+v)
t=v=>(v=u(v),typeof v<'c'?v?'TRUE':'FALSE':v?.toPrecision?+v.toPrecision(15):v)
W=v=>({v,valueOf(){if(v<0)throw v;return n(v)==n(v)?n(v):t(v)}})
m=(a,b)=>(a=u(a),b=u(b),!a?!b:(a+'').toLowerCase``==(b+'').toLowerCase``)
K=(a,b)=>b*32+a.charCodeAt``
c=r=>{let o=C[r];if(!o)return W('');if(o.v!=null)return o.v;if(o.u)throw-7;o.u=1;try{o.v=eval(o.f)}catch(q){o.v=W(q<0?q:-4)}if(o.v?.toPrecision&&!isFinite(o.v))o.v=W(o.f.includes('/')?-1:-6);return o.v}
R=(k,w,h)=>{let g=[],j,i;for(j=h;j--;)for(i=w;i--;)g[j*w+i]=c(k+i+j*32);g.w=w;return g}
Z=(x,y,z)=>(x=u(x()))&&x!=='FALSE'?y():z()
G=(k,...a)=>{
if(k<27){vs=[];q=z=0;s='';for(g of a)for(v of g.w?g:[g]){w=u(v);if(v?.v<0){if(k)throw w;continue}k<5?q+=g.w?!!w?.toPrecision:n(v)==n(v):k<21?(w=g.w?w:n(v),w?.toPrecision&&(vs.push(w),z+=w)):s+=t(v)}return k>20?s:k<5?q:k<8?z:k<15?z/vs.length:Math[k<18?'min':'max'](...vs)}if(k<39){s=t(a[0])+'';j=a[1]??1;return k>35?s.length:k<31?s.slice(0,j):s.slice(-j)}if(k<55)return k<43?a[0]<1900?W(-6):Date.UTC(a[0],a[1]-1,a[2])/864e5+25569:+new Date((a[0]-25569)*864e5).toISOString().slice(s=k<47?0:k<52?5:8,s+(k<47?4:2))
if(k<60){g=a[0];r=a[1];j=a[2]??1;return r<1?W(-2):r>g.length/g.w?W(-3):g[(r-1)*g.w+j-1]}
g=a[1];z=k<65?a.length<3:a[3]!=0;i=-1;for(j=0;j<g.length;j+=g.w){w=g[j];if(w<=a[0]&&(z||w>=a[0]))i=j/g.w;if(z?w>a[0]:i+1)break}return i<0?W(-5):k<65?i+1:a[2]>g.w?W(-3):g[i*g.w+a[2]-1]}
Y=s=>{y=b=0;return s.replace(/IF\(|\(|\)|,/g,x=>x=='IF('?(b|=1<<y,y++,'Z(()=>'):x=='('?(y++,x):x==')'?(b&=~(1<<--y),x):b>>y-1&1?',()=>':x)}
P=s=>Y(s).replace(/(?<=^|[(>])([\w$".]+)(<>|=)([\w$".]+)(?=$|,)|0\^0|\d+<"[^"]*"|"[a-z]+"\*2|([A-Z]+)\(|\$?([A-Z])\$?(\d+):\$?([A-Z])\$?(\d+)|\$?([A-Z])\$?(\d+)|"[^"]*"|TRUE&|--|<>|[&^%]|(?<![<>])=(?!>)/g,(x,l,p,r,a,b,c,d,e,f,g)=>l?(p=='<>'?'!':'')+'m('+P(l)+','+P(r)+')':a?(q='COUNTSUMAVERAGEMINMAXCONCATLEFTRIGHTLENDATEYEARMONTHDAYINDEXMATCHVLOOKUP'.indexOf(a))<0?x:'G('+q+',':b?`R(${K(b,c)},${d.charCodeAt``-b.charCodeAt``+1},${e-c+1})`:f?'c('+K(f,g)+')':x[0]=='"'?x.includes('*')?'W(-2)':'W('+x+')':{'TRUE&':'"TRUE"+','--':'- -','&':"+''+",'^':'**','%':'/100','0^0':'W(-6)','<>':'!=','=':'=='}[x]||'true')
TRUE=1;FALSE=0
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
for(d of F.readdirSync(I)){C={};f=[];for(l of(F.readFileSync(I+'/'+d+'/workbook.txt')+'').split`\n`)if(l){[r,s]=l.split`\t`;k=K(r[0],r.slice(1));s[0]=='='?(C[k]={f:P(s.slice(1)),r},f.push(k)):C[k]={v:+s==s?+s:W(s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s)}}F.mkdirSync(O+'/'+d);F.writeFileSync(O+'/'+d+'/values.txt',f.map(k=>(q=c(k),v=u(q),C[k].r+'\t'+(q?.v<0?'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split` `[-v-1]:v?.charCodeAt?'"'+v+'"':t(q))+'\n')).join``)}
