#!/usr/bin/env python3
"""Build zero-network single-file offline HTML bundle for Pinyin Signal."""
import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / 'dist' / 'pinyin-signal-offline.html'

MIME = {
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.woff2': 'font/woff2',
    '.ogg': 'audio/ogg',
    '.svg': 'image/svg+xml',
}


def to_data_uri(rel_path: str) -> str:
    p = (ROOT / rel_path).resolve()
    if not p.exists():
        raise FileNotFoundError(f'Missing asset: {rel_path}')
    mime = MIME.get(p.suffix.lower())
    if not mime:
        raise ValueError(f'Unsupported asset type: {rel_path}')
    b64 = base64.b64encode(p.read_bytes()).decode('ascii')
    return f'data:{mime};base64,{b64}'


def inline_css_urls(css_text: str, css_dir: Path) -> str:
    def repl(m):
        raw = m.group(1).strip().strip('"\'')
        if raw.startswith('data:') or raw.startswith('http'):
            return m.group(0)
        target = (css_dir / raw).resolve()
        if not target.exists():
            return m.group(0)
        rel = target.relative_to(ROOT).as_posix()
        return f'url("{to_data_uri(rel)}")'
    return re.sub(r'url\(([^)]+)\)', repl, css_text)


def inline_css_imports(css_path: Path) -> str:
    text = css_path.read_text(encoding='utf-8')
    def imp_repl(m):
        sub = (css_path.parent / m.group(1)).resolve()
        if sub.exists():
            return inline_css_imports(sub)
        return ''
    text = re.sub(r'@import\s+url\(["\']?([^"\')]+)["\']?\)\s*;', imp_repl, text)
    text = re.sub(r'@import\s+["\']([^"\']+)["\']\s*;', imp_repl, text)
    return inline_css_urls(text, css_path.parent)


def build(out_path: Path = OUT_PATH) -> Path:
    html = (ROOT / 'index.html').read_text(encoding='utf-8')

    asset_paths = [
        'assets/gen/keyart.webp',
        'assets/gen/backdrop.webp',
        'assets/gen/emblem.webp',
        'assets/gen/operator.webp',
        'icon.png',
    ]
    asset_map = {p: to_data_uri(p) for p in asset_paths}

    locales = {}
    for loc in ['en', 'zh-CN']:
        loc_file = ROOT / 'i18n' / f'{loc}.json'
        locales[loc] = json.loads(loc_file.read_text(encoding='utf-8'))

    icon_uri = asset_map['icon.png']
    html = html.replace('<link rel="manifest" href="manifest.webmanifest" />\n', '')
    html = html.replace('<link rel="apple-touch-icon" href="icon.png" />\n', '')
    html = html.replace('href="icon.png"', f'href="{icon_uri}"')

    def style_repl(m):
        href = m.group(1)
        css_file = (ROOT / href).resolve()
        css_inlined = inline_css_imports(css_file)
        return f'<style data-src="{href}">\n{css_inlined}\n</style>'
    html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"[^>]*/?>', style_repl, html)

    inlined = []
    boot_injected = False
    def script_repl(m):
        nonlocal boot_injected
        src = m.group(1)
        inlined.append(src)
        js = (ROOT / src).read_text(encoding='utf-8').replace('</script', r'<\/script')
        prefix = ''
        if not boot_injected:
            boot_injected = True
            am_json = json.dumps(asset_map).replace('<', '\u003c')
            loc_json = json.dumps(locales, ensure_ascii=False).replace('<', '\u003c')
            prefix = f'window.ASSET_MAP = {am_json};\nwindow.EMBEDDED_LOCALES = {loc_json};\n'
        return f'<script data-src="{src}">\n{prefix}{js}\n</script>'
    html = re.sub(r'<script\s+src="([^"]+)"></script>', script_repl, html)

    for rel, uri in asset_map.items():
        html = html.replace(f'src="{rel}"', f'src="{uri}"')

    required = ['ga-kernel.js', 'data-zh.js', 'data-th.js', 'audio.js', 'rules.js', 'i18n.js', 'main.js']
    missing = [s for s in required if s not in inlined]
    if missing:
        raise RuntimeError(f'Missing required scripts in offline bundle: {missing}')

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding='utf-8')
    print(f'Built {out_path} ({out_path.stat().st_size:,} bytes, {len(inlined)} scripts, {len(asset_map)} assets)')
    return out_path


if __name__ == '__main__':
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else OUT_PATH
    build(out)
