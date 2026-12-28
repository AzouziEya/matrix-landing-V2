const esbuild = require('esbuild');
const path = require('path');
esbuild.build({
 entryPoints: ['src/entry.jsx'], bundle:true, minify:true, jsx:'automatic',
 outfile: path.join(process.env.MATRIX_ASSET_DIR || '../../assets', 'matrix-bento.js'), define:{'process.env.NODE_ENV':'"production"'},
 plugins:[{name:'local-icons',setup(build){
  build.onResolve({filter:/^@hugeicons\/(react|core-free-icons)$/},()=>({path:path.resolve('src/icons.jsx')}));
 }}]
}).catch(()=>process.exit(1));
