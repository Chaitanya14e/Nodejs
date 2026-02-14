const {readFile} = require('fs');
readFile('./content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(result);
})
console.log("This will show first");// This will show first because readFile is asynchronous and it will not wait for the result of readFile to show the next line of code.

