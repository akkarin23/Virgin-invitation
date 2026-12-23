# Your Virgin Voyage, On the House

Animated invitation page for the Comp$ Rewards Virgin Voyages 2027 campaign.
It is a plain static site (HTML, CSS and JavaScript, no build step), so it runs on GitHub Pages as is.

## Put it online with GitHub Pages

1. On github.com, click **New repository**. Give it a name, for example `virgin-voyages-2027`, choose **Public**, and click **Create repository**.
2. On the new repository's page, click **uploading an existing file**.
3. Unzip the folder on your computer, open it, select **everything inside it** (index.html, styles.css, script.js and the assets folder) and drag it into the upload box. index.html must sit at the top level, not inside another folder.
4. Click **Commit changes**.
5. Open **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick the **main** branch and the **/(root)** folder, and click **Save**.
6. After a minute or two the page shows at `https://<your-github-name>.github.io/virgin-voyages-2027/`.

Note: GitHub Pages sites on free accounts are public, so anyone with the link can open the invitation.

## Link preview image

Facebook, WhatsApp and iMessage need the full address of the preview picture. Once the site is live, open index.html on GitHub, click the pencil, and change
`content="assets/img/share-card.jpg"` to
`content="https://<your-github-name>.github.io/virgin-voyages-2027/assets/img/share-card.jpg"`.

## Changing things

- Texts, sailings and links are in index.html.
- Colours and animation timing are in styles.css.
- The countdown date (first sailing, 7 March 2027) is in script.js.
- The "Express Your Interest" button goes to https://compsonthehouse.com/rewards.

Fonts: Playfair Display and Cinzel, both under the SIL Open Font License.
