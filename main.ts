i='/input/',f=require('fs'),n=f.readdirSync(i)[0];
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync(i+n)).replace(/^.+\n|(.)\1*/g,(s,c)=>c?s.length+c:''))
