const http=require("http"),fs=require("fs");
const data={votes:{},photos:{}};
http.createServer((q,r)=>{
 const send=(c,t,b)=>{r.writeHead(c,{"content-type":t,"cache-control":"no-store"});r.end(b)};
 if(q.url==="/api"&&q.method==="GET")return send(200,"application/json",JSON.stringify(data));
 const m=q.url.match(/^\/api\/(votes\/j[1-9]|photos\/c([0-9]|[12][0-9]|30))$/);
 if(m&&q.method==="POST"){let b="";q.on("data",d=>{b+=d;if(b.length>2e5)q.destroy()});
  q.on("end",()=>{try{const v=JSON.parse(b),[c,id]=m[1].split("/");if(!v||typeof v!=="object")throw 0;data[c][id]=v;send(200,"text/plain","ok")}catch(e){send(400,"text/plain","erreur")}});return}
 send(200,"text/html; charset=utf-8",fs.readFileSync(__dirname+"/index.html"));
}).listen(process.env.PORT||3000);
