---
cssclasses:
  - composure-technical
---
**Purpose.** Ship a release of the web service with no downtime. Follow the steps in order and record the evidence for each one in the release ticket.

> [!tip] Before you start
> Freeze merges to `main`, announce the window in `#releases`, and check that the last staging deploy is green.

## 1. Preflight

| Check | Command | Expected |
| --- | --- | --- |
| Tests pass | `npm test` | 0 failures |
| Image built | `make image TAG=2.4.0` | digest printed |
| Migrations | `make migrate --dry-run` | no destructive steps |
| Error budget | dashboard | above 50% |

## 2. Deploy

```bash
# Roll out the new image one zone at a time
kubectl -n web set image deploy/api api=registry.example/api:2.4.0
kubectl -n web rollout status deploy/api --timeout=5m
```

- [x] Staging verified by QA on build `2026.12.3`
- [x] Change approved in the release ticket
- [ ] Production rollout complete
- [ ] Smoke tests green

> [!warning] Roll back if the error rate doubles
> Run `kubectl rollout undo deploy/api` and page the on-call engineer.

## 3. Verify

Watch latency and error rate for fifteen minutes. If both stay inside their targets, lift the merge freeze and close the ticket.
