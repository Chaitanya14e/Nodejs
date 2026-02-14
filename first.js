/* 
 __dirname : path to current directory
 __filename : file name
 require : function to use modules (CommonJS)
 module : info about current module (file)
 process : info about env where the program is being executed

*/


console.log(__dirname);
console.log(__filename);
const name = require('./name');
const fullName = require("./utils");
fullName("Chaitanya","Arora");
console.log(name.name1,name.name2);
fullName(name.name1,name.name2);
require('./mind-grenade');
