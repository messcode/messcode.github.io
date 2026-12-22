import { writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const p='src/content/essays/ci-math-fixture.md';
const draft='src/content/essays/ci-draft-fixture.md';
const english='src/content/essays/ci-english-fixture.md';
assert(!existsSync(english)&&!existsSync(p)&&!existsSync(draft));
try {
  writeFileSync(english,'---\ntitle: English fixture\ndescription: Rendering test\ndate: 2026-01-02\nlang: en\n---\n\nA **test**.\n\n```js\nconst x = 1;\n```\n\n![Figure](/favicon.svg)\n');
  writeFileSync(p,'---\ntitle: CI math fixture\ndescription: Temporary test content\ndate: 2026-01-01\nlang: zh-CN\ndraft: false\n---\n\n数学测试 $x^2$\n\n$$\nE=mc^2\n$$\n');
  writeFileSync(draft,'---\ntitle: CI private draft fixture\ndescription: Temporary test content\ndate: 2026-01-01\ndraft: true\n---\n\nNot for publication.\n');
  execFileSync('npm',['run','build'],{stdio:'inherit'});
  const page=readFileSync('dist/essays/ci-math-fixture/index.html','utf8');
  const en=readFileSync('dist/essays/ci-english-fixture/index.html','utf8');
  assert(en.includes('lang="en"') && en.includes('<strong>test</strong>') && en.includes('<pre') && en.includes('alt="Figure"'));
  assert(page.includes('数学测试') && page.match(/class="katex"/g)?.length===2);
  assert(page.includes('class="katex"'),'Inline math not rendered');
  assert(page.includes('katex-display'),'Display math not rendered');
  assert(page.includes('lang="zh-CN"'),'Chinese page language missing');
  assert(!existsSync('dist/essays/ci-draft-fixture/index.html'),'Draft generated');
  assert(!readFileSync('dist/essays/index.html','utf8').includes('CI private draft fixture'),'Draft listed');
  console.log('Essay rendering, language, and draft exclusion passed.');
} finally {rmSync(english,{force:true});rmSync(p,{force:true});rmSync(draft,{force:true});rmSync('dist',{recursive:true,force:true});}
