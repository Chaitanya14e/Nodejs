// const {writeFileSync} = require('fs');
// for(let i=0;i<100;i++){
//         writeFileSync('./content/big.txt',`Hello World ${i}\n`,{flag:'a'});
// }
// const {createReadStream} = require('fs');
// const stream = createReadStream('./content/big.txt','utf8');
// stream.on('data',(chunk)=>{
//     console.log(chunk);
  
// })
const http = require('http');
const fs = require('fs');
http.createServer(
    (req,res)=>{
        const text = fs.readFileSync('./content/big.txt','utf8');
        res.end(text);
    }
).listen(5000)