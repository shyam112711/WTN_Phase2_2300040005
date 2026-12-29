const fs=require('fs');
const buf=Buffer.from('Wipro TalentNext','utf8');
console.log(buf,buf.toString('utf8'));
const stream=fs.createReadStream(__filename,{encoding:'utf8'});
stream.on('data',chunk=>console.log('Chunk chars:',chunk.length));
stream.on('end',()=>console.log('Stream complete'));
