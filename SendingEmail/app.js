const registerUser=require('./publisher');
require('./subscriber');// 👈 very important (register listener)

registerUser({
    name:"Venya",
    email:"venyabala2005@gmail.com"
});