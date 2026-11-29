AGENTS.md — Spectrum Biosciences
Project preferences
- Use Playwright or an available isolated browser context for previews and testing. No specific Chrome profile, personal account, or GPT extension is required. Do not ask permission to start a clean browser session.
- Preserve the existing site header unless explicitly requested otherwise. Homepage banner work does not include the header.
Scope and execution
- Execute requested tasks directly. Use plan mode only when requested or when an essential decision blocks safe implementation.
- Make the smallest complete, maintainable change. Do not expand scope, refactor unrelated code, add dependencies, or rewrite content without authorization.
- Reuse established findings, mappings, cached results, and project conventions. Do not repeat completed investigations unless evidence has changed.
- Do not ask permission for routine local edits, file inspection, local server restarts, focused tests, or isolated browser sessions within the authorized task.
- Treat authorization for a task as authorization for its necessary routine steps. Do not repeatedly request confirmation. Batch essential questions and proceed with reasonable assumptions for reversible, low-risk decisions.
- Preserve user edits and previous fixes. Never use destructive Git commands or revert unrelated changes.
- Do not independently rewrite product descriptions, titles, metadata, images, or commercial values during synchronization. Report necessary corrections separately; do not publish misleading product identities or unsupported claims.
Project architecture
- Next.js App Router storefront; WordPress/WooCommerce backend; NVM Headless Core bridge and Spectrum Commerce plugin.
- src/data/products.ts is the offline snapshot; src/server/catalog.ts selects the catalog source; src/server/wordpress/catalog-mapping.ts maps live data; src/lib/storefront.ts maps UI data.
- Respect WOOCOMMERCE_CATALOG_ENABLED unless changing it is part of the task. When verifying live connectivity, confirm getCatalogWithSource() returns live, not merely an HTTP 200 page.
- Keep product images, filenames, and alt text accurate to existing artwork. Do not replace assets unless requested.
- Preserve WooCommerce product and variation IDs, SKUs, order history, inventory, pricing, cart, checkout, payments, authentication, global routing, and design unless explicitly in scope.
- Synchronize existing records in place using stable IDs and verified mappings. Never blindly overwrite live stock or prices from an offline snapshot. Keep storefront keys, metadata, and API responses consistent with truthful published product information.
Production and credentials
- Treat configured WordPress credentials as production unless proven otherwise. Local Next.js does not imply a local WordPress backend. Do not invent a staging environment.
- Production writes, destructive operations, credential rotation, commits, pushes, and deployments require explicit authorization. Once authorized, do not ask again for routine steps within that scope.
- For authorized production writes, capture scoped backups, apply minimal sequential updates, verify results, and retain a rollback path. Stop on unexpected errors or mismatches that make further writes unsafe.
- Keep WordPress load extremely low. No load testing, endpoint spam, high concurrency, or unnecessary PHP worker usage.
- Avoid unnecessary network requests. Reuse cached results and fetch only the fields and records needed. Do not repeatedly poll endpoints or run broad catalog reads for single-product checks. Prefer code inspection, logs, and mocked tests where sufficient.
- Keep secrets in Git-ignored environment files. Never print secrets, commit credentials, or place real values in .env.example. Do not rotate working keys without approval.
- Do not hide active products from compliance reviewers, serve scanner-specific content, or bypass legitimate compliance controls.
Efficient verification
- Do not run a full production build after every small change. Use focused diff checks for text-only changes and relevant type checks and targeted tests for code changes.
- Run a full build only when requested, before an authorized release, or when materially affected build-time behavior cannot be verified otherwise.
- Do not repeatedly run the entire test suite. Reuse passing results for unaffected functionality. Run broader checks when shared or critical functionality changes.
- Use isolated browser sessions for actual interactive tests. Do not depend on personal Chrome profiles or authenticated personal accounts.
- For customer or admin testing requiring authentication, use authorized test accounts or mocks. Never access unrelated personal data, place real orders, charge payments, or trigger customer emails without authorization.
- Do not generate build artifacts, temporary diagnostics, screenshots, or reports unnecessarily. Remove temporary files you create when finished.
- Never claim a test passed unless it actually ran. Distinguish code inspection from browser tests and local from staging or production verification. Fix failures within scope or report blockers.
Communication and token budget
- Keep responses concise. No repeated architecture explanations, long plans, or restating the entire request.
- Inspect only relevant files and sections. Search narrowly before reading large files. Avoid dumping large logs, files, or API responses into context.
- Do not repeat successful checks merely to reconfirm known results. Verify changed behavior and relevant regressions.
- Do not stop after investigation when implementation was requested. Complete authorized work and verification in the same task where possible.
- Ask only when essential information is missing, instructions materially conflict, or a consequential action is not authorized. Do not ask about minor implementation choices that can be safely resolved using project conventions.
- Final report: outcome, changed files, checks run, and remaining blockers or risks. Mention unchanged areas only when relevant. Do not claim completion if implementation or required verification is pending.