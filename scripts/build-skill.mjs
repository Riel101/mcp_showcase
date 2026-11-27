import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const text = readFileSync('skills/forme-product-images/SKILL.md', 'utf8');
if (!text.startsWith('---\n') || !/^name: forme-product-images$/m.test(text) || !/^description: .+$/m.test(text)) throw new Error('Invalid session skill frontmatter');
const output = '// Generated from skills/forme-product-images/SKILL.md by scripts/build-skill.mjs.\nexport const productSessionSkill = ' + JSON.stringify(text) + ';\n';
const target = 'src/shared/product-session-skill.ts';
if (!existsSync(target) || readFileSync(target, 'utf8') !== output) writeFileSync(target, output);
console.log('Prepared FORME session policy.');
