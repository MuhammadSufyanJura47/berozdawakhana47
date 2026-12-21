# Behroz Dawakhana — SEO Practical Project

Static multi-page website built with HTML5, CSS3, JavaScript and Bootstrap 5. Intended for deployment to Vercel static hosting.

## Important before publishing
1. The deployed domain is `https://behrozdawakhana.vercel.app/`; canonical URLs, `sitemap.xml`, and `robots.txt` use this domain.
2. This is an academic concept, not a verified operating Dawakhana. Do not invent a real address, phone, email, opening hours, founder credentials, registration, reviews or testimonials.
3. Product names in the demo catalogue are existing traditional product names seen in public herbal catalogues. They are NOT confirmed Behroz stock, manufacturer products or endorsements. Verify genuine product packaging, manufacturer, ingredients, registration/status, warnings and availability before public display.
4. Connect the contact form to a real service before treating it as functional. Currently it is a front-end demo.
5. Do not add fake backlinks, fake Google reviews or fake business listings. Off-page SEO evidence must be earned and genuine.
6. Do not make disease cure claims. DRAP guidance and applicable Pakistani laws must be checked before publishing any therapeutic-goods advertising.

## Run locally
Open `index.html` in a browser. For best local testing, use VS Code Live Server or another static local server. No build step is required.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. In Vercel, choose **Add New → Project**, import the repository.
3. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (project root).
4. Deploy. Vercel assigns a free `*.vercel.app` domain and provides HTTPS.
5. Update canonical URLs, `robots.txt` and `sitemap.xml` with the assigned domain, commit and redeploy.
6. Add the deployed site to Google Search Console and submit `/sitemap.xml`.

## SEO implementation map
- On-page: unique title and meta description, canonical URL, Open Graph metadata, one main H1, logical H2s, descriptive links, descriptive image alternatives (decorative CSS illustrations are marked accordingly), meaningful content and internal links.
- Technical: responsive Bootstrap layout, semantic HTML, robots.txt, sitemap.xml, HTTPS after deployment, clean page hierarchy, lightweight CSS/JS, mobile layout.
- Structured data: add only after real business details are verified. Do not publish fabricated LocalBusiness/MedicalBusiness schema.
- Off-page: build authentic citations/mentions only after the business identity and contact details are confirmed.

## Evidence workflow
Use `seo-evidence/SCREENSHOT-REGISTER.md` to record each technique. Capture the real browser/tool output after deployment or implementation. Do not use mock screenshots as proof.
