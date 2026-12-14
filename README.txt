TETA HOSTING WEBSITE

1. EDIT site-assets/config.js
   - Prices and plan limits are examples. Put in your real ones.
   - Add your WhatsApp number and/or support email, or orders can only be copied.
2. CHECK the wording matches what you really offer: SSL, backups, VPS root access,
   site migration, email plans, "2 months free" (in build of pages: search "2 months"),
   and the three policy pages (marked Draft).
3. UPLOAD
   Your domain already runs a billing app at /login. Back it up first.
   Copy these files into the web root next to the app. Do not delete the app's files.
   The app currently sends "/" to /login, so change that route (or set the web server
   to serve index.html for "/") while leaving /login and the app's other routes alone.
   All new assets are in site-assets/ to avoid name clashes.
4. 404.html works if your web server is set to use it for missing pages.
