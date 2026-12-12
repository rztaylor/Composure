---
cssclasses:
  - composure-technical
tags:
  - runbook
  - design-test
---
# Service recovery runbook

Use this runbook to establish the scope of a service degradation and record evidence before choosing a recovery action. It is an example for judging the Technical presentation; the commands are illustrative.

## Initial assessment

Review the service dashboards and recent deployments. Confirm which service and environment are affected before you change anything.

1. Check the status page and the incident channel.
2. Note the time the alert fired and the first user report.
3. Identify the last deployment to the affected service.

### Collect evidence

Capture the state of the workloads and record the observation time with each output.

```sh
kubectl get pods -n example -o wide
kubectl get events -n example --sort-by=.lastTimestamp
```

> Do not assume a failed readiness probe identifies the underlying cause. Check dependencies first.

### Health indicators

| Signal | Expected | Action when outside range |
|---|---|---|
| Availability | Within SLO | Review the error budget |
| Latency (p95) | Below 300 ms | Inspect traces for the slowest dependency |
| Saturation | Below 70% | Check autoscaling events |

## Recovery options with a deliberately long second-level heading that wraps in narrower panes

Choose the least disruptive action that restores service. Prefer a rollback to a forward fix during an incident.

### Roll back the deployment

Roll back with the deployment tool and confirm the previous revision is serving traffic. Record the revision numbers in the incident log.

#### Verification

- [ ] Error rate back within SLO for 15 minutes
- [ ] Latency at baseline
- [x] Incident channel updated

##### Escalation

If no action restores service within 30 minutes, page the service owner and the incident commander.

###### Note

Record each decision with the time and the evidence that supported it.
