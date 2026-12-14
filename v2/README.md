# Arows Portfolio v2 - initial integration build

Deploy all four web files together in a separate GitHub Pages folder (for example `v2/`) on the existing origin. Open that folder's index.html over HTTPS. Do not overwrite the existing app yet. The existing publishable Supabase key and owner check are reused; no service-role key or FYERS token is in the browser code.

Sign in, check Overview, Statements, Trading calendars and Investments, then connect FYERS. The existing callback may return to the old app; reopen the v2 URL after connecting. Refresh AMFI via Settings using the existing bridge. Test on desktop and mobile. Do not enter duplicate real transactions in both apps: they currently use different financial tables.

This initial build reads the new schemas and calls the new valuation RPCs. It includes transaction forms, but their write contracts need live testing (especially bond sale fields, capital movement enum, IPO fields and account changes). Test with disposable records first. Bond master/schedule import, brokerage editing, manual AMFI upload, quote timestamp freshness validation, advanced analytics, and permanent AMFI cutover are not implemented yet. No legacy tables should be deleted. No live database or browser integration tests were performed; JavaScript syntax was checked. The UI is not a complete production release.
