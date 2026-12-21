import {mkdir,cp} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const root=dirname(fileURLToPath(import.meta.url));
await mkdir(join(root,'dist'),{recursive:true});
for (const name of ['index.html','app.js','styles.css','manifest.webmanifest','icon.svg']) await cp(join(root,name),join(root,'dist',name));
await cp(join(root,'assets'),join(root,'dist','assets'),{recursive:true});
console.log('MiraFit build created in dist/');
