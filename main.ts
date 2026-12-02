// nilai sel dihitung saat dibaca
M=Math;({mkdirSync:Q,readdirSync:R,readFileSync:L,writeFileSync:Z}=require('fs'));({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:W='/output'}=process.env)
VE='#VALUE!';NA='#N/A';NM='#NUM!';DV='#DIV/0!';NE='#NAME?';RF='#REF!'
th=v=>{throw v}
e=v=>v?.[0]=='#'
t=v=>(typeof v)[0]
r=Array.isArray
vl=v=>r(v)?v[2]?th(VE):vl(v[0][0]):e(v)?th(v):v
av=a=>vl(ev(a))
n2=v=>t(v)=='n'?v:t(v)=='b'?+v:v==null?0:v.endsWith('%')?+v.slice(0,-1)/100:+v
N=v=>isNaN(v=n2(v))?th(VE):v
T=v=>t(v)=='s'?v:v==null?'':t(v)=='b'?v?'TRUE':'FALSE':''+(+v.toPrecision(15))
H=v=>t(v)=='s'?v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:th(VE):!!v
rk=v=>'nsb'.indexOf(t(v))
cp=(a,b)=>(a??=[0,'',false][rk(b)],b??=[0,'',false][rk(a)],x=rk(a),y=rk(b),x-y||(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b)))
ia=a=>M.trunc(N(av(a)))
ev=n=>!r(n)?n:n[0]=='C'?C(n[1],n[2]):O(n[0],n.slice(1))
O=(o,a,k,v,x,c,s,w,z,y,m,h,l,err)=>{k='SU3AV7MI3MA3CO5CO6IF2LE4RI5LE3DA4YE4MO5DA3VL7IN5MA5'.indexOf(o.slice(0,2)+o.length)/3
if(k>=0){
if(k<6){v=a.flatMap(d=>{try{s=ev(d)}catch(err){if(k!=4)throw err;return[]}g=r(s);return(g?s[0]:[s]).filter(z=>k==4?g?t(z)=='n':z!=null&&!isNaN(n2(z)):e(z)||k==5||!g||t(z)=='n').map(z=>k==4?1:e(z)?th(z):k==5?T(z):g?z:N(z))});z=k<4?v.reduce((p,q)=>p+q,0):0;return k==5?v.join(''):k==4?v.length:k==1?v.length?z/v.length:th(DV):k==0?z:v.length?k==2?M.min(...v):M.max(...v):0}
if(k==6)return H(av(a[0]))?av(a[1]):av(a[2])
if(k<10){x=T(av(a[0]));c=a.length>1?ia(a[1]):1;return k==9?x.length:c<0?th(VE):k==7?x.slice(0,c):c?x.slice(-c):''}
if(k==10){y=ia(a[0]);m=ia(a[1]);d=ia(a[2]);z=Date.UTC(y,m-1,d)/864e5+25569;return z>=61&&z<=2958465?z:th(NM)}
if(k<14){z=M.floor(N(av(a[0])));d=new Date((z-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k-11]]()+(k==12)}
s=ev(a[k==15?0:1]);if(!r(s))th(VE);w=s[1];h=s[0].length/w
if(k==15){x=ia(a[1]);if(a.length>2){y=x;c=ia(a[2])}else if(h==1&&w>1){y=1;c=x}else{y=x;c=1}return y<1||c<1?th(VE):y>h||c>w?th(RF):s[0][(y-1)*w+c-1]}
z=av(a[0]);if(z==null)th(NA)
if(k==16){m=a.length>2?M.sign(ia(a[2])):1;if(h>1&&w>1)th(NA)}else{c=ia(a[2]);m=a.length>3?H(av(a[3]))?1:0:1;if(c<1)th(VE);if(c>w)th(RF)}
i=-1;for(j=0;j<s[0].length;j+=k==16?1:w){x=s[0][j];if(e(x)||t(x)!=t(z))continue;x=cp(x,z);if(m*x>0)break;if(m?m*x<=0:!x)i=j;if(!m&&i>=0)break}return i<0?th(NA):k==16?i+1:s[0][i+c-1]}
if(o>'@'&&o<'[')return NE
l=av(a[0]);if(o=='u+')return l;if(o[0]=='u'||o=='%')return o=='%'?N(l)/100:-N(l)||0;if('+-*/^'.includes(o)){l=N(l);u=N(av(a[1]));if(o=='/'&&!u||o=='^'&&!l&&u<=0)th(o=='^'&&!u?NM:DV);l=o=='^'?M.pow(l,u):eval(l+o+'('+u+')');return isFinite(l)?l:th(NM)}u=av(a[1]);return o=='&'?T(l)+T(u):eval(cp(l,u)+(o=='='?'==':o=='<>'?'!=':o)+'0')}
P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
G=(m,l,o)=>{l=U();while(P[o=k[i]]>=m)i++,l=[o,l,G(P[o]+1)];return l}
U=(z,s)=>{z=k[i++];if(z=='+'||z=='-')return['u'+z,U()];if(z=='('){s=G(1);i++}else if(z[0]=='"')s=z.slice(1,-1);else if(k[i]=='('){i++;s=[z];if(k[i]==')')i++;else do s.push(G(1));while(k[i++]==',')}else if(/[A-Z]\$?\d/.test(z)){d=z.replace(/\$/g,'').split(':');s=['C',...d]}else s=+z==z?+z:z=='TRUE';while(k[i]=='%')s=['%',s],i++;return s}
C=(a,b,l=[],y,x)=>{if(!b)return[[cv(a)],1,0];for(y=+a.slice(1);y<=b.slice(1);y++)for(x=a.charCodeAt();x<=b.charCodeAt();x++)l.push(String.fromCharCode(x)+y);return[l.map(cv),b.charCodeAt()-a.charCodeAt()+1,1]}
cv=a=>{w=cl[a];if(a in me)return me[a];if(vi[a])th('#CIRC!');vi[a]=1;try{if(w===undefined)v=null;else if(w[0]=='='){k=w.slice(1).match(/"[^"]*"|[\d.]+|[\w$]+(:[\w$]+)?|<>|<=|>=|[^\w\s]/g)||[];i=0;v=av(G(1))}else v=w[0]=="'"?w.slice(1):w=='TRUE'||w=='FALSE'?w=='TRUE':+w==w?+w:w}catch(err){v=err}vi[a]=0;return me[a]=v}
for(id of R(I)){cl={};me={};vi={};od=[];for(l of L(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(l){[a,w]=l.split('\t');cl[a]=w;w[0]=='='&&od.push(a)}Q(W+'/'+id,{recursive:true});Z(W+'/'+id+'/values.txt',od.map(a=>a+'\t'+(e(v=cv(a))?v:v==null?0:t(v)=='s'?'"'+v+'"':t(v)=='b'?v?'TRUE':'FALSE':v||0)+'\n').join(''))}
