# Wrap an authored artifact page like the host does, swap Google Fonts for local files, mock the runtime.
import sys,re,pathlib
src,dst,owner=sys.argv[1],sys.argv[2],sys.argv[3] if len(sys.argv)>3 else "0"
W=pathlib.Path(__file__).resolve().parent
skel=(W/"orig"/"host-skeleton-head.html").read_text().rstrip("\n")
html=pathlib.Path(src).read_text()
html=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com/[^"]*">','<link rel="stylesheet" href="fonts/fonts.css">',html)
html=html.replace('<link rel="preconnect" href="https://fonts.googleapis.com">','')
mock=f"""<script>window.__OWNER={'true' if owner=='1' else 'false'};window.claude={{use:async n=>n==="user"?{{isOwner:async()=>window.__OWNER}}:null}};</script>"""
pathlib.Path(dst).write_text(skel+"\n"+mock+"\n"+html+"\n</body></html>")
