f=require('fs')
n=f.readdirSync(p='/input/')[0]
r=(''+f.readFileSync(p+n)).split`\n`
r.pop()
k=s=>s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
r.sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b)
f.writeFileSync(`/output/${n.slice(0,-2)}out`,r.join`\n`+'\n')