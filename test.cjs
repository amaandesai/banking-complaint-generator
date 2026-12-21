'use strict';
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const logic = html.split('<script id="logic">')[1].split('</script>')[0];
const calculate = require('node:vm').runInNewContext(logic+';calculate');
const demo = JSON.parse(html.split('const demo = ')[1].split(';\n')[0]);
const run = changes => calculate({...demo,...changes});

assert.match(run(),/₹30.00/);
assert.ok(run().includes(demo.facts));
assert.ok(run().includes(demo.ask));
assert.doesNotMatch(run({ref:'',sum:'',evidence:''}),/Reference —|Amount —|Available evidence/);
assert.match(run({sign:''}),/\[Your name\]/);
assert.throws(()=>run({facts:'   '}),/happened/);
assert.throws(()=>run({date:'2025-02-29'}),/event date/);
assert.throws(()=>run({ref:'0000 0000 0000 0000'}),/long number/);
assert.match(run({facts:'<b>literal</b>'}),/<b>literal/);

console.log('Passed • Banking Complaint Generator');
