import test from "node:test";
import assert from "node:assert/strict";
import {demoRecords,verifiedRecords,filterRecords,availableLanguages,normalize} from "../assets/frontend/catalog.mjs";
test("demo records cannot leak into empty verified catalogue",()=>{
 assert.equal(verifiedRecords.length,0);
 assert.equal(demoRecords.length,4);
 assert.ok(demoRecords.every(record=>record.demo===true));
});
test("filters correctly distinguish both translation directions",()=>{
 assert.deepEqual(filterRecords(demoRecords,{direction:"in"}).map(r=>r.id),["demo-2","demo-4"]);
 assert.deepEqual(filterRecords(demoRecords,{direction:"out"}).map(r=>r.id),["demo-1","demo-3"]);
});
test("filter by language, direction, and normalized search together",()=>{
 assert.equal(filterRecords(demoRecords,{query:" SAMPLE  AUTHOR A ",language:"English",direction:"out"})[0].id,"demo-1");
 assert.equal(filterRecords(demoRecords,{query:"ನದಿಯ",language:"Bengali",direction:"in"})[0].id,"demo-2");
 assert.equal(filterRecords(demoRecords,{query:"Sample translator A",direction:"in"}).length,0);
 assert.equal(filterRecords(demoRecords,{query:"ಹಿಂದಿ"})[0].id,"demo-3");
});
test("language options exclude the common Kannada endpoint",()=>{
 assert.deepEqual(availableLanguages(demoRecords),["Bengali","English","Hindi","Tamil"]);
 assert.equal(normalize("E\u0301"),"é");
});
