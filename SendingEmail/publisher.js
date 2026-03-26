const emitter=require('./emitter');

function registerUser(user) {
console.log("User registered:",user.name);

// publish event
emitter.emit('userRegistered',user);
}

module.exports=registerUser;