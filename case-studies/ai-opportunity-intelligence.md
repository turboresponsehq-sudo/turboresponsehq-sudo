# AI Opportunity Intelligence — Agentic Research & Human-in-the-Loop Automation

**Status:** Personal workflow case study; not a standalone GitHub application or a commercial product.

## Business problem
Potentially valuable outreach can be overlooked when messages arrive in multiple accounts, archived mail or non-primary inbox categories.

## Workflow design
```mermaid
flowchart LR
    A[Authorized email search] --> B[Candidate screening]
    B --> C[Public-source verification]
    C --> D[Relevance and priority]
    D --> E[Concise digest]
    E --> F[Human decision]
```

- Search authorized mail sources for relevant opportunities.
- Distinguish personalized outreach from generic promotions.
- Assess credibility, relevance, deadlines and possible next actions.
- Suppress redundant alerts and preserve human control of replies, registrations and purchases.

## My contribution
Workflow requirements, agent instructions, prioritization criteria and human approval boundaries.

## Evaluation
Track relevant opportunities surfaced, duplicates, missed messages and false positives before making performance claims. No personal email contents, credentials, or private account configuration are included here.

**Capabilities:** AI agents, agentic workflows, research automation, information retrieval, prioritization, human-in-the-loop review.

[Creative portfolio](https://turboresponsehq.ai/zakhybuildsai/portfolio)

## Public code example

See `prioritizeOpportunities` in the [illustrative workflow samples](../examples/workflow-patterns.mjs), with [synthetic tests](../examples/workflow-patterns.test.mjs). This is a newly written educational demonstration of the design pattern, not extracted production code.
