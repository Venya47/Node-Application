const http=require('http');
const fs=require('fs');
const server=http.createServer(
    (req,res)=>{
        const url=req.url;
        const method=req.method;
        if(url==='/')
            {
                res.setHeader("Content-type","text/html");
                res.write("<html>");
                res.write("<head></head>");
                res.write("<body><form action='/info' method='POST'><input type='text' name='user'/><button type='submit'>Submit</button></form></body>")
                res.write("</html>");
                return res.end();
            }
            if(url==='/info' && method=='POST'){
                const body=[];
                req.on('data',(chunk)=>body.push(chunk))
                req.on('end',()=>{
                    const combinedChunk=Buffer.concat(body);
                    const transulated=combinedChunk.toString();
                    const content=transulated.split("=");
                    fs.writeFileSync('dummy.text',content[1]);
                })
                    
                fs.writeFileSync('content.text','Vandhutaan la')
                res.setHeader('Location','/')//redirecting location
                res.statusCode=302;//signal that tells the browser to redirect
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
    // console.log("Venya node started running");