// The real catalogue is empty until curated, verified data is integrated.
// These explicitly fictional records demonstrate the interface only.
export const verifiedRecords = Object.freeze([]);
export const demoRecords = Object.freeze([
  {id:"demo-1", titleKn:"ಮಳೆಯ ನಂತರ", titleEn:"After the Rain", source:"Kannada", target:"English", authorKn:"ಮಾದರಿ ಲೇಖಕ ಅ", authorEn:"Sample author A", translatorKn:"ಮಾದರಿ ಅನುವಾದಕ ಅ", translatorEn:"Sample translator A", demo:true},
  {id:"demo-2", titleKn:"ನದಿಯ ಕಥೆ", titleEn:"The River's Story", source:"Bengali", target:"Kannada", authorKn:"ಮಾದರಿ ಲೇಖಕ ಆ", authorEn:"Sample author B", translatorKn:"ಮಾದರಿ ಅನುವಾದಕ ಆ", translatorEn:"Sample translator B", demo:true},
  {id:"demo-3", titleKn:"ಬೆಟ್ಟದ ಹಾದಿ", titleEn:"Mountain Path", source:"Kannada", target:"Hindi", authorKn:"ಮಾದರಿ ಲೇಖಕ ಇ", authorEn:"Sample author C", translatorKn:"ಮಾದರಿ ಅನುವಾದಕ ಇ", translatorEn:"Sample translator C", demo:true},
  {id:"demo-4", titleKn:"ಸಮುದ್ರದ ಹಾಡು", titleEn:"Song of the Sea", source:"Tamil", target:"Kannada", authorKn:"ಮಾದರಿ ಲೇಖಕ ಈ", authorEn:"Sample author D", translatorKn:"ಮಾದರಿ ಅನುವಾದಕ ಈ", translatorEn:"Sample translator D", demo:true}
]);
export const languageNames = {Kannada:"ಕನ್ನಡ",English:"ಇಂಗ್ಲಿಷ್",Hindi:"ಹಿಂದಿ",Bengali:"ಬಂಗಾಳಿ",Tamil:"ತಮಿಳು"};
export const normalize = value => String(value ?? "").normalize("NFC").toLocaleLowerCase().replace(/\s+/gu," ").trim();
export const otherLanguage = record => record.source==="Kannada" ? record.target : record.source;
export const directionOf = record => record.target==="Kannada" ? "in" : "out";
export function availableLanguages(records){
  return [...new Set(records.map(otherLanguage))].sort();
}
export function filterRecords(records,{query="",direction="all",language="all"}={}){
  const phrase=normalize(query);
  return records.filter(record=>{
    if(direction!=="all"&&directionOf(record)!==direction)return false;
    if(language!=="all"&&otherLanguage(record)!==language)return false;
    const haystack=normalize([record.titleKn,record.titleEn,record.authorKn,record.authorEn,record.translatorKn,record.translatorEn,record.source,record.target,languageNames[record.source],languageNames[record.target]].join(" "));
    return haystack.includes(phrase);
  });
}
