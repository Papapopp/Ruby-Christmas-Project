# Blue Prince news gift page

A static, unofficial Steam-style announcement for a personal gift surprise. Opens
into the news modal, with a community feed behind it. No login, backend, tracking,
or real Steam voting/comment submission.

## Edit the announcement

Change **`post.js`**: the date (`YYYY-MM-DD`), category, title, banner label,
greeting, paragraphs, and signoff are all together. The default is **December 10,
2026**. Copy is original placeholder text; remove the bracketed draft paragraph
and finish your update before sharing. Text is rendered as text, not HTML.

`likes` and `discussionPosts` set the displayed baseline counts in both the feed
and opened announcement (default **200 likes** and **13 discussion posts**).
They are presentation numbers, not fetched from Steam, and create no discussion
content. A local upvote adds one to the like baseline in both views; removing it
or selecting a downvote restores the baseline.

## Run locally

Open `index.html` directly, or on Windows run:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then visit <http://localhost:4173/>. Stop the server with Ctrl+C. Choose another
port with `-Port 4180` if needed. The server only exposes HTML, CSS, and JavaScript
from this folder. No package installation or build is needed.

## Host

Upload `index.html`, `styles.css`, `post.js`, and `app.js` to any static host,
keeping them in the same directory. The GitHub Pages entry point is
**`index.html` at the repository root**; asset paths are relative so the site also
works under the `/Ruby-Christmas-Project/` project subpath.

After the site files are pushed to `main`, enable Pages yourself in this repository:

1. Open **Settings > Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose **`main`** and **`/ (root)`**, then click **Save**.

Once GitHub finishes publishing, the expected address is
<https://papapopp.github.io/Ruby-Christmas-Project/>. No Pages settings or
deployment workflows are configured by this project. Use HTTPS for clipboard
sharing; if clipboard access is denied, the page shows a selectable link instead.

## Behavior and artwork

- The top-right X navigates in the same tab to the actual Blue Prince Steam news
  page. Escape or a backdrop click closes to the local feed; click the feed post
  to reopen.
- The arrow controls scroll the open post. Keyboard focus stays in the modal.
- Rating, favorite, and follow controls save **only local browser preferences**.
- Discuss opens the actual Blue Prince Steam discussions in a new tab; Share copies the
  page URL (or shows a manual-copy field).
- Store/community/social links open external pages without collecting credentials.

Game images are loaded directly from Valve's public Steam CDN, using the
[official Blue Prince store header](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1569580/header.jpg).
The announcement uses the [official banner from the visual reference](https://clan.fastly.steamstatic.com/images/40356052/7bfd62b7b9c49d02d37b92fc304901b6a5581143.jpg),
with a new label covering its patch-version label.
They require an internet connection and remain the property of their respective
owners. No Steam source code or hotfix article text is included.
Keep the banner label short (about 14 characters) so it fits on small screens.
Store pricing is deliberately omitted rather than
presenting a potentially stale price.

The design references the supplied Steam announcement screenshot: dark overlay,
centered game bar, charcoal announcement panel, blue metadata, wide artwork,
store card, social links, and action footer. The feed and announcement omit
fan-made notices to preserve the gift surprise. Reactions remain local, and
Discuss is a normal external link: no comments are submitted by this page.
