# Iron Track PWA

A mobile-first, offline-capable workout tracker. No account, API, analytics, server, or external database. Workout data is stored in browser `localStorage` on the device.

## Deploy to GitHub Pages

1. Create a GitHub repository (for example `iron-track`).
2. Upload **all files and folders** in this project to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for the Pages URL to appear. Open that HTTPS URL on your phone in Firefox for Android.
6. In Firefox, open the browser menu and choose **Install** or **Add to Home screen** (wording varies by Firefox version).

GitHub Pages provides HTTPS, which is required for service workers and offline app installation. The app does not need a build step.

## Files

- `index.html` — app structure and dialogs
- `styles.css` — phone-first interface
- `app.js` — programme, logging, progression, charts and local storage
- `manifest.json` — installable PWA metadata
- `sw.js` — offline cache
- `icons/` — app icons

## Included programme

Four rotating sessions: Upper A, Lower A, Upper B, Lower B. Sessions are not tied to weekdays; after completing one, the next session in the rotation is selected. Exercises excluded by the user are not included in the default programme.

## Double progression

- When every set reaches the top of its rep range, the next suggested load increases by 5 lb for upper-body movements or 10 lb for lower-body movements.
- If any set is below its previous-session rep count on two consecutive exposures, the next suggestion drops by 10%.
- Loads are rounded to the nearest 5 lb.
- The first suggested weights are conservative placeholders, not personalised strength estimates. Adjust them to a load that allows controlled reps with approximately 1–3 reps in reserve.

## Supersets

Exercises are grouped with A/B/C tags to show suggested pairings. Log sets on both exercises in the same card view; the app does not force a navigation step between paired movements. Rest as needed and complete the sets in the order that suits the gym floor.

## Backups and privacy

Use the ⇧ backup button to download a JSON file. Use ⇩ to restore it on this or another device. The app cannot sync data between devices automatically. Browser storage can be cleared by browser settings, so export backups regularly.

## Notes

- All weights are in pounds.
- The initial load suggestions are editable in every set.
- Set checkboxes mark completed sets; entering reps alone does not mark a set complete.
- `FINISH WORKOUT` saves the session and advances the rotation.
- For dumbbell work, use the displayed load as the per-dumbbell weight.
- Muscle volume is counted as set-level muscle involvement, so compound sets contribute to each involved muscle group.
