import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = resolve(process.argv[2] ?? join(root, 'artifacts/candidates'));
const products = await readdir(join(root, 'candidates'), { withFileTypes: true });
const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Run this script with npm run pack:candidates.');

await mkdir(destination, { recursive: true });
const staging = await mkdtemp(join(tmpdir(), 'ace-mastra-candidates-'));
try {
  for (const product of products.filter(entry => entry.isDirectory()).map(entry => entry.name).sort()) {
    const source = join(root, 'candidates', product);
    const packagePath = join(staging, product);
    const files = [
      [join(source, 'package.json'), 'package.json'],
      [join(source, 'README.md'), 'README.md'],
      [join(source, 'assets/icon.png'), 'assets/icon.png'],
      [join(root, 'LICENSE'), 'LICENSE'],
    ];
    for (const extension of ['js', 'd.ts']) {
      for (const file of [`src/provider.${extension}`, `candidates/${product}/index.${extension}`]) {
        files.push([join(root, 'dist-candidates', file), join('dist', file)]);
      }
    }
    for (const [sourceFile, relativePath] of files) {
      const target = join(packagePath, relativePath);
      await mkdir(dirname(target), { recursive: true });
      await copyFile(sourceFile, target);
    }
    execFileSync(process.execPath, [npmCli, 'pack', '--pack-destination', destination], {
      cwd: packagePath,
      stdio: 'inherit',
    });
  }
} finally {
  await rm(staging, { recursive: true, force: true });
}
