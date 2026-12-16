"""Bounded discovery; raw candidates are not verified catalogue records."""
import argparse, json, pathlib, urllib.request, urllib.parse, hashlib, time
ROOT = pathlib.Path(__file__).resolve().parent
def fetch(url, params):
    req = urllib.request.Request(url + "?" + urllib.parse.urlencode(params, doseq=True), headers={"User-Agent":"AnuvadaSanchaya/0.1 (https://github.com/sanchaya/anuvada-sanchaya)"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=60) as response:
                return json.load(response)
        except OSError:
            if attempt == 2: raise
            time.sleep(2 ** attempt)
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("source", choices=["unesco","archive"])
    args = parser.parse_args()
    config = json.loads((ROOT/"sources.json").read_text())
    source = args.source
    out = ROOT/"candidates"/source
    out.mkdir(parents=True, exist_ok=True)
    state = ROOT/"state"/(source+".json")
    state.parent.mkdir(exist_ok=True)
    offset = json.loads(state.read_text()).get("offset",0) if state.exists() else 0
    if source == "unesco":
        data = fetch(config[source]["url"], {"limit":100,"offset":offset,"where":"search('Kannada') OR search('Kanarese') OR search('Canarese')"})
        rows = data["results"]
    else:
        data = fetch(config[source]["url"], {"q":'mediatype:texts AND (language:kan OR language:kannada) AND (translation OR ಅನುವಾದ OR ಭಾಷಾಂತರ)',"fl[]":["identifier","title","creator","language","rights"],"sort[]":"identifier asc","rows":100,"page":offset//100+1,"output":"json"})
        rows = data["response"]["docs"]
    for row in rows:
        key = hashlib.sha256(json.dumps(row,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
        (out/(key+".json")).write_text(json.dumps({"source":source,"status":"candidate","raw":row},ensure_ascii=False,indent=2)+"\n")
    state.write_text(json.dumps({"offset":offset+100 if len(rows)==100 else 0},indent=2)+"\n")
    print(f"{source}: {len(rows)} candidates inspected")
if __name__ == "__main__":
    main()
