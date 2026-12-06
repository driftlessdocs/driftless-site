import type { APIRoute } from 'astro';
import { skills } from './agent-skills';

// The Agent Skills Discovery index (v0.2.0) for the Driftless skills in plugin/skills.
// Each entry links the SKILL.md served beside it, with the SHA-256 digest of its exact bytes.
export const GET: APIRoute = () => {
  const index = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: skills().map((s) => ({ name: s.name, type: 'skill-md', description: s.description, url: `/.well-known/agent-skills/${s.name}/SKILL.md`, digest: s.digest })),
  };
  return new Response(`${JSON.stringify(index, null, 2)}\n`, { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
