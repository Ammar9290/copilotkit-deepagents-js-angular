/**
 * Copies every fenced code block out of the stored doc snapshot into
 * `doc-samples/<doc-slug>/`, one file per block.
 *
 * Route pages show these as "quoted from the docs" next to the code this repo
 * actually runs, so a reader can compare the two without leaving the harness —
 * and a snippet this repo cannot mount (a Next.js route file, a BuiltInAgent
 * config) is still shown exactly as published rather than re-typed.
 *
 * The only edit is removing the docs site's `[!code highlight]` render
 * directives, which are markup for the site, not part of the code.
 *
 * Reads `../doc-snapshot/pages/*.md`, so run it after a doc sync. It runs as
 * the first half of `npm run gen:sources`.
 */
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const frontend = fileURLToPath(new URL('..', import.meta.url));
const snapshotPages = join(frontend, '..', 'doc-snapshot', 'pages');
const outRoot = join(frontend, 'doc-samples');

const EXTENSION: Record<string, string> = {
  ts: 'ts',
  typescript: 'ts',
  tsx: 'tsx',
  js: 'js',
  html: 'html',
  css: 'css',
  bash: 'sh',
  sh: 'sh',
  npm: 'sh',
  json: 'json',
  python: 'py',
  py: 'py',
};

const HIGHLIGHT_DIRECTIVE =
  /\s*(\/\/|\/\*|<!--|#)\s*\[!code [^\]]*\]\s*(\*\/|-->)?/g;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\[#.*?\]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function dedent(lines: string[], indent: number): string[] {
  return lines.map((line) => line.slice(Math.min(indent, line.search(/\S|$/))));
}

function clean(lines: string[]): string {
  return (
    lines
      .map((line) => line.replace(HIGHLIGHT_DIRECTIVE, ''))
      // A directive alone on its line leaves an empty line behind; drop it.
      .filter((line, i) => !(line.trim() === '' && lines[i].includes('[!code ')))
      .join('\n')
      .trimEnd() + '\n'
  );
}

rmSync(outRoot, { recursive: true, force: true });
let total = 0;

for (const file of readdirSync(snapshotPages).filter((f) => f.endsWith('.md')).sort()) {
  const slug = file.replace(/\.md$/, '');
  const lines = readFileSync(join(snapshotPages, file), 'utf8').split(/\r?\n/);

  let heading = 'intro';
  let index = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const h = /^\s*#{2,4}\s+(.*)$/.exec(line);
    if (h) {
      heading = slugify(h[1]);
      continue;
    }

    const open = /^(\s*)(`{3,})(\S*)(.*)$/.exec(line);
    if (!open) continue;

    const [, indentText, fence, lang, meta] = open;
    const body: string[] = [];
    let j = i + 1;
    while (j < lines.length && !lines[j].trimStart().startsWith(fence)) {
      body.push(lines[j]);
      j++;
    }
    i = j;

    index++;
    const title = /title="([^"]+)"/.exec(meta)?.[1];
    const titlePart = title ? `-${slugify(title.split('/').pop() ?? title)}` : '';
    const ext = EXTENSION[lang.toLowerCase()] ?? 'txt';
    const name = `${String(index).padStart(2, '0')}-${heading}${titlePart}.${ext}`;

    const header = title ? `// title="${title}"\n` : '';
    const code = clean(dedent(body, indentText.length));
    const dir = join(outRoot, slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, name),
      ext === 'ts' || ext === 'tsx' || ext === 'js' ? header + code : code,
      'utf8',
    );
    total++;
  }
}

console.log(`Extracted ${total} doc samples into doc-samples/.`);
