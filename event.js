const EventEmitter = require('events');
const customEmitter = new EventEmitter();
customEmitter.on('login',(username)=>{
    console.log(`${username} logged in`);
    
})
customEmitter.emit('login','Chaitanya');