import test from 'node:test';
import assert from 'node:assert/strict';
import {hashPassword,verifyPassword,safePath,validPassword,validEmail,otp,hashOtp} from '../server/security.js';
import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
test('salted password hash verifies only matching password',async()=>{const a=await hashPassword('Example!123');const b=await hashPassword('Example!123');assert.notEqual(a,b);assert.equal(await verifyPassword('Example!123',a),true);assert.equal(await verifyPassword('wrong',a),false);});
test('redirect rejects cross-origin paths',()=>{for(const value of ['//evil.com','https://evil.com','/\\evil.com','/.//evil.com'])assert.equal(safePath(value),'/');assert.equal(safePath('/gallery?x=1'),'/gallery?x=1');});
test('validation and one-time code format',()=>{assert.equal(validEmail('person@example.com'),true);assert.equal(validEmail('bad'),false);assert.equal(validPassword('short'),false);assert.equal(validPassword('longpassword'),true);assert.match(otp(),/^\d{6}$/);assert.notEqual(hashOtp('a@b.com','123456','secret'),hashOtp('b@b.com','123456','secret'));});
test('all local photo filenames are represented in recovery manifest',async()=>{const manifest=JSON.parse(await readFile('scripts/image-manifest.json','utf8'));const names=new Set(manifest.map(x=>x.file));assert.equal(names.size,23);async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())await walk(file);else {const text=await readFile(file,'utf8');assert.doesNotMatch(text,/@base44\/|media\.base44\.com|base44:document|VITE_BASE44/);for(const name of text.match(/[a-f0-9]{32}_generated_image\.png/g)||[])assert.ok(names.has(name));}}}await walk('src');});
