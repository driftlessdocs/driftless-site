import type { APIRoute } from 'astro';
import { skills } from './agent-skills';

// Serves each SKILL.md from plugin/skills unchanged, so its digest in the index matches.
export function getStaticPaths() {
  return skills().map((s) => ({ params: { name: s.name }, props: { text: s.text } }));
}

export const GET: APIRoute = ({ props }) => new Response(props.text as string, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
