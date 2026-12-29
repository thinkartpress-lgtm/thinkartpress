import {cpSync,readFileSync,writeFileSync,readdirSync,mkdtempSync,renameSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {join} from 'node:path'

// Build in isolation so the normal development server still runs at /.
const dir=mkdtempSync('.pages-')
const prefix='/thinkartpress'
try {
  for(const entry of ['app','components','public','package.json']) cpSync(entry,join(dir,entry),{recursive:true})
  for(const root of ['app','components']){
    for(const name of readdirSync(join(dir,root),{recursive:true})){
      if(!/\.(js|css)$/.test(name))continue
      const file=join(dir,root,name)
      const source=readFileSync(file,'utf8')
      writeFileSync(file,source.replace(/(href="|src="|url\("|active\(")\/(?!\/)/g,'$1'+prefix+'/').replace('page === "index" ? "/#home" : "/" + page','page === "index" ? "'+prefix+'/#home" : "'+prefix+'/" + page'))
    }
  }
  writeFileSync(join(dir,'next.config.js'), 'module.exports='+JSON.stringify({basePath:prefix,output:'export',trailingSlash:true}))
  execFileSync(process.execPath,['node_modules/next/dist/bin/next','build',dir,'--webpack'],{stdio:'inherit'})
  for(const page of ['artists','competition','monthly-blog','karma-canvas','spirituality','tutorial-hub']){
    writeFileSync(join(dir,'out',page+'.html'),'<meta http-equiv="refresh" content="0;url=./'+page+'/">')
  }
  cpSync(join(dir,'out'),'out',{recursive:true})
} finally {rmSync(dir,{recursive:true,force:true})}
