// External discovery is never a verified translation registry.
const LIMIT = 8;
const url = (base, params = {}) => {
  const u = new URL(base);
  for (const [key, value] of Object.entries(params)) {
    for (const item of Array.isArray(value) ? value : [value]) u.searchParams.append(key, item);
  }
  return u.href;
};
const str = v => typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, 500) : "";
const list = v => (Array.isArray(v) ? v : [v]).map(str).filter(Boolean).join(", ").slice(0, 500);
const quote = q => '"' + q.replace(/[\\"]/g, c => "\\" + c) + '"';
const rows = (v, source) => { if (!Array.isArray(v)) throw new Error(source + " response schema"); return v; };
export const normalizeQuery = q => String(q ?? "").normalize("NFC").trim().slice(0, 150);
export function isbnNumber(q) {
  const n = q.replace(/[\s-]/g, "").toUpperCase();
  if (/^\d{13}$/.test(n)) return [...n].reduce((s,c,i)=>s+Number(c)*(i%2?3:1),0)%10===0?n:"";
  if (/^\d{9}[\dX]$/.test(n)) return [...n].reduce((s,c,i)=>s+(c==="X"?10:Number(c))*(10-i),0)%11===0?n:"";
  return "";
}
const candidate = (source, title, href, detail = "", identifier = "") => ({
  source, title:str(title), href, detail:str(detail), identifier:str(identifier), status:"external-unverified"
});
export const providers = [
  {
    id:"wikidata", name:"Wikidata",
    link:q=>url("https://www.wikidata.org/w/index.php",{search:q}),
    request:(q,locale)=>url("https://www.wikidata.org/w/api.php",{action:"wbsearchentities",format:"json",origin:"*",language:locale==="kn"?"kn":"en",uselang:locale==="kn"?"kn":"en",type:"item",limit:LIMIT,search:q}),
    parse:data=>rows(data.search,"Wikidata").filter(r=>/^Q\d+$/.test(r.id)&&str(r.label)).map(r=>candidate("wikidata",r.label,"https://www.wikidata.org/wiki/"+r.id,r.description,r.id))
  },
  {
    id:"openlibrary", name:"Open Library",
    link:q=>url("https://openlibrary.org/search",{q}),
    request:q=>url("https://openlibrary.org/search.json",{q,fields:"key,title,author_name,language,first_publish_year",limit:LIMIT}),
    parse:data=>rows(data.docs,"Open Library").filter(r=>/^(?:\/works\/)?OL\d+W$/.test(r.key)&&str(r.title)).map(r=>{
      const id=r.key.split("/").pop();
      return candidate("openlibrary",r.title,"https://openlibrary.org/works/"+id,[list(r.author_name),list(r.language),str(r.first_publish_year)].filter(Boolean).join(" · "),id);
    })
  },
  {
    id:"archive", name:"Internet Archive",
    link:q=>url("https://archive.org/search",{query:"mediatype:texts AND (title:"+quote(q)+" OR creator:"+quote(q)+")"}),
    request:q=>url("https://archive.org/advancedsearch.php",{q:"mediatype:texts AND (title:"+quote(q)+" OR creator:"+quote(q)+")","fl[]":["identifier","title","creator","language","year"],rows:LIMIT,page:1,output:"json"}),
    parse:data=>rows(data.response?.docs,"Internet Archive").filter(r=>typeof r.identifier==="string"&&/^[\w.-]+$/.test(r.identifier)&&![".",".."].includes(r.identifier)&&str(r.title)).map(r=>candidate("archive",r.title,"https://archive.org/details/"+encodeURIComponent(r.identifier),[list(r.creator),list(r.language),str(r.year)].filter(Boolean).join(" · "),r.identifier))
  },
  {
    id:"unesco", name:"UNESCO Index Translationum",
    link:q=>url("https://data.unesco.org/explore/dataset/tran001/",{q}),
    request:q=>url("https://data.unesco.org/api/explore/v2.1/catalog/datasets/tran001/records",{limit:LIMIT,where:"search("+quote(q)+") AND (search('Kannada') OR search('Kanarese') OR search('Canarese'))"}),
    parse:(data,q)=>rows(data.results,"UNESCO").flatMap(r=>{
      const entries=Object.entries(r).filter(([k,v])=>/title|titre|author|auteur|translator|traduct|language|langue|year|annee|publisher/i.test(k)&&list(v));
      const titles=entries.filter(([k])=>/title|titre/i.test(k)).map(([,v])=>list(v));
      if (!titles.length) return [];
      return [candidate("unesco",titles.join(" / "),url("https://data.unesco.org/explore/dataset/tran001/",{q:titles[0]}),entries.filter(([k])=>!/title|titre/i.test(k)).map(([k,v])=>k+": "+list(v)).join(" · "),r.recordid??r.record_id??"")];
    })
  },
  {
    id:"isbn", name:"ISBN Sanchaya",
    link:()=>"https://isbn.sanchaya.net/",
    request:q=>isbnNumber(q)?"https://isbnapi.sanchaya.net/books/find/"+isbnNumber(q):null,
    parse:data=>{
      if (Array.isArray(data)&&!data.length) return [];
      if (!data||!str(data.title)||!isbnNumber(str(data.isbn))) throw new Error("ISBN response schema");
      return [candidate("isbn",data.title,"https://isbn.sanchaya.net/",[list(data.author_editor),str(data.publisher),str(data.language),str(data.isbn)].filter(Boolean).join(" · "),data.isbn)];
    }
  },
  {
    id:"pustaka", name:"Pustaka Sanchaya",
    link:q=>url("https://pustaka.sanchaya.net/",{search:q}),
    request:()=>null
  }
];
export async function searchProvider(provider, query, locale, fetcher=fetch, signal) {
  const q=normalizeQuery(query);
  if(!q) return {provider:provider.id,status:"empty",results:[]};
  const endpoint=provider.request(q,locale);
  if(!endpoint) return {provider:provider.id,status:"link-only",results:[],href:provider.link(q)};
  try {
    const response=await fetcher(endpoint,{signal:signal?AbortSignal.any([signal,AbortSignal.timeout(12000)]):AbortSignal.timeout(12000),credentials:"omit",referrerPolicy:"no-referrer",headers:{Accept:"application/json"}});
    if(!response.ok) throw new Error("HTTP "+response.status);
    const data=await response.json();
    if(data?.error) throw new Error("Provider error");
    const results=provider.parse(data,q).slice(0,LIMIT);
    return {provider:provider.id,status:"ok",results,href:provider.link(q)};
  } catch {
    return {provider:provider.id,status:"unavailable",results:[],href:provider.link(q)};
  }
}
