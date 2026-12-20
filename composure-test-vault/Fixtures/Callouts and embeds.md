---
cssclasses:
  - composure-editorial
tags:
  - fixture
  - callouts
aliases:
  - Callout fixture
date: 2026-12-12
---
## Callout types

> [!note]
> A note callout. Plain information that sits alongside the text.

> [!abstract] Abstract
> A summary of what follows.

> [!info]
> Information worth knowing.

> [!todo]
> Something still to do.

> [!tip]
> A useful hint.

> [!success]
> It worked.

> [!question]
> An open question.

> [!warning]
> Be careful here: this callout carries a functional warning colour.

> [!failure]
> It did not work.

> [!danger]
> Data can be lost.

> [!bug]
> A known defect.

> [!example]
> An example.

> [!quote] A travel notebook
> Leave room in the itinerary for the unexpected.

> [!note] A callout with a custom title and a long body
> The body wraps across several lines so the padding, the measure and the relation to the surrounding paragraphs can be judged. It contains **bold**, *italic*, `inline code` and a [[Headings|link]].

## Folding

> [!tip]- Collapsed by default
> This content is hidden until the title is clicked.

> [!info]+ Expanded, but foldable
> This content can be folded by clicking the title.

## Nested callouts

> [!question] Outer callout
> The outer callout holds a nested one.
>
> > [!warning] Nested warning
> > A nested callout keeps its own boundary.
> >
> > > [!success] Third level
> > > Rarely needed.
>
> Back in the outer callout.

## Callout with rich content

> [!example] Deployment checklist
> 1. Check the status page.
> 2. Note the time.
>    - Nested item
>
> ```bash
> kubectl get pods -n example -o wide
> ```
>
> | Signal | Expected |
> | --- | --- |
> | Availability | Within SLO |
> | Latency | Under 300 ms |

## Embeds

A whole note:

![[Embed source]]

A heading section:

![[Embed source#Field notes]]

A block:

![[Embed source#^dawn-ferry]]

Text continues after the embeds.

## Math

Inline math: the area is $A = \pi r^2$ and the sum is $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ in the sentence.

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Mermaid

```mermaid
flowchart LR
    A[Alert fires] --> B{Recent deploy?}
    B -- Yes --> C[Roll back]
    B -- No --> D[Collect evidence]
    D --> E((Resolve))
```

```mermaid
sequenceDiagram
    participant U as User
    participant A as API
    participant D as Database
    U->>A: Request
    A->>D: Query
    D-->>A: Rows
    A-->>U: Response
    Note over A,D: Within 300 ms
```

## Raw HTML

<details>
<summary>A details element</summary>
Hidden content, revealed by the summary.
</details>

Press <kbd>Cmd</kbd> + <kbd>F</kbd> to search. Water is H<sub>2</sub>O and E = mc<sup>2</sup>. Some <mark>marked text</mark> in a sentence.

<div>A simple div with some text inside it.</div>

## Search target

The word harbour appears here, in the embed above, and once more: harbour.
