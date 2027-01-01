# Yeganeh Ghatee — A story still unfolding

Standalone export of approved portfolio version 3. No backend, account
authentication, environment variables, package installation, or build step is
required. It includes all of the site's images, avatar sprites, case studies,
and PDF resume.

## Local preview
Open index.html in your browser, or serve this directory as a static site
(e.g. `python3 -m http.server 8000` and open http://localhost:8000).

## GitHub and Vercel
1. Create a GitHub repository (private is recommended). Upload the extracted
   files **and the assets folder**, not the ZIP itself. index.html must be in
   the top-level project directory.
2. In Vercel, import the repository as a new project.
3. Framework Preset: Other. Root Directory: repository root.
   Override the Build Command and leave the field empty. No install or
   environment variables are needed. Output Directory: . (project root).
4. Deploy. Test the animated journey, each case study, responsive layout and
   the PDF resume.
5. In Vercel's project settings, add your own domain under Domains, and use the
   DNS record values Vercel displays at the domain's active DNS provider.

The portfolio can be publicly accessible when hosted independently, even
with a private GitHub repository. Check that the included resume and contact
information are appropriate for the intended audience before deployment.

## Editable files
- index.html: page structure
- style.css: layout, palette, and responsive styling
- app.js: career journey and animations, case studies, metrics and interactions
- assets/: crayon artwork, avatar/brand drawings, and resume
