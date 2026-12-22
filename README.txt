PROGALAXY WEBSITE REBUILD

Files:
- index.html: page entry point
- style.css: responsive visual design
- space3d.js: Three.js 3D planetary scene
- app.js: page navigation and Supabase authentication

INSTALLATION:
1. Back up your current repository first.
2. Replace index.html, style.css and app.js with these versions.
3. Add space3d.js to the same folder as index.html.
4. Commit and push all four files to GitHub Pages.
5. Open the site and allow a moment for the Three.js library and planet textures to load.

NOTES:
- Uses the existing Supabase project URL and publishable key supplied in the chat.
- Never add a Supabase service_role key to frontend code.
- Three.js and planet texture files load from public CDNs, so the first load requires internet.
- Planet texture URL availability can change; if one texture fails, that planet will render with a fallback material.
- Comics, store catalogue, child profiles, payments and admin functions are labelled as not yet available; they are not falsely represented as connected.
- This is a frontend rebuild, not a complete production launch. Test authentication redirects and Supabase email settings before publishing.
