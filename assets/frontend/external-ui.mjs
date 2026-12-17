import {providers, normalizeQuery, searchProvider} from "./external-search.mjs";
const strings={
 en:{heading:"Search external sources", explanation:"Look beyond the verified catalogue. Matches may be books or entities, not confirmed translations. Catalogue filters do not apply here.", query:"Title, author or ISBN", source:"Source", all:"All sources", search:"Search sources", privacy:"Search terms are sent to the selected external services only when you submit.", loading:"Searching…", no:"No matches returned.", unavailable:"Source unavailable. Try its website.", link:"Open source search", linkOnly:"Search on the source website.", isbnOnly:"Enter a valid ISBN to search this API, or open its website.", unverified:"Unverified external match", done:"External search complete.", invalid:"Enter a search term.", attribution:"Source"},
 kn:{heading:"ಬಾಹ್ಯ ಮೂಲಗಳಲ್ಲಿ ಹುಡುಕಿ", explanation:"ಪರಿಶೀಲಿಸಿದ ಪರಿವಿಡಿಯ ಹೊರಗೆ ಹುಡುಕಿ. ಇವು ಪುಸ್ತಕಗಳು ಅಥವಾ ಇತರ ದಾಖಲೆಗಳಾಗಿರಬಹುದು; ದೃಢೀಕೃತ ಅನುವಾದಗಳಲ್ಲ. ಪರಿವಿಡಿಯ ಶೋಧಕಗಳು ಇಲ್ಲಿ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.", query:"ಶೀರ್ಷಿಕೆ, ಲೇಖಕ ಅಥವಾ ISBN", source:"ಮೂಲ", all:"ಎಲ್ಲಾ ಮೂಲಗಳು", search:"ಮೂಲಗಳಲ್ಲಿ ಹುಡುಕಿ", privacy:"ಹುಡುಕಾಟವನ್ನು ಸಲ್ಲಿಸಿದಾಗ ಮಾತ್ರ ಆಯ್ದ ಬಾಹ್ಯ ಸೇವೆಗಳಿಗೆ ಪದಗಳನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ.", loading:"ಹುಡುಕಲಾಗುತ್ತಿದೆ…", no:"ಯಾವುದೇ ಫಲಿತಾಂಶವಿಲ್ಲ.", unavailable:"ಮೂಲ ಲಭ್ಯವಿಲ್ಲ. ಅದರ ಜಾಲತಾಣವನ್ನು ಪ್ರಯತ್ನಿಸಿ.", link:"ಮೂಲದಲ್ಲಿ ಹುಡುಕಿ", linkOnly:"ಮೂಲದ ಜಾಲತಾಣದಲ್ಲಿ ಹುಡುಕಿ.", isbnOnly:"API ಹುಡುಕಾಟಕ್ಕೆ ಸರಿಯಾದ ISBN ನಮೂದಿಸಿ ಅಥವಾ ಜಾಲತಾಣ ತೆರೆಯಿರಿ.", unverified:"ಪರಿಶೀಲಿಸದ ಬಾಹ್ಯ ದಾಖಲೆ", done:"ಬಾಹ್ಯ ಹುಡುಕಾಟ ಮುಗಿದಿದೆ.", invalid:"ಹುಡುಕಾಟದ ಪದ ನಮೂದಿಸಿ.", attribution:"ಮೂಲ"}
};
export function initExternalSearch(root) {
  const $=id=>root.querySelector("#"+id);
  const el=(tag,text,cls)=>{const e=document.createElement(tag); if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  let locale="kn", controller=null, outcomes=[], status="", generation=0;
  const t=k=>strings[locale][k];
  const selector=$("external-provider");
  selector.append(new Option(t("all"),"all"),...providers.map(p=>new Option(p.name,p.id)));
  function draw() {
    root.querySelectorAll("[data-external-i18n]").forEach(e=>{e.textContent=t(e.dataset.externalI18n);});
    $("external-query").placeholder=t("query");selector.options[0].textContent=t("all");
    $("external-status").textContent=status?t(status):"";
    const results=$("external-results");results.replaceChildren();
    for(const outcome of outcomes) {
      const provider=providers.find(p=>p.id===outcome.provider);
      const group=el("section",undefined,"external-group");
      group.append(el("h3",provider.name));
      if(outcome.status==="ok"&&!outcome.results.length)group.append(el("p",t("no")));
      if(outcome.status==="unavailable")group.append(el("p",t("unavailable")));
      if(outcome.status==="link-only")group.append(el("p",t(provider.id==="isbn"?"isbnOnly":"linkOnly")));
      for(const match of outcome.results){
        const item=el("article",undefined,"external-match");
        const link=el("a",match.title);link.href=match.href;link.target="_blank";link.rel="noopener noreferrer";
        const heading=el("h4");heading.append(link);item.append(heading,el("p",t("unverified"),"external-tag"));
        if(match.detail)item.append(el("p",match.detail));
        item.append(el("p",t("attribution")+": "+provider.name+(match.identifier?" · "+match.identifier:"")));
        group.append(item);
      }
      if(outcome.href){const link=el("a",t("link"));link.href=outcome.href;link.target="_blank";link.rel="noopener noreferrer";group.append(link);}
      results.append(group);
    }
  }
  $("external-form").addEventListener("submit",async event=>{
    event.preventDefault();
    const query=normalizeQuery($("external-query").value); const version=++generation;
    controller?.abort();outcomes=[];
    if(!query){status="invalid";draw();return;}
    controller=new AbortController();
    const selected=providers.filter(p=>selector.value==="all"||selector.value===p.id);
    status="loading";draw();
    const found=await Promise.all(selected.map(p=>searchProvider(p,query,locale,fetch,controller.signal)));
    if(version!==generation)return;
    outcomes=found; status="done";draw();
  });
  draw();
  return {setLocale(value){locale=value==="en"?"en":"kn";draw();}};
}
