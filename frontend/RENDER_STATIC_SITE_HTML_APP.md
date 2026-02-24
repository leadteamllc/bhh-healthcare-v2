# Render static site settings for html_app

Use these settings when deploying the `frontend` directory described below:

```
frontend/
├── css/
├── pages/
├── index.html
├── package.json
└── tailwind.config.js
```

## Render settings

- **Service type**: Static Site
- **Root Directory**: `frontend`
- **Build Command**: `npm install && npm run build:css`
- **Publish Directory**: `.`

## Notes

- The build step compiles Tailwind into `css/main.css` using the `build:css` script defined in `package.json`.
- Because the build output is written in place, publish the root of `frontend` rather than a separate `dist/` folder.
- If you add client-side routing later, add a rewrite rule to serve `/index.html` for `/*`.
