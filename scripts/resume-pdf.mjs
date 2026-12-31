// Prints the built /resume page to public/files/Resume_shailesh.pdf using Google Chrome.
import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { promisify } from 'node:util';

const chrome = process.env.CHROME_PATH ?? 'google-chrome';
const dist = new URL('../dist/', import.meta.url).pathname;
const output = new URL('../public/files/Resume_shailesh.pdf', import.meta.url).pathname;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  let path = normalize(new URL(req.url, 'http://localhost').pathname);
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(dist, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));

const profile = await mkdtemp(join(tmpdir(), 'resume-pdf-'));
try {
  await mkdir(join(output, '..'), { recursive: true });
  await promisify(execFile)(chrome, [
    '--headless',
    `--user-data-dir=${profile}`,
    '--no-pdf-header-footer',
    `--print-to-pdf=${output}`,
    `http://127.0.0.1:${server.address().port}/resume/`,
  ], { timeout: 45_000 });
  await mkdir(join(dist, 'files'), { recursive: true });
  await copyFile(output, join(dist, 'files/Resume_shailesh.pdf'));
  console.log(`Saved ${output}`);
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true });
}
