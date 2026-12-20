---
cssclasses:
  - composure-editorial
---
A paragraph with **bold**, *italic*, ==highlighted text==, ~~struck-through text~~, `inline code` and a keyboard shortcut <kbd>Ctrl</kbd> + <kbd>K</kbd>. Links: an internal link to [[Headings]], a link with an alias to [[Technical runbook|the runbook]], an unresolved link to [[A note that does not exist]], an external link to [Obsidian](https://obsidian.md), and a bare URL https://example.com. Footnotes follow here[^1] and here[^long]. Tags inline: #design-test and #composure/elements.

## Quotations

> A plain quotation sits on a subtle fill with a square rule on the left. It wraps across several lines so the padding and the rule can be judged against the text measure.

> Leave room in the itinerary for the unexpected.
>
> — A travel notebook

> An outer quotation with a reason to nest.
>
> > A nested quotation keeps its own boundary, so the reader can see where one voice ends.
> >
> > > A third level, rarely needed.
>
> Back in the outer quotation.

## Lists

- An unordered list item
- A second item with enough text to wrap onto a second line in a narrow pane, so the hanging indent can be judged
    - A nested item
    - Another nested item
        - A third level
- Back at the first level

1. An ordered list
2. Second step
    1. A nested ordered step
    2. Another nested step
3. Third step

- [ ] An open task
- [x] A completed task
- [ ] An open task with a longer description that wraps onto a second line in narrower panes
    - [x] A nested completed task
    - [ ] A nested open task

## Tables

| Signal | Expected | Action when outside range |
|---|---|---|
| Availability | Within SLO | Review the error budget |
| Latency (p95) | Below 300 ms | Inspect traces for the slowest dependency |
| Saturation | Below 70% | Check autoscaling events |

| Left | Centre | Right |
|:---|:---:|---:|
| Computer | 5 | 1600 USD |
| Phone | 12 | 12 USD |
| Pipe | 234 | 1 USD |

| Region | Service | Owner | Primary contact | Secondary contact | Runbook | Last reviewed | Availability target | Latency target | Notes |
|---|---|---|---|---|---|---|---|---|---|
| eu-west-1 | payments-gateway | Platform team | on-call-primary@example.com | on-call-secondary@example.com | runbooks/payments-gateway-recovery | 2026-11-30 | 99.95% | 250 ms p95 | Failover to eu-central-1 requires approval from the incident commander |
| us-east-1 | search-indexer | Search team | search-oncall@example.com | search-lead@example.com | runbooks/search-indexer-rebuild | 2026-10-14 | 99.9% | 800 ms p95 | Rebuilds take about forty minutes and should not overlap with deployments |

## Code

```js
// Retry a request with exponential backoff and a ceiling on the total wait time, which keeps this line long.
export async function retry(fn, { attempts = 5, base = 200 } = {}) {
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); } catch (err) { if (i === attempts - 1) throw err; }
    await new Promise((r) => setTimeout(r, base * 2 ** i));
  }
}
```

```python
import json

def summarise(path: str, limit: int = 10) -> dict:
    """Read a JSON log and return the most frequent error codes."""
    with open(path, encoding="utf-8") as handle:
        events = [json.loads(line) for line in handle if line.strip()]
    counts = {}
    for event in events:
        counts[event["code"]] = counts.get(event["code"], 0) + 1  # a trailing comment that makes this line run long
    return dict(sorted(counts.items(), key=lambda item: -item[1])[:limit])
```

```sh
kubectl get pods -n example -o wide --sort-by=.status.startTime --field-selector=status.phase!=Running | tee pods.txt
echo "Done: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
```

```yaml
service:
  name: payments-gateway
  replicas: 3
  probes:
    readiness: { path: /healthz, periodSeconds: 10 }
  enabled: true
```

```json
{
  "name": "composure",
  "version": "0.1.0",
  "presets": ["technical", "editorial", "portfolio"],
  "experimental": false,
  "width": 850
}
```

```css
.markdown-rendered blockquote {
  border-inline-start: 4px solid var(--composure-rule-strong); /* the quote rule */
  background: var(--composure-quote-fill);
}
```

```
Plain preformatted text without a language.
    Indentation    and    internal    spacing    are    preserved.
```

## Rules, footnotes and tags

Text above a horizontal rule.

---

Text below a horizontal rule. Tags: #runbook #travel/cotswolds

[^1]: A short footnote.
[^long]: A longer footnote with a [link](https://example.com) and `code`, which wraps onto a second line in most panes.
