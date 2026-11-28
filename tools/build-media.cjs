const { cpSync, mkdirSync, rmSync, writeFileSync } = require('node:fs');

const output = 'media-build';
rmSync(output, { recursive: true, force: true });
mkdirSync(output);
cpSync('source/images', `${output}/images`, { recursive: true });
writeFileSync(`${output}/_headers`, '/images/*\n  Cache-Control: public, max-age=86400\n');
