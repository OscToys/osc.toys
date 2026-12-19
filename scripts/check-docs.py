"""Check the built site without requesting downloads or other external URLs."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

dist = Path('dist')
issues = set()

# Starlight can generate an English fallback at a missing Japanese URL.
docs = Path('src/content/docs')
english = {file.stem for file in docs.glob('*.md*')}
japanese = {file.stem for file in (docs / 'ja').glob('*.md*')}
for slug in english ^ japanese:
    issues.add(f'Missing translation for {slug}')


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.links = set()
        self.ids = set()
        self.headings = set()
        self.images = set()
        self.feed(file.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
            if tag in ('h2', 'h3'):
                self.headings.add(attrs['id'])
        link = attrs.get('href') or attrs.get('src')
        if link and attrs.get('rel') != 'alternate':
            self.links.add(link)
        if tag in ('img', 'image') and link and link.startswith('/img/'):
            self.images.add(link)
            if not (attrs.get('alt') or attrs.get('aria-label')):
                issues.add(f'Missing alt text for {link}')


pages = {
    '/' + file.relative_to(dist).as_posix().removesuffix('index.html'): Page(file)
    for file in dist.rglob('index.html')
}

# These entry points predate Starlight and are linked from outside the site.
for path in ('/', '/getting-started/', '/settings/', '/search/'):
    if path not in pages:
        issues.add(f'Missing page {path}')

for path, page in pages.items():
    if path.startswith('/ja/'):
        if path[3:] not in pages:
            issues.add(f'Missing English page for {path}')
    elif '/ja' + path not in pages:
        issues.add(f'Missing Japanese page for {path}')
    else:
        translation = pages['/ja' + path]
        expected_images = set()
        for image in page.images:
            localized = image.replace('/img/', '/img/ja/', 1)
            expected_images.add(localized if (dist / localized.lstrip('/')).is_file() else image)
        for item in (page.headings ^ translation.headings) | (expected_images ^ translation.images):
            issues.add(f'Check corresponding headings and images on {path} and /ja{path} for {item}')

    for link in page.links:
        url = urlsplit(urljoin('https://osc.toys' + path, link))
        if url.netloc != 'osc.toys':
            continue
        target = unquote(url.path)
        if target in (
            '/discord',
            '/download/windows-setup',
            '/download/linux-appimage',
            '/download/mac-silicon',
            '/download/mac-x86',
        ):
            continue  # Managed outside GitHub Pages.
        if target in pages:
            if url.fragment and unquote(url.fragment) not in pages[target].ids:
                issues.add(f'Missing anchor on {path} for {link}')
            if path.startswith('/ja/') != target.startswith('/ja/'):
                issues.add(f'Unexpected language change on {path} for {link}')
        elif not (dist / target.lstrip('/')).is_file():
            issues.add(f'Broken link on {path} to {link}')

if issues:
    raise SystemExit('\n'.join(sorted(issues)))
print(f'Checked {len(pages)} pages.')
