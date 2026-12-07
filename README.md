# BTG! — Beyond The Garage!
## v0.0.2 Update Centre
A standalone fictional town companion. No OTG!/TET2 integration. No character artwork, personal photos or future reward content included. The initial catalogue is intentionally empty. District names and twin-town canon are provisional navigation/reference content, not a detailed map.

### Deployment
Upload the contents of this directory to the root of the BTG GitHub repository (not the ZIP or an enclosing folder). Enable GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root) > Save. Open the published site in a phone browser and install from its menu. No build tool is needed.

### Storage and upgrades
Local notes use only `btg:upper-cockup:local:v1`. The service worker is scoped to this app path and only clears its own versioned caches. Backups cover local notes only; catalogue content is released with the app. The restore control rejects unrelated backup formats. Future releases should preserve the storage key and app manifest ID and increment the service worker cache version. The public catalogue schema is a scaffold, not a completed character import or reward engine.

### Update centre
Publish all files, including version.json, together. For future releases increment VERSION, HTML version labels and asset query versions, service worker cache and asset versions, and version.json. The Settings update check reads the live version manifest without offline cache fallback. Install Update checks again, saves edited notes if necessary, requests a service worker update and reloads Settings once. No automatic reload loop. If the new release is not active, check again once Pages deployment completes.
