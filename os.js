const os = require('os');

const user = os.userInfo(); // tells about user details
// console.log(user);

//os.uptime() tells about the system uptime in seconds
// console.log(`System UpTime is ${os.uptime()} seconds`);

const currentOs = {
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freeMem:os.freemem(),
}
console.log(currentOs);
