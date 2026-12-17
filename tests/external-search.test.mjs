import test from "node:test";
import assert from "node:assert/strict";
import {providers, normalizeQuery, isbnNumber, searchProvider} from "../assets/frontend/external-search.mjs";
const get=id=>providers.find(p=>p.id===id);
const fixtures={
 wikidata:{search:[{id:"Q123",label:"Kannada book",description:"entity"},{id:"javascript:1",label:"bad"}]},
 openlibrary:{docs:[{key:"/works/OL123W",title:"Book",author_name:["Author"],language:["kan"]},{key:"https://evil.test",title:"bad"}]},
 archive:{response:{docs:[{identifier:"example_book",title:"Book",creator:"Author",language:["kan"]},{identifier:"../evil",title:"bad"}]}},
 unesco:{results:[{title_original:"Original",title_translated:"Translated",language:"Kannada",recordid:"123"}]},
 isbn:{isbn:"9780140449136",title:"Book",author_editor:"Author"}
};
test("query normalization and ISBN checks",()=>{
 assert.equal(normalizeQuery("  ಕನ್ನಡ  "),"ಕನ್ನಡ");
 assert.equal(isbnNumber("978-0140449136"),"9780140449136");
 assert.equal(isbnNumber("9780140449137"),"");
 assert.equal(isbnNumber("080442957X"),"080442957X");
});
test("providers return attributable unverified records only",async()=>{
 for(const [id,fixture] of Object.entries(fixtures)){
  const result=await searchProvider(get(id),id==="isbn"?"9780140449136":"ಕನ್ನಡ","kn",async()=>({ok:true,json:async()=>fixture}));
  assert.equal(result.status,"ok",id);
  assert.equal(result.results.length,1,id);
  const match=result.results[0];
  assert.equal(match.status,"external-unverified");
  assert.equal(match.source,id);
  assert.ok(match.href.startsWith("https://"));
 }
});
test("safe URL encoding and bounded request limits",()=>{
 const q='ಕನ್ನಡ & "title"';
 assert.equal(new URL(get("wikidata").request(q,"kn")).searchParams.get("search"),q);
 assert.equal(new URL(get("openlibrary").request(q)).searchParams.get("limit"),"8");
 assert.equal(new URL(get("archive").request(q)).searchParams.get("rows"),"8");
 assert.equal(new URL(get("unesco").request(q)).searchParams.get("limit"),"8");
 assert.equal(new URL(get("pustaka").link(q)).searchParams.get("search"),q);
});
test("link-only source and ISBN query do not call API",async()=>{
 for(const id of ["pustaka","isbn"]){
  const result=await searchProvider(get(id),"Kannada","en",()=>{throw new Error("unexpected request")});
  assert.equal(result.status,"link-only");
  assert.deepEqual(result.results,[]);
  assert.ok(result.href.startsWith("https://"));
 }
});
test("failures, malformed responses and empty queries remain distinguishable",async()=>{
 const p=get("openlibrary");
 assert.equal((await searchProvider(p,"x","en",async()=>({ok:false,status:429}))).status,"unavailable");
 assert.equal((await searchProvider(p,"x","en",async()=>({ok:true,json:async()=>({})}))).status,"unavailable");
 assert.equal((await searchProvider(p,"x","en",async()=>({ok:true,json:async()=>({docs:[]})}))).status,"ok");
 assert.equal((await searchProvider(p," ","en",()=>{throw new Error()})).status,"empty");
});
