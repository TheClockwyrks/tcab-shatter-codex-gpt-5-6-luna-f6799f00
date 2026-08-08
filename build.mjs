import { mkdir, cp, rm } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
await cp('index.html','dist/index.html'); await mkdir('dist/src',{recursive:true}); await cp('src/main.js','dist/src/main.js');
