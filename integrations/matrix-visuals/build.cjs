const esbuild = require('esbuild');
const path = require('path');
esbuild.build({
 entryPoints:['src/entry.tsx'], bundle:true, minify:true, jsx:'automatic',
 outfile:path.join(process.env.MATRIX_ASSET_DIR || '../../assets','matrix-folders.js'),
 define:{'process.env.NODE_ENV':'"production"'}
}).catch(()=>process.exit(1));
