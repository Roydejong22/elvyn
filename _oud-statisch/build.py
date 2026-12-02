# Voegt de gedeelde header/nav/footer, CSS en iconen in en schrijft de definitieve .html-bestanden.
# Iconen: @@i:naam@@ (lucide, 18px, stroke 1.5). Zie icons.json.
import pathlib, json, re
d = pathlib.Path(__file__).parent
icons = json.loads((d / "icons.json").read_text())
def icon(m):
    return ('<svg class="i" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" '
            'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
            + icons[m.group(1)] + '</svg>')
parts = {k: (d / f"_{k.lower()}.txt").read_text() for k in ("HEAD", "NAV", "FOOTER")}
parts["HEAD"] = parts["HEAD"].replace("@@CSS@@", (d / "styles.css").read_text())
for src in d.glob("*.src.html"):
    t = src.read_text()
    for k, v in parts.items():
        t = t.replace(f"@@{k}@@", v)
    t = re.sub(r"@@i:([a-z-]+)@@", icon, t)
    (d / src.name.replace(".src", "")).write_text(t)
    print("built", src.name.replace(".src", ""))
