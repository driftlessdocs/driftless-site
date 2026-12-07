// driftlessdocs.com structure. Each slug is a file in docs/pages.
import type { NavTab } from '../src/lib/types';

export const tabs: NavTab[] = [
  {
    id: 'docs',
    title: 'Documentation',
    icon: 'book-open',
    groups: [
      {
        title: 'Get started',
        items: [
          { title: 'Introduction', slug: 'introduction', icon: 'compass', description: 'What Driftless is, and how it keeps docs up to date with the code.' },
          { title: 'For coding agents', slug: 'agents', icon: 'bot', description: 'The repo, the commands and the setup steps, for an agent that sets up Driftless.' },
          { title: 'Set up your site', slug: 'setup', icon: 'settings', description: 'Name, logo, theme and the product repo.' },
          { title: 'Agent skills', slug: 'skills', icon: 'sparkles', description: 'Install the skills in Claude Code, Codex or another agent.' },
          { title: 'Deploy', slug: 'deploy', icon: 'cloud-upload', description: 'Publish the site on a static host, or in a container behind your sign-in.' },
        ],
      },
      {
        title: 'Write',
        items: [
          { title: 'Write a page', slug: 'write-a-page', icon: 'pen-line', description: 'Add a page, pick its type and check the writing.' },
          { title: 'Components', slug: 'components', icon: 'blocks', description: 'Every component you can use in a page.' },
          { title: 'Diagrams', slug: 'diagrams', icon: 'workflow', description: 'Draw editable draw.io diagrams that follow the theme.' },
          { title: 'Screenshots and clips', slug: 'screenshots', icon: 'camera', description: 'Capture product images and short clips from a running app.' },
        ],
      },
      {
        title: 'Keep it current',
        items: [
          { title: 'Linked pull requests', slug: 'linked-prs', icon: 'git-pull-request', description: 'Draft docs for each product change, and finish them after the merge.' },
          { title: 'How drift checks work', slug: 'drift', icon: 'git-compare', description: 'Link pages to product code and find pages that went out of date.' },
          { title: 'Ask and search', slug: 'ask', icon: 'message-circle-question', description: 'How search works and how to connect Ask to a model.' },
        ],
      },
    ],
  },
];
