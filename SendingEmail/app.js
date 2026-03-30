const registerUser=require('./publisher');
require('./subscriber');// 👈 very important (registering listener)

registerUser({
    name:"Venya",
    email:"venyabala2005@gmail.com"
});