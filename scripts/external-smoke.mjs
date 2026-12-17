import {providers,searchProvider} from "../assets/frontend/external-search.mjs";
for(const p of providers){
 if(p.id==="pustaka"){console.log(p.name+": source link only");continue;}
 const q=p.id==="isbn"?"9780140449136":"Kannada";
 const result=await searchProvider(p,q,"en",async(url,options)=>fetch(url,{...options,headers:{...options.headers,"User-Agent":"AnuvadaSanchaya/0.1 (https://github.com/sanchaya/anuvada-sanchaya)","Origin":"https://sanchaya.github.io"}}));
 console.log(p.name+": "+result.status+" ("+result.results.length+" matches)");
 if(result.status!=="ok") process.exitCode=1;
}
