import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { imageMetadata } from 'astro/assets/utils';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';

// Preserve published anchors when a heading is renamed or translated.
function headingIds() {
  return (tree) => {
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const text = node.children.at(-1);
      const match = text?.value?.match(/ \{#([\p{L}\p{M}\d_-]+)\}$/u);
      if (!match) continue;
      text.value = text.value.slice(0, match.index);
      node.data = { hProperties: { id: match[1] } };
    }
  };
}

// Public screenshots bypass Astro's image pipeline. Reserve their space before
// they load so a link to a later heading lands in the right place.
function screenshotSizes() {
  return async function visit(node) {
    if (node.type === 'image' && node.url.startsWith('/img/')) {
      const file = new URL('./static' + node.url, import.meta.url);
      const { width, height } = await imageMetadata(readFileSync(file));
      node.data ??= {};
      node.data.hProperties = {
        ...node.data.hProperties,
        width,
        height,
        loading: 'lazy',
      };
    }
    if (node.children) await Promise.all(node.children.map(visit));
  };
}

export default defineConfig({
  site: 'https://osc.toys',
  publicDir: './static',
  trailingSlash: 'always',
  markdown: { processor: unified({ remarkPlugins: [headingIds, screenshotSizes] }) },
  redirects: {
    '/blog': '/',
    '/ja/blog': '/ja/',
  },
  integrations: [
    starlight({
      title: 'OscGoesBrrr',
      disable404Route: true,
      plugins: [starlightImageZoom({ showCaptions: false })],
      favicon: '/img/ogb-pulse.svg',
      logo: {
        src: './static/img/ogb-banner.svg',
        replacesTitle: true,
      },
      customCss: ['./src/custom.css'],
      pagefind: { index: { excludeSelectors: ['h1#_top'] } },
      components: {
        Hero: './src/components/HomeHero.astro',
        Search: './src/components/DocsSearch.astro',
        Footer: './src/components/DocsFooter.astro',
        Sidebar: './src/components/DocsSidebar.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/OscToys/OscGoesBrrr' },
        { icon: 'discord', label: 'Discord', href: 'https://osc.toys/discord' },
      ],
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語' },
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://osc.toys/img/home.png' },
        },
        // Chrome can cancel a navigation transition before external stylesheets load.
        {
          tag: 'style',
          attrs: { media: '(prefers-reduced-motion: no-preference)' },
          content: '@view-transition { navigation: auto; }',
        },
        {
          tag: 'script',
          content: readFileSync(new URL('./src/locale.js', import.meta.url), 'utf8'),
        },
      ],
      sidebar: [
        '',
        'getting-started',
        'guides',
        'settings',
        'troubleshooting',
        {
          label: 'Download for Windows',
          translations: { ja: 'Windows 版をダウンロード' },
          link: 'https://osc.toys/download',
        },
        {
          label: 'Support Discord',
          translations: { ja: 'サポート用Discord' },
          link: 'https://osc.toys/discord',
        },
      ],
    }),
  ],
});
