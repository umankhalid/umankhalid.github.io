import fs from 'node:fs'
import {buildSync} from 'esbuild'
const read=f=>fs.readFileSync(f,'utf8')
const posters=Array.from({length:10},(_,i)=>'data:image/jpeg;base64,'+fs.readFileSync('posters/f'+i+'.jpg').toString('base64'))
const code='const posters='+JSON.stringify(posters)+';'+'import * as THREE from "three";\n'+['scenes','optics','applications','stories','player'].map(f=>read('src/'+f+'.js')).join('\n')
buildSync({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,minify:true,outfile:'quantum-cinema.js',banner:{js:'/*! Includes Three.js. See THREE-LICENSE.txt */'}})
fs.writeFileSync('QuantumCinemaV3.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>QuantumCinema V3 · Uman Khalid</title><body style="background:#f3f6fa;color:#132b44;max-width:1190px;margin:4vh auto;padding:0 2vw"><quantum-cinema></quantum-cinema><script>'+read('quantum-cinema.js').replaceAll('</script','<\\/script')+'</script><!--'+read('THREE-LICENSE.txt')+'-->')
