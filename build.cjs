require('./tools/ai-build.cjs');
require('./tools/ai-index.cjs');
require('./tools/review-build.cjs');
const fs=require('fs');
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
const html=read('src/page.html').replace('CloudMaster · 云网络','CloudMaster · HCIE 云服务架构师').replace('/*css*/',()=>read('src/design.css')+'\n'+read('src/study.css')+'\n'+read('src/ai.css')).replace('/*app*/',()=>['icons','i18n','course','graphics','glossary','library','bank','panel','exam','cases','review-data','review','path','ai-data','ai-art','ai-labs','ai','study'].map(n=>read('src/'+n+'.js')).join('\n'));
fs.writeFileSync(__dirname+'/index.html',html);
// Always package the matching iPhone edition from this same desktop build.
require('./build-iphone.cjs');
const mobile=read('CloudMaster-iPhone.html');
for (const shared of ['bank','library','course','review-data','review','exam','ai-data','ai-labs','ai']) {
  const content=read('src/'+shared+'.js');
  if (!html.includes(content) || !mobile.includes(content)) throw Error('版本内容不一致 '+shared);
}
console.log('电脑端和 iPhone 端已同步生成，题库、课程、复核与判分内容一致。');
