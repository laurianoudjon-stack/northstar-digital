# Northstar Digital website prototype

A static HTML/CSS/JavaScript proof of concept for the IU Cloud Computing project.

## Run locally
Open `index.html` in a browser. No build step or package installation is required.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and push the contents of this `website` folder.
2. In Cloudflare, open Workers & Pages and create a Pages project from the Git repository.
3. Select the production branch `main`.
4. For this plain static site, use build command `exit 0` and build output directory `/` (or the repository root, depending on the selected repository layout).
5. Deploy and verify the generated `*.pages.dev` URL.

The cloud deployment is not performed by this package. The account owner must complete it and capture the actual deployment URL and dashboard evidence for the final report.
