# Mahin Nadir — Sprint Hub

A responsive, single-page technical portfolio and consulting site. It uses plain HTML, CSS, and JavaScript and deploys directly to GitHub Pages without a build step.

## Deploy in 3 steps

1. **Personalize the site.** The Cal.com inline embed and booking links in `index.html` are configured for `mahin-nadir-sprint-hub/15min`; update the embed's `calLink` and both Cal.com URLs if your event changes. In `script.js`, replace the email, GitHub, LinkedIn, and availability-month values with your own. Replace the illustrative case studies in `index.html` with verified project details and metrics.
2. **Publish with GitHub Pages.** Push `index.html`, `styles.css`, `script.js`, and `README.md` to the root of a GitHub repository. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose your publishing branch and the **/(root)** folder, then save.
3. **Add billing when ready.** After agreeing on a scope, set `POLAR_CHECKOUT_URL` in `script.js` to your Polar.sh product or checkout URL. The client portal link stays hidden until that value is set. Open the GitHub Pages URL shown in **Settings → Pages** to verify the live site.
