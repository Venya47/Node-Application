const http=require('http');
const requestHandeler=require('./requestHandeler');

const server=http.createServer(
   requestHandeler
)
server.listen(3000);//waits for the request form this port