# Easy Timetable (Personal)

A static, single-page class timetable for **Year 3 Artificial Intelligence** at
**London Metropolitan University**. It shows the current day's schedule, lets you
browse every day of the week, and highlights the class that is happening now or
coming up next. Everything is plain HTML, CSS, and JavaScript, so there is no
framework and no build step.

---

## Overview

The timetable is a single `index.html` page styled like a pastel paper sheet
clipped to a board. All schedule data lives in a JavaScript array in `script.js`.
When the page loads it reads the visitor's local date, selects the matching day,
and renders the classes in chronological order. A small timer keeps the view
fresh, so the "happening now" and "up next" indicators stay accurate without a
manual refresh.

## Features

- **Today detection** - opens automatically on the current weekday.
- **Day tabs** - switch between Sunday and Saturday; the current day is marked
  and a "back to today" button returns you after exploring other days.
- **Live status** - classes get a `happening now` or `up next` tag based on the
  current local time.
- **Class details** - each card shows the time range, class type, module title,
  module code (when present), lecturer, room, block, and group.
- **Type badges** - dedicated `Internship` and `FYP` pills make special classes
  easy to spot, alongside the normal type label (Workshop, Lecture, Tutorial).
- **Empty states** - clear messages for days with no classes.
- **Auto refresh** - the panel re-renders every minute and reloads automatically
  when the calendar day changes.
- **Torn-paper effect** - a generated `clip-path` gives the sheet a hand-torn edge
  that recalculates whenever the paper is resized.
- **Decorative theme** - inline SVG stars, hearts, and flowers, a golden clipboard
  clip, and a subtle paper texture.
- **Responsive layout** - a narrow, centered column that respects mobile
  safe-area insets and scales decoration on small screens.
- **Accessible markup** - the tabs use `role="tablist"` / `role="tab"` with
  `aria-selected`, the panel is a live region, and interactive controls have
  visible focus outlines.

## Tech stack

| Layer      | Used                                                        |
|------------|-------------------------------------------------------------|
| Markup     | HTML5, inline SVG symbol sprites                            |
| Styling    | CSS3 custom properties, flex/grid, `clip-path`, data-URI SVG |
| Behaviour  | Vanilla JavaScript (ES6+)                                   |
| Fonts      | Google Fonts: Gaegu and Patrick Hand                        |
| Hosting    | Any static host (documented for Vercel)                     |

No package manager, bundler, or server-side code is required.

## Project structure

```
.
|-- index.html    Page shell, SVG sprites, header, tab/panel containers
|-- style.css     Pastel clipboard theme, layout, cards, responsive rules
|-- script.js     Schedule data and all rendering/time logic
|-- README.md     This document
`-- .gitignore    Ignores .DS_Store, node_modules and .vercel
```

## Schedule data model

Classes are defined in `CLASSES` inside `script.js`. Each entry is an object with
these fields:

| Field        | Required | Description                                              |
|--------------|----------|----------------------------------------------------------|
| `d`          | yes      | Day index: `0` = Sunday ... `6` = Saturday               |
| `s`          | yes      | Start time, 24-hour `"HH:MM"`                            |
| `e`          | yes      | End time, 24-hour `"HH:MM"`                              |
| `type`       | yes      | Workshop, Lecture, or Tutorial                           |
| `title`      | yes      | Module / class title                                     |
| `code`       | no       | Module code (e.g. `CU6051NI`); hidden when absent        |
| `lec`        | no       | Lecturer name; hidden when absent                        |
| `room`       | no       | Room; hidden when absent                                 |
| `block`      | no       | Building / block; hidden when absent                     |
| `group`      | no       | Group or cohort; hidden when absent                      |
| `internship` | no       | `true` adds the yellow `Internship` badge                |
| `fyp`        | no       | `true` adds the green `FYP` badge                        |

Example:

```js
{
  d: 1,
  s: "11:00",
  e: "13:00",
  type: "FYP",
  title: "FYP Class",
  block: "London",
  room: "SR - 04 - Tower of London",
  fyp: true
}
```

## How it works

- `mins("HH:MM")` converts a time string to total minutes for sorting and
  comparisons.
- `fmt("HH:MM")` renders a friendly 12-hour label (for example `11:00 AM`).
- `esc(value)` escapes text before it is inserted into HTML.
- `render()` builds the day tabs and the class cards for the selected day,
  sorting by start time and marking the live / next class.
- `tear()` generates a seeded, slightly irregular polygon and applies it as the
  paper's `clip-path`.
- A `ResizeObserver` re-runs `tear()` on resize, and a `setInterval` refreshes
  the view every 60 seconds.

## Run locally

Because everything is static, you can just open `index.html` in a browser. To
serve it over HTTP instead (recommended for consistent behavior):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New... > Project** and import `easy-timetable-personal`.
3. Set **Framework Preset** to **Other** (no framework).
4. Leave **Build Command** empty and set **Output Directory** to the project root (`.`).
5. Click **Deploy**. Vercel serves `index.html` directly.

## Customizing

- **Add or edit classes:** update the `CLASSES` array in `script.js` and keep
  times sorted or let the renderer sort them.
- **Change the heading:** edit the `h1` and subtitle in `index.html`.
- **Restyle the theme:** adjust the CSS custom properties at the top of
  `style.css` (background, paper, ink, accent, and pill colors).

## Notes and limitations

- The timetable is static; schedule changes require editing `script.js`.
- Times are interpreted in the visitor's local time zone.
- The page is designed for one personal timetable rather than multiple users.

This is a personal project and does not currently declare a license.
