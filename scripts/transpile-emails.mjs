import path from 'node:path';
import fs from 'node:fs';
import { transformFileSync } from '@babel/core';

const srcDir = path.join(
  import.meta.dirname,
  '../app/components/notifications/emails'
);
const outDir = path.join(import.meta.dirname, '../shared/notifications/emails');

fs.mkdirSync(outDir, { recursive: true });

for (const file of fs.readdirSync(srcDir)) {
  if (!/\.(jsx|tsx|ts)$/.test(file)) continue;

  const srcPath = path.join(srcDir, file);
  const outPath = path.join(outDir, file.replace(/\.(jsx|tsx|ts)$/, '.js'));
  const { code } = transformFileSync(srcPath, {
    configFile: path.join(import.meta.dirname, '../babel.config.json'),
  });

  fs.writeFileSync(outPath, code, 'utf8');
  console.log(`Transpiled: ${file} -> ${outPath}`);
}
