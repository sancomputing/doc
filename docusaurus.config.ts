import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'San Computing',
  tagline: 'San Computing Documentation',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://sancomputing.com',
  baseUrl: '/',

  organizationName: 'sancomputing',
  projectName: 'sancomputing',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/sancomputing/doc/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/sancomputing/doc/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'dotnet',
        path: 'dotnet',
        routeBasePath: 'dotnet',
        sidebarPath: require.resolve('./sidebardotnet.js'),
      },
    ],
  ],
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    mermaid: {
      theme: { light: 'neutral', dark: 'forest' },
      options: {
        layout: 'elk',
        look: 'neo'
      }
    },
    algolia: {
      appId: 'HP18OGBZW2',
      apiKey: '9bd64148870b9df52c473a1dc9b6850b',
      indexName: 'sd',
      contextualSearch: true,
    },
    navbar: {
      title: 'San Computing',
      logo: {
        alt: 'San Computing Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          label: 'Docs',
          position: 'left',
          items: [
            { label: 'Data', to: 'category/data-1' },
          ],
        },
        {
          type: 'docSidebar',
          sidebarId: 'dotnetSidebar',
          position: 'left',
          label: '.NET',
          docsPluginId: 'dotnet',
        },
        {
          to: '/blog', label: 'Blog', position: 'left'
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
