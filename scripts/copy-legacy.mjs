// Keep legacy About and Play until the design for those pages is agreed.
import {cp,writeFile} from 'node:fs/promises';
for(const dir of ['play','about','css','js']) await cp(dir,'dist/'+dir,{recursive:true});
await writeFile('dist/.nojekyll','');
