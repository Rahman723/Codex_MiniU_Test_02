const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'public');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'};
http.createServer((req,res)=>{let p=req.url.split('?')[0]; if(p==='/'||!path.extname(p)) p='/index.html'; const f=path.join(root,p); if(!f.startsWith(root)) return res.end('bad'); fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found')} res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain'});res.end(d)})}).listen(process.env.PORT||3000,()=>console.log('MiniU AI running on http://localhost:'+(process.env.PORT||3000)));
