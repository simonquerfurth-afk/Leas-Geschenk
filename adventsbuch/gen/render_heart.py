import json,sys
d=json.load(open("heart.json"))
svg=d["svg"]
html=f"""<!doctype html><html><body style="margin:0;background:#f3e8cf">
<div style="display:flex;gap:20px;padding:20px;align-items:center">
<svg viewBox="0 0 200 204" width="760" height="775">{svg.replace("{C}","#7a2230")}</svg>
<div style="display:flex;flex-direction:column;gap:20px">
<svg viewBox="0 0 200 204" width="160" height="163">{svg.replace("{C}","#7a2230")}</svg>
<svg viewBox="0 0 200 204" width="90" height="92">{svg.replace("{C}","#7a2230")}</svg>
<svg viewBox="0 0 200 204" width="48" height="49">{svg.replace("{C}","#7a2230")}</svg>
</div></div></body></html>"""
open(sys.argv[1],"w").write(html)
