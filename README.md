# Shed30 website

The Shed30 homepage, built with Next.js, React and Tailwind CSS. Hosted on Netlify at shed30.com.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Where things live

- `app/page.tsx`: all the homepage sections and their text
- `components/ToolShed.tsx`: the toolshed wall and the pop-up text for each tool
- `components/ContactForm.tsx`: the contact form (uses Netlify Forms)
- `public/images/`: logo, photos, project images and icons
- `public/__forms.html`: tells Netlify about the contact form. Don't delete it.

## Publishing changes

Push to GitHub and Netlify rebuilds the site automatically:

```bash
git add .
git commit -m "Describe your change"
git push
```

---

## Examples page and sample sites

`/examples` is a gallery of 12 sample websites for made-up New Zealand businesses. Each card opens a write-up and links to a full multi-page sample site.

| To change | Edit this |
|---|---|
| Gallery cards, write-ups, industry filters | `app/examples/samples.ts` |
| A sample site's text, prices, listings | `app/examples/<site>/data.ts` |
| A sample site's photos | Replace the file in `public/images/examples/<site>/` with one of the same name |
| Shared banner, menu, forms, icons | `components/examples/` |

The sample sites are: ridgeview-builders, flower-room, tui-ridge, little-explorers, metro-auto-care, balance-wellness, anna-reed-photography, harbourpoint-accounting, makers-shed, greenscape-landscaping, pixel-forge and coastal-realty.

Every sample site shows a "Sample website made by Shed30" banner, uses fake phone numbers and `.example` email addresses, and tells search engines not to index it. Forms look real but don't send anything.

To add a real project to the gallery, copy an entry in `samples.ts`, set `sample: false`, and point `image` (and `site`, if there is one) at the real work.
