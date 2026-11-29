# The L Station ChopHouse: website concept

This is a concept redesign for The L Station ChopHouse, 455 W North Ave, Chicago. Jason Kemp built it to show what the restaurant's site could do. It is not the restaurant's live site. Nothing here books a table, takes a payment or sends a message.

Facts on the pages (address, phone, hours, menu, prices, dress code, private dining minimums) were taken from thelstation.com, the restaurant's SevenRooms page and its private dining inquiry form on November 26, 2026. Check them again before launch.

## What it shows

- A Gold Room page that puts private dining on the site: the minimums table, a date check that shows the minimum for a date and party size, and an inquiry form.
- A reserve panel that hands off to SevenRooms with the party size and date already filled in.
- Dinner and Sunday brunch menus as text, with jump links.
- A phone layout with a Call, Reserve and Directions bar.
- A demo staff inbox at `#/admin` that lists what the forms saved.

## Folder map

```
index.html        all pages, shown one at a time by hash route
css/site.css      styles and color tokens (top of the file)
js/site.js        the SITE data block, then routing, forms and the demo inbox
img/              photos and the two "before" screenshots, all webp
README.md         this file
```

Routes: `#/home`, `#/menu`, `#/brunch`, `#/reserve`, `#/private`, `#/story`, `#/visit`, `#/admin`.

There is no build step. Open `index.html` in a browser, or serve the folder with any static server.

## How to edit

Open `js/site.js`. The `SITE` block at the top holds everything that changes often.

- **Hours:** edit `SITE.hours`. Each row has a label, the days it applies to (0 is Sunday, 6 is Saturday) and the text to show. Every hours table on the site updates.
- **Reservation link:** edit `SITE.links.reserve`. The site adds `?date=YYYY-MM-DD&party_size=N` to it.
- **Private dining minimums:** edit `SITE.privateDining.minimums`. The table and the date check both read from it.
- **Menus:** edit `SITE.menus.dinner` and `SITE.menus.brunch`. Each item has a name `n`, an optional description `d`, a price `p`, and optional `subs` for sizes or add-ons.
- **Phone, address, email, directions link:** these are plain text in `index.html`. Search for `366-2195`, `455 W North`, `info@thelstation.com` and `google.com/maps`.
- **Colors and fonts:** the `:root` block at the top of `css/site.css`.

## Photos to replace before launch

All photos below came from the restaurant's own public pages and are here for the concept preview only. Replace each with an owner-supplied photo before launch.

| File | Shows | Used on |
| --- | --- | --- |
| `img/room-booths-1800.webp` | Dining room, red booths and curtains | Home hero (desktop). Replace with owner-supplied photo before launch. |
| `img/room-booths-900.webp` | Same photo, smaller | Home hero, Story. Replace with owner-supplied photo before launch. |
| `img/room-booths-portrait.webp` | Same photo, cropped tall | Home hero (phone). Replace with owner-supplied photo before launch. |
| `img/short-ribs.webp` | Short ribs | Home. Replace with owner-supplied photo before launch. |
| `img/brunch-french-toast.webp` | Two French toast plates | Home brunch band. Replace with owner-supplied photo before launch. |
| `img/plate-1.webp` to `img/plate-4.webp` | Four plated dishes, cropped from one image | Home. Replace with owner-supplied photos before launch. |

Also needed from the owner: a photo of the Gold Room. The Private dining page has a labeled empty slot for it.

`img/before-mobile.webp` and `img/before-desktop.webp` are screenshots of the current site, used only inside the "About this concept" panel. Delete them at launch with the panel.

The restaurant's logo file is not used. The name is set in type.

## Put it on GitHub Pages

```
cd l-station-chophouse
git init -b main
touch .nojekyll
git add .
git commit -m "L Station ChopHouse website concept"
gh repo create jasonkemp21/l-station-chophouse --public --source=. --push
```

Then on GitHub: Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save. The site appears at `https://jasonkemp21.github.io/l-station-chophouse/` after a minute or two.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are. All paths are relative, so the site works from a project URL.

## The demo forms and inbox

The private dining form and the message form save to `localStorage` in the visitor's browser under the key `lsc_demo_inbox`. The inbox at `#/admin` reads that key. Nothing leaves the browser, and there is no login.

In production this needs a real backend: a database table for inquiries, an email to the events team on each new one, and a staff sign-in for the inbox. Jason has used Supabase auth and a Supabase table for this on other sites.

## Launch checklist

- [ ] Owner confirms hours (including Monday), the booking system, the menu and prices.
- [ ] Replace every photo listed above with owner-supplied photos. Add the Gold Room photo.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Remove the concept strip, the footer concept note and the "About this concept" panel. Each is marked with a `LAUNCH` comment in `index.html`.
- [ ] Change the `<title>` to the restaurant's name and write a real meta description.
- [ ] Add LocalBusiness (Restaurant) schema with name, address, phone, hours, menu and reservation links.
- [ ] Swap the demo forms for a real backend and put the inbox behind a staff sign-in.
- [ ] Point thelstation.com at the new host and redirect the old page addresses.
- [ ] Test the SevenRooms hand-off, tap to call and directions on a phone.
