---
cssclasses:
  - composure-portfolio
patchwork-captions: under
---
# Patchwork compatibility (Portfolio)

Checks that Composure leaves the Patchwork plugin's layouts alone. Needs Patchwork installed and enabled; without it the galleries below are plain consecutive images and the collage is an ordinary callout. Compare widths, gaps and positions with the default theme. Captions under the gallery pictures come from the `patchwork-captions` property.

## A justified gallery

Five pictures on consecutive lines become one gallery whose rows run edge to edge.

![[china-canal-arch.jpg|Looking down the canal through a stone bridge]]
![[china-canal-bridge.jpg|A covered bridge over a side canal]]
![[china-canal-square.jpg|Whitewashed houses on the back canals]]
![[china-lanterns.jpg|Lotus lanterns over the chrysanthemum beds]]
![[china-pagoda.jpg|A pavilion among the trees]]

## A template collage

> [!collage-3g]
> ![[peru-silencio.jpg|The Silencio arch]]
> ![[peru-dunes.jpg|The dunes above the lagoon]]
> ![[peru-alley.jpg|Calle Córdoba]]

## An automatic collage with overlaid captions

> [!collage|pw:captions=overlay]
> ![[peru-oasis-panorama.jpg|The lagoon and the dunes behind it]]
> ![[peru-lagoon.jpg|Palms around the lagoon]]
> ![[china-forbidden-hall.jpg|A hall on its marble terrace]]

## A floated picture

![[china-moon-gate.jpg|A moon gate in the garden wall|pw:float=right,38]]
We were at the gate of the garden when it opened and had the western paths almost to ourselves for an hour. Every doorway is placed to frame something, and the round moon gates are the best of them: you step through one and the next garden arrives already composed.

By ten the tour groups had arrived, so we crossed town to a smaller garden and sat in a pavilion with tea, watching the carp for longer than we would like to admit. The text wraps beside the picture in Reading View and in print.

## A centred picture with a caption

![[china-canal-arch.jpg|Under a stone bridge|pw:center|pw:captions|360]]

The end of the fixture.
