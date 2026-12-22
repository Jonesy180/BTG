# BTG! v0.0.40 — Current Affairs Electrical

## Release
Building 033: Current Affairs Electrical, reserved map pin 34 and approved plot footprint. Four approved images from one contact sheet: workshop exterior, electrical workshop interior and two new profiles (Angus McKay and Demi Stokes). Existing village data, art, map and entertainment preserved. No private continuity registers bundled.

Merge the ZIP contents into the BTG! repository root using VS Code. Commit and push. Once GitHub Pages deploys, use Settings → Check for Latest Update → Install Update.

Life in Upper Cockup remains operational. The latest accepted feed is the post-QA state (schema 1, revision 3, zero official releases). Never replace a newer published feed with this older snapshot. Future app/build-only updates must preserve the existing entertainment/feed.json and entertainment/assets/ content in the working repository.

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


## v0.0.44 cumulative artwork review build
197 approved profiles; 54 directory locations. BTG2 group artwork retained as shared images where individual crops were not verified. BTG4 final indexed panels only. Phone/browser acceptance pending. No private register bundled.

## v0.0.49 — Village Green Review
Links Wilfred and Tuppence to location 001, completes public profiles and records shared council maintenance. Existing portraits and map retained.

## v0.0.50 — Greasy Gasket Review
Three approved profiles added; original café artwork retained. Dashboard tiles reordered.

## v0.0.51 — For Goodness Bakes Review
One new public profile and two existing regulars linked; three approved replacement/new portraits.

## v0.0.52 — Veterinary Review
Added Tom Carter and Jen Boyle; retained existing staff artwork. Updated surgery description. Interior signage artwork still pending.

## v0.0.54 — Library Review
Added Simon and linked Otis, Neville and Norman using existing portraits. Simon age and primary occupation unspecified.

## v0.0.59 — Fixed-ish Home Repairs Review
Added Martin Bennett and Rhian Lewis using approved portraits and existing population IDs.

## v0.0.59 — Blooming Hell! review
Gail Pell and Anjali Choudhury added to florist staff; existing portraits and café link retained.

## v0.0.59 — Mavis shop review
Two approved staff portraits, two existing regulars and supplier arrangements.

Daily Cock-Up review: three approved portraits; distribution contract; unnamed production staff. Corey reserved for future newsagent paper round.

## Cock-Up FM review
Four approved new presenter portraits; existing staff and artwork retained. New presenters are Upper Cockup residents with addresses pending. Advertising/admin casting pending.

## v0.0.60 — Village Bank Review
Three approved staff portraits added; original bank artwork retained. No dedicated regulars.

## v0.0.61 — Post Office Review
Added Marion Sutherland, Paul Wilkins and Ian McLeod using approved portraits. Existing artwork retained.

## v0.0.62 — Village Church Review
Church staffing, two approved portraits, shared workplaces retained.

## v0.0.63
Import JSON editions from Life in Upper Cockup. Imports are stored separately from the remote feed; duplicate IDs are skipped. Back up imports before clearing browser data or changing devices. Text-only editions recommended.

## v0.0.64
Hiss & Ride staffing review: three approved portraits; original Vinnie and location art retained. Entertainment importer unchanged.

## v0.0.65
Location 018: five approved bus depot staff added; existing Gordon and building art retained.
