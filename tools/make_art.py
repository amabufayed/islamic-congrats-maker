"""يولّد public/art من العبارات الثابتة في templates.js بخط ثمانية المثبّت محلياً.
شغّله بعد تغيير أي عبارة: python -X utf8 tools/make_art.py
ملفات الخط لا تُنسخ إلى المشروع (الترخيص يمنع رفعها)."""
import base64,json,os,re,subprocess,html,sys,tempfile,pathlib
S=tempfile.mkdtemp()
PUBLIC=pathlib.Path(__file__).resolve().parent.parent/'public'
fonts=(pathlib.Path.home()/'.claude/fonts/thmanyah').as_uri()+'/'
src=open(PUBLIC/'templates.js',encoding='utf-8').read()
ar=src[src.index('ar: {'):src.index('en: {')]
phrases=[]
for ev in ('ramadan','eidFitr','eidAdha'):
    d=dict(re.findall(r"(\w+): '([^']*)'",re.search(ev+r": \{(.*?)\}",ar).group(1)))
    phrases+=[(d['a'],'serif'),(d['b'],'serif'),(d['a']+' '+d['b'],'serif'),(d['a'],'sans'),(d['b'],'sans'),(d['a']+' '+d['b'],'sans'),(d['kicker'],'text'),(d['sub'],'text')]
phrases.append((re.search(r"from: '([^']*)'",ar).group(1),'text'))
phrases=list(dict.fromkeys(phrases))
faces={'serif':('thmanyahserifdisplay-Black',300),'sans':('thmanyahsans-Black',300),'text':('thmanyahsans-Medium',110)}
css=''.join(f"@font-face{{font-family:t_{k};src:url('{fonts}{f}.otf')}}" for k,(f,_) in faces.items())
page=f'''<meta charset="utf-8"><style>{css}</style><pre id="out"></pre><script>
const P={json.dumps([[t,k,faces[k][1]] for t,k in phrases],ensure_ascii=False)};
(async()=>{{const out=[];
for(const [t,k,size] of P){{
 const loaded=await document.fonts.load(size+'px t_'+k,t); if(!loaded.length) throw new Error('font '+k);
 const c=document.createElement('canvas'),g=c.getContext('2d');
 const set=()=>{{g.font=size+'px t_'+k;g.direction='rtl';g.textAlign='center';g.fillStyle='#fff';}};
 set(); const m=g.measureText(t), pad=12;
 const l=Math.ceil(m.actualBoundingBoxLeft)+pad, r=Math.ceil(m.actualBoundingBoxRight)+pad, a=Math.ceil(m.actualBoundingBoxAscent)+pad, d=Math.ceil(m.actualBoundingBoxDescent)+pad;
 const half=Math.max(l,r); c.width=half*2; c.height=a+d; set(); g.fillText(t,half,a);
 out.push({{t,k,size,base:a,w:c.width,h:c.height,png:c.toDataURL().split(',')[1]}});
}}
document.getElementById('out').textContent=JSON.stringify(out);
}})().catch(e=>document.getElementById('out').textContent='ERR '+e);
</script>'''
open(S+'/art.html','w',encoding='utf-8').write(page)
edge=r'C:\Program Files\Google\Chrome\Application\chrome.exe'
dom=subprocess.run([edge,'--headless=new','--disable-gpu','--no-first-run','--allow-file-access-from-files',f'--user-data-dir={S}/edgeprofile','--virtual-time-budget=20000','--dump-dom',pathlib.Path(S,'art.html').as_uri()],capture_output=True,timeout=90).stdout.decode('utf-8')
body=html.unescape(re.search(r'<pre id="out">(.*?)</pre>',dom,re.S).group(1))
if not body.startswith('['): sys.exit('render failed: '+body[:300])
os.makedirs(PUBLIC/'art',exist_ok=True)
meta={}
for i,o in enumerate(json.loads(body)):
    name=f"ar_{i:02d}_{o['k']}.png"
    open(PUBLIC/'art'/name,'wb').write(base64.b64decode(o['png']))
    meta[f"{o['k']}|{o['t']}"]=[name,o['size'],o['base'],o['w'],o['h']]
open(PUBLIC/'art.js','w',encoding='utf-8',newline='\n').write('/* العبارات الثابتة مرسومة صوراً شفافة: [الملف، حجم الخط، خط الأساس، العرض، الارتفاع] */\nwindow.CARD_ART = '+json.dumps(meta,ensure_ascii=False,indent=1)+';\n')
print(len(meta))
