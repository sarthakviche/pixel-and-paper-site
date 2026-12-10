"""Builds the site from src/.

python build.py          index.html        preview, with the New website / New brand / Current tabs
                         public/index.html the real website, ready to deploy

Before launch, fill in the two settings below and run it again.
"""
import pathlib, re, shutil

FORM_ENDPOINT = ""   # where the contact form sends to, e.g. a Formspree address
SITE_URL = ""        # e.g. https://pixelandpaper.in  (used for link previews)

here = pathlib.Path(__file__).parent
read = lambda n: (here / "src" / n).read_text(encoding="utf-8")
page = read("index.html")
page = page.replace('<link rel="stylesheet" href="site.css">', "<style>\n" + read("site.css") + "</style>")
page = page.replace('<script src="site.js"></script>', "<script>\n" + read("site.js") + "</script>")
if (here / "media").exists():   # only in the preview folder
    (here / "index.html").write_text(page, encoding="utf-8")

TITLE = "Pixel & Paper | Reels for creators, films for startups"
ABOUT = "We find the story in your footage. Video editing for creators, and films made start to finish for startups."
meta = f"""<title>{TITLE.replace("&", "&amp;")}</title>
<meta name="description" content="{ABOUT}">
<meta name="theme-color" content="#050807">
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:title" content="{TITLE.replace("&", "&amp;")}">
<meta property="og:description" content="{ABOUT}">
<meta property="og:image" content="{SITE_URL}/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">"""
if not SITE_URL or not FORM_ENDPOINT:
    meta += '\n<meta name="robots" content="noindex">'   # hidden from Google until both settings are filled in
live = re.sub(r"<!--preview-->.*?<!--/preview-->\n*", "", page, flags=re.S)
live = re.sub(r"<title>.*?</title>", lambda m: meta, live, count=1, flags=re.S)
live = re.sub(r'<meta name="claude:search"[^>]*>\n', "", live)
live = live.replace('data-endpoint=""', f'data-endpoint="{FORM_ENDPOINT}"')
live = live.replace('id="f-name" required autocomplete="off"', 'id="f-name" required autocomplete="name"').replace('required autocomplete="off"', 'required autocomplete="email"')
out = here / "public"
out.mkdir(exist_ok=True)
(out / "index.html").write_text(live, encoding="utf-8")
if (here / "media").exists():
    shutil.copytree(here / "media", out / "media", dirs_exist_ok=True)
    (out / "img").mkdir(exist_ok=True)
for n in ("noise.png", "icon.svg", "share.jpg"):
    if (here / "img" / n).exists(): shutil.copy(here / "img" / n, out / "img" / n)
print("built", len(page), len(live))
