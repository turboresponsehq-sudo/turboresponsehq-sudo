import test from "node:test";
import assert from "node:assert/strict";
import { chooseKnowledgeAnswer, classifyRecognition, validateAudit, routeCreatorInquiry, prioritizeOpportunities } from "./workflow-patterns.mjs";

test("knowledge retrieval falls back when evidence is missing",()=>assert.equal(chooseKnowledgeAnswer("Hours?",[]).action,"human-review"));
test("knowledge retrieval returns source context",()=>assert.equal(chooseKnowledgeAnswer("Hours?",[{score:.9,text:"Open weekdays",source:"Example handbook"}]).context[0].source,"Example handbook"));
test("ambiguous recognition does not unlock",()=>assert.equal(classifyRecognition([{id:"a",score:.9},{id:"b",score:.85}]).action,"ambiguous"));
test("clear match unlocks",()=>assert.equal(classifyRecognition([{id:"a",score:.95},{id:"b",score:.7}]).id,"a"));
test("audit rejects unsupported findings",()=>assert.equal(validateAudit({summary:"Example",findings:[{observation:"Missing button"}],nextSteps:["Verify"]}).action,"review"));
test("audit requires human review even when structured",()=>assert.equal(validateAudit({summary:"Example",findings:[{observation:"Missing button",evidence:"Example page",hypothesis:"May reduce inquiries"}],nextSteps:["Verify"]}).action,"ready-for-human-review"));
test("creator routing respects consent",()=>assert.equal(routeCreatorInquiry({consent:false}).action,"request-consent"));
test("creator routing handles booking inquiries",()=>assert.equal(routeCreatorInquiry({consent:true,email:"demo@example.com",type:"booking"}).action,"booking-review"));
test("opportunity ranking deduplicates and filters unverified messages",()=>assert.deepEqual(prioritizeOpportunities([{id:"a",verified:true,relevant:true,personalized:true,deadlineSoon:true},{id:"a",verified:true,relevant:true},{id:"b",verified:false,relevant:true}]),[{id:"a",priority:"high",action:"human-review"}]));
