# AqifX HTML Deploy

A small Netlify-hosted HTML publisher. It stores each uploaded HTML document in Netlify Blobs and serves it at `https://YOUR-SITE.netlify.app/slug`.

## Deploy

1. Put this project in a GitHub repository.
2. Import that repository in Netlify and deploy it.
3. In Netlify, open **Project configuration → Environment variables**.
4. Add `DEPLOY_PASSWORD` with a strong private password. Do not put this password in source code or share it.
5. Trigger a new deploy so the function receives the variable.
6. Open your site's main URL to use the uploader.

Netlify installs the dependency from `package.json` during deployment.

## Notes

- Uploads are limited to 400 KB and one HTML file.
- A repeated slug updates/replaces the previous page at that URL.
- This starter stores the HTML document only. Separate CSS, JS, images and other asset files are not uploaded.
- Uploaded HTML is served as active web content. Only publish files you trust.
- Add authentication, rate limiting, quotas and moderation before allowing other people to use this as a public multi-user service.
