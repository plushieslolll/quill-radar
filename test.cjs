const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(__dirname + '/index.html', 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
const context = vm.createContext({})
vm.runInContext(scripts[0][1], context)
vm.runInContext(scripts[1][1].split('// UI')[0], context)

const sample = [
  '# Intro',
  '> ## Quoted heading',
  '> ~~~',
  '> example',
  '> ~~~',
  '',
  '- List item',
  '',
  '  ~~~',
  '  example',
  '  ~~~',
  '',
  'Paragraph outside the list.',
  '',
  '    top-level indented code',
].join('\n')
assert.equal(context.outline(sample), '1 headings \u00b7 3 code blocks\n\nH1  Intro')
assert.match(context.outline('inline ' + String.fromCharCode(96) + 'code' + String.fromCharCode(96)), /0 code blocks/)
assert.match(context.outline('# Title\n### Deep'), /skipped level/)
