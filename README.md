# MK Music

Lessons, jam nights and live music in Milton Keynes. Plain HTML, CSS and JavaScript, with nothing to build or install.

## Put it live

Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save. It opens at https://2413003.github.io/mkmusic-site/ a minute later. A custom domain works without changing any links.

## Change what's on

Everything on the Live page comes from `assets/js/gigs.js`. One line is one gig:

    date | time | what | venue | price | 1 if people can join in | link

Past dates hide themselves. Update `CHECKED` at the top whenever you check the list, because the page shows that date. Skip one week of a regular night by adding `skip:['2027-01-06']` to it.

## How the forms work

Each one sends itself from the page to the MK contact address through FormSubmit (formsubmit.co), which emails it on. The first one makes FormSubmit send an "Activate Form" link, and it holds messages until that is clicked. If a form can't be sent, the page says so and offers the message to copy. Nothing is stored on the site.

## What the site promises

- You see the teacher and the price before you book.
- Teachers of under-18s are DBS checked.
- Everyone who joins gets an email when the first jam has a date.

## Files

- `assets/js/city.js` draws the grid squares as keys, `sound.js` plays them, `pads.js` holds the shapes
- `assets/js/mk.js` holds the contact address and the forms
- `assets/css/site.css` holds the look, with the colours at the top

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Sounds are listed in `assets/audio/CREDITS.txt`. The font is Sora, under the SIL Open Font License.
