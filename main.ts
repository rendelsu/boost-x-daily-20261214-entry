// Boost X entry program for make.fun (Node 22, standard library only).
// The entry itself is four quote posts on X from @TrialMemeKing, each one
// answering a different @makefunai post. This program only has to hand the
// list over: it copies POSTS.json from the repository root into the output
// directory and exits 0. The house reads the posts and their counts itself.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

process.umask(0o022);
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json copied to ' + outputDir);
