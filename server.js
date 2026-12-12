const http=require("http"),fs=require("fs");
const data={votes:{},photos:{}};
http.createServer((q,r)=>{
 const send=(c,t,b)=>{r.writeHead(c,{"content-type":t,"cache-control":"no-store"});r.end(b)};
 if(q.url==="/api"&&q.method==="GET"){const h=q.headers["x-mdp"],admin=!!process.env.MDP&&h===process.env.MDP;
  if(h&&!admin)return send(401,"text/plain","refus");
  const votes=admin?data.votes:Object.fromEntries(Object.entries(data.votes).map(([k,v])=>[k,{name:v.name}]));
  return send(200,"application/json",JSON.stringify({votes,photos:data.photos}))}
 const m=q.url.match(/^\/api\/(votes\/j[1-9]|photos\/c([0-9]|[12][0-9]|30))$/);
 if(m&&q.method==="POST"){let b="";q.on("data",d=>{b+=d;if(b.length>2e5)q.destroy()});
  q.on("end",()=>{try{const v=JSON.parse(b),[c,id]=m[1].split("/");if(!v||typeof v!=="object")throw 0;data[c][id]=v;send(200,"text/plain","ok")}catch(e){send(400,"text/plain","erreur")}});return}
 const p=q.url.match(/^\/photo\/([A-Z]{2,4})$/);
 if(p){const re=new RegExp("^"+p[1]+"\\.(jpe?g|png|webp)$","i");
  for(const d of [__dirname+"/photos",__dirname]){const f=fs.existsSync(d)&&fs.readdirSync(d).find(n=>re.test(n));
   if(f){const x=f.split(".").pop().toLowerCase();return send(200,"image/"+(x=="png"||x=="webp"?x:"jpeg"),fs.readFileSync(d+"/"+f))}}
  return send(404,"text/plain","pas de photo")}
 send(200,"text/html; charset=utf-8",fs.readFileSync(__dirname+"/index.html"));
}).listen(process.env.PORT||3000);
