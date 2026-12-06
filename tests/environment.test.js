const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const load = env => spawnSync(process.execPath,['-e',"require('./config/environment')"],{cwd:path.join(__dirname,'..'),env:{...process.env,MONGODB_URI:'',JWT_SECRET:'',...env},encoding:'utf8'});
test('missing and short signing keys fail closed without printing values',()=>{
  assert.notEqual(load({}).status,0);
  const result=load({MONGODB_URI:'mongodb://127.0.0.1/test',JWT_SECRET:'too-short'});
  assert.notEqual(result.status,0);
  assert.ok(!result.stderr.includes('too-short'));
});
test('environment configuration loads without checked-in credentials',()=>{
  assert.equal(load({MONGODB_URI:'mongodb://127.0.0.1/test',JWT_SECRET:'test-only-value-of-at-least-32-characters'}).status,0);
});
