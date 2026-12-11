f=require('fs'),n=f.readdirSync('/input')[0]
let a=(''+f.readFileSync('/input/'+n)).split`\n`.slice(1)
a=a.map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0]))
let p='/output/'+n.slice(0,-2)+'out'
f.writeFileSync(p,a.join`\n`)
