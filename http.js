// const http = require('http');

// const server = http.createServer((req, res) => {
//     if (req.url === '/') {
//         res.end('Welcome to my home page');
//     } 
//     else if (req.url === '/about') {
//         res.end('Here is our short History.');
//     } 
//     else {
//         res.end(`
//             <h1>Oops !</h1>
//             <p>Page not found</p>
//             <a href="/">Go back to home page</a>
//         `);
//     }
// });

// server.listen(5000);

//http Headers
const http = require('http');
const server = http.createServer((req,res)=>{
    if(req.url === '/'){
        res.writeHead(200,{'content-type':'text/html'});
        res.write('<h1>Http Headers</h1>');
        res.end();
    }else if(req.url === '/about'){
        res.writeHead(200,{'content-type':'text/html'});
        res.write('<h1>About Page</h1>');
        res.end();
    }else{
        res.writeHead(404,{'content-type':'text/html'});
        res.write('<h1>Page not found</h1>');
        res.end();
    }
    
    
})
server.listen(5000);