import {verifiedRecords,demoRecords,languageNames,availableLanguages,filterRecords} from "./catalog.mjs";
import {initExternalSearch} from "./external-ui.mjs";
const translations={
 kn:{
 home:"ಮುಖಪುಟ",translations:"ಅನುವಾದಗಳು",languages:"ಭಾಷೆಗಳು",contribute:"ಕೊಡುಗೆ ನೀಡಿ",about:"ಕುರಿತು",initiative:"ಸಂಚಯದ ಮುಕ್ತ ಜ್ಞಾನ ಯೋಜನೆ",headline:"ಭಾಷೆಗಳ ನಡುವೆ ಕನ್ನಡ",
 intro:"ಕನ್ನಡಕ್ಕೆ ಮತ್ತು ಕನ್ನಡದಿಂದ ಅನುವಾದಗೊಂಡ ಕೃತಿಗಳ ಮುಕ್ತ ಮಾಹಿತಿ ಸಂಗ್ರಹ.",searchLabel:"ಅನುವಾದಗಳನ್ನು ಹುಡುಕಿ",searchPlaceholder:"ಪುಸ್ತಕ, ಲೇಖಕ ಅಥವಾ ಅನುವಾದಕರನ್ನು ಹುಡುಕಿ…",searchButton:"ಹುಡುಕಿ",
 into:"ಕನ್ನಡಕ್ಕೆ",intoDesc:"ಇತರ ಭಾಷೆಗಳಿಂದ ಕನ್ನಡಕ್ಕೆ",from:"ಕನ್ನಡದಿಂದ",fromDesc:"ಕನ್ನಡದಿಂದ ಇತರ ಭಾಷೆಗಳಿಗೆ",explore:"ಅನುವಾದಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",languageFilter:"ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",allLanguages:"ಎಲ್ಲಾ ಭಾಷೆಗಳು",reset:"ಮರುಹೊಂದಿಸಿ",
 registry:"ಪರಿಶೀಲಿಸಿದ ದಾಖಲೆಗಳು",registryDesc:"ಮಾಹಿತಿ ಸಂಗ್ರಹ ಮತ್ತು ಪರಿಶೀಲನೆ ನಡೆಯುತ್ತಿದೆ. ವಿನ್ಯಾಸವನ್ನು ನೋಡಲು ಮಾದರಿ ದಾಖಲೆಗಳನ್ನು ತೆರೆಯಿರಿ.",demo:"ವಿನ್ಯಾಸದ ಮಾದರಿ",demoDesc:"ಇವು ಕೇವಲ ವಿನ್ಯಾಸ ಪರೀಕ್ಷೆಗಾಗಿ ರಚಿಸಿದ ಕಾಲ್ಪನಿಕ ದಾಖಲೆಗಳು; ನಿಜವಾದ ಗ್ರಂಥಸೂಚಿ ಮಾಹಿತಿಯಲ್ಲ.",showDemo:"ಮಾದರಿ ನೋಡಿ",hideDemo:"ಮಾದರಿ ಮುಚ್ಚಿ",
 noRecords:"ಇನ್ನೂ ಯಾವುದೇ ಪರಿಶೀಲಿಸಿದ ದಾಖಲೆಗಳಿಲ್ಲ.",noRecordsDesc:"ಹೊಸ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರ ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.",noMatch:"ಹೊಂದುವ ದಾಖಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",noMatchDesc:"ಇನ್ನೊಂದು ಹುಡುಕಾಟ ಅಥವಾ ಭಾಷೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ.",results:"ಫಲಿತಾಂಶಗಳು",sample:"ಮಾದರಿ",view:"ವಿವರ",author:"ಲೇಖಕ",translator:"ಅನುವಾದಕ",source:"ಮೂಲ ಭಾಷೆ",target:"ಅನುವಾದದ ಭಾಷೆ",status:"ಸ್ಥಿತಿ",detailLabel:"ಅನುವಾದದ ಮಾಹಿತಿ",close:"ಮುಚ್ಚಿ",
 browseLanguage:"ಭಾಷೆಯ ಮೂಲಕ ಅನುವಾದಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",contributeIntro:"ಹೊಸ ಅನುವಾದದ ಮಾಹಿತಿ ನೀಡಿ ಅಥವಾ ಈಗಿರುವ ಮಾಹಿತಿಯನ್ನು ಸರಿಪಡಿಸಿ.",step1:"ಮೂಲ ಕೃತಿ ಮತ್ತು ಅನುವಾದದ ಶೀರ್ಷಿಕೆ, ಲೇಖಕ, ಅನುವಾದಕ ಹಾಗೂ ಭಾಷೆಯ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ.",step2:"ಗ್ರಂಥಾಲಯದ ದಾಖಲೆ, ಪ್ರಕಾಶಕರ ಮಾಹಿತಿ ಅಥವಾ ಪುಸ್ತಕದ ಮೂಲವನ್ನು ಪರಿಶೀಲಿಸಿ.",step3:"GitHub ಮೂಲಕ ತಿದ್ದುಪಡಿ ಅಥವಾ ಹೊಸ ದಾಖಲೆಯನ್ನು ಸಲ್ಲಿಸಿ; ಪರಿಶೀಲನೆಯ ನಂತರ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.",githubContribute:"GitHub ಕೊಡುಗೆಗಳು",aboutTitle:"ಅನುವಾದ ಸಂಚಯ ಕುರಿತು",aboutIntro:"ಕನ್ನಡಕ್ಕೆ ಮತ್ತು ಕನ್ನಡದಿಂದ ಅನುವಾದಗೊಂಡ ಕೃತಿಗಳ ಮುಕ್ತ ಮಾಹಿತಿಕೋಶವನ್ನು ಸಮುದಾಯದೊಂದಿಗೆ ನಿರ್ಮಿಸುವ ಸಂಚಯದ ಯೋಜನೆ.",aboutVerification:"ಪ್ರತಿ ದಾಖಲೆಗೆ ಮೂಲದ ಉಲ್ಲೇಖ ಮತ್ತು ಪರಿಶೀಲನೆಯ ಸ್ಥಿತಿ ಅಗತ್ಯ. ಪರಿಶೀಲಿಸದ ಮಾಹಿತಿಯನ್ನು ದೃಢೀಕೃತ ದಾಖಲೆಯಾಗಿ ಪ್ರಕಟಿಸಲಾಗುವುದಿಲ್ಲ.",footerText:"ಕನ್ನಡದ ಜ್ಞಾನ ಪರಂಪರೆ ಎಲ್ಲರಿಗೂ ಮುಕ್ತವಾಗಲಿ."
 },
 en:{
 home:"Home",translations:"Translations",languages:"Languages",contribute:"Contribute",about:"About",initiative:"An open knowledge initiative by Sanchaya",headline:"Kannada across languages",intro:"Discover and document literary translations into and from Kannada.",searchLabel:"Search translations",searchPlaceholder:"Search books, authors or translators…",searchButton:"Search",
 into:"Into Kannada",intoDesc:"From other languages",from:"From Kannada",fromDesc:"Into other languages",explore:"Explore translations",languageFilter:"Select a language",allLanguages:"All languages",reset:"Reset",
 registry:"Verified catalogue",registryDesc:"Data collection and verification are underway. Open the design preview to explore the interface.",demo:"Design preview",demoDesc:"These fictional records demonstrate the interface only; they are not bibliographic evidence.",showDemo:"View sample records",hideDemo:"Exit preview",
 noRecords:"No verified records published yet.",noRecordsDesc:"Records will appear here after verification.",noMatch:"No matching records.",noMatchDesc:"Try another search or language.",results:"results",sample:"Sample",view:"Details",author:"Author",translator:"Translator",source:"Source language",target:"Target language",status:"Status",detailLabel:"Translation record",close:"Close",
 browseLanguage:"Discover translations by language.",contributeIntro:"Suggest a new translation or correct an existing record.",step1:"Gather the original and translated titles, author, translator and languages.",step2:"Verify the information against a library catalogue, publisher or book source.",step3:"Submit a correction or new record through GitHub; records are published after verification.",githubContribute:"Contribute on GitHub",aboutTitle:"About Anuvada Sanchaya",aboutIntro:"An open Sanchaya initiative to build a community-maintained registry of translations into and from Kannada.",aboutVerification:"Every published record requires source provenance and verification. Unverified records are not presented as confirmed entries.",footerText:"Making Kannada’s knowledge heritage accessible to everyone."
 }
};
const $=id=>document.getElementById(id);
const state={locale:"kn",preview:new URLSearchParams(location.search).get("preview")==="1",query:"",direction:"all",language:"all"};
const external=initExternalSearch($("external-search"));
const pages=["home","translations","languages","contribute","about"];
const text=key=>translations[state.locale][key];
const localized=(record,key)=>record[key+(state.locale==="kn"?"Kn":"En")];
const languageName=name=>state.locale==="kn"?(languageNames[name]||name):name;
const catalogue=()=>state.preview?demoRecords:verifiedRecords;
const el=(tag,content,cls)=>{const node=document.createElement(tag);if(content!==undefined)node.textContent=content;if(cls)node.className=cls;return node};
const currentPage=()=>pages.includes(location.hash.slice(1))?location.hash.slice(1):"home";
const go=page=>{if(currentPage()===page){render();return}location.hash=page};
const clearFilters=()=>Object.assign(state,{query:"",direction:"all",language:"all"});
function renderRecords(){
 const records=catalogue();
 const languages=availableLanguages(records);
 if(!languages.includes(state.language))state.language="all";
 const select=$("language-filter");select.replaceChildren(new Option(text("allLanguages"),"all"),...languages.map(name=>new Option(languageName(name),name)));select.value=state.language;
 document.querySelectorAll("[data-direction]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.direction===state.direction)));
 $("dataset-label").textContent=text(state.preview?"demo":"registry");
 $("dataset-description").textContent=text(state.preview?"demoDesc":"registryDesc");
 $("preview-toggle").textContent=text(state.preview?"hideDemo":"showDemo");
 const list=filterRecords(records,state);
 $("result-count").textContent=list.length+" "+text("results");
 $("results").replaceChildren();
 if(!list.length){
  const empty=el("div",undefined,"empty");
  empty.append(el("strong",text(records.length?"noMatch":"noRecords")),el("span",text(records.length?"noMatchDesc":"noRecordsDesc")));$("results").append(empty);return;
 }
 list.forEach(record=>{
  const article=el("article",undefined,"record"),icon=el("div","ಅ","book-icon"),body=el("div"),button=el("button",text("view"),"secondary");
  icon.setAttribute("aria-hidden","true");button.type="button";
  body.append(el("h3",localized(record,"title")),el("p",localized(record,"author")+" · "+localized(record,"translator")),el("span",languageName(record.source)+" → "+languageName(record.target)+(record.demo?" · "+text("sample"):""),"record-direction"));
  button.setAttribute("aria-label",text("view")+": "+localized(record,"title"));button.addEventListener("click",()=>showDetails(record));
  article.append(icon,body,button);$("results").append(article);
 });
}
function renderLanguages(){
 const records=catalogue();const list=$("language-list");list.replaceChildren();
 if(!records.length){const message=el("div",text("noRecords"),"empty"),button=el("button",text("showDemo"),"secondary");button.addEventListener("click",()=>{setPreview(true);render()});list.append(message,button);return}
 availableLanguages(records).forEach(name=>{
  const count=filterRecords(records,{language:name}).length;
  const button=el("button",undefined,"language-tile");button.type="button";
  button.append(el("strong",languageName(name)),el("span",count+" "+text("results")+(state.preview?" · "+text("sample"):"")));
  button.addEventListener("click",()=>{clearFilters();state.language=name;go("translations")});list.append(button);
 });
}
function showDetails(record){
 const title=el("h2",localized(record,"title"));title.id="detail-title";
 const fields=el("dl",undefined,"detail-fields");
 for(const [key,value] of [["author",localized(record,"author")],["translator",localized(record,"translator")],["source",languageName(record.source)],["target",languageName(record.target)],["status",record.demo?text("demo"):text("registry")]]){
  fields.append(el("dt",text(key)),el("dd",value));
 }
 $("record-detail").replaceChildren(title,fields);
 if(record.demo)$("record-detail").append(el("p",text("demoDesc")));
 $("record-dialog").showModal();
}
function render(){
 document.documentElement.lang=state.locale;
 external.setLocale(state.locale);
 document.querySelectorAll("[data-i18n]").forEach(node=>node.textContent=text(node.dataset.i18n));
 $("language").textContent=state.locale==="kn"?"English":"ಕನ್ನಡ";$("language").lang=state.locale==="kn"?"en":"kn";
 $("search").placeholder=text("searchPlaceholder");$("search").value=state.query;
 const page=currentPage(),browse=page==="home"||page==="translations";
 $("hero").hidden=!browse;$("discovery").hidden=!browse;
 $("language-page").hidden=page!=="languages";$("contribute-page").hidden=page!=="contribute";$("about-page").hidden=page!=="about";
 document.querySelectorAll("[data-nav]").forEach(a=>{if(a.dataset.nav===page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 if(browse)renderRecords();else if(page==="languages")renderLanguages();
}
function setPreview(preview){
 state.preview=preview;clearFilters();
 const url=new URL(location.href);if(preview)url.searchParams.set("preview","1");else url.searchParams.delete("preview");
 history.replaceState(null,"",url);
}
$("language").addEventListener("click",()=>{state.locale=state.locale==="kn"?"en":"kn";render()});
$("preview-toggle").addEventListener("click",()=>{setPreview(!state.preview);render()});
$("search-form").addEventListener("submit",event=>{event.preventDefault();state.query=$("search").value;go("translations")});
$("search").addEventListener("input",()=>{state.query=$("search").value;renderRecords()});
$("reset").addEventListener("click",()=>{clearFilters();render()});
$("language-filter").addEventListener("change",event=>{state.language=event.target.value;renderRecords()});
document.querySelectorAll("[data-direction]").forEach(button=>button.addEventListener("click",()=>{state.direction=state.direction===button.dataset.direction?"all":button.dataset.direction;renderRecords()}));
$("close-dialog").addEventListener("click",()=>$("record-dialog").close());
window.addEventListener("hashchange",render);
render();
