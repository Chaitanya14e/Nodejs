const {readFileSync, writeFileSync} = require('fs');
const first = readFileSync('./content/first.txt', 'utf8');//reading result of first.txt file.
const second = readFileSync('./content/second.txt', 'utf8');
console.log(first,second);

writeFileSync(
    './content/result.txt',//It will create a new file.
    `Here is result of two Files: ${first} and ${second}`,
    {flag:'a'} //flag:'a' is used to append data in file.
);

// Fs - Asynchronous
const {readFile,writeFile} = require('fs');
readFile('./content/first.txt','utf8', (err,result)=>{
    if(err){
        console.log(err);
        return
    }
    const first = result;
    readFile('./content/first.txt','utf8', (err,result)=>{
    if(err){
        console.log(err);
        return
    }
    const second = result;
    writeFile('./content/result-async.txt', `Here is the result: ${first} and ${second}`, (err,result)=>{
        if(err){
            console.log(err);
            return
        }
        console.log(result);
        
    })
})
    
})