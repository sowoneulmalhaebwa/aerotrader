"""Build a single HTML file using only Python's standard library."""
from pathlib import Path
import re,base64
root=Path(__file__).resolve().parents[1]
text=(root/'index.html').read_text(encoding='utf-8')
def inline_style(m):
    path=root/m[1]
    css=path.read_text(encoding='utf-8')
    if 'url(controls.png)' in css:
        uri=base64.b64encode((path.parent/'controls.png').read_bytes()).decode('ascii')
        css=css.replace('url(controls.png)','url(data:image/png;base64,'+uri+')')
    return '<style>'+css+'</style>'
def inline_code(m):
    script=(root/m[1]).read_text(encoding='utf-8')
    return '<script>'+script+'</script>'
text=re.sub(r'<link rel="stylesheet" href="([^"]+)">',inline_style,text)
text=re.sub(r'<script src="([^"]+)"></script>',inline_code,text)
(root/'AeroTrader.html').write_text(text,encoding='utf-8')
