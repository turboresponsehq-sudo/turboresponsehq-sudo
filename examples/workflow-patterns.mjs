// Original illustrative portfolio examples. Synthetic inputs only.
// These demonstrate design patterns, not extracted production code or complete implementations.

export function chooseKnowledgeAnswer(question, passages, minScore=0.7) {
  if (!question.trim()) return { action:"clarify" };
  const ranked=passages.filter(p=>Number.isFinite(p.score)&&p.score>=minScore&&p.text.trim()&&p.source).sort((a,b)=>b.score-a.score);
  return ranked.length ? {action:"answer-with-context",context:ranked.slice(0,3).map(({text,source})=>({text,source}))} : {action:"human-review"};
}

export function classifyRecognition(candidates, minScore=0.8, minMargin=0.1) {
  const ranked=candidates.filter(c=>Number.isFinite(c.score)&&c.score>=0&&c.score<=1).sort((a,b)=>b.score-a.score);
  if(!ranked.length||ranked[0].score<minScore) return {action:"retry"};
  if(ranked.length>1&&ranked[0].score-ranked[1].score<minMargin) return {action:"ambiguous"};
  return {action:"unlock",id:ranked[0].id};
}

export function validateAudit(report) {
  const required=["summary","findings","nextSteps"];
  if(!report||required.some(k=>!Object.hasOwn(report,k))||typeof report.summary!=="string"||!report.summary.trim()||!Array.isArray(report.findings)||!report.findings.length||!Array.isArray(report.nextSteps)||!report.nextSteps.length) return {action:"review"};
  const valid=report.findings.every(f=>f&&typeof f.observation==="string"&&f.observation.trim()&&typeof f.evidence==="string"&&f.evidence.trim()&&typeof f.hypothesis==="string"&&f.hypothesis.trim())&&report.nextSteps.every(s=>typeof s==="string"&&s.trim());
  return {action:valid?"ready-for-human-review":"review"};
}

export function routeCreatorInquiry(inquiry) {
  if(!inquiry.consent) return {action:"request-consent"};
  if(!inquiry.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) return {action:"request-contact"};
  const routes={booking:"booking-review",partnership:"partnership-review",general:"general-review"};
  return {action:routes[inquiry.type]||"general-review"};
}

export function prioritizeOpportunities(messages) {
  const seen=new Set();
  return messages.filter(m=>{
    if(!m.id||seen.has(m.id)||!m.verified||!m.relevant) return false;
    seen.add(m.id);return true;
  }).map(m=>({id:m.id,priority:m.personalized&&m.deadlineSoon?"high":"normal",action:"human-review"})).sort((a,b)=>Number(b.priority==="high")-Number(a.priority==="high"));
}
