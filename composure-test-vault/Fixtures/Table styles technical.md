---
cssclasses:
  - composure-technical
  - composure-table-grid
  - composure-table-small
  - composure-table-nowrap
  - composure-table-striped
tags:
  - fixture
  - tables
---
Table style classes go in `cssclasses` and change every table in the note. This note's classes are listed in its Properties.

## A narrow table

| Stop | Days |
|---|---:|
| Cusco | 3 |
| Ollantaytambo | 2 |
| Aguas Calientes | 1 |

## A numeric table

| Region | Visitors | Change | Share | Revenue (USD) | Nights | Note |
|---|---:|---:|---:|---:|---:|---|
| Cusco and the Sacred Valley | 1,204,551 | +11.2% | 41.7% | 311,908,120.50 | 4.1 | The gateway to Machu Picchu, busiest from May to September |
| Lima | 987,113 | +3.4% | 34.2% | 198,440,771.00 | 2.3 | Most arrivals pass through on the way south |
| Arequipa and Colca | 311,870 | −1.8% | 10.8% | 61,117,902.25 | 2.9 | Canyon treks and the white city |
| Puno and Lake Titicaca | 201,446 | +0.6% | 7.0% | 28,771,318.75 | 1.7 | Island homestays |
| Ica and Paracas | 111,019 | +21.5% | 3.8% | 17,005,661.10 | 1.2 | Dunes, wine and the coast |
| Amazonas | 71,201 | +8.0% | 2.5% | 9,640,221.40 | 3.6 | Kuélap and the cloud forest |

## A table of text

| Task | Owner | Status |
|---|---|---|
| Book the train to Aguas Calientes for the morning of day five | Ana | Done |
| Confirm the altitude plan with everyone, including rest days | Ben | In progress |
| Print permits | Ana | Not started |

## A Bases table

```base
views:
  - type: table
    name: Demo notes
    filters:
      and:
        - file.inFolder("Demo")
    order:
      - file.name
      - file.size
      - file.ext
```

Text continues after the tables.
