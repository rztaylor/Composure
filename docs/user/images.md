# Images

[Guide index](README.md) · Previous: [Writing](writing.md) · Next: [PDF export, narrow panes and phones](export-and-mobile.md)

Photographs are shown whole: never cropped, filtered or rounded, never wider than the note and, unless you give a size, never taller than 80% of the window.

## One image

```markdown
![[harbour.jpg]]
```

In Technical and Editorial an image is at most as wide as the text. In Portfolio it may be wider, up to 1100px (or the text width, if that is wider), centred on the text.

![A landscape photograph as wide as the text](../media/guide/image-landscape-editorial.jpg)
*Editorial, Reading View, light, in a 1400px window.*

![The same photograph in Portfolio, wider than the text above it](../media/guide/image-landscape-portfolio.jpg)
*Portfolio, Reading View, light, same window.*

## Sizes

Obsidian's size syntax is kept as it is: a width, or a width and height, after the pipe.

```markdown
![[harbour.jpg|300]]
![[harbour.jpg|300x200]]
```

![Photographs at explicit sizes, smaller than the text width](../media/guide/image-sizes.jpg)
*Editorial, Reading View, light.*

## Stacked and side by side

Put images on consecutive lines to stack them with a small gap. Put them on one line to set them side by side.

```markdown
![[palace.jpg]]
![[gate.jpg]]

![[palace.jpg]] ![[turtle.jpg]]
```

![Photographs stacked a small gap apart, and two side by side](../media/guide/image-consecutive.jpg)
*Portfolio, Reading View, light.*

## Hero images

To let one image run the full width of the pane, in any note style, write `hero` after the pipe:

```markdown
![[harbour.jpg|hero]]
```

![A photograph running the full width of the pane, beyond the text column](../media/guide/image-hero.jpg)
*Portfolio, Reading View, light.*

A hero image is never enlarged past its own size: on a pane wider than the photograph it keeps its natural width, centred. Export heroes at least as wide as the widest screen you care about, for example 2400px. `hero` takes the place of the image's alt text, so a screen reader reads "hero".

## Captions

Alt text is never shown as a caption. A caption comes from real caption markup, `<figure>` and `<figcaption>`, or from Patchwork:

```html
<figure>
  <img src="images/oasis.jpg" alt="Palm trees around a pool in the desert">
  <figcaption>The oasis at dusk.</figcaption>
</figure>
```

![A photograph with a small, muted caption beneath it](../media/guide/image-caption.jpg)
*Portfolio, Reading View, light.*

## Patchwork galleries and collages

[Patchwork](https://github.com/rztaylor/Patchwork) is a separate plugin for galleries and collages. Composure does not need it, and styles its blocks to match when it is installed: in Portfolio, galleries and collages may use the same wide canvas as images, and their captions are small and muted. Use Patchwork 1.1.2 or later, which keeps short gallery rows barely cropped at that width and always shows a gallery when its note opens. Patchwork's own layouts are otherwise unchanged.

![A gallery of photographs in justified rows with small captions](../media/guide/patchwork-gallery.jpg)
*Portfolio with a Patchwork gallery, Reading View, light.*

![A collage of photographs arranged from a template](../media/guide/patchwork-collage.jpg)
*Portfolio with a Patchwork collage, Reading View, light.*

## Other media

Audio, video and PDF embeds keep Obsidian's behaviour.

Next: [PDF export, narrow panes and phones](export-and-mobile.md)
