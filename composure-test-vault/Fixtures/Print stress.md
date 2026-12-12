---
cssclasses:
  - composure-technical
tags:
  - print-test
---
# Print stress test

A fixture for Print and PDF export: long code, a long and a wide table, a long callout, images, an embed and many headings, so page breaks, wrapping and clipping can be judged in the exported PDF. Properties are not part of the export. Links keep their underline: [an external link](https://obsidian.md) and [[Headings|an internal link]].

## Long code block

Code wraps in print instead of scrolling, and a block longer than a page continues on the next page.

```python
def rollout():
    step_01 = deploy(cluster="prod-eu-west-1", replicas=1, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1001"})
    step_02 = deploy(cluster="prod-eu-west-1", replicas=2, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1002"})
    step_03 = deploy(cluster="prod-eu-west-1", replicas=3, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1003"})
    step_04 = deploy(cluster="prod-eu-west-1", replicas=4, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1004"})
    step_05 = deploy(cluster="prod-eu-west-1", replicas=5, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1005"})
    step_06 = deploy(cluster="prod-eu-west-1", replicas=6, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1006"})
    step_07 = deploy(cluster="prod-eu-west-1", replicas=7, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1007"})
    step_08 = deploy(cluster="prod-eu-west-1", replicas=8, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1008"})
    step_09 = deploy(cluster="prod-eu-west-1", replicas=9, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1009"})
    step_10 = deploy(cluster="prod-eu-west-1", replicas=10, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1010"})
    step_11 = deploy(cluster="prod-eu-west-1", replicas=11, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1011"})
    step_12 = deploy(cluster="prod-eu-west-1", replicas=12, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1012"})
    step_13 = deploy(cluster="prod-eu-west-1", replicas=13, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1013"})
    step_14 = deploy(cluster="prod-eu-west-1", replicas=14, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1014"})
    step_15 = deploy(cluster="prod-eu-west-1", replicas=15, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1015"})
    step_16 = deploy(cluster="prod-eu-west-1", replicas=16, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1016"})
    step_17 = deploy(cluster="prod-eu-west-1", replicas=17, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1017"})
    step_18 = deploy(cluster="prod-eu-west-1", replicas=18, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1018"})
    step_19 = deploy(cluster="prod-eu-west-1", replicas=19, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1019"})
    step_20 = deploy(cluster="prod-eu-west-1", replicas=20, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1020"})
    step_21 = deploy(cluster="prod-eu-west-1", replicas=21, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1021"})
    step_22 = deploy(cluster="prod-eu-west-1", replicas=22, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1022"})
    step_23 = deploy(cluster="prod-eu-west-1", replicas=23, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1023"})
    step_24 = deploy(cluster="prod-eu-west-1", replicas=24, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1024"})
    step_25 = deploy(cluster="prod-eu-west-1", replicas=25, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1025"})
    step_26 = deploy(cluster="prod-eu-west-1", replicas=26, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1026"})
    step_27 = deploy(cluster="prod-eu-west-1", replicas=27, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1027"})
    step_28 = deploy(cluster="prod-eu-west-1", replicas=28, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1028"})
    step_29 = deploy(cluster="prod-eu-west-1", replicas=29, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1029"})
    step_30 = deploy(cluster="prod-eu-west-1", replicas=30, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1030"})
    step_31 = deploy(cluster="prod-eu-west-1", replicas=31, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1031"})
    step_32 = deploy(cluster="prod-eu-west-1", replicas=32, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1032"})
    step_33 = deploy(cluster="prod-eu-west-1", replicas=33, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1033"})
    step_34 = deploy(cluster="prod-eu-west-1", replicas=34, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1034"})
    step_35 = deploy(cluster="prod-eu-west-1", replicas=35, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1035"})
    step_36 = deploy(cluster="prod-eu-west-1", replicas=36, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1036"})
    step_37 = deploy(cluster="prod-eu-west-1", replicas=37, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1037"})
    step_38 = deploy(cluster="prod-eu-west-1", replicas=38, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1038"})
    step_39 = deploy(cluster="prod-eu-west-1", replicas=39, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1039"})
    step_40 = deploy(cluster="prod-eu-west-1", replicas=40, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1040"})
    step_41 = deploy(cluster="prod-eu-west-1", replicas=41, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1041"})
    step_42 = deploy(cluster="prod-eu-west-1", replicas=42, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1042"})
    step_43 = deploy(cluster="prod-eu-west-1", replicas=43, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1043"})
    step_44 = deploy(cluster="prod-eu-west-1", replicas=44, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1044"})
    step_45 = deploy(cluster="prod-eu-west-1", replicas=45, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1045"})
    step_46 = deploy(cluster="prod-eu-west-1", replicas=46, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1046"})
    step_47 = deploy(cluster="prod-eu-west-1", replicas=47, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1047"})
    step_48 = deploy(cluster="prod-eu-west-1", replicas=48, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1048"})
    step_49 = deploy(cluster="prod-eu-west-1", replicas=49, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1049"})
    step_50 = deploy(cluster="prod-eu-west-1", replicas=50, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1050"})
    step_51 = deploy(cluster="prod-eu-west-1", replicas=51, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1051"})
    step_52 = deploy(cluster="prod-eu-west-1", replicas=52, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1052"})
    step_53 = deploy(cluster="prod-eu-west-1", replicas=53, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1053"})
    step_54 = deploy(cluster="prod-eu-west-1", replicas=54, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1054"})
    step_55 = deploy(cluster="prod-eu-west-1", replicas=55, strategy="rolling", timeout_seconds=600, annotations={"owner": "platform", "ticket": "OPS-1055"})
    return "done"
```

## Long table

A table longer than a page breaks between rows, never inside one.

| # | Service | State | Note |
|---|---|---|---|
| 1 | Service 01 | Healthy | Replica set rebalanced after the maintenance window closed |
| 2 | Service 02 | Healthy | Replica set rebalanced after the maintenance window closed |
| 3 | Service 03 | Degraded | Replica set rebalanced after the maintenance window closed |
| 4 | Service 04 | Healthy | Replica set rebalanced after the maintenance window closed |
| 5 | Service 05 | Healthy | Replica set rebalanced after the maintenance window closed |
| 6 | Service 06 | Degraded | Replica set rebalanced after the maintenance window closed |
| 7 | Service 07 | Healthy | Replica set rebalanced after the maintenance window closed |
| 8 | Service 08 | Healthy | Replica set rebalanced after the maintenance window closed |
| 9 | Service 09 | Degraded | Replica set rebalanced after the maintenance window closed |
| 10 | Service 10 | Healthy | Replica set rebalanced after the maintenance window closed |
| 11 | Service 11 | Healthy | Replica set rebalanced after the maintenance window closed |
| 12 | Service 12 | Degraded | Replica set rebalanced after the maintenance window closed |
| 13 | Service 13 | Healthy | Replica set rebalanced after the maintenance window closed |
| 14 | Service 14 | Healthy | Replica set rebalanced after the maintenance window closed |
| 15 | Service 15 | Degraded | Replica set rebalanced after the maintenance window closed |
| 16 | Service 16 | Healthy | Replica set rebalanced after the maintenance window closed |
| 17 | Service 17 | Healthy | Replica set rebalanced after the maintenance window closed |
| 18 | Service 18 | Degraded | Replica set rebalanced after the maintenance window closed |
| 19 | Service 19 | Healthy | Replica set rebalanced after the maintenance window closed |
| 20 | Service 20 | Healthy | Replica set rebalanced after the maintenance window closed |
| 21 | Service 21 | Degraded | Replica set rebalanced after the maintenance window closed |
| 22 | Service 22 | Healthy | Replica set rebalanced after the maintenance window closed |
| 23 | Service 23 | Healthy | Replica set rebalanced after the maintenance window closed |
| 24 | Service 24 | Degraded | Replica set rebalanced after the maintenance window closed |
| 25 | Service 25 | Healthy | Replica set rebalanced after the maintenance window closed |
| 26 | Service 26 | Healthy | Replica set rebalanced after the maintenance window closed |
| 27 | Service 27 | Degraded | Replica set rebalanced after the maintenance window closed |
| 28 | Service 28 | Healthy | Replica set rebalanced after the maintenance window closed |
| 29 | Service 29 | Healthy | Replica set rebalanced after the maintenance window closed |
| 30 | Service 30 | Degraded | Replica set rebalanced after the maintenance window closed |
| 31 | Service 31 | Healthy | Replica set rebalanced after the maintenance window closed |
| 32 | Service 32 | Healthy | Replica set rebalanced after the maintenance window closed |
| 33 | Service 33 | Degraded | Replica set rebalanced after the maintenance window closed |
| 34 | Service 34 | Healthy | Replica set rebalanced after the maintenance window closed |
| 35 | Service 35 | Healthy | Replica set rebalanced after the maintenance window closed |

## Wide table

| Region | Endpoint | Owner | Runbook | Escalation | Window | SLA | Notes |
|---|---|---|---|---|---|---|---|
| eu-west-1 | https://api.eu-west-1.example.com/v2/healthcheck/deep?include=dependencies | Platform team | runbooks/platform/eu-west-1-failover-procedure.md | Pager rotation A | Sunday 02:00–04:00 UTC | 99.95% | Failover requires two approvals |
| us-east-2 | https://api.us-east-2.example.com/v2/healthcheck/deep?include=dependencies | Payments team | runbooks/payments/us-east-2-failover-procedure.md | Pager rotation B | Saturday 22:00–00:00 UTC | 99.99% | Coordinate with the card processor first |

## A long callout

> [!note] Callout longer than one page
> Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.
>
> Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.
>
> Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.
>
> Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.
>
> ```sh
> kubectl rollout status deployment/api --namespace production --timeout=600s && kubectl get pods --namespace production --selector app=api --output wide
> ```
>
> Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

> [!warning]- A folded callout prints open
> Its content is part of the export even though it is folded in the app.

## Quotation

> Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

## Images

A landscape and a portrait; neither is cut at the edge of the page.

![[peru-lagoon.jpg]]

![[peru-alley.jpg]]

![[peru-oasis-panorama.jpg|hero]]

## Embedded note

![[Embed source]]

## Headings near the foot of a page

Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

### Third level

Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

#### Fourth level

Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

##### Fifth level

Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

###### Sixth level

Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.

## Closing

Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page. Printing should keep paragraphs whole where it can, never leaving a single line stranded at the foot or head of a page.
