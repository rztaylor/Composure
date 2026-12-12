---
cssclasses:
  - composure-technical
tags:
  - travel
  - south-africa
  - plan
  - photography
trip: Cape Peninsula and Eastern Cape
dates: 2027-03-06 to 2027-03-16
status: booked
travellers: 2
budget-zar: 68000
patchwork-captions: overlay
patchwork-radius: 0
patchwork-gap: 4
---
> [!info] This page uses Patchwork
> The collage and the gallery in the shot list are laid out by [Patchwork](https://github.com/rztaylor/Patchwork), a separate plugin for picture layouts, enabled in this vault. Composure does not need it. Without Patchwork the pictures are shown one under another, in order, and nothing is lost.

**Scope.** The working plan for a ten-day photography trip: itinerary, shot list, kit, the nightly backup routine and the light calculations. This is the document we take on the road; the story of the trip will be written afterwards.

> [!info] Status: booked
> Flights, car and all accommodation confirmed. Open items are tracked in [[#Checklist]].

## 1. Itinerary

| Day | Date | Base | Plan | Golden hour (approx.) |
| ---: | --- | --- | --- | --- |
| 1 | Sat 6 Mar | Cape Town | Arrive; Table Mountain cableway if clear | 19:10 |
| 2 | Sun 7 Mar | Cape Town | Sunrise from Signal Hill; city and waterfront | 06:40 / 19:09 |
| 3 | Mon 8 Mar | Simon's Town | Chapman's Peak drive; Boulders Beach penguins | 06:41 / 19:07 |
| 4 | Tue 9 Mar | Simon's Town | Cape Point at opening; Cape of Good Hope walk | 06:42 / 19:06 |
| 5–6 | 10–11 Mar | Route 62 | Drive east, two nights on the road | — |
| 7–9 | 12–14 Mar | Eastern Cape reserve | Game drives at dawn and dusk | 06:30 / 18:55 |
| 10 | Mon 15 Mar | Gqeberha | Drop car; overnight | — |
| 11 | Tue 16 Mar | — | Fly home | — |

```mermaid
gantt
    title Trip phases
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Peninsula
    Cape Town        :a1, 2027-03-06, 3d
    Simon's Town     :a2, after a1, 2d
    section Transit
    Route 62         :a3, after a2, 2d
    section Bush
    Reserve          :a4, after a3, 3d
    Gqeberha and fly :a5, after a4, 2d
```

## 2. Shot list

### 2.1 Peninsula

1. **City from above.** Table Mountain upper station, looking north over the City Bowl to Robben Island. Needs clear air: go on the first calm morning, not the last.
2. **Cape Point.** From the old lighthouse path, looking down on Dias Beach. Arrive at gate opening; the light is behind you until about 10:00.
3. **African penguins at Boulders.** Eye level from the boardwalk, long lens, wait for a head turn.

> [!collage|pw:radius=0 pw:gap=4 pw:captions=overlay]
> ![[south-africa-cape-town.jpg|1 · City Bowl from the upper station]]
> ![[south-africa-cape-point.jpg|2 · Dias Beach from the lighthouse path]]
> ![[south-africa-penguin.jpg|3 · African penguin, Boulders]]

> [!warning] Boulders Beach
> The colony is a protected area. Stay on the boardwalks, no flash, and never step between a penguin and the sea.

### 2.2 Bush

4. **Rhino at a waterhole.** Side-on, low angle from the vehicle, with the water line in frame.
5. **Zebra portrait.** Vertical, tight, against dry grass; the stripes do the work.
6. **Anything at dusk.** Backlit dust after the vehicles stop.

![[south-africa-rhino.jpg|4 · White rhino at the waterhole]]
![[south-africa-zebra.jpg|5 · Plains zebra, vertical frame]]

## 3. Kit

| Item | Qty | Weight (g) | Notes |
| --- | ---: | ---: | --- |
| Camera body | 2 | 1,340 | Second body as backup and for the wide lens |
| 24–70 mm f/2.8 | 1 | 805 | Peninsula workhorse |
| 100–400 mm | 1 | 1,395 | Penguins and game drives |
| Beanbag | 1 | 60 | Filled on arrival with rice; empty in the luggage |
| Batteries | 6 | 300 | Charge every night; see [[#4. Nightly routine]] |
| SD cards, 128 GB | 6 | 12 | Never format a card until it is on two drives |
| SSD, 2 TB | 2 | 120 | One travels on each person |
| **Total** | | **4,032** | Under the 7 kg cabin limit with the bag |

## 4. Nightly routine

Run every evening, before dinner, whatever the day was like.

- [ ] Put all batteries on charge
- [ ] Copy every card to **both** SSDs
- [ ] Verify the copies (checksums match)
- [ ] Rename by capture time
- [ ] Only then mark the card *safe to format*

```bash
#!/usr/bin/env bash
# offload.sh: copy a card to both drives, verify, and rename by capture time
set -euo pipefail

CARD="/Volumes/CARD"
DAY="$(date +%F)"

for DRIVE in /Volumes/SSD-A /Volumes/SSD-B; do
  DEST="$DRIVE/cape-2027/$DAY"
  mkdir -p "$DEST"
  rsync -a --checksum --progress "$CARD/DCIM/" "$DEST/"
done

# Same files on both drives?
diff <(cd /Volumes/SSD-A/cape-2027/"$DAY" && find . -type f -exec shasum {} + | sort) \
     <(cd /Volumes/SSD-B/cape-2027/"$DAY" && find . -type f -exec shasum {} + | sort)

# Rename to 2027-03-08_0712_0042.CR3 on drive A (the working copy)
exiftool -r '-FileName<DateTimeOriginal' -d '%Y-%m-%d_%H%M_%%4c.%%e' \
  /Volumes/SSD-A/cape-2027/"$DAY"
```

```mermaid
flowchart LR
    Card[(SD card)] --> A[SSD-A]
    Card --> B[SSD-B]
    A --> V{Checksums<br>match?}
    B --> V
    V -- yes --> F[Card safe to format]
    V -- no --> R[Copy again; keep card]
```

## 5. Light and exposure

Exposure value at ISO 100, for aperture $N$ and shutter time $t$ in seconds:

$$
EV_{100} = \log_2 \frac{N^2}{t}
$$

| Situation | EV₁₀₀ | Starting point |
| --- | ---: | --- |
| Bright sun on sand or sea | 16 | f/11, 1/500 s, ISO 100 |
| Open shade, penguins under rocks | 12 | f/5.6, 1/125 s, ISO 100 |
| Game drive at dusk | 8 | f/5.6, 1/250 s, ISO 3200 |

For moving animals, hold the shutter at about $1/(2f)$ for a lens of focal length $f$: **1/800 s** at 400 mm, and let the ISO rise.

## Checklist

- [x] Flights booked
- [x] Car hire with gravel-road cover
- [x] Reserve: three nights, two drives a day
- [ ] Table Mountain cableway: buy on the day (weather)
- [ ] Order spare camera battery
- [ ] Print this plan; it works offline, the reserve's signal does not

---

| Contact | When | Number |
| --- | --- | --- |
| Car hire roadside assistance | Breakdown | On the rental agreement |
| Reserve lodge | Late arrival | In the booking confirmation |
| Emergency (from a mobile) | Always | 112 |
