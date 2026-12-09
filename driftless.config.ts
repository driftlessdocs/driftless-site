// driftlessdocs.com: the Driftless website and docs, built with Driftless.
// Created from the driftlessdocs/driftless template, like any Driftless docs repo.
import type { DriftlessConfig } from './src/lib/types';

const petrol = { light: '#0f766e', dark: '#5ec4b6' };

const config: DriftlessConfig = {
  // The Driftless brand: Geist, a petrol accent and a paper background.
  theme: {
    fonts: 'geist',
    accent: petrol,
    diagramAccent: petrol,
    background: { light: '#f6f7ee', dark: '#161e28' },
    mode: 'light',
  },

  site: {
    name: 'Driftless',
    docsTitle: 'Driftless',
    summary: 'Driftless is an open-source docs site with agent skills: your coding agent updates the docs from each pull request. If a user asked you to set up Driftless, start at /agents.md. The skills are listed at /.well-known/agent-skills/index.json.',
    url: 'https://driftlessdocs.com',
    contentSignals: { search: true, 'ai-input': true, 'ai-train': true },
    website: 'https://github.com/driftlessdocs/driftless',
    cta: { label: 'GitHub', href: 'https://github.com/driftlessdocs/driftless' },
    // The Margin mark in the accent, then the site name as the wordmark in Geist 600 (brand guidelines).
    logo: { mark: { light: '/brand/mark.svg', dark: '/brand/mark-dark.svg' }, width: 20, height: 22 },
    home: 'introduction',
    landing: true,
    copyright: 'Driftless contributors',
  },

  versions: [{ id: 'latest', label: 'v0.1', current: true }],

  ask: {
    samples: [
      {
        question: 'How do I add a page?',
        answer: [
          'Add an entry to docs/nav.ts.',
          'Then create docs/pages/<slug>.mdx. Until the file exists, the page shows "Not written yet".',
        ],
        sources: [{ title: 'Write a page', href: '/write-a-page' }],
      },
    ],
  },

  // These docs describe Driftless itself, so the product repo is this repo.
  product: {
    repo: 'driftlessdocs/driftless',
    path: '../driftless',
    ref: 'origin/main',
  },
  docsRepo: 'driftlessdocs/driftless',
  // "Edit this page" is off while the driftless-site repo is private: the links would 404 for readers.
  // To turn it on, make the repo public and set editLink: { repo: 'MitchStares/driftless-site' }.
  editLink: false,

  capture: {
    appUrl: 'http://127.0.0.1:4322',
    viewport: { width: 1280, height: 800 },
    themes: ['light', 'dark'],
    views: [],
    clips: [],
  },

  diagrams: {
    palette: {
      '#f5f5f5': 'var(--d-paper)',
      '#ececec': 'var(--d-paper-2)',
      '#ffffff': 'var(--d-card)',
      '#2d3142': 'var(--d-ink)',
      '#111111': 'var(--d-ink)',
      '#4f5d75': 'var(--d-muted)',
      '#5a6580': 'var(--d-soft)',
      '#bfc0c0': 'var(--d-rule)',
      '#bf4520': 'var(--d-accent)',
      '#2e5aa8': 'var(--d-link)',
    },
    strict: false,
  },
};

export default config;
