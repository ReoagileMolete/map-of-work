const fs = require('fs');
const base = 'C:/Users/Reoagile Molete/AppData/Roaming/UiPath Assistant';
const draft = fs.readFileSync(base + '/projects/McD Utilities/drafts/municipal-statement-downloads-SDD.source.md', 'utf8');
const template = fs.readFileSync(base + '/LocalPlugins/.bundled/uipath/skills/uipath-planner/assets/templates/bpmn-sdd-template.md', 'utf8');
const bpmn = fs.readFileSync(base + '/projects/McD Utilities/wiki/to-be/process.bpmn', 'utf8');
const headings = text => [...text.matchAll(/^#{2,3} .+$/gm)].map(m => m[0]);
const actual = new Set(headings(draft));
const optional = new Set(['### IXP / Document Understanding Models', '### Coded Functions']);
const missingHeadings = headings(template).filter(h => !actual.has(h) && !optional.has(h));
const nodes = [...bpmn.matchAll(/<bpmn:(?:startEvent|endEvent|serviceTask|sendTask|exclusiveGateway|parallelGateway|intermediateCatchEvent|intermediateThrowEvent|callActivity|subProcess)\b[^>]*\bid="([^"]+)"/g)].map(m => m[1]);
const start = draft.indexOf('## 4. Activities Inventory');
const end = draft.indexOf('## 5. Gateways & Sequence Flows');
const inventory = draft.slice(start, end);
const missingNodes = nodes.filter(id => !inventory.includes('`' + id + '`'));
const ruleIds = [...draft.matchAll(/BR-\d{3}/g)].map(m => m[0]);
const uniqueRules = [...new Set(ruleIds)].sort();
const reviewStart = draft.indexOf('## Action Required — SME Review Items');
const reviewEnd = draft.indexOf('## Table of Contents', reviewStart);
const reviewBlock = draft.slice(reviewStart, reviewEnd);
const result = {
  missingTemplateHeadings: missingHeadings,
  bpmnNodeCount: nodes.length,
  missingInventoryNodeKeys: missingNodes,
  plannerHandoffMarker: draft.includes('<!-- planner-handoff:v1 -->'),
  statusReady: /\| \*\*Status\*\* \| ready \|/.test(draft),
  templateValidationPassed: /\| \*\*Template validation\*\* \| passed \|/.test(draft),
  actionRequiredRows: (reviewBlock.match(/^\| [1-9] \|/gm) || []).length,
  actionRequiredDefaultCarried: (reviewBlock.match(/Default-carried\./g) || []).length,
  openReviewMarkers: (draft.match(/\[SME REVIEW\]/g) || []).length,
  ruleIdsReferenced: uniqueRules,
  rule008Present: inventory.includes('BR-008'),
  noPhantomModeledNode: !inventory.includes('Task_select_new_invoice'),
  nextStepsPresent: /^## 14\. Next Steps$/m.test(draft)
};
console.log(JSON.stringify(result, null, 2));
if (missingHeadings.length || missingNodes.length || !result.plannerHandoffMarker || !result.statusReady || !result.templateValidationPassed || !result.nextStepsPresent) process.exit(1);
