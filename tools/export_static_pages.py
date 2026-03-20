from __future__ import annotations

import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def export_overseas() -> None:
    src = ROOT / "wwwroot" / "overseas-study.html"
    out = ROOT / "overseas-study.html"
    if not src.exists():
        raise FileNotFoundError(src)

    html = src.read_text(encoding="utf-8")

    # Rewrite absolute site-root paths to local relative paths so file:// works.
    html = html.replace('href="/css/', 'href="./wwwroot/css/')
    html = html.replace('src="/js/', 'src="./wwwroot/js/')
    html = html.replace('src="/assets/', 'src="./wwwroot/assets/')
    html = html.replace('url("/assets/', 'url("./wwwroot/assets/')
    html = html.replace('url(/assets/', 'url(./wwwroot/assets/')

    # If any CSS uses background images with /assets, catch remaining occurrences.
    html = re.sub(r'"/assets/', r'"./wwwroot/assets/', html)

    out.write_text(html, encoding="utf-8")


def export_home_index() -> None:
    src = ROOT / "Views" / "Home" / "Index.cshtml"
    out = ROOT / "Index.html"
    if not src.exists():
        raise FileNotFoundError(src)

    text = src.read_text(encoding="utf-8")

    # Remove the initial Razor block at the top: @{ ... }
    text = re.sub(r"@\{\s*Layout\s*=\s*null[\s\S]*?\}\s*\n", "", text, count=1)

    # Convert @Url.Content("~/...") to local relative paths.
    # - ~/root-assets/... => ./assets/...
    # - ~/assets/... or ~/css/... or ~/js/... => ./wwwroot/...
    def repl_url_content(match: re.Match[str]) -> str:
        inner = match.group(1).replace("\\", "/")
        if inner.startswith("root-assets/"):
            return "./" + inner.replace("root-assets/", "assets/", 1)
        return "./wwwroot/" + inner

    text = re.sub(r'@Url\.Content\("~\/([^"]+)"\)', repl_url_content, text)

    # Convert remaining ~/... paths to local relative paths.
    text = text.replace("~/root-assets/", "./assets/")
    text = text.replace("~/assets/", "./wwwroot/assets/")
    text = text.replace("~/css/", "./wwwroot/css/")
    text = text.replace("~/js/", "./wwwroot/js/")

    # Fallback: any remaining ~/<anything> => ./wwwroot/<anything>
    text = re.sub(r'~\/', './wwwroot/', text)

    # Hero CTA currently links to /overseas-study.html; make it local.
    text = text.replace('href="/overseas-study.html"', 'href="./overseas-study.html"')

    out.write_text(text, encoding="utf-8")


def main() -> None:
    export_home_index()
    export_overseas()
    print("Exported: Index.html, overseas-study.html")


if __name__ == "__main__":
    main()

