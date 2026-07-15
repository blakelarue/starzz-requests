# Starzz Entertainment Song Request Site

A mobile-first static website for collecting regular song requests or karaoke signups and opening a prefilled SMS to **+1 737-444-6939**. No server or database is required.

## What is included

- `index.html` — page content
- `styles.css` — responsive design and styling
- `script.js` — request-type selection, validation, SMS message creation, and payment-number copying
- `assets/` — Starzz logo and visual reference

## Publish the site

Upload the entire `starzz-song-request` folder to any static host. Good options include Netlify Drop, Cloudflare Pages, GitHub Pages, or the public web folder supplied by your existing web host. Keep the files and `assets` folder together.

For a quick local preview, open `index.html` in a browser. SMS links are best tested on a real phone.

## SMS limitations

The request button uses an `sms:` link because this site has no backend. On phones and tablets with a configured messaging app, it opens a new text addressed to **737-444-6939** with the request prefilled. The customer must still tap **Send**; websites cannot silently send texts.

Desktop browsers, tablets without SMS support, and some in-app browsers may not know how to open an `sms:` link. If that happens, the customer can manually text the displayed number. Browser and operating-system behavior can vary.

## Donation links

- Venmo opens the public profile for `@blake4reel`.
- Apple Pay and Zelle copy `512.316.8777` for the customer to paste into the relevant app. Apple Pay does not provide a universal public web-payment link for sending money to a phone number.

## Updating details

The SMS number and message format are in `script.js`. Payment details and website links are in `index.html`.
