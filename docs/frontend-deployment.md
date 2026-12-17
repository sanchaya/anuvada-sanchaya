# Frontend CI and deployment

The frontend is dependency-free and intentionally separated from acquisition and
verification jobs. The workflow `.github/workflows/frontend-pages.yml` never
includes candidate records, pipeline files, tests, or unpublished metadata
in the Pages artifact.

## One-time Pages setup

1. Open [repository Pages settings](https://github.com/sanchaya/anuvada-sanchaya/settings/pages).
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Merge the tested frontend and CI/deployment pull requests. The workflow runs
   automatically on a push to `main`. It can also be run manually from Actions
   after the workflow exists on `main`.
4. Open the **Frontend verification and Pages** workflow run in
   [Actions](https://github.com/sanchaya/anuvada-sanchaya/actions).
   The deploy job's environment URL is the published site, normally
   https://sanchaya.github.io/anuvada-sanchaya/.

GitHub Pages must be enabled before the deployment can complete. If
organization policies prevent enabling Pages or require manual deployment
approval, resolve that in the repository settings. Do not change the custom
domain/DNS until the default GitHub Pages URL has been verified.

## CI contract

- A checkout without `index.html` logs a skip; it does not manufacture or deploy a preview.
- When the frontend is present, Node 22 runs `node --test tests/frontend.test.mjs`.
- The artifact contains only root `index.html`, `assets/frontend/`, optional public
  `assets/branding/`, and `.nojekyll`. Keep assets under these directories.
  Symbolic links are rejected.
- Pull requests are verified but cannot deploy; only pushes to `main` or
  a manually dispatched run on `main` can deploy.
- Add new public file locations consciously to the allowlist and verify they
  contain only public information before publishing.
