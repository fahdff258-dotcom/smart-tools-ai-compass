<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Directory structure
- Keep the fixed curated sample catalog, category definitions, and pricing provenance in `src/lib/tools.ts` so featured and filtered cards use the same metadata.
- Render every tool through `ToolCard` with typed pricing and best-for metadata so card details stay consistent across sections.
- Suggestions are inserted by `SuggestToolDialog` into `tool_suggestions` (anon insert only); only `has_role(admin)` can read/update/delete, reviewed at `/admin` (English, noindex). The owner email gets the admin role via a signup trigger.

- Keep the three launch articles in `src/lib/articles.ts` as a fixed collection; move growing publication content to external storage to avoid unbounded server bundles.
- Tool detail pages derive their identities and pricing provenance from the existing catalog; keep one source of truth to preserve tools and card consistency.
- Use the supplied consent module and Consent Mode defaults for privacy decisions; mount the consent UI at the root so settings also work on missing and error pages.
- Put canonical, hreflang and Open Graph URLs on leaf content routes via `pageHead(lang, …)`; never add a root canonical because nested links concatenate.
- Ad spaces go through `AdSlot` as labelled placeholders only; keep them away from navigation and tool links, and render nothing (ADS_ENABLED=false) and load no ad script until AdSense is approved.
- Every route sets `staticData.sitemap`; `/sitemap.xml` derives static URLs from the router and adds tool/article slugs from the local catalogs.
- GA4 and Search Console IDs are public constants in `src/lib/site.ts` (empty = off); GA loads under the existing Consent Mode defaults.
- Tool profiles show `toolLastUpdated` (per-tool `lastUpdated` or `CATALOG_REVIEWED`); bump it only after rechecking official sources.
- Every page lives under `src/routes/$lang/` (ar|en; French texts kept but switched off, /fr 301s to /en); UI strings come from `src/lib/i18n.ts` dictionaries so no page mixes languages; English is the default: `/` sends a saved manual choice or else `/en`, no browser/country detection, and unprefixed URLs 301 to `/en/...`.
- Translated tool texts live in `tools-i18n.ts`, articles in `articles-en/fr.ts`, legal text in `legal-i18n.ts`; read them through `src/lib/localized.ts` so every language shows its own text.
- Tool logos are official site icons stored as CDN assets under `src/assets/tool-logos/<slug>.png.asset.json` (read via `tool-logos.ts`); never hotlink a logo service so visitors' IPs aren't shared.
- Finder, comparison and free-tools pages only use catalog data; unconfirmed facts (Arabic, no sign-up) show as "not confirmed", never as "no".
- Suggestions are published only when `status='approved'` and `description_en` is set (RLS enforces it); `ApprovedSuggestions` shows them with the current language's text, falling back to English. The same site can't be suggested twice, because a unique `url_key` must match `urlKey()` in `src/lib/suggestions.ts`.
- Clicks on official links go through `trackToolClick` → `record_tool_click` RPC (daily per-tool counter, no personal data) and only fire with analytics consent; never record conversions or revenue the site cannot observe.
- Tool-specific page content (features, limitations, prompts, Arabic support, owner-only "Our experience") lives in `src/lib/tool-profiles.ts` per slug and language; tools without a profile keep the generic category sections, and "Our experience" renders only when the owner wrote text.
- Homepage copy for the redesigned sections lives in `src/lib/i18n-home.ts` per language; the homepage shows the first 3 featured tools as editor picks.
