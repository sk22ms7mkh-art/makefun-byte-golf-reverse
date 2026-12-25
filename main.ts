s=require('fs').readFileSync(0,'utf8');process.stdout.write(s.split('\n').map(l=>[...l].reverse().join('')).join('\n'))
