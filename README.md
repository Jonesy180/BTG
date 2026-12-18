# BTG! v0.0.33 — Life in Upper Cockup

## First install
Replace/merge the contents of the v0.0.33 ZIP into the existing BTG! repository root, commit and push using VS Code. Keep the existing repository and Git configuration. After GitHub Pages deploys, use the existing Settings → Check for Latest Update → Install Update flow. All approved artwork, catalogue, town map and local notebook storage are preserved.

The home screen now has Life in Upper Cockup, containing the latest release, six categories, a searchable complete archive and offline saving. Previous newspaper/incident links resolve to the relevant categories. The old rewards tile is retired.

## Content-only test
The app starts with TEST 001, a non-canon placeholder. Check the home tile and read it. Then merge the QA 002 ZIP at the same repository root (it contains an updated feed JSON and its image). Commit and push, wait for deployment, and tap **Check for new content** inside Life in Upper Cockup. Do not use the app version updater: this is a content-only change and the app stays v0.0.33.

TEST 002 should become the latest release, with TEST 001 still searchable in the archive. Open TEST 002, tap Save release for offline reading and check that its image and text work offline. Reconnect before the next test.

After both checks pass, merge the cleanup ZIP, commit and push. It publishes revision 3 with an empty approved feed. Tap Check for new content: both QA releases should disappear. The unused duplicate test image at entertainment/assets/qa-market.webp may then be deleted from the repo; it is identical to original approved market artwork. All QA text is non-canon.

## Weekly release workflow
The content producer maintains a complete feed, not a one-item replacement. Once Andy approves a release, copy its new image files into entertainment/assets/ and replace entertainment/feed.json with the new cumulative feed. Keep all previously approved entries in the feed and their image files in the repository. Do not modify the app shell or increment the app version for a content-only release. Increment the feed revision on every publish (first official revision is 4 after QA removal). Publish assets and feed in the same commit. GitHub Pages publishes the changes; the app checks automatically when opening the entertainment section or manually via Check for new content. There is no automatic publishing or connection to OTG!/TET2.

## Feed schema (JSON)
- Root: {"schema":1,"revision":4,"entries":[...]}.
- Entry: unique lowercase hyphenated id, date (YYYY-MM-DD), category, title, summary, blocks array. Optional cover with src and alt. Use test:true only for QA.
- Categories: news, story, camera, radio, special, incident.
- Block types: paragraph, heading, quote, direction (text); dialogue (speaker, text); image (src, alt, optional caption).
- Image paths: art/<existing-image>.webp or entertainment/assets/<new-image>.webp; PNG/JPEG also accepted. Use safe local filenames only. No remote URLs, scripts, HTML or private continuity notes.
- Latest is ordered by release date, then id. Use unique IDs and publication dates. The archive retains all entries in the cumulative feed. A larger revision replaces the previous feed; malformed, unavailable or older feed revisions cannot displace a saved valid feed.
- Offline: the app stores the last valid feed on the device when possible, and the service worker caches loaded images. The Save release for offline reading button explicitly caches the selected release’s images. The browser can clear site data or evict caches, so GitHub remains the permanent source of truth.

Never upload private population/continuity registers, spoiler assets, unapproved stories, or confidential information to GitHub Pages.
