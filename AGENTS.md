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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Website architecture
- Keep tourism content and UI copy in four locale JSON files, with shared stable tour IDs and approved pricing in browser-safe data modules; this prevents untranslated views and conflicting rates.
- Use a locale layout and distinct TanStack content routes, with the shared shell in the root; this preserves real multipage navigation and equivalent-page language switching.
- Build all inquiries through one pure wa.me helper without storage or server calls; visitors' personal details must only go to their chosen WhatsApp link.
- Map each tour's original cover, gallery and video in src/data/media.ts through asset pointers with explicit dimensions; tours without an entry render the photo placeholder, so layout stays stable as media arrives.
- Configure VITE_SITE_URL with the actual published origin for canonical/hreflang and generate the sitemap using scripts/generate-sitemap.ts; never invent a production domain.
