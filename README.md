# Amanda Shoes website

Pages: index.html, shop.html, about.html, contact.html
Keep style.css, script.js and the images folder in the SAME folder as the pages, with these exact names.

## Edit in one place: the CONFIG block at the top of script.js
- name, phone, whatsapp (country code, no + or 0: 2349157038237), email, address, hours
- email is a placeholder (hello@example.com). Change it.
- orderEndpoint / contactEndpoint: paste a Formspree form URL to receive online orders and messages by email.
  While empty, the forms say honestly that nothing was sent, and customers use WhatsApp.
- showPlaceholderProducts: false hides the drawn "Photo coming soon" products.
- showSampleNotice: false removes the sample-content notes once real content is in.

## Products and reviews
PRODUCTS and REVIEWS are lists in script.js. Add a photo to images/ and one line per product.
Replace the sample reviews with real customer words (remove `sample: true`).
