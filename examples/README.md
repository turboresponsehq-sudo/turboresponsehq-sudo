# Public code samples

These standalone JavaScript examples illustrate workflow design patterns from Demarcus Collins's applied AI portfolio. They are newly written, simplified examples—not production source, an SDK, or proof of production performance. They use synthetic inputs and do not connect to live services.

| Example | Capability |
| --- | --- |
| `chooseKnowledgeAnswer` | Retrieval confidence and human escalation |
| `classifyRecognition` | Match confidence and ambiguity handling |
| `validateAudit` | Structured LLM-output validation |
| `routeCreatorInquiry` | Consent-aware workflow routing |
| `prioritizeOpportunities` | Relevance filtering, deduplication and human review |

[View source](workflow-patterns.mjs) · [View tests](workflow-patterns.test.mjs)

Run locally with Node.js 20 or later (no dependencies, credentials or external services):

```sh
node --test workflow-patterns.test.mjs
```

The tests exercise synthetic cases only. Actual implementations may have different interfaces, thresholds, integrations and operational safeguards. Commercial application source remains private.

[Back to portfolio](../README.md)
