# Safe release workflow
Portfolio uses a static Next.js export with Netlify ('out'). Work only on a reviewed branch.
1. Install with npm ci.
2. Run npm run lint, npm run typecheck, npm run build, npm test and npm audit.
3. Inspect generated locale/case-study HTML and test responsive layouts.
4. Obtain explicit owner approval before remote push, PR, preview, merge or production deployment. Do not delete existing files or replace main directly.
5. Netlify production deploy uses npm run build and publishes out; verify deploy SHA and locale URLs after approval.
Rollback: use the prior approved Netlify deploy or a reviewed revert. Avoid rewriting branch history.

### Static delivery performance
Next.js generates the localized HTML and metadata. The export step removes only
recognized Next.js runtime/Flight scripts (and their script preloads) from the
published HTML. Navigation uses normal links; theme and form behavior are
progressively enhanced by `public/portfolio-interactions.js`. The export fails
if unexpected runtime payload remains. Do not add client-only features without
updating this contract and verifying the final export. Use `npm run build`
then `npm start` to review actual production behavior; the Next dev server
does not run the export enhancement step.
