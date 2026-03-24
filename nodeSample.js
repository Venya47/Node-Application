const http=require('http');
const server=http.createServer(
    (req,res)=>{
        const url=req.url;
        const method=req.method;
        if(url==='/')
        {
            res.setHeader("Content-type","text/html");
            res.write("<html>");
            res.write("<head></head>");
            res.write("<body><form action='/info' method='POST'><input type='text'/><button>Submit</button></form></body>")
            res.write("</html>");
            return res.end();
        }
        if(url==='/info' && method=='POST'){
            res.setHeader('Location','/')//server redirecting 
            res.statusCode=302;
            return res.end();

        }

        res.setHeader("Content-type","text/html");
        res.write("<html>");
        res.write("<head></head>");
        res.write("<body><h2>Hey Dummy, poi vera velaiya paaru</h2><body/>")
        res.write("</html>");
        return res.end();
    }
)
server.listen(3000);//waits for the request form this port
console.log("Venya node started running");