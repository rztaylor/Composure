---
cssclasses:
  - composure-technical
  - composure-wide
tags:
  - runbook
  - kubernetes
  - k9s
owner: Platform team
service: shop
severity-scope: SEV-2 and below
status: approved
version: 3.2
last-reviewed: 2026-11-28
next-review: 2027-02-28
patchwork: false
---
**Purpose.** Step-by-step procedures for triaging and recovering workloads in the `shop` namespace with [k9s](https://k9scli.io), the terminal UI for Kubernetes. Each procedure states its entry condition, the keys to press and the evidence to record. Use them in order: orient, triage, then recover. The screenshots come from the k9s project's own demo cluster.[^screens]

> [!abstract] At a glance
> - **Audience:** on-call engineers with `edit` rights on the `shop` namespace.
> - **Tool:** k9s 0.50 or later, with `kubectl` access to the cluster context.
> - **Start in read-only mode** (`--readonly`) and leave it only when a procedure tells you to.
> - **Never delete** a pod or resource to "see if it helps". Kill a pod only in [[#RB-4 Restart or roll back a deployment|RB-4]].

## Contents

| Procedure | Use when | Changes the cluster | Typical time |
| --- | --- | :---: | ---: |
| [[#RB-0 Install and connect]] | First use on a new machine | No | 5 min |
| [[#RB-1 Orient on the cluster]] | Any page or alert | No | 2 min |
| [[#RB-2 Diagnose a crash-looping pod]] | `CrashLoopBackOff`, rising `RESTARTS` | No | 10 min |
| [[#RB-3 Unblock a pending pod]] | `Pending` for more than 2 minutes | No | 10 min |
| [[#RB-4 Restart or roll back a deployment]] | After RB-2 or RB-3 finds the cause | **Yes** | 5 min |
| [[#RB-5 Fix an image pull failure]] | `ImagePullBackOff`, `ErrImagePull` | **Yes** | 5 min |
| [[#RB-6 Reach a service through a port-forward]] | Testing an endpoint from your laptop | No | 3 min |

---

## RB-0 Install and connect

**Entry condition.** k9s is not installed, or you are on a machine you have not used for on-call before.

1. Install k9s. On macOS and Linux with Homebrew:

   ```bash
   brew install k9s
   k9s version
   ```

2. Check that `kubectl` can see the cluster, and note the context name you will pass to k9s:

   ```bash
   kubectl config get-contexts
   kubectl --context kind-skin-demo -n shop get pods
   ```

3. Start k9s **read-only**, in the right context and namespace, straight into the pods view:

   ```bash
   k9s --context kind-skin-demo --namespace shop --readonly --command pods
   ```

> [!tip] Make read-only the default
> Set it once in `config.yaml` (run `k9s info` to see where the file lives) and pass `--write` on the rare occasion you need to change something.
>
> ```yaml
> k9s:
>   readOnly: true
>   ui:
>     skin: one-light   # optional: a light skin for daytime shifts
> ```

**Evidence.** None needed.

## RB-1 Orient on the cluster

**Entry condition.** You have been paged, or something "looks slow".

1. Open the **Pulses** dashboard: type <kbd>:</kbd> `pulses` <kbd>Enter</kbd>.
2. Read it left to right, top to bottom. Each tile shows *healthy : failing*. A red segment on a bar is a failure.
3. Check the **Cpu** and **Mem** gauges at the bottom: the first figure is current use, the second is the threshold that trips the alarm.
4. Press <kbd>Tab</kbd> to move between tiles and <kbd>Enter</kbd> to jump into the resource behind one.

<figure>
<img src="../images/k9s/k9s-pulses.png" alt="The k9s Pulses dashboard with healthy workload tiles, 19 warning events and a Memory on fire alarm">
<figcaption>Pulses on a busy cluster. All 31 deployments and 66 pods report healthy, but 19 of 211 events are warnings and memory has crossed its threshold, so k9s flags <em>Memory on fire!</em> in the header and the status line.</figcaption>
</figure>

| Signal on Pulses | Likely meaning | Go to |
| --- | --- | --- |
| Failing pods (second figure above 0) | Containers crash or never start | [[#RB-2 Diagnose a crash-looping pod\|RB-2]] |
| Warning events rising | Scheduling, image or probe failures | [[#RB-3 Unblock a pending pod\|RB-3]], [[#RB-5 Fix an image pull failure\|RB-5]] |
| *Memory on fire* | Requests or usage near node capacity | [[#RB-3 Unblock a pending pod\|RB-3]] |
| Everything green | The problem is outside the cluster | Escalate (see [[#Escalation]]) |

**Evidence.** Screenshot of Pulses, pasted into the incident channel with the time.

## RB-2 Diagnose a crash-looping pod

**Entry condition.** A pod shows `CrashLoopBackOff`, or its `RESTARTS` count keeps rising.

```mermaid
flowchart LR
    A[Pod in CrashLoopBackOff] --> B{Previous logs<br>show an error?}
    B -- yes --> C[Config or code fault:<br>roll back, RB-4]
    B -- no --> D{Describe: exit code?}
    D -- 137 --> E[OOMKilled:<br>raise memory limit]
    D -- 1 or 2 --> F[Startup failure:<br>check env and secrets]
    D -- probe failed --> G[Liveness probe too strict:<br>check probe timings]
```

1. Go to the pods view (<kbd>:</kbd> `pods` <kbd>Enter</kbd>) and filter to the problem. Type <kbd>/</kbd> `!Running` <kbd>Enter</kbd> to hide everything that is healthy.
2. Select the pod with <kbd>↑</kbd> <kbd>↓</kbd>. Crashing pods are drawn in red; pending ones in orange.

   ![[k9s-pods-shop.png]]

3. Press <kbd>p</kbd> for **Logs Previous**: the output of the container *before* its last restart. This is almost always where the error is. The current logs (<kbd>l</kbd>) are usually empty because the new container has only just started.
4. Press <kbd>Esc</kbd>, then <kbd>d</kbd> to **Describe** the pod. Scroll to `Last State`, and note the `Exit Code` and `Reason`.
5. Press <kbd>Shift</kbd>+<kbd>J</kbd> (**Jump Owner**) to open the deployment that owns the pod, and <kbd>y</kbd> to read its YAML. Compare the image tag and environment with the last known good release.

> [!example] Worked example: `api-75bbdbb9d8-l5r2d`
> `RESTARTS` is 5 and climbing. Previous logs end with `FATAL: environment variable DATABASE_URL is not set`; describe shows `Exit Code: 1`. The deployment's last change removed a secret reference. **Cause found; go to RB-4 and roll back.**

**Evidence.** The last 50 lines of previous logs (in the logs view, press <kbd>Ctrl</kbd>+<kbd>S</kbd> to save them to a file) and the `Last State` block from describe.

## RB-3 Unblock a pending pod

**Entry condition.** A pod has been `Pending` for more than two minutes.

1. In the pods view, select the pending pod (in the example, `big-86464d9ddc-2plv2`) and press <kbd>d</kbd>.
2. Read the **Events** section at the bottom of the description. The scheduler says exactly why it gave up:

   ```text
   Events:
     Type     Reason            Age   From               Message
     ----     ------            ----  ----               -------
     Warning  FailedScheduling  22m   default-scheduler  0/1 nodes are available:
              1 Insufficient memory. preemption: 0/1 nodes are available:
              1 No preemption victims found for incoming pod.
   ```

3. Compare the pod's requests with what the nodes have free. Open the nodes view (<kbd>:</kbd> `nodes` <kbd>Enter</kbd>) and sort by memory with <kbd>Shift</kbd>+<kbd>M</kbd>.
4. Decide, using the table below. Do **not** delete other pods to make room.

| Scheduler message | Cause | Action |
| --- | --- | --- |
| `Insufficient memory` or `Insufficient cpu` | Requests exceed free capacity | Lower the request if it is wrong; otherwise ask the platform team to add a node |
| `didn't match Pod's node affinity/selector` | Labels or affinity do not match any node | Fix the selector in the deployment |
| `had untolerated taint` | Node is tainted (for example, for maintenance) | Wait for maintenance, or add a toleration if intended |
| `pod has unbound immediate PersistentVolumeClaims` | Storage not provisioned | Check the PVC with <kbd>:</kbd> `pvc` |

**Evidence.** The `FailedScheduling` event text, and the requests from the pod's YAML.

## RB-4 Restart or roll back a deployment

**Entry condition.** RB-2 or RB-3 found a cause, and the fix is a restart or a return to the previous release. This procedure **changes the cluster**: restart k9s without `--readonly`, and say in the incident channel what you are about to do.

> [!warning] Before you change anything
> Confirm the context in the top-left of the k9s header. The header reads `Context: kind-skin-demo` here; on production it must read the production context *and nothing else*. A restart in the wrong cluster is a new incident.

**Restart** (same release, fresh pods; for a stuck process or a rotated secret):

1. Open deployments: <kbd>:</kbd> `deploy` <kbd>Enter</kbd>.
2. Select the deployment and press <kbd>r</kbd> (**Restart**). Confirm.
3. Watch the pods view: new pods start, become `1/1 Running`, and the old ones terminate one at a time.

**Roll back** (return to the previous release):

```bash
kubectl --context kind-skin-demo -n shop rollout history deployment/api
kubectl --context kind-skin-demo -n shop rollout undo deployment/api
kubectl --context kind-skin-demo -n shop rollout status deployment/api --timeout=120s
```

**Kill a single pod** only if one replica is wedged and the others are healthy: select it and press <kbd>Ctrl</kbd>+<kbd>K</kbd>. Its ReplicaSet replaces it straight away.

> [!danger] Not <kbd>Ctrl</kbd>+<kbd>D</kbd>
> <kbd>Ctrl</kbd>+<kbd>D</kbd> **deletes** the selected resource. On a deployment that removes every pod it owns, and nothing brings them back until the next deploy.

**Evidence.** Time of the action, the revision rolled back from and to, and `rollout status` output.

## RB-5 Fix an image pull failure

**Entry condition.** A pod shows `ImagePullBackOff` or `ErrImagePull` (in the example, `worker-74567f555f-dzmvc`).

1. Select the pod and press <kbd>d</kbd>. The events give the image reference and the registry's reply.
2. Match the reply:
   - [ ] `manifest unknown` or `not found`: the tag does not exist. Check the release pipeline published it.
   - [ ] `unauthorized` or `denied`: the pull secret is missing or expired. Check `imagePullSecrets` in the YAML (<kbd>y</kbd>).
   - [ ] `i/o timeout`: the node cannot reach the registry. Escalate to the platform team.
3. If the tag is wrong, roll back as in [[#RB-4 Restart or roll back a deployment|RB-4]]. Do not hand-edit the image in production with <kbd>e</kbd>; the next deploy would silently undo it.

**Evidence.** The full `Failed to pull image` event.

## RB-6 Reach a service through a port-forward

**Entry condition.** You need to call a pod's HTTP endpoint (a health check, a metrics page) from your own machine.

1. In the pods view, select a healthy pod (for example `web-76cd697d96-598bl`) and press <kbd>Shift</kbd>+<kbd>F</kbd>.
2. Accept or change the container port and the local port, then choose **OK**. The `PF` column shows a marker on forwarded pods.
3. Test it: `curl -s http://localhost:8080/healthz`.
4. Press <kbd>f</kbd> to list active port-forwards, and <kbd>Ctrl</kbd>+<kbd>D</kbd> *in that list* to stop one. Stop every forward before you close the incident.

---

## Reference

### Keys used in this runbook

| Key | Where | Does |
| --- | --- | --- |
| <kbd>:</kbd> | Anywhere | Command prompt: `pods`, `deploy`, `nodes`, `events`, `pulses`, `ns`, `ctx` |
| <kbd>/</kbd> | Any list | Filter. `/!Running` inverts; `/-l app=api` filters by label |
| <kbd>Esc</kbd> | Anywhere | Back, or clear the filter |
| <kbd>0</kbd> | Lists | All namespaces; <kbd>1</kbd>, <kbd>2</kbd> … recent namespaces |
| <kbd>d</kbd> / <kbd>y</kbd> | Lists | Describe / YAML |
| <kbd>l</kbd> / <kbd>p</kbd> | Pods | Logs / previous logs |
| <kbd>Shift</kbd>+<kbd>J</kbd> | Pods | Jump to the owner (ReplicaSet, deployment, job) |
| <kbd>Shift</kbd>+<kbd>F</kbd> / <kbd>f</kbd> | Pods | Start a port-forward / show port-forwards |
| <kbd>r</kbd> | Deployments | Rolling restart |
| <kbd>Ctrl</kbd>+<kbd>K</kbd> | Pods | Kill the pod (it is recreated) |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Lists | **Delete** the resource |
| <kbd>?</kbd> | Anywhere | Every key available in the current view |

### Reading the pods view

The light and dark skins below show the same `shop` namespace. Colour is a hint, not the evidence: always read the `STATUS` and `READY` columns.

![[k9s-pods-shop-light.png]]

| Status | Colour (stock skin) | Meaning | Procedure |
| --- | --- | --- | --- |
| `Running`, `1/1` | Blue | Healthy | — |
| `Completed`, `0/1` | Grey | A job finished; expected for `db-migrate` | — |
| `Pending` | Orange | Not scheduled yet | [[#RB-3 Unblock a pending pod\|RB-3]] |
| `CrashLoopBackOff` | Red | Starts, then exits; back-off grows to 5 minutes | [[#RB-2 Diagnose a crash-looping pod\|RB-2]] |
| `ImagePullBackOff` | Red | Image cannot be pulled | [[#RB-5 Fix an image pull failure\|RB-5]] |

### Logs view

Logs open with <kbd>l</kbd> and follow the container. Useful keys while reading: <kbd>s</kbd> toggles auto-scroll, <kbd>w</kbd> wraps long lines, <kbd>t</kbd> shows timestamps, <kbd>Ctrl</kbd>+<kbd>S</kbd> saves the buffer to disk.

![[k9s-logs.png]]

### Back-off arithmetic

The kubelet doubles the delay between restarts of a crashing container, starting at 10 seconds and capping at 5 minutes. After $n$ restarts the wait before the next one is

$$
t_n = \min\left(10 \cdot 2^{\,n-1},\ 300\right)\ \text{seconds}
$$

so a pod with `RESTARTS` at 5 waits 160 seconds, and from the sixth restart every attempt is five minutes apart. A fix to a crash-looping pod can therefore take up to five minutes to show; restart the deployment (RB-4) rather than wait.

## Escalation

| After | Escalate to | Channel |
| --- | --- | --- |
| 15 minutes without a cause | Secondary on-call | `#shop-incident` |
| Any node-level fault (`NotReady`, `i/o timeout` to the registry) | Platform team | Page *platform-primary* |
| Data loss suspected | Incident commander | Phone bridge |

## Revision history

| Version | Date | Change |
| --- | --- | --- |
| 3.2 | 2026-11-28 | Previous-logs key updated to <kbd>p</kbd>; added RB-6 |
| 3.1 | 2026-08-14 | Read-only start made the default |
| 3.0 | 2026-05-02 | Rewritten for Pulses; Popeye section removed |

[^screens]: Screenshots: k9s project, `derailed/k9s` on GitHub, `assets/`, Apache License 2.0. See [[Start#Credits]].
