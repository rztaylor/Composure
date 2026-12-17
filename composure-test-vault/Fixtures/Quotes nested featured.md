---
cssclasses:
  - composure-editorial
---
A featured quote stands on its own, like a hero image. Inside another callout it is an ordinary quote callout.

> [!quote|feature]
> Case 1. Top level: a featured quote, as before.
> - Someone

> [!note] An outer note
> Text in the outer callout.
>
> > [!quote|feature]
> > Case 2. Nested in a callout: drawn as an ordinary quote callout.
> > - Someone

> [!note] Another outer note
> > [!tip|bare]
> > Case 3. Nested printed manual: still drawn as a printed manual.

> [!note] A third outer note
> > [!quote|bare feature]
> > Case 4. Nested `bare feature`: an ordinary printed manual.

> A plain quote around a callout.
>
> > [!quote|feature]
> > Case 5. Inside a plain quote: still a featured quote.
> > - Someone

Body text after the quotes.
