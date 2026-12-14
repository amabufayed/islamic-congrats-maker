"""يولّد public/thumbs: مصغرة جاهزة لكل تصميم (لغة × مناسبة × نوع) حتى يظهر المعرض فوراً.
شغّله بعد أي تغيير على التصاميم: python -X utf8 tools/make_thumbs.py"""
import base64, html, json, pathlib, re, subprocess, sys, tempfile

PUBLIC = pathlib.Path(__file__).resolve().parent.parent / 'public'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
S = pathlib.Path(tempfile.mkdtemp())

app = (PUBLIC / 'app.js').read_text(encoding='utf-8')
configs = app[app.index('const CONFIGS = {'):]
depth = 0
for i in range(configs.index('{'), len(configs)):
    depth += {'{': 1, '}': -1}.get(configs[i], 0)
    if depth == 0:
        configs = configs[:i + 1]
        break

page = f'''<meta charset="utf-8"><base href="{PUBLIC.as_uri()}/">
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;600;700;800&family=Amiri:wght@700&family=Reem+Kufi:wght@700&family=Playfair+Display:ital,wght@0,700;1,700&family=Cairo:wght@700&display=swap" rel="stylesheet">
<pre id="out"></pre><script src="art.js"></script><script src="templates.js"></script><script>
{configs};
onload = async () => {{
  const out = {{}}, full = document.createElement('canvas'), small = document.createElement('canvas');
  small.width = 216; small.height = 384;
  const s = small.getContext('2d');
  for (const lang of ['ar', 'en']) {{
    await CardTemplates.ready(lang);
    for (const event in CONFIGS[lang]) {{
      const list = [...CardTemplates.list(lang), ...CONFIGS[lang][event].backgrounds];
      for (let i = 0; i < list.length; i++) {{
        const bg = list[i];
        let background = null;
        if (bg.file) {{
          background = new Image();
          await new Promise((ok, bad) => {{ background.onload = ok; background.onerror = bad; background.src = (lang === 'en' ? 'en/' : '') + bg.file; }});
        }}
        for (const mode of ['photo', 'text']) {{
          CardTemplates.render(full, {{ bg, event, lang, mode, name: '', preview: true, background }});
          s.clearRect(0, 0, 216, 384);
          s.drawImage(full, 0, 0, 216, 384);
          out[`${{lang}}_${{event}}_${{i}}_${{mode}}`] = small.toDataURL('image/webp', 0.82).split(',')[1];
        }}
      }}
    }}
  }}
  document.getElementById('out').textContent = JSON.stringify(out);
}};
</script>'''
(S / 'thumbs.html').write_text(page, encoding='utf-8')
dom = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--allow-file-access-from-files',
                      f'--user-data-dir={S / "profile"}', '--virtual-time-budget=60000', '--dump-dom',
                      (S / 'thumbs.html').as_uri()], capture_output=True, timeout=150).stdout.decode('utf-8')
body = html.unescape(re.search(r'<pre id="out">(.*?)</pre>', dom, re.S).group(1))
if not body.startswith('{'):
    sys.exit('render failed (run again): ' + body[:200])
(PUBLIC / 'thumbs').mkdir(exist_ok=True)
for name, data in json.loads(body).items():
    (PUBLIC / 'thumbs' / f'{name}.webp').write_bytes(base64.b64decode(data))
print(len(json.loads(body)))
