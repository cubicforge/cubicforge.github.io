// Static hosts answer an unknown path with 404.html: a copy of index.html lets the Vue router open
// any page of the site from a direct link (GitHub Pages, GitLab Pages, Cloudflare Pages...).
import fs from 'node:fs';
fs.copyFileSync('dist/index.html', 'dist/404.html');
