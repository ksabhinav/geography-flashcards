# Flashcards

Spaced repetition flashcards in plain HTML, served by GitHub Pages. It works like Anki (Again, Hard, Good, Easy, with growing intervals), but every card is HTML, so cards can carry maps and diagrams.

Live at: https://ksabhinav.github.io/geography-flashcards/

## Decks

- `decks/ncert11-geo-ch07.js`: NCERT Class XI, Fundamentals of Physical Geography, chapter 7.
- `decks/ncert11-geo-ch08.js`: the same book, chapter 8.

## Adding a deck

1. Add a file in `decks/`, for example `decks/ncert11-geo-ch08.js`.
2. Add its file name to `decks/manifest.js`.

```js
FC.deck({
  id: 'ncert11-geo-ch08',            // never change once the deck has been studied
  title: 'Ch 8: Solar Radiation, Heat Balance and Temperature',
  group: 'NCERT XI · Fundamentals of Physical Geography',
  figs: { name: '<svg viewBox="0 0 600 300">...</svg>' },
  cards: [
    { id: 'c01', t: 'Topic tag', q: 'Short front', a: 'Back, <b>HTML allowed</b>', n: 'Optional note', fig: 'name', hl: 'key1 key2' }
  ]
});
```

- A card's `id` must stay the same when its text is edited, so progress is kept.
- `fig` is a picture for the back: a name from `figs`, raw SVG, or a function that returns SVG. `qfig` does the same for the front.
- `hl` lights up the parts of the picture marked `data-k="key"` and dims the rest, so one picture can serve many cards.
- Pictures can use the shared classes in `index.html` (`f-cool`, `f-warm`, `f-neu`, `s-ink`, `tx`, `tb`, `ts` and so on), which follow light and dark mode.

## On a phone

Open the site in the phone's browser and add it to the home screen (Chrome: menu, Install app or Add to Home screen. Safari: Share, Add to Home Screen). It then opens full screen like an app and works offline after the first visit.

In a study session, tap the card to see the answer, then swipe right for Good or left for Again. Hard and Easy are on the buttons.

## Progress

Progress is stored in the browser (localStorage), per device. Export and Import on the home screen move it between devices.
